import React, { useState } from "react";

function Profile() {
  const [following, setFollowing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState("posts");

  const posts = [
    "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1470771603671-b7400a42e37f?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=60",
  ];

  return (
    <div className="profile-page">

      {/* TOP NAVBAR */}
      <div className="profile-navbar">
        <h2>
          niru_zz
          <span className="verified"> ✔</span>
        </h2>

        <div className="nav-icons">
          <span>➕</span>

          <span
            onClick={() =>
              setShowSettings(true)
            }
          >
            ☰
          </span>
        </div>
      </div>

      {/* PROFILE HEADER */}
      <div className="profile-header">

        <img
          className="profile-img"
          src="https://i.pravatar.cc/200?img=3"
          alt=""
        />

        <div className="profile-info">

          <div className="stats">
            <div>
              <b>{posts.length}</b>
              <span>Posts</span>
            </div>

            <div>
              <b>10.1k</b>
              <span>Followers</span>
            </div>

            <div>
              <b>120</b>
              <span>Following</span>
            </div>
          </div>

          <div className="bio">
            <h4>Nirmal Selvaraj 🚀</h4>
            <p>Capture The World 🌍</p>
            <p>React Developer 💻</p>
            <p>📍 Chennai, India</p>
          </div>

        </div>

      </div>

      {/* ACTION BUTTONS */}
      <div className="profile-actions">

        <button className="edit-btn">
          Edit Profile
        </button>

        <button className="share-btn">
          Share Profile
        </button>

        <button
          className="follow-btn"
          onClick={() =>
            setFollowing(!following)
          }
        >
          {following
            ? "Following"
            : "Follow"}
        </button>

      </div>

      {/* STORY HIGHLIGHTS */}
      <div className="highlights">

        <div className="highlight">
          <img
            src="https://i.pravatar.cc/100?img=20"
            alt=""
          />
          <p>Travel</p>
        </div>

        <div className="highlight">
          <img
            src="https://i.pravatar.cc/100?img=21"
            alt=""
          />
          <p>Coding</p>
        </div>

        <div className="highlight">
          <img
            src="https://i.pravatar.cc/100?img=22"
            alt=""
          />
          <p>Friends</p>
        </div>

        <div className="highlight">
          <img
            src="https://i.pravatar.cc/100?img=23"
            alt=""
          />
          <p>Sports</p>
        </div>

        <div className="highlight">
          <img
            src="https://i.pravatar.cc/100?img=24"
            alt=""
          />
          <p>Food</p>
        </div>

      </div>

      {/* TABS */}
      <div className="profile-tabs">

        <button
          className={
            activeTab === "posts"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("posts")
          }
        >
          📷 Posts
        </button>

        <button
          className={
            activeTab === "reels"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("reels")
          }
        >
          🎬 Reels
        </button>

        <button
          className={
            activeTab === "tagged"
              ? "active"
              : ""
          }
          onClick={() =>
            setActiveTab("tagged")
          }
        >
          🏷 Tagged
        </button>

      </div>

      {/* POSTS GRID */}
      {activeTab === "posts" && (
        <div className="profile-grid">

          {posts.map((img, index) => (
            <div
              key={index}
              className="grid-item"
            >
              <img
                src={img}
                alt=""
              />

              <div className="overlay">
                ❤️ {Math.floor(
                  Math.random() * 1000
                )}

                <br />

                💬 {Math.floor(
                  Math.random() * 300
                )}
              </div>
            </div>
          ))}

        </div>
      )}

      {/* REELS */}
      {activeTab === "reels" && (
        <div className="profile-grid">

          {posts.slice(0, 6).map(
            (img, index) => (
              <div
                key={index}
                className="grid-item"
              >
                <img
                  src={img}
                  alt=""
                />

                <div className="overlay">
                  🎬 Reel
                </div>
              </div>
            )
          )}

        </div>
      )}

      {/* TAGGED */}
      {activeTab === "tagged" && (
        <div className="profile-grid">

          {posts.slice(0, 3).map(
            (img, index) => (
              <div
                key={index}
                className="grid-item"
              >
                <img
                  src={img}
                  alt=""
                />

                <div className="overlay">
                  🏷 Tagged
                </div>
              </div>
            )
          )}

        </div>
      )}

      {/* SETTINGS DRAWER */}
      {showSettings && (
        <div className="settings-overlay">

          <div className="settings-drawer">

            <h3>
              Settings & Activity
            </h3>

            <div className="setting-item">
              👤 Account Center
            </div>

            <div className="setting-item">
              🔔 Notifications
            </div>

            <div className="setting-item">
              🔒 Privacy
            </div>

            <div className="setting-item">
              ❤️ Likes
            </div>

            <div className="setting-item">
              📂 Archive
            </div>

            <div className="setting-item">
              ⏱ Your Activity
            </div>

            <div className="setting-item">
              💾 Saved
            </div>

            <div className="setting-item">
              🌙 Dark Mode
            </div>

            <div className="setting-item">
              🚪 Logout
            </div>

            <button
              className="close-btn"
              onClick={() =>
                setShowSettings(false)
              }
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Profile;