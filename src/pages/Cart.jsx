// src/pages/Cart.jsx
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css"; // ✅ NEW CSS FILE

export default function Cart() {
  const { cart, removeFromCart, clearCart, total } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!cart.length) return;
    await createOrder({ items: cart, total });
    alert("Order placed!");
    clearCart();
    navigate("/products");
  };

  return (
    <div className="cart-container">
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Cart is empty 😢</p>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map((item) => (
              <div key={item._id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Price: {item.price} ETB</p>
                  <p>Quantity: {item.qty}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: {total} ETB</h3>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout 🛒
            </button>
            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
