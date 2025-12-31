// src/pages/OtpVerify.jsx
import { useEffect, useRef, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/Auth.css";

const OTP_DURATION = 60;
const MAX_RESEND = 5;

export default function OtpVerify({ darkMode }) {
  const { verifyRegisterOtp, verifyLoginOtp, sendLoginOtp , resendRegisterOtp,} = useContext(AuthContext);
  const navigate = useNavigate();

  const email = sessionStorage.getItem("otp_email");
  const mode = sessionStorage.getItem("otp_mode") || "login";

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [timer, setTimer] = useState(OTP_DURATION);
  const [resendCount, setResendCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [expiry, setExpiry] = useState(Date.now() + OTP_DURATION * 1000);
  const [resending, setResending] = useState(false);

  const inputsRef = useRef([]);

  useEffect(() => {
    if (!email) navigate("/login");
  }, [email, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.floor((expiry - Date.now()) / 1000));
      setTimer(remaining);
    }, 1000);
    return () => clearInterval(interval);
  }, [expiry]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) inputsRef.current[index + 1]?.focus();
    if (next.join("").length === 6 && !next.includes("")) handleVerify(next.join(""));
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pasted)) return;
    const next = pasted.split("");
    setOtp(next);
    handleVerify(next.join(""));
  };

  const handleVerify = async (code) => {
    if (code.length !== 6) return;

    setLoading(true);
    setError("");
    try {
      if (mode === "register") await verifyRegisterOtp(email, code);
      else await verifyLoginOtp(email, code);

      setSuccess(true);

      setTimeout(() => {
        sessionStorage.removeItem("otp_email");
        sessionStorage.removeItem("otp_mode");
        navigate("/products");
      }, 1200);
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid OTP");
      inputsRef.current.forEach((input) => {
        input?.classList.add("shake");
        setTimeout(() => input?.classList.remove("shake"), 500);
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
  if (resendCount >= MAX_RESEND || resending) return;

  setResending(true);
  setError("");
  setResendCount((p) => p + 1);

  setOtp(Array(6).fill(""));
  setExpiry(Date.now() + OTP_DURATION * 1000);
  setTimer(OTP_DURATION);

  try {
    if (mode === "register") {
      await resendRegisterOtp(email); // ✅ CORRECT
    } else {
      await sendLoginOtp(email);
    }
  } catch {
    setError("Failed to resend OTP");
  } finally {
    setResending(false);
  }
};

  const maskedEmail = email?.replace(/(.{2}).+(@.+)/, "$1****$2");

  return (
    <div className={`auth-page ${darkMode ? "dark" : ""}`}>
      <div className={`auth-card ${success ? "success" : ""}`}>
        <h2>Enter verification code</h2>
        <p>
          We sent a 6-digit code to <strong>{maskedEmail}</strong>
        </p>

        <div className="otp-inputs" onPaste={handlePaste}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={error ? "error" : ""}
              disabled={success}
            />
          ))}
        </div>

        {error && <div className="error">{error}</div>}
        {success && (
    < div className="otp-success">
    <span className="checkmark">✓</span>
    <p>Verification successful</p>
  </div>
     )}

        <button onClick={() => handleVerify(otp.join(""))} className="primary-btn" disabled={loading || success}>
          {loading ? "Verifying..." : "Verify"}
        </button>

        <div className="resend">
  {timer > 0 ? (
    <span>Resend code in {timer}s</span>
  ) : (
    <button
      className="resend-link"
      onClick={handleResend}
      disabled={resending}
    >
      {resending ? "Sending..." : "Resend OTP"}
    </button>
  )}
</div>


      </div>
    </div>
  );
}
