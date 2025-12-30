// MyProfile.jsx
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/api";
import { uploadAvatar } from "../api/api";
import {
  FaCamera,
  FaSave,
  FaEnvelope,
  FaTrash,
  FaSignOutAlt,
} from "react-icons/fa";
import AvatarCropModal from "../components/AvatarCropModal";
import "../styles/MyProfile.css";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/921/921071.png";

export default function MyProfile({ theme }) {
  const { user, updateUser, logout } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [newEmail, setNewEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [photo, setPhoto] = useState(user?.profilePic || "");
  const [cropSrc, setCropSrc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
  setPhoto(user?.profilePic || "");
}, [user?.profilePic]);


  if (!user) return null;

  /* ---------- LOCK SCROLL WHEN CROPPING ---------- */
  useEffect(() => {
    document.body.style.overflow = cropSrc ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [cropSrc]);

  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  /* ---------------- NAME ---------------- */
  const updateName = async () => {
    try {
      setLoading(true);
      const res = await api.post("/auth/update-name", { name });
     updateUser(res.data.user);
     showMessage("Name updated");
    } catch (err) {
      showMessage(err.response?.data?.message || "Failed", "error");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- EMAIL ---------------- */
  const requestEmailChange = async () => {
    if (!newEmail) return showMessage("Enter new email", "error");
    try {
      await api.post("/auth/request-email-change", { newEmail });
      showMessage("OTP sent");
    } catch (err) {
      showMessage(err.response?.data?.message || "Failed", "error");
    }
  };

  const confirmEmailChange = async () => {
    try {
      const res = await api.post("/auth/confirm-email-change", {
        newEmail,
        otp,
      });
      updateUser(res.data.user);
      setEmail(res.data.user.email);
      setNewEmail("");
      setOtp("");
      showMessage("Email updated");
    } catch (err) {
      showMessage(err.response?.data?.message || "Failed", "error");
    }
  };

   

  /* ---------------- PHOTO ---------------- */
  const handleSelectPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCropSrc(URL.createObjectURL(file));
  };

 const uploadCroppedPhoto = async (blob) => {
  try {
    const formData = new FormData();
    formData.append("avatar", blob);

    const response = await uploadAvatar(formData, setProgress);

    console.log("PROFILE PIC URL:", response.user.profilePic); // should now be a URL

    const updatedUser = response.user;

    setPhoto(updatedUser.profilePic);
    updateUser(updatedUser);  // updates context and localStorage

    setCropSrc(null);
    setProgress(0);
    showMessage("Profile photo updated");
  } catch (err) {
    setProgress(0);
    showMessage("Upload failed", "error");
  }
};


  const removePhoto = async () => {
  try {
    const res = await api.delete("/auth/delete-avatar");
    setPhoto("");
    updateUser(res.data.user);
    showMessage("Profile photo removed");
  } catch {
    showMessage("Failed", "error");
  }
};


  /* ---------------- DELETE ---------------- */
  const requestDelete = async () => {
    if (!window.confirm("Delete account in 7 days?")) return;
    try {
      await api.post("/auth/delete");
      showMessage("Delete scheduled");
    } catch {
      showMessage("Failed", "error");
    }
  };

  const cancelDelete = async () => {
    try {
      await api.post("/auth/cancel-delete");
      showMessage("Cancelled");
    } catch {
      showMessage("Failed", "error");
    }
  };

  return (
    <div className={`profile ${theme === "dark" ? "dark" : ""}`}>
      <h1 className="profile-title">My Profile</h1>

      {message.text && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      {/* AVATAR */}
      <div className="avatar-card">
        <div className="profile-avatar">
          <img src={`${photo}?t=${Date.now()}`} alt="avatar" />
          <label className="avatar-edit">
            <FaCamera />
            <input type="file" hidden accept="image/*" onChange={handleSelectPhoto} />
          </label>
        </div>

        {photo && (
          <button className="btn small danger" onClick={removePhoto}>
            <FaTrash /> Remove photo
          </button>
        )}
      </div>

      {/* Only show crop modal when cropping */}
{cropSrc && (
  <AvatarCropModal
    image={cropSrc}   // ✅ correct prop name
    onClose={() => setCropSrc(null)}   // rename to match AvatarCropModal
    onSave={uploadCroppedPhoto}
  />
)}


    
      {progress > 0 && (
  <div className="progress-bar">
    <div style={{ width: `${progress}%` }} />
  </div>
    )}


      {/* NAME */}
      <div className="card">
        <label>Name</label>
        <div className="row">
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <button className="btn small primary" onClick={updateName} disabled={loading}>
            <FaSave />
          </button>
        </div>
      </div>

      {/* EMAIL */}
      <div className="card">
        <label>Email</label>
        <p className="muted">{email}</p>

        <div className="row">
          <input
            placeholder="New email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
          <button className="btn small primary" onClick={requestEmailChange}>
            <FaEnvelope />
          </button>
        </div>

        <div className="row">
          <input
            placeholder="OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button className="btn small primary" onClick={confirmEmailChange}>
            Confirm
          </button>
        </div>
      </div>

      {/* DANGER */}
      <div className="danger-card">
        <h3>Danger Zone</h3>
        <button className="btn danger" onClick={requestDelete}>
          <FaTrash /> Request Delete
        </button>
        <button className="btn outline" onClick={cancelDelete}>
          Cancel Delete
        </button>
        <button className="btn outline" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}
