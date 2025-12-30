// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import "../styles/Profile.css";

export default function Profile() {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("auth");
    if (raw) setAuth(JSON.parse(raw));
    const onAuth = () => {
      const r = localStorage.getItem("auth");
      setAuth(r ? JSON.parse(r) : null);
    };
    window.addEventListener("auth-changed", onAuth);
    return () => window.removeEventListener("auth-changed", onAuth);
  }, []);

  if (!auth) {
    return <div className="container" style={{ padding: 40 }}><p>Please login first.</p></div>;
  }

  const { user } = auth;

  return (
    <div className="profile-page container">
      <div className="profile-card">
        <img className="profile-avatar" src={user.avatar} alt={user.name} />
        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-email">{user.email}</p>
        <div style={{ marginTop: 12 }}>
          <button className="btn-primary">Edit Profile</button>
          <button className="btn-ghost" onClick={() => {
            localStorage.removeItem("auth");
            window.dispatchEvent(new Event("auth-changed"));
            window.location.href = "/login";
          }}>Logout</button>
        </div>
      </div>
    </div>
  );
}
