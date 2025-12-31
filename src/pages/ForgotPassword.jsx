// src/pages/ForgotPassword.jsx
import { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [password, setPassword] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);
  
  const inputsRef = useRef([]);
  const API = "https://mayos-backend.onrender.com/api/auth";

const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length !== 6) return "Password must be exactly 6 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
  if (!/[0-9]/.test(password)) return "Password must contain a number";
  if (!/[!@#$%^&*]/.test(password)) return "Password must contain a special character (!@#$%^&*)";
  return null;
};


  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  /* ---------------- SEND OTP ---------------- */
  const sendOtp = async () => {
  if (!email) return setError("Enter your email");

  try {
    setLoading(true);
    await axios.post(`${API}/password-reset/request`, { email });
    setStep(2);
    setError("");
  } catch (err) {
    setError(err?.response?.data?.message || "Failed to send OTP");
  } finally {
    setLoading(false);
  }
};

  /* ---------------- OTP CHANGE ---------------- */
  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const copy = [...otp];
    copy[index] = value;
    setOtp(copy);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  /* ---------------- OTP PASTE ---------------- */
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pasted) return;

    const copy = [...otp];
    pasted.split("").forEach((digit, i) => {
      copy[i] = digit;
    });

    setOtp(copy);

    const nextIndex = Math.min(pasted.length, 5);
    inputsRef.current[nextIndex]?.focus();
  };

  /* ---------------- RESET PASSWORD ---------------- */
  const resetPassword = async () => {
  const code = otp.join("");
  const passwordError = validatePassword(password);
if (code.length !== 6) {
  setError("Enter a 6-digit OTP");
  return;
}
if (passwordError) {
  setError(passwordError);
  return;
}

  try {
    setLoading(true);
    await axios.post(`${API}/password-reset/confirm`, {
      email,
      otp: code,
      newPassword: password,
    });

    setSuccess(true);
    setTimeout(() => navigate("/login"), 1500);
  } catch (err) {
    setError(err?.response?.data?.message || "OTP expired");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="auth-page">
      <div className={`auth-card ${shake ? "shake" : ""}`}>
        {step === 1 && (
          <>
            <h2>Reset Password</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button className="primary-btn" onClick={sendOtp} disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h2>Enter OTP</h2>

            <div className="otp-inputs">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target.value, i)}
                  onPaste={handleOtpPaste}
                />
              ))}
            </div>

            <input
              type="password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="error">{error}</p>}
            {success && <p className="success">Password updated ✓</p>}

            <button
              className="primary-btn"
              onClick={resetPassword}
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
