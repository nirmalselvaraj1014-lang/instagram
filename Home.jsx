import React, { useState } from "react";

function Home() {
  const [stories] = useState([
    {
      id: 1,
      username: "arjun",
      img: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 2,
      username: "thiru",
      img: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 3,
      username: "rohit",
      img: "https://i.pravatar.cc/150?img=13",
    },
    {
      id: 4,
      username: "kavin",
      img: "https://i.pravatar.cc/150?img=14",
    },
    {
      id: 5,
      username: "divya",
      img: "https://i.pravatar.cc/150?img=15",
    },
  ]);

  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "kavin",
      profilePic: "https://i.pravatar.cc/150?img=20",
      verified: true,
      following: false,
      url:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000",
      type: "image",
      likes: 1250,
      liked: false,
      caption: "Beautiful mountains 🌄",
      comments: ["Amazing 🔥", "Wow 😍"],
      saved: false,
    },
    {
      id: 2,
      username: "travel_girl",
      profilePic: "https://i.pravatar.cc/150?img=25",
      verified: true,
      following: true,
      url:
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1000",
      type: "image",
      likes: 2450,
      liked: false,
      caption: "Beach vibes 🏖️",
      comments: ["Awesome ❤️"],
      saved: false,
    },
  ]);

  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");

  const handleUpload = () => {
    if (!file) return;

    const newPost = {
      id: Date.now(),
      username: "you",
      profilePic: "https://i.pravatar.cc/150?img=5",
      verified: false,
      following: false,
      url: URL.createObjectURL(file),
      type: file.type.startsWith("video")
        ? "video"
        : "image",
      likes: 0,
      liked: false,
      caption: caption || "New Post 😎",
      comments: [],
      saved: false,
    };

    setPosts([newPost, ...posts]);
    setFile(null);
    setCaption("");
  };

  const toggleLike = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked
                ? post.likes - 1
                : post.likes + 1,
            }
          : post
      )
    );
  };

  const toggleSave = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              saved: !post.saved,
            }
          : post
      )
    );
  };

  const toggleFollow = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              following: !post.following,
            }
          : post
      )
    );
  };

  const addComment = (id, text) => {
    if (!text.trim()) return;

    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              comments: [...post.comments, text],
            }
          : post
      )
    );
  };

  return (
    <div className="home-page">

      {/* HEADER */}
      <div className="topbar">
        <h2>CONNECTGRAM</h2>
      </div>

      {/* STORIES */}
      <div className="stories">
        {stories.map((story) => (
          <div key={story.id} className="story">
            <img src={story.img} alt="" />
            <span>{story.username}</span>
          </div>
        ))}
      </div>

      {/* UPLOAD */}
      <div className="upload-box">
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

        <input
          type="text"
          placeholder="Write caption..."
          value={caption}
          onChange={(e) =>
            setCaption(e.target.value)
          }
        />

        <button onClick={handleUpload}>
          Post
        </button>
      </div>

      {/* POSTS */}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          toggleLike={toggleLike}
          toggleSave={toggleSave}
          toggleFollow={toggleFollow}
          addComment={addComment}
        />
      ))}
    </div>
  );
}

function PostCard({
  post,
  toggleLike,
  toggleSave,
  toggleFollow,
  addComment,
}) {
  const [comment, setComment] = useState("");

  return (
    <div className="post">

      <div className="post-header">
        <div className="user-info">
          <img
            src={post.profilePic}
            alt=""
            className="avatar"
          />

          <div>
            <h4>
              {post.username}

              {post.verified && (
                <span
                  style={{
                    color: "#0095f6",
                    marginLeft: "5px",
                  }}
                >
                  ✔
                </span>
              )}
            </h4>
          </div>
        </div>

        <button
          className="follow-btn"
          onClick={() =>
            toggleFollow(post.id)
          }
        >
          {post.following
            ? "Following"
            : "Follow"}
        </button>
      </div>

      {post.type === "image" ? (
        <img
          src={post.url}
          alt=""
          className="post-media"
        />
      ) : (
        <video
          src={post.url}
          controls
          className="post-media"
        />
      )}

      <div className="post-actions">
        <span
          onClick={() =>
            toggleLike(post.id)
          }
        >
          {post.liked ? "❤️" : "🤍"}
        </span>

        <span>💬</span>

        <span>📤</span>

        <span
          style={{ marginLeft: "auto" }}
          onClick={() =>
            toggleSave(post.id)
          }
        >
          {post.saved ? "🔖" : "📑"}
        </span>
      </div>

      <div className="likes">
        <b>{post.likes}</b> likes
      </div>

      <div className="caption">
        <b>{post.username}</b>{" "}
        {post.caption}
      </div>

      <div className="comments">
        {post.comments.map((c, i) => (
          <p key={i}>{c}</p>
        ))}
      </div>

      <div className="comment-box">
        <input
          value={comment}
          placeholder="Add comment..."
          onChange={(e) =>
            setComment(e.target.value)
          }
        />

        <button
          onClick={() => {
            addComment(post.id, comment);
            setComment("");
          }}
        >
          Post
        </button>
      </div>
    </div>
  );
}

export default Home;