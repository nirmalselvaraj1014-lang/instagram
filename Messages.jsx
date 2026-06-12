import React, { useState, useRef, useEffect } from "react";

function Messages() {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Shelby",
      online: true,
      unread: 2,
      img: "https://i.pravatar.cc/150?img=59",
      messages: [
        {
          text: "Hey machi 🔥",
          sender: "other",
          time: "10:30 AM",
        },
      ],
    },
    {
      id: 2,
      name: "Steeve",
      online: false,
      unread: 1,
      img: "https://i.pravatar.cc/150?img=60",
      messages: [
        {
          text: "Enna panra da?",
          sender: "other",
          time: "09:45 AM",
        },
      ],
    },
    {
      id: 3,
      name: "Thiru",
      online: true,
      unread: 0,
      img: "https://i.pravatar.cc/150?img=61",
      messages: [
        {
          text: "Good Morning ☀️",
          sender: "other",
          time: "08:15 AM",
        },
      ],
    },
    {
      id: 4,
      name: "Neymar jr",
      online: true,
      unread:1,
      img: "https://img.olympics.com/images/image/private/t_s_16_9_g_auto/t_s_w1460/f_auto/primary/wxuuaijytcodsfmpcc42",
      messages:[
        {
          text: "Hey bro",
          sender: "other",
          time:"09:12 PM",
        },
      ],

    },
     {
      id: 5,
      name: "volley boys",
      online: true,
      unread:7,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ABiADrglS_3E6Pi4FxSzwQq8qaCLg7LMmDj0EqTcVA&s=10",
      messages:[
        {
          text: "Bro come to ground now",
          sender: "other",
          time: "05.30 AM",
        },
      ],

    },
  ]);

  const [selectedChatId, setSelectedChatId] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [typing, setTyping] = useState(false);

  const bottomRef = useRef(null);

  const selectedChat = chats.find(
    (c) => c.id === selectedChatId
  );

  const filteredChats = chats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chats, selectedChatId]);

  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const sendMessage = () => {
    if (!message.trim() || !selectedChat) return;

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                {
                  text: message,
                  sender: "me",
                  time: getTime(),
                },
              ],
            }
          : chat
      )
    );

    setMessage("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === selectedChatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    text: "🔥 Nice da machi!",
                    sender: "other",
                    time: getTime(),
                  },
                ],
              }
            : chat
        )
      );
    }, 1500);
  };

  // CHAT PAGE
  if (selectedChat) {
    return (
      <div
        style={{
          height: "100vh",
          background: "#000",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            height: "65px",
            borderBottom: "1px solid #262626",
            display: "flex",
            alignItems: "center",
            padding: "0 15px",
            gap: "10px",
          }}
        >
          <button
            onClick={() =>
              setSelectedChatId(null)
            }
            style={{
              background: "none",
              border: "none",
              color: "white",
              fontSize: "22px",
              cursor: "pointer",
            }}
          >
            ←
          </button>

          <img
            src={selectedChat.img}
            alt=""
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
            }}
          />

          <div>
            <h4>{selectedChat.name}</h4>
            <small>
              {selectedChat.online
                ? "Active now"
                : "Offline"}
            </small>
          </div>

          <div
            style={{
              marginLeft: "auto",
              fontSize: "22px",
            }}
          >
            📞 🎥 ℹ️
          </div>
        </div>

        {/* MESSAGES */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "15px",
          }}
        >
          {selectedChat.messages.map(
            (msg, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.sender === "me"
                      ? "flex-end"
                      : "flex-start",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    background:
                      msg.sender === "me"
                        ? "#0095f6"
                        : "#262626",
                    padding: "10px 15px",
                    borderRadius: "18px",
                    maxWidth: "70%",
                  }}
                >
                  <div>{msg.text}</div>

                  <small
                    style={{
                      opacity: 0.7,
                    }}
                  >
                    {msg.time}
                  </small>
                </div>
              </div>
            )
          )}

          {typing && (
            <div
              style={{
                color: "#aaa",
                marginTop: "10px",
              }}
            >
              Typing...
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        {/* INSTAGRAM INPUT BAR */}
        <div
          style={{
            padding: "12px",
            borderTop:
              "1px solid #262626",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <button
            style={iconBtn}
          >
            📷
          </button>

          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              background: "#262626",
              borderRadius: "30px",
              height: "46px",
              padding: "0 12px",
            }}
          >
            <input
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                e.key === "Enter" &&
                sendMessage()
              }
              placeholder="Message..."
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                background:
                  "transparent",
                color: "white",
                fontSize: "15px",
              }}
            />

            <button
              style={iconBtn}
              onClick={() =>
                setMessage(
                  message + " 😊"
                )
              }
            >
              😊
            </button>
          </div>

          <button style={iconBtn}>
            🖼️
          </button>

          <button style={iconBtn}>
            🎤
          </button>

          <button
            onClick={sendMessage}
            style={{
              background:
                "#0095f6",
              border: "none",
              color: "white",
              padding:
                "9px 16px",
              borderRadius:
                "20px",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </div>
      </div>
    );
  }

  // CHAT LIST
  return (
    <div
      style={{
        background: "#000",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <div
        style={{
          padding: "20px",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Messages
      </div>

      <div
        style={{
          padding: "0 15px 15px",
        }}
      >
        <input
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          placeholder="Search"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "none",
            background: "#262626",
            color: "white",
          }}
        />
      </div>

      {filteredChats.map((chat) => (
        <div
          key={chat.id}
          onClick={() =>
            setSelectedChatId(
              chat.id
            )
          }
          style={{
            display: "flex",
            alignItems: "center",
            padding: "15px",
            cursor: "pointer",
          }}
        >
          <img
            src={chat.img}
            alt=""
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "50%",
            }}
          />

          <div
            style={{
              marginLeft: "12px",
              flex: 1,
            }}
          >
            <h4>{chat.name}</h4>
            <small>
              {
                chat.messages[
                  chat.messages.length -
                    1
                ]?.text
              }
            </small>
          </div>

          {chat.unread > 0 && (
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius:
                  "50%",
                background:
                  "#0095f6",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                fontSize: "12px",
              }}
            >
              {chat.unread}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const iconBtn = {
  background: "none",
  border: "none",
  color: "white",
  fontSize: "20px",
  cursor: "pointer",
};

export default Messages;