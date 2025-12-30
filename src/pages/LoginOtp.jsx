import { useState, useContext } from "react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function LoginOtp() {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    setLoading(true);
    try {
      await api.post("/auth/send-otp", { email });
      setOtpSent(true);
      alert("OTP sent!");
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong");
    }
    setLoading(false);
  };

  const verifyOtp = async () => {
    setLoading(true);
    try {
      await api.post("/auth/verify-otp", { email, otp });

      // Extract name from email
      const nameFromEmail = email.split("@")[0];

      const userData = {
        email,
        name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
      };

      login(userData);

      alert("Logged in successfully!");
      window.location.href = "/profile";
    } catch (err) {
      alert(err.response?.data?.error || "Invalid OTP");
    }
    setLoading(false);
  };

  return (
    <div className="login-otp">
      <h2>Login With Email OTP</h2>

      {!otpSent && (
        <>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button disabled={loading} onClick={sendOtp}>
            Send OTP
          </button>
        </>
      )}

      {otpSent && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button disabled={loading} onClick={verifyOtp}>
            Verify OTP
          </button>
        </>
      )}
    </div>
  );
}
