from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import re
import logging
import uuid
import jwt
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Auth config
JWT_SECRET = os.environ.get('JWT_SECRET', 'inovision-dev-secret-change-me')
JWT_ALGO = 'HS256'
SESSION_HOURS = 12
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@inovision.vision')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'inovision2024')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------------- Helpers ----------------
def now_iso():
    return datetime.now(timezone.utc).isoformat()


def slugify(title: str) -> str:
    s = re.sub(r'[^a-z0-9]+', '-', (title or '').lower()).strip('-')
    return s or uuid.uuid4().hex[:8]


def create_token() -> str:
    payload = {
        'sub': 'admin',
        'iat': datetime.now(timezone.utc),
        'exp': datetime.now(timezone.utc) + timedelta(hours=SESSION_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)


async def require_admin(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.lower().startswith('bearer '):
        raise HTTPException(status_code=401, detail='Unauthorized')
    token = authorization.split(' ', 1)[1].strip()
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGO])
    except Exception:
        raise HTTPException(status_code=401, detail='Unauthorized')
    if payload.get('sub') != 'admin':
        raise HTTPException(status_code=401, detail='Unauthorized')
    return True


def public_post(doc: dict) -> dict:
    return {
        'id': doc.get('id'),
        'slug': doc.get('slug'),
        'title': doc.get('title'),
        'subtitle': doc.get('subtitle'),
        'body': doc.get('body'),
        'template': doc.get('template', 'editorial'),
        'images': doc.get('images', []),
        'published': doc.get('published', False),
        'views': doc.get('views', 0),
        'created_at': doc.get('created_at'),
        'updated_at': doc.get('updated_at'),
    }


# ---------------- Models ----------------
class ContactIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    name: str
    email: str
    subject: Optional[str] = ''
    body: str
    website: Optional[str] = ''  # honeypot


class LoginIn(BaseModel):
    email: str
    password: str


class PostIn(BaseModel):
    model_config = ConfigDict(extra='ignore')
    title: str
    subtitle: Optional[str] = None
    body: str = ''
    template: str = 'editorial'
    images: List[str] = Field(default_factory=list)
    published: bool = False


TEMPLATES = {'editorial', 'gallery', 'photo-essay', 'minimal'}


# ---------------- Public routes ----------------
@api_router.get("/")
async def root():
    return {"message": "Inovision Studios API"}


@api_router.post("/contact")
async def contact(payload: ContactIn):
    # honeypot: silently accept but ignore bots
    if payload.website:
        return {"ok": True}
    if not payload.name.strip() or not payload.email.strip() or not payload.body.strip():
        raise HTTPException(status_code=400, detail={"error": "Name, email and message are required."})
    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip()[:120],
        "email": payload.email.strip()[:200],
        "subject": (payload.subject or '').strip()[:200],
        "body": payload.body.strip()[:4000],
        "read_at": None,
        "created_at": now_iso(),
    }
    await db.messages.insert_one(doc)
    return {"ok": True}


@api_router.get("/posts")
async def list_public_posts():
    posts = await db.posts.find({"published": True}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return {"posts": [public_post(p) for p in posts]}


@api_router.get("/posts/{slug}")
async def get_public_post(slug: str):
    doc = await db.posts.find_one({"slug": slug, "published": True}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail={"error": "Not found"})
    await db.posts.update_one({"id": doc["id"]}, {"$inc": {"views": 1}})
    # record daily view
    day = datetime.now(timezone.utc).strftime('%Y-%m-%d')
    await db.post_views.update_one(
        {"post_id": doc["id"], "day": day},
        {"$inc": {"count": 1}},
        upsert=True,
    )
    doc["views"] = doc.get("views", 0) + 1
    return {"post": public_post(doc)}


# ---------------- Auth ----------------
@api_router.post("/auth/login")
async def login(payload: LoginIn):
    if payload.email.strip().lower() == ADMIN_EMAIL.lower() and payload.password == ADMIN_PASSWORD:
        return {"ok": True, "token": create_token()}
    raise HTTPException(status_code=401, detail={"error": "Invalid email or password"})


@api_router.get("/auth/me")
async def me(_: bool = Depends(require_admin)):
    return {"ok": True, "email": ADMIN_EMAIL}


# ---------------- Admin: messages ----------------
@api_router.get("/admin/messages")
async def admin_messages(_: bool = Depends(require_admin)):
    msgs = await db.messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return {"messages": msgs}


@api_router.post("/admin/messages/{msg_id}/read")
async def mark_read(msg_id: str, _: bool = Depends(require_admin)):
    await db.messages.update_one({"id": msg_id}, {"$set": {"read_at": now_iso()}})
    return {"ok": True}


@api_router.post("/admin/messages/{msg_id}/unread")
async def mark_unread(msg_id: str, _: bool = Depends(require_admin)):
    await db.messages.update_one({"id": msg_id}, {"$set": {"read_at": None}})
    return {"ok": True}


@api_router.delete("/admin/messages/{msg_id}")
async def delete_message(msg_id: str, _: bool = Depends(require_admin)):
    await db.messages.delete_one({"id": msg_id})
    return {"ok": True}


# ---------------- Admin: posts ----------------
@api_router.get("/admin/posts")
async def admin_posts(_: bool = Depends(require_admin)):
    posts = await db.posts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return {"posts": [public_post(p) for p in posts]}


async def _unique_slug(base: str, exclude_id: Optional[str] = None) -> str:
    slug = base
    i = 2
    while True:
        existing = await db.posts.find_one({"slug": slug})
        if not existing or existing.get("id") == exclude_id:
            return slug
        slug = f"{base}-{i}"
        i += 1


@api_router.post("/admin/posts")
async def create_post(payload: PostIn, _: bool = Depends(require_admin)):
    title = payload.title.strip()[:200]
    if not title:
        raise HTTPException(status_code=400, detail={"error": "Title is required"})
    if not payload.body.strip():
        raise HTTPException(status_code=400, detail={"error": "Body is required"})
    template = payload.template if payload.template in TEMPLATES else 'editorial'
    slug = await _unique_slug(slugify(title))
    doc = {
        "id": str(uuid.uuid4()),
        "slug": slug,
        "title": title,
        "subtitle": (payload.subtitle or '').strip()[:240] or None,
        "body": payload.body[:50000],
        "template": template,
        "images": [i for i in payload.images if isinstance(i, str)][:3],
        "published": bool(payload.published),
        "views": 0,
        "created_at": now_iso(),
        "updated_at": now_iso(),
    }
    await db.posts.insert_one(doc)
    return {"ok": True, "post": public_post(doc)}


@api_router.put("/admin/posts/{post_id}")
async def update_post(post_id: str, payload: PostIn, _: bool = Depends(require_admin)):
    existing = await db.posts.find_one({"id": post_id})
    if not existing:
        raise HTTPException(status_code=404, detail={"error": "Not found"})
    title = payload.title.strip()[:200]
    if not title:
        raise HTTPException(status_code=400, detail={"error": "Title is required"})
    template = payload.template if payload.template in TEMPLATES else 'editorial'
    update = {
        "title": title,
        "subtitle": (payload.subtitle or '').strip()[:240] or None,
        "body": payload.body[:50000],
        "template": template,
        "images": [i for i in payload.images if isinstance(i, str)][:3],
        "published": bool(payload.published),
        "updated_at": now_iso(),
    }
    await db.posts.update_one({"id": post_id}, {"$set": update})
    doc = await db.posts.find_one({"id": post_id}, {"_id": 0})
    return {"ok": True, "post": public_post(doc)}


@api_router.post("/admin/posts/{post_id}/publish")
async def toggle_publish(post_id: str, _: bool = Depends(require_admin)):
    existing = await db.posts.find_one({"id": post_id})
    if not existing:
        raise HTTPException(status_code=404, detail={"error": "Not found"})
    new_val = not existing.get("published", False)
    await db.posts.update_one({"id": post_id}, {"$set": {"published": new_val, "updated_at": now_iso()}})
    return {"ok": True, "published": new_val}


@api_router.delete("/admin/posts/{post_id}")
async def delete_post(post_id: str, _: bool = Depends(require_admin)):
    await db.posts.delete_one({"id": post_id})
    return {"ok": True}


# ---------------- Admin: analytics ----------------
@api_router.get("/admin/analytics")
async def analytics(_: bool = Depends(require_admin)):
    total_messages = await db.messages.count_documents({})
    unread = await db.messages.count_documents({"read_at": None})
    total_posts = await db.posts.count_documents({})
    published = await db.posts.count_documents({"published": True})

    # total views
    posts = await db.posts.find({}, {"_id": 0}).to_list(500)
    total_views = sum(p.get("views", 0) for p in posts)
    top_posts = sorted(posts, key=lambda p: p.get("views", 0), reverse=True)[:5]
    top_posts = [{"title": p.get("title"), "slug": p.get("slug"), "views": p.get("views", 0)} for p in top_posts]

    # 14-day charts
    days = [(datetime.now(timezone.utc) - timedelta(days=i)).strftime('%Y-%m-%d') for i in range(13, -1, -1)]

    # messages per day
    all_msgs = await db.messages.find({}, {"_id": 0, "created_at": 1}).to_list(5000)
    msg_by_day = {d: 0 for d in days}
    for m in all_msgs:
        d = (m.get("created_at") or '')[:10]
        if d in msg_by_day:
            msg_by_day[d] += 1

    # views per day
    view_docs = await db.post_views.find({}, {"_id": 0}).to_list(5000)
    view_by_day = {d: 0 for d in days}
    for v in view_docs:
        d = v.get("day")
        if d in view_by_day:
            view_by_day[d] += v.get("count", 0)

    # recent activity (latest messages)
    recent = await db.messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(6)
    recent_activity = [{"name": m.get("name"), "subject": m.get("subject"), "created_at": m.get("created_at")} for m in recent]

    return {
        "totals": {
            "messages": total_messages,
            "unread": unread,
            "posts": total_posts,
            "published": published,
            "views": total_views,
        },
        "messages_chart": [{"day": d[5:], "value": msg_by_day[d]} for d in days],
        "views_chart": [{"day": d[5:], "value": view_by_day[d]} for d in days],
        "top_posts": top_posts,
        "recent_activity": recent_activity,
    }


# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
