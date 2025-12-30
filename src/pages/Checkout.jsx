// src/pages/Checkout.jsx
import React from "react";
import "../styles/Checkout.css";

const Checkout = () => {
  return (
    <div className="checkout-page container">
      <div className="checkout-card">
        <h1>Checkout 🧾</h1>

        <div className="checkout-steps">
          <div className="step active">1. Cart</div>
          <div className="step">2. Delivery</div>
          <div className="step">3. Payment</div>
        </div>

        <div className="checkout-form">
          <label>
            Full Name
            <input type="text" placeholder="Enter full name" />
          </label>

          <label>
            Delivery Address
            <input type="text" placeholder="Enter address" />
          </label>

          <label>
            Phone Number
            <input type="tel" placeholder="+251 9xx xxx xxx" />
          </label>

          <div className="checkout-total">
            <div>Total</div>
            <div className="total-amount">1,010 Birr</div>
          </div>

          <button className="pay-btn">Pay Now</button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
