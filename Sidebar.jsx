import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">📸 InstaClone</h2>

      <Link to="/">🏠 Home</Link>
      <Link to="/search">🔍 Search</Link>
      <Link to="/reels">🎬 Reels</Link>
      <Link to="/upload">➕ Upload</Link>
      <Link to="/messages">💬 Messages</Link>
      <Link to="/profile">👤 Profile</Link>
    </div>
  );
}

export default Sidebar;