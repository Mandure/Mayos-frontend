//App.js
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminProducts from "./pages/AdminProducts";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import OtpVerify from "./pages/OtpVerify";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import AdminDashboard from "./pages/AdminDashboard";
import MyProfile from "./pages/MyProfile";
import MyOrders from "./pages/MyOrders";
import OtpEmail from "./pages/OtpEmail";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminChat from "./pages/AdminChat";
import UserChat from "./pages/UserChat";
import "./styles/main.css";
import "./styles/Navbar.css";
import "./styles/Footer.css";
import "./styles/Auth.css";


import axios from "axios";
axios.defaults.withCredentials = true;


export default function App() {
  const location = useLocation();

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // AUTH PAGES
  const authPages = [
    "/login",
    "/register",
    "/forgot-password",
    "/otp-verify",
    "/otp-email",
  ];
  const isAuthPage = authPages.includes(location.pathname);

  return (
    <div className="app-container">
      {/* SHOW NAVBAR EVERYWHERE for theme */}
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="main-content">
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />

          {/* AUTH */}
          <Route path="/login" element={<Login theme={theme} setTheme={setTheme} />} />
          <Route path="/register" element={<Register theme={theme} setTheme={setTheme} />} />
          <Route path="/forgot-password" element={<ForgotPassword theme={theme} setTheme={setTheme} />} />
          <Route path="/otp-verify" element={<OtpVerify theme={theme} setTheme={setTheme} />} />
          <Route path="/otp-email" element={<OtpEmail theme={theme} setTheme={setTheme} />} />

          {/* USER */}
          <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
          <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/chat" element={<UserChat />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADMIN */}
          <Route path="/admin/chat" element={<AdminChat />} />
          <Route
  path="/admin/products"
  element={
    <ProtectedRoute adminOnly>
      <AdminProducts />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute adminOnly>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

        </Routes>
      </main>

      {/* HIDE FOOTER ON AUTH PAGES */}
      {!isAuthPage && <Footer />}
    </div>
  );
}
