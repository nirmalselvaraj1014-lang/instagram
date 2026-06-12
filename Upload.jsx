import React, { useState } from "react";

function Upload() {
  const [files, setFiles] = useState([]);
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [tagPeople, setTagPeople] = useState("");
  const [sharing, setSharing] = useState(false);

  const handleFiles = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const sharePost = () => {
    if (files.length === 0) {
      alert("Select media first");
      return;
    }

    setSharing(true);

    setTimeout(() => {
      alert("Post Shared 🚀");

      setFiles([]);
      setCaption("");
      setLocation("");
      setTagPeople("");
      setSharing(false);
    }, 2000);
  };

  return (
    <div className="upload-page">
      <div className="upload-card">

        <div className="upload-header">
          <h2>Create New Post</h2>
        </div>

        <label className="upload-area">
          <div className="upload-icon">📸</div>
          <h3>Drag photos and videos here</h3>
          <p>or click to browse</p>

          <input
            type="file"
            multiple
            accept="image/*,video/*"
            hidden
            onChange={handleFiles}
          />
        </label>

        {files.length > 0 && (
          <div className="preview-grid">
            {files.map((file, index) => (
              <div
                key={index}
                className="preview-item"
              >
                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFile(index)
                  }
                >
                  ✕
                </button>

                {file.type.startsWith(
                  "video"
                ) ? (
                  <video
                    src={URL.createObjectURL(
                      file
                    )}
                    controls
                  />
                ) : (
                  <img
                    src={URL.createObjectURL(
                      file
                    )}
                    alt=""
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <textarea
          className="caption-box"
          placeholder="Write a caption..."
          value={caption}
          maxLength={2200}
          onChange={(e) =>
            setCaption(e.target.value)
          }
        />

        <div className="char-count">
          {caption.length}/2200
        </div>

        <input
          className="input-field"
          type="text"
          placeholder="📍 Add location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />

        <input
          className="input-field"
          type="text"
          placeholder="👥 Tag people"
          value={tagPeople}
          onChange={(e) =>
            setTagPeople(e.target.value)
          }
        />

        <div className="hashtags">
          {caption
            .split(" ")
            .filter((word) =>
              word.startsWith("#")
            )
            .map((tag, index) => (
              <span key={index}>
                {tag}
              </span>
            ))}
        </div>

        <button
          className="share-btn"
          onClick={sharePost}
          disabled={sharing}
        >
          {sharing
            ? "Sharing..."
            : "Share"}
        </button>
      </div>
    </div>
  );
}

export default Upload;