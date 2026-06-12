import React, { useState } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [following, setFollowing] = useState({});

  const users = [
    {
      id: 1,
      username: "arjun_reddy",
      name: "Arjun Reddy",
      img: "https://i.pravatar.cc/150?img=56",
    },
    {
      id: 2,
      username: "sneha_iyer",
      name: "Sneha Iyer",
      img: "https://i.pravatar.cc/150?img=47",
    },
    {
      id: 3,
      username: "rohit_07",
      name: "Rohit Sharma",
      img: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 4,
      username: "divya_nair",
      name: "Divya Nair",
      img: "https://i.pravatar.cc/150?img=5",
    },
    {
      id: 5,
      username: "kavin_official",
      name: "Kavin",
      img: "https://i.pravatar.cc/150?img=15",
    },
  ];

  const explorePosts = [
    { id: 1, type: "image", url: "https://picsum.photos/id/1015/600/800" },
    { id: 2, type: "reel", url: "https://picsum.photos/id/1025/600/800" },
    { id: 3, type: "image", url: "https://picsum.photos/id/1035/600/800" },
    { id: 4, type: "reel", url: "https://picsum.photos/id/1045/600/800" },
    { id: 5, type: "image", url: "https://picsum.photos/id/1055/600/800" },
    { id: 6, type: "reel", url: "https://picsum.photos/id/1065/600/800" },
    { id: 7, type: "image", url: "https://picsum.photos/id/1075/600/800" },
    { id: 8, type: "reel", url: "https://picsum.photos/id/1085/600/800" },
    { id: 9, type: "image", url: "https://picsum.photos/id/1095/600/800" },
    { id: 10, type: "reel", url: "https://picsum.photos/id/1105/600/800" },
    { id: 11, type: "image", url: "https://picsum.photos/id/1115/600/800" },
    { id: 12, type: "reel", url: "https://picsum.photos/id/1125/600/800" },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(query.toLowerCase()) ||
      user.name.toLowerCase().includes(query.toLowerCase())
  );

  const toggleFollow = (id) => {
    setFollowing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "#fff",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "#000",
          padding: "15px",
          zIndex: 100,
        }}
      >
        <div
          style={{
            background: "#262626",
            borderRadius: "15px",
            padding: "12px 15px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          🔍

          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "white",
              fontSize: "16px",
            }}
          />
        </div>
      </div>

      {/* USER SEARCH RESULTS */}
      {query && (
        <div>
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 15px",
              }}
            >
              <img
                src={user.img}
                alt=""
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "50%",
                }}
              />

              <div
                style={{
                  flex: 1,
                  marginLeft: "12px",
                }}
              >
                <h4>{user.username}</h4>
                <small>{user.name}</small>
              </div>

              <button
                onClick={() =>
                  toggleFollow(user.id)
                }
                style={{
                  background: following[user.id]
                    ? "#333"
                    : "#0095f6",
                  border: "none",
                  color: "white",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                {following[user.id]
                  ? "Following"
                  : "Follow"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* EXPLORE PAGE */}
      {!query && (
        <>
          <div
            style={{
              padding: "15px",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            🔥 Trending Reels & Posts
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(3,1fr)",
              gap: "2px",
            }}
          >
            {explorePosts.map((post) => (
              <div
                key={post.id}
                style={{
                  position: "relative",
                  aspectRatio: "1/1",
                  overflow: "hidden",
                }}
              >
                <img
                  src={post.url}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                {post.type === "reel" && (
                  <div
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      fontSize: "18px",
                    }}
                  >
                    🎬
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Search;