// src/context/AuthContext.jsx
import { SpeedInsights } from "@vercel/speed-insights/next"
import { createContext, useState, useEffect } from "react";
import API, { setAuthToken } from "../api/api";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";

export const AuthContext = createContext();


export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("mayos_user");
      if (!saved || saved === "undefined") return null;
      return JSON.parse(saved);
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);



  /* ================= TOKEN HANDLER ================= */
  const setAuthToken = (token) => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  };

  /* ================= RESTORE TOKEN ON REFRESH ================= */
  useEffect(() => {
    const token = localStorage.getItem("mayos_token");
    if (token) {
      setAuthToken(token);
    }
  }, []);

/* ================= RESEND REGISTER OTP ================= */
const resendRegisterOtp = async (email) => {
  return axios.post(`${API}/register/resend-otp`, { email });
};

  /* ================= GOOGLE LOGIN ================= */
  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();

      const res = await axios.post(`${API}/google`, { idToken });

      localStorage.setItem("mayos_token", res.data.token);
      localStorage.setItem("mayos_user", JSON.stringify(res.data.user));

      setAuthToken(res.data.token);
      setUser(res.data.user);

      return res.data;
    } finally {
      setLoading(false);
    }
  };

  /* ================= REGISTER ================= */
  const registerWithEmail = async (name, email, password) => {
    const res = await axios.post(`${API}/register`, { name, email, password });

    sessionStorage.setItem("otp_email", email);
    sessionStorage.setItem("otp_mode", "register");

    return res.data;
  };

  /* ================= VERIFY REGISTER OTP ================= */
  const verifyRegisterOtp = async (email, otp) => {
    const res = await axios.post(`${API}/register/verify-otp`, { email, otp });

    localStorage.setItem("mayos_token", res.data.token);
    localStorage.setItem("mayos_user", JSON.stringify(res.data.user));

    setAuthToken(res.data.token);
    setUser(res.data.user);

    sessionStorage.removeItem("otp_email");
    sessionStorage.removeItem("otp_mode");

    return res.data;
  };

  /* ================= LOGIN WITH EMAIL OTP ================= */
const sendLoginOtp = async (email) => {
  return axios.post(`${API}/send-otp`, {
    email,
    mode: "login", // 🔹 add this
  });
};

  const verifyLoginOtp = async (email, otp) => {
    const res = await axios.post(`${API}/verify-otp`, { email, otp });

    localStorage.setItem("mayos_token", res.data.token);
    localStorage.setItem("mayos_user", JSON.stringify(res.data.user));

    setAuthToken(res.data.token);
    setUser(res.data.user);

    sessionStorage.removeItem("otp_email");
    sessionStorage.removeItem("otp_mode");

    return res.data;
  };

  /* ================= SYNC USER ================= */
  const updateUser = (newUser) => {
  setUser(newUser);
  localStorage.setItem("mayos_user", JSON.stringify(newUser));
};

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.removeItem("mayos_token");
    localStorage.removeItem("mayos_user");
    setAuthToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
  value={{
    user,
    setUser,        // ✅ REQUIRED
    updateUser,     // ✅ BETTER (recommended)
    loading,
    loginWithGoogle,
    resendRegisterOtp,
    registerWithEmail,
    verifyRegisterOtp,
    sendLoginOtp,
    verifyLoginOtp,
    logout,
  }}
>
      {children}
    </AuthContext.Provider>
  );
}
