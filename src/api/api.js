// src/api/api.js
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});


// ⚠️ NOTE: Axios interceptor returns res.data directly

/*==================localStorage=============== */
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("mayos_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ================= TOKEN ================= */
export const setAuthToken = (token) => {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("mayos_token", token);
  } else {
    delete API.defaults.headers.common["Authorization"];
    localStorage.removeItem("mayos_token");
  }
};

/* ================= AUTH ================= */
export const registerUser = (data) =>
  API.post("/auth/register", data);

export const sendEmailOtp = (email) =>
  API.post("/auth/send-otp", { email, mode: "register" });

export const verifyRegisterOtp = (email, otp) =>
  API.post("/auth/register/verify-otp", { email, otp });

export const loginWithPassword = (email, password) =>
  API.post("/auth/login", { email, password });

export const verifyEmailOtp = (email, otp) =>
  API.post("/auth/verify-otp", { email, otp });

export const googleLogin = (payload) =>
  API.post("/auth/google", payload);


/* ================= UPLOAD AVATER ================= */
export const uploadAvatar = (formData, onProgress) => {
  return API.post("/auth/upload-avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => {
      if (!e.total) return;
      onProgress(Math.round((e.loaded * 100) / e.total));
    },
  }).then(res => res.data);   // ✅ ADD THIS LINE
};

  /* ================= DELETE AVATAR ================= */
     export const deleteAvatar = () =>
       API.delete("/auth/delete-avatar");

/* ================= PRODUCTS ================= */
export const getProducts = () =>
  API.get("/products").then(res => res.data); // now correct

export const getProductById = (id) =>
  API.get(`/products/${id}`).then(res => res.data);

// ADMIN PRODUCTS

export const getAdminProducts = () =>
  API.get("/products/admin").then((res) => res.data);

export const createProduct = (data) =>
  API.post("/products", data);               // ✅ FIXED

export const updateProduct = (id, data) =>
  API.patch(`/products/${id}`, data);         // ✅ FIXED

export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);              // ✅ FIXED

/* ================= ORDERS ================= */
export const createOrder = (data) =>
  API.post("/orders", data);

export const getMyOrders = () =>
  API.get("/orders/my");

export const getAllOrders = () =>
  API.get("/orders");

export default API;
