//pages//Login.jsx
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { loginWithPassword, setAuthToken } from "../api/api";
import { FcGoogle } from "react-icons/fc";
import "../styles/Login.css";

export default function Login() {
  const navigate = useNavigate();
  const { loginWithGoogle, sendLoginOtp } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  const triggerShake = () => {
    formRef.current?.classList.add("shake");
    setTimeout(() => formRef.current?.classList.remove("shake"), 500);
  };

  /* ---------------- PASSWORD LOGIN ---------------- */
  const handlePasswordLogin = async () => {
    if (!email || !password) {
      setError("All fields are required");
      triggerShake();
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await loginWithPassword(email, password);
      const { token, user } = res.data;
      setAuthToken(token);
      localStorage.setItem("mayos_user", JSON.stringify(user));
      navigate("/products");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- GOOGLE LOGIN ---------------- */
  const handleGoogleLogin = async () => {
    setError("");
    try {
      setLoading(true);
      await loginWithGoogle();
      navigate("/products");
    } catch (err) {
      console.error(err);
      setError("Google login failed");
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- OTP LOGIN ---------------- */
  const handleOtpLogin = async () => {
    if (!email) {
      setError("Please enter your email first");
      triggerShake();
      return;
    }
    setError("");
    try {
      setLoading(true);
      await sendLoginOtp(email); // backend sends OTP
      navigate("/otp-verify", {
        state: { email, mode: "login" },
      });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send OTP");
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container" ref={formRef}>
      <h2>Login</h2>

      {/* GOOGLE LOGIN */}
      <button
        onClick={handleGoogleLogin}
        className="google-btn"
        disabled={loading}
      >
        <FcGoogle size={20} />
        Sign in with Google
      </button>

      <div className="divider">OR</div>

      {/* EMAIL */}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* PASSWORD */}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="error-shake">{error}</p>}

      <button
        onClick={handlePasswordLogin}
        className="login-btn"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <div className="divider">OR</div>

      {/* OTP LOGIN */}
      <button
  onClick={() => navigate("/otp-email")}
  className="email-btn"
  disabled={loading}
>
    Login with Email OTP
</button>


      <p className="small">
        Don’t have an account? <Link to="/register">Create account</Link>
      </p>

      <p className="small">
        <Link to="/forgot-password">Forgot password?</Link>
      </p>
    </div>
  );
}
