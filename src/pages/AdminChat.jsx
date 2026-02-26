// src/pages/AdminChat.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "../styles/AdminChat.css";

const socket = io("http://localhost:5000");

export default function AdminChat({ theme }) { // Pass theme prop if needed
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);

  const BACKEND_URL = "http://localhost:5000";

  const loadChats = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/chats`, { withCredentials: true });
      setChats(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadChats();

    socket.on("chat-update", (updatedChat) => {
      setChats(prev => prev.map(c => c._id === updatedChat._id ? updatedChat : c));
      if (activeChat?._id === updatedChat._id) setActiveChat(updatedChat);
    });

    socket.on("typing", (chatId) => {
      if (activeChat?._id === chatId) setTyping(true);
    });

    socket.on("stop-typing", (chatId) => {
      if (activeChat?._id === chatId) setTyping(false);
    });

    return () => {
      socket.off("chat-update");
      socket.off("typing");
      socket.off("stop-typing");
    };
  }, [activeChat]);

  const openChat = async (chat) => {
    setActiveChat(chat);
    try {
      await axios.put(`${BACKEND_URL}/api/chats/${chat._id}/read`, {}, { withCredentials: true });
      loadChats();
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async () => {
    if (!text || !activeChat) return;
    try {
      const res = await axios.post(`${BACKEND_URL}/api/chats/${activeChat._id}`, { text }, { withCredentials: true });
      setActiveChat(res.data);
      setChats(prev => prev.map(c => c._id === res.data._id ? res.data : c));
      setText("");
      socket.emit("chat", res.data._id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-chat-root">
      {/* Sidebar */}
      <div className="admin-chat-sidebar">
        {chats.map(c => (
          <div
            key={c._id}
            onClick={() => openChat(c)}
            className={`admin-chat-user ${activeChat?._id === c._id ? "active" : ""}`}
          >
            <div className="admin-chat-avatar">
              {c.profilePic ? <img src={c.profilePic} alt="avatar" /> : c.name.charAt(0)}
            </div>
            <div className="admin-chat-user-info">
              <b>{c.name}</b>
              <p>{c.messages.at(-1)?.text}</p>
            </div>
            {c.unreadCount > 0 && <span className="admin-chat-badge">{c.unreadCount}</span>}
          </div>
        ))}
      </div>

      {/* Chat Window */}
      {activeChat && (
        <div className="admin-chat-window">
          <div className="admin-chat-header">

  <div className="admin-chat-header-left">
    <div className="admin-chat-avatar">
      {activeChat.profilePic ? (
        <img src={activeChat.profilePic} alt="avatar" />
      ) : (
        activeChat.name.charAt(0)
      )}
    </div>

    <div className="admin-chat-info">
      <div className="admin-chat-name">{activeChat.name}</div>
      <div className="admin-chat-email">{activeChat.email}</div>
    </div>
  </div>

</div>

          <div className="admin-chat-body">
            {activeChat.messages.map((m, i) => (
              <div key={i} className={`admin-chat-msg ${m.sender}`}>
                <div className="admin-chat-msg-text">{m.text}</div>
                <div className="admin-chat-msg-meta">
                  <span>{new Date(m.createdAt).toLocaleTimeString([], { hour:"2-digit", minute:"2-digit" })}</span>
                  {m.sender === "admin" && <span className="admin-chat-seen">✓✓</span>}
                </div>
              </div>
            ))}

            {typing && (
              <div className="admin-chat-typing">
                <span></span><span></span><span></span>
              </div>
            )}
          </div>

          <div className="admin-chat-input">
            <input
              value={text}
              onChange={e => {
                setText(e.target.value);
                if (activeChat) {
                  axios.post(`${BACKEND_URL}/api/chats/${activeChat._id}/typing`);
                  clearTimeout(window.adminTypingTimer);
                  window.adminTypingTimer = setTimeout(() => {
                    axios.post(`${BACKEND_URL}/api/chats/${activeChat._id}/stop-typing`);
                  }, 600);
                }
              }}
              placeholder="Type message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
