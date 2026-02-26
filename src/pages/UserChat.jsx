// src/pages/UserChat.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "../styles/UserChat.css"; // Separate CSS

const socket = io("http://localhost:5000");

export default function UserChat() {
  const [chat, setChat] = useState(null);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);

  const BACKEND_URL = "http://localhost:5000";

  const loadChat = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/chats/user`, {
        withCredentials: true,
      });
      setChat(res.data);
    } catch (err) {
      console.error("Failed to load chat:", err);
    }
  };

  useEffect(() => {
    loadChat();

    socket.on("chat-update", (updatedChat) => {
      if (chat?._id === updatedChat._id) setChat(updatedChat);
    });

    socket.on("typing", (chatId) => {
      if (chat?._id === chatId) setTyping(true);
    });

    socket.on("stop-typing", (chatId) => {
      if (chat?._id === chatId) setTyping(false);
    });

    return () => {
      socket.off("chat-update");
      socket.off("typing");
      socket.off("stop-typing");
    };
  }, [chat?._id]);

  const sendMessage = async () => {
    if (!text || !chat) return;

    try {
      const res = await axios.post(
        `${BACKEND_URL}/api/chats/user`,
        { text },
        { withCredentials: true }
      );

      setChat(res.data);
      socket.emit("chat", res.data._id);
      setText("");
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };

  if (!chat) return null;

  return (
    <div className="user-chat-window full">
      <div className="user-chat-header">
        <div className="user-avatar">
          {chat.profilePic ? <img src={chat.profilePic} alt="avatar" /> : chat.name.charAt(0)}
        </div>
        <div className="user-chat-info">
          <div className="user-chat-name">{chat.name}</div>
          <div className="user-chat-email">{chat.email}</div>
        </div>
      </div>

      <div className="user-chat-body">
        {chat.messages.map((m, i) => (
          <div key={i} className={`user-msg ${m.sender}`}>
            <div className="user-msg-text">{m.text}</div>
            <div className="user-msg-meta">
              <span>
                {new Date(m.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
              {m.sender === "user" && m.read && <span className="user-seen">✓✓</span>}
            </div>
          </div>
        ))}

        {typing && (
          <div className="user-typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>

      <div className="user-chat-input">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);

            if (chat) {
              axios.post(`${BACKEND_URL}/api/chats/${chat._id}/typing`);
              clearTimeout(window.typingTimer);

              window.typingTimer = setTimeout(() => {
                axios.post(`${BACKEND_URL}/api/chats/${chat._id}/stop-typing`);
              }, 600);
            }
          }}
          placeholder="Type message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
