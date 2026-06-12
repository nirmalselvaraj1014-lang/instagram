// import React, { useState } from "react";

// function Reels() {
//   const [reels, setReels] = useState([]);
//   const [file, setFile] = useState(null);

//   const addReel = () => {
//     if (!file) return;

//     const newReel = {
//       id: Date.now(),
//       url: URL.createObjectURL(file),
//     };

//     setReels([newReel, ...reels]);
//     setFile(null);
//   };

//   return (
//     <div className="reels-page">

//       {/* TOP UPLOAD BAR */}
//       <div className="reels-upload">
//         <input
//           type="file"
//           accept="video/*"
//           onChange={(e) => setFile(e.target.files[0])}
//         />
//         <button onClick={addReel}>Upload Reel</button>
//       </div>

//       {/* REELS FEED */}
//       <div className="reels-feed">
//         {reels.length === 0 ? (
//           <p className="no-reels">No reels yet 🎬</p>
//         ) : (
//           reels.map((r) => (
//             <div className="reel-card" key={r.id}>
//               <video src={r.url} controls className="reel-video" />
//             </div>
//           ))
//         )}
//       </div>

//     </div>
//   );
// }

// export default Reels;
import React, { useState, useRef, useEffect } from "react";

function Reels() {
  const reelRefs = useRef([]);

  const [reels, setReels] = useState([
    {
      id: 1,
      username: "shelby",
      profile: "https://i.pravatar.cc/150?img=59",
      caption: "Nature vibes 🌴",
      music: "Relax Beat 🎵",
      likes: 1234,
      comments: 54,
      shares: 12,
      liked: false,
      saved: false,
      following: false,
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      id: 2,
      username: "thiru",
      profile: "https://i.pravatar.cc/150?img=61",
      caption: "Morning workout 💪",
      music: "Gym Mix 🔥",
      likes: 2230,
      comments: 102,
      shares: 34,
      liked: false,
      saved: false,
      following: true,
      url: "https://www.w3schools.com/html/movie.mp4",
    },
  ]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            video.play();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.8 }
    );

    reelRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  const toggleLike = (id) => {
    setReels(
      reels.map((reel) =>
        reel.id === id
          ? {
              ...reel,
              liked: !reel.liked,
              likes: reel.liked
                ? reel.likes - 1
                : reel.likes + 1,
            }
          : reel
      )
    );
  };

  const toggleSave = (id) => {
    setReels(
      reels.map((reel) =>
        reel.id === id
          ? { ...reel, saved: !reel.saved }
          : reel
      )
    );
  };

  const toggleFollow = (id) => {
    setReels(
      reels.map((reel) =>
        reel.id === id
          ? {
              ...reel,
              following: !reel.following,
            }
          : reel
      )
    );
  };

  return (
    <div className="reels-container">
      {reels.map((reel, index) => (
        <div className="reel" key={reel.id}>
          <video
            ref={(el) => (reelRefs.current[index] = el)}
            src={reel.url}
            className="reel-video"
            loop
            muted
            playsInline
          />

          {/* Top User */}
          <div className="reel-user">
            <div className="user-left">
              <img
                src={reel.profile}
                alt=""
              />

              <span>{reel.username}</span>

              <button
                onClick={() =>
                  toggleFollow(reel.id)
                }
              >
                {reel.following
                  ? "Following"
                  : "Follow"}
              </button>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="reel-info">
            <h4>@{reel.username}</h4>
            <p>{reel.caption}</p>
            <small>🎵 {reel.music}</small>
          </div>

          {/* Right Actions */}
          <div className="reel-actions">
            <div
              onClick={() =>
                toggleLike(reel.id)
              }
            >
              <h2>
                {reel.liked
                  ? "❤️"
                  : "🤍"}
              </h2>
              <span>{reel.likes}</span>
            </div>

            <div>
              <h2>💬</h2>
              <span>{reel.comments}</span>
            </div>

            <div>
              <h2>📤</h2>
              <span>{reel.shares}</span>
            </div>

            <div
              onClick={() =>
                toggleSave(reel.id)
              }
            >
              <h2>
                {reel.saved
                  ? "🔖"
                  : "📑"}
              </h2>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Reels;