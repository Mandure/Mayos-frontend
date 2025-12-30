import React, { useEffect, useState } from "react";
import { getMyOrders } from "../api/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getMyOrders().then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="container">
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((o) => (
        <div key={o._id} className="order-card">
          <h4>{o.productName}</h4>
          <p>Price: {o.price}</p>
          <p>Status: {o.status}</p>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
