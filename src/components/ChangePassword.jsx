import React, { useState } from "react";
import { auth, updatePassword } from "../firebase";
import "../styles/Auth.css";

export default function ChangePassword() {
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const change = async () => {
    if (newPass !== confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      await updatePassword(auth.currentUser, newPass);
      alert("Password updated!");
      setNewPass("");
      setConfirm("");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h3>Change Password</h3>

        <input
          type="password"
          placeholder="New password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button onClick={change}>Update Password</button>
      </div>
    </div>
  );
}
