// src/pages/Register.jsx
import { useState, useContext, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

export default function Register({ darkMode }) {
  const { registerWithEmail } = useContext(AuthContext);
  const navigate = useNavigate();
  const formRef = useRef(null); // ✅ for shake animation

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError(""); // reset error

  // ---------------- VALIDATION ----------------
  if (password !== confirm) {
    setError("Passwords do not match");
    triggerShake();
    return;
  }

  if (!Object.values(rules).every(Boolean)) {
    setError("Password does not meet all requirements");
    triggerShake();
    return;
  }

  setLoading(true);

  try {
    // ---------------- SEND TO BACKEND ----------------
    const res = await fetch("https://mayos-backend.onrender.com/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    console.log("Backend response:", data); // <-- check response

    // ---------------- HANDLE BACKEND ERRORS ----------------
    if (!res.ok) {
      setError(data.message || "Registration failed");
      triggerShake();
      return;
    }

    // ---------------- SUCCESS ----------------
    navigate("/otp-verify");

  } catch (err) {
    console.error("Registration error:", err);
    setError("Registration failed");
    triggerShake();
  } finally {
    setLoading(false);
  }
};

  const triggerShake = () => {
    if (!formRef.current) return;
    formRef.current.classList.add("shake");
    setTimeout(() => formRef.current.classList.remove("shake"), 500);
  };

  const renderRule = (label, valid) => (
    <small className={valid ? "valid" : ""}>
      {valid ? "✔" : "✖"} {label}
    </small>
  );

  return (
    <div className={`auth-page ${darkMode ? "dark" : ""}`}>
      <form className="auth-card" onSubmit={handleSubmit} ref={formRef}>
        <h2>Create Account</h2>
      {error && <div className="error">{error}</div>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />

        <div className="password-rules">
          {renderRule("At least 1 uppercase", rules.uppercase)}
          {renderRule("At least 1 lowercase", rules.lowercase)}
          {renderRule("At least 1 number", rules.number)}
          {renderRule("At least 1 special character", rules.special)}
          {renderRule("Minimum 6 characters", rules.minLength)}
        </div>



        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
