#!/usr/bin/env python3
"""
Inovision Studios Backend API Test Suite
Tests all public and admin endpoints
"""
import requests
import sys
import json
from datetime import datetime

class InovisionAPITester:
    def __init__(self, base_url="https://gold-palette-site.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_contact_id = None
        self.test_post_id = None
        self.test_post_slug = None

    def log(self, message, level="INFO"):
        """Log test messages"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token and not headers:
            test_headers['Authorization'] = f'Bearer {self.token}'
        elif headers:
            test_headers.update(headers)

        self.tests_run += 1
        self.log(f"Testing {name}...", "TEST")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                self.tests_passed += 1
                self.log(f"✅ PASSED - {name} (Status: {response.status_code})", "PASS")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                self.log(f"❌ FAILED - {name} (Expected {expected_status}, got {response.status_code})", "FAIL")
                try:
                    self.log(f"Response: {response.text[:200]}", "DEBUG")
                except:
                    pass
                return False, {}

        except Exception as e:
            self.log(f"❌ FAILED - {name} (Error: {str(e)})", "FAIL")
            return False, {}

    # ============ PUBLIC ENDPOINTS ============
    
    def test_root(self):
        """Test root endpoint"""
        success, response = self.run_test(
            "Root API",
            "GET",
            "",
            200
        )
        return success

    def test_contact_valid(self):
        """Test contact form with valid data"""
        success, response = self.run_test(
            "Contact Form (Valid)",
            "POST",
            "contact",
            200,
            data={
                "name": "Test User",
                "email": "test@example.com",
                "subject": "Test Subject",
                "body": "This is a test message from backend_test.py"
            }
        )
        return success and response.get('ok') == True

    def test_contact_missing_fields(self):
        """Test contact form with missing required fields"""
        success, response = self.run_test(
            "Contact Form (Missing Fields)",
            "POST",
            "contact",
            400,
            data={
                "name": "",
                "email": "test@example.com",
                "body": ""
            }
        )
        return success

    def test_contact_honeypot(self):
        """Test contact form honeypot field"""
        success, response = self.run_test(
            "Contact Form (Honeypot)",
            "POST",
            "contact",
            200,
            data={
                "name": "Bot User",
                "email": "bot@example.com",
                "subject": "Spam",
                "body": "Spam message",
                "website": "http://spam.com"
            }
        )
        # Should return ok:true but not save the message
        return success and response.get('ok') == True

    # ============ AUTH ENDPOINTS ============
    
    def test_login_valid(self):
        """Test login with valid credentials"""
        success, response = self.run_test(
            "Login (Valid Credentials)",
            "POST",
            "auth/login",
            200,
            data={
                "email": "admin@inovision.vision",
                "password": "inovision2024"
            }
        )
        if success and 'token' in response:
            self.token = response['token']
            self.log(f"Token obtained: {self.token[:20]}...", "DEBUG")
            return True
        return False

    def test_login_invalid(self):
        """Test login with invalid credentials"""
        success, response = self.run_test(
            "Login (Invalid Credentials)",
            "POST",
            "auth/login",
            401,
            data={
                "email": "wrong@example.com",
                "password": "wrongpassword"
            }
        )
        return success

    def test_auth_me(self):
        """Test /auth/me endpoint with token"""
        if not self.token:
            self.log("Skipping auth/me test - no token", "WARN")
            return False
        
        success, response = self.run_test(
            "Auth Me (Verify Token)",
            "GET",
            "auth/me",
            200
        )
        return success and response.get('ok') == True

    # ============ PUBLIC POSTS ENDPOINTS ============
    
    def test_list_public_posts(self):
        """Test listing published posts"""
        success, response = self.run_test(
            "List Public Posts",
            "GET",
            "posts",
            200,
            headers={'Content-Type': 'application/json'}  # No auth
        )
        if success and 'posts' in response:
            self.log(f"Found {len(response['posts'])} published posts", "DEBUG")
            return True
        return False

    # ============ ADMIN MESSAGES ENDPOINTS ============
    
    def test_admin_list_messages(self):
        """Test listing admin messages"""
        if not self.token:
            self.log("Skipping admin messages test - no token", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin List Messages",
            "GET",
            "admin/messages",
            200
        )
        if success and 'messages' in response:
            messages = response['messages']
            self.log(f"Found {len(messages)} messages", "DEBUG")
            # Store first message ID for further tests
            if messages:
                self.test_contact_id = messages[0].get('id')
            return True
        return False

    def test_admin_mark_read(self):
        """Test marking message as read"""
        if not self.token or not self.test_contact_id:
            self.log("Skipping mark read test - no token or message ID", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Mark Message Read",
            "POST",
            f"admin/messages/{self.test_contact_id}/read",
            200
        )
        return success and response.get('ok') == True

    def test_admin_mark_unread(self):
        """Test marking message as unread"""
        if not self.token or not self.test_contact_id:
            self.log("Skipping mark unread test - no token or message ID", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Mark Message Unread",
            "POST",
            f"admin/messages/{self.test_contact_id}/unread",
            200
        )
        return success and response.get('ok') == True

    # ============ ADMIN POSTS ENDPOINTS ============
    
    def test_admin_list_posts(self):
        """Test listing all posts (admin)"""
        if not self.token:
            self.log("Skipping admin posts list test - no token", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin List All Posts",
            "GET",
            "admin/posts",
            200
        )
        if success and 'posts' in response:
            self.log(f"Found {len(response['posts'])} total posts", "DEBUG")
            return True
        return False

    def test_admin_create_post(self):
        """Test creating a new post"""
        if not self.token:
            self.log("Skipping create post test - no token", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Create Post",
            "POST",
            "admin/posts",
            200,
            data={
                "title": "Test Post from Backend Test",
                "subtitle": "A test post created by backend_test.py",
                "body": "This is the body of the test post. It contains some content to verify the post creation works correctly.",
                "template": "editorial",
                "published": False
            }
        )
        if success and response.get('ok') and 'post' in response:
            post = response['post']
            self.test_post_id = post.get('id')
            self.test_post_slug = post.get('slug')
            self.log(f"Created post ID: {self.test_post_id}, slug: {self.test_post_slug}", "DEBUG")
            return True
        return False

    def test_admin_update_post(self):
        """Test updating a post"""
        if not self.token or not self.test_post_id:
            self.log("Skipping update post test - no token or post ID", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Update Post",
            "PUT",
            f"admin/posts/{self.test_post_id}",
            200,
            data={
                "title": "Updated Test Post",
                "subtitle": "Updated subtitle",
                "body": "Updated body content",
                "template": "editorial",
                "published": False
            }
        )
        return success and response.get('ok') == True

    def test_admin_toggle_publish(self):
        """Test toggling post publish status"""
        if not self.token or not self.test_post_id:
            self.log("Skipping toggle publish test - no token or post ID", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Toggle Publish",
            "POST",
            f"admin/posts/{self.test_post_id}/publish",
            200
        )
        if success and response.get('ok') == True:
            self.log(f"Post published status: {response.get('published')}", "DEBUG")
            return True
        return False

    def test_get_public_post_by_slug(self):
        """Test getting a published post by slug"""
        if not self.test_post_slug:
            self.log("Skipping get post by slug test - no slug", "WARN")
            return False
        
        success, response = self.run_test(
            "Get Public Post by Slug",
            "GET",
            f"posts/{self.test_post_slug}",
            200,
            headers={'Content-Type': 'application/json'}  # No auth
        )
        if success and 'post' in response:
            post = response['post']
            self.log(f"Post views: {post.get('views', 0)}", "DEBUG")
            return True
        return False

    # ============ ADMIN ANALYTICS ============
    
    def test_admin_analytics(self):
        """Test admin analytics endpoint"""
        if not self.token:
            self.log("Skipping analytics test - no token", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Analytics",
            "GET",
            "admin/analytics",
            200
        )
        if success and 'totals' in response:
            totals = response['totals']
            self.log(f"Analytics - Messages: {totals.get('messages')}, Posts: {totals.get('posts')}, Views: {totals.get('views')}", "DEBUG")
            return True
        return False

    # ============ CLEANUP ============
    
    def test_admin_delete_message(self):
        """Test deleting a message"""
        if not self.token or not self.test_contact_id:
            self.log("Skipping delete message test - no token or message ID", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Delete Message",
            "DELETE",
            f"admin/messages/{self.test_contact_id}",
            200
        )
        return success and response.get('ok') == True

    def test_admin_delete_post(self):
        """Test deleting a post"""
        if not self.token or not self.test_post_id:
            self.log("Skipping delete post test - no token or post ID", "WARN")
            return False
        
        success, response = self.run_test(
            "Admin Delete Post",
            "DELETE",
            f"admin/posts/{self.test_post_id}",
            200
        )
        return success and response.get('ok') == True

    def print_summary(self):
        """Print test summary"""
        print("\n" + "="*60)
        print("TEST SUMMARY")
        print("="*60)
        print(f"Total Tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed}")
        print(f"Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        print("="*60)


def main():
    """Run all tests"""
    print("\n" + "="*60)
    print("INOVISION STUDIOS BACKEND API TEST SUITE")
    print("="*60 + "\n")
    
    tester = InovisionAPITester()
    
    # Run tests in order
    print("\n--- PUBLIC ENDPOINTS ---")
    tester.test_root()
    tester.test_contact_valid()
    tester.test_contact_missing_fields()
    tester.test_contact_honeypot()
    tester.test_list_public_posts()
    
    print("\n--- AUTH ENDPOINTS ---")
    tester.test_login_invalid()
    tester.test_login_valid()
    tester.test_auth_me()
    
    print("\n--- ADMIN MESSAGES ---")
    tester.test_admin_list_messages()
    tester.test_admin_mark_read()
    tester.test_admin_mark_unread()
    
    print("\n--- ADMIN POSTS ---")
    tester.test_admin_list_posts()
    tester.test_admin_create_post()
    tester.test_admin_update_post()
    tester.test_admin_toggle_publish()
    tester.test_get_public_post_by_slug()
    
    print("\n--- ADMIN ANALYTICS ---")
    tester.test_admin_analytics()
    
    print("\n--- CLEANUP ---")
    tester.test_admin_delete_message()
    tester.test_admin_delete_post()
    
    # Print summary
    tester.print_summary()
    
    # Return exit code
    return 0 if tester.tests_passed == tester.tests_run else 1


if __name__ == "__main__":
    sys.exit(main())
