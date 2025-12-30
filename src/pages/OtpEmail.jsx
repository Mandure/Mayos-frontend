// pages/OtpEmail.jsx
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/Login.css";

export default function OtpEmail() {
  const navigate = useNavigate();
  const { sendLoginOtp } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = async () => {
    if (!email) {
      setError("Please enter your email");
      return;
    }
    setError("");
    setLoading(true);

    try {
      await sendLoginOtp(email); // wait for backend confirmation

      // ✅ Store email and mode
      sessionStorage.setItem("otp_email", email);
      sessionStorage.setItem("otp_mode", "login");

      navigate("/otp-verify");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Enter your email</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {error && <p className="error-shake">{error}</p>}

      <button onClick={handleSendOtp} disabled={loading} className="email-btn">
        {loading ? "Sending OTP..." : "Send OTP"}
      </button>
    </div>
  );
}
