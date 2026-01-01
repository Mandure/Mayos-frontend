// src/pages/ForgotPassword.jsx
import { useState, useRef, useEffect } from "react";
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

const [rules, setRules] = useState({
  uppercase: false,
  lowercase: false,
  number: false,
  special: false,
  minLength: false,
});

useEffect(() => {
  setRules({
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    minLength: password.length >= 6,
  });
}, [password]);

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


/*----------------RESEND OTP-------------------- */
const resendOtp = async () => {
  try {
    setLoading(true);
    await axios.post(`${API}/password-reset/request`, { email });
    setError("");
  } catch (err) {
    setError("Failed to resend OTP");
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

  const validatePassword = (password) => {
  if (password.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
  if (!/[0-9]/.test(password)) return "Password must contain a number";
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password))
    return "Password must contain a special character";
  return "";
};


  /* ---------------- RESET PASSWORD ---------------- */
  const resetPassword = async () => {
  const code = otp.join("");
  const passwordError = validatePassword(password);
if (code.length !== 6) {
  setError("Enter a 6-digit OTP");
  triggerShake();
  return;
}

if (passwordError) {
  setError(passwordError);
  triggerShake();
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

const renderRule = (label, valid) => (
  <small className={valid ? "valid" : ""}>
    {valid ? "✔" : "✖"} {label}
  </small>
);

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
              onChange={(e) => {
  setPassword(e.target.value);
  setError("");
}}

            />

            
{password && (
  <div className="password-rules">
    {renderRule("At least 1 uppercase", rules.uppercase)}
    {renderRule("At least 1 lowercase", rules.lowercase)}
    {renderRule("At least 1 number", rules.number)}
    {renderRule("At least 1 special character (!@#$%^&*)", rules.special)}
    {renderRule("Minimum 6 characters", rules.minLength)}
  </div>
)}

            {error && <p className="error">{error}</p>}
            {success && <p className="success">Password updated ✓</p>}

            <button className="resend-link" onClick={resendOtp} disabled={loading}>
            Resend OTP
           </button>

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
