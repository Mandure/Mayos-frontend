//pages/AdminDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import { getAllOrders } from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    // Only admin access
    if (user.role !== "admin") return alert("Access denied");

    getAllOrders()
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  if (!user || user.role !== "admin") return <p>Access denied</p>;

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o.user.name}</td>
              <td>{o.user.email}</td>
              <td>{o.items.map((i) => i.name).join(", ")}</td>
              <td>${o.total}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
