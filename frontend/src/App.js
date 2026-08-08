import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "@/inovision.css";

import Layout from "./components/inovision/Layout";
import IntroOverlay from "./components/inovision/IntroOverlay";

import Home from "./pages/Home";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Journal from "./pages/Journal";
import Post from "./pages/Post";

import AdminLogin from "./pages/admin/Login";
import AdminInbox from "./pages/admin/Inbox";
import AdminPosts from "./pages/admin/Posts";
import AdminAnalytics from "./pages/admin/Analytics";

function App() {
  return (
    <BrowserRouter>
      <IntroOverlay />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/blog" element={<Journal />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Navigate to="/admin/inbox" replace />} />
          <Route path="/admin/inbox" element={<AdminInbox />} />
          <Route path="/admin/posts" element={<AdminPosts />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
