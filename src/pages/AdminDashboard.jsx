import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { getAllOrders } from "../api/api";
import { AuthContext } from "../context/AuthContext";

import "../styles/AdminDashboard.css";

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [usersCount, setUsersCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    if (user.role !== "admin") return alert("Access denied");

    getAllOrders()
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:5000/api/auth/count")
      .then((res) => setUsersCount(res.data.count))
      .catch(() => {});
  }, [user]);

  if (!user || user.role !== "admin") return <p>Access denied</p>;

  return (
  <div className="dashboard-container">
    <header className="dashboard-header">
      <h2>Admin Dashboard</h2>

      <button
        onClick={() => navigate("/admin/chat")}
        className="dashboard-btn-chat"
      >
        Go to Admin Chat
      </button>
    </header>

    <div className="dashboard-cards">
      <div
        className="dashboard-card"
        onClick={() => navigate("/admin/products")}
      >
        📦
        <span>Upload Products</span>
      </div>

      <div
        className="dashboard-card"
        onClick={() => navigate("/admin/chat")}
      >
        💬
        <span>Chat Customers</span>
      </div>

      <div className="dashboard-card">
        👤
        <span>{usersCount} Users</span>
      </div>
    </div>

    <table className="dashboard-table">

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
              <td onClick={() => navigate(`/admin/user/${o.user._id}`)}>
  {o.user.name}
</td>

              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
