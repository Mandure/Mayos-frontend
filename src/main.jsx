// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import AuthProviderWrapper from "./context/AuthContext.jsx";
import CartProvider from "./context/CartContext.jsx"; // ✅ import default export
import "./styles/main.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProviderWrapper>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProviderWrapper>
    </BrowserRouter>
  </React.StrictMode>
);
