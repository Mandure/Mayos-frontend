// src/pages/Admin.jsx
import React, { useState } from "react";
import "../styles/Admin.css";

const MiniBar = ({ value, color = "#7c3aed" }) => {
  const height = Math.max(10, Math.min(120, value));
  return (
    <div className="mini-bar" style={{ height: `${height}px`, background: color }} />
  );
};

const Admin = () => {
  const [view, setView] = useState("dashboard");

  // demo data
  const stats = { sales: [40, 80, 60, 100, 90], orders: 12, products: 28, revenue: 12000 };
  const orders = [
    { id: "A001", user: "Selam", total: 780, status: "Pending" },
    { id: "A002", user: "Nahom", total: 450, status: "Delivered" },
  ];

  const products = [
    { id: 1, name: "Kids Jacket", price: 450 },
    { id: 2, name: "Baby Shoes", price: 280 },
  ];

  return (
    <div className="admin-wrap container">
      <aside className="admin-side">
        <h3>Admin</h3>
        <nav>
          <button className={view==="dashboard"?"active":""} onClick={()=>setView("dashboard")}>Dashboard</button>
          <button className={view==="orders"?"active":""} onClick={()=>setView("orders")}>Orders</button>
          <button className={view==="products"?"active":""} onClick={()=>setView("products")}>Products</button>
          <button className={view==="add"?"active":""} onClick={()=>setView("add")}>Add Product</button>
        </nav>
      </aside>

      <main className="admin-main">
        {view==="dashboard" && (
          <section>
            <h2>Overview</h2>
            <div className="stat-grid">
              <div className="stat-card">
                <h4>Orders</h4><p>{stats.orders}</p>
              </div>
              <div className="stat-card">
                <h4>Products</h4><p>{stats.products}</p>
              </div>
              <div className="stat-card">
                <h4>Revenue</h4><p>{stats.revenue} Birr</p>
              </div>
            </div>

            <div className="chart-card">
              <h4>Sales (last 5 days)</h4>
              <div className="bars">
                {stats.sales.map((s, i) => <MiniBar key={i} value={s} />)}
              </div>
            </div>
          </section>
        )}

        {view==="orders" && (
          <section>
            <h2>Recent Orders</h2>
            <div className="list">
              {orders.map(o => (
                <div className="list-row" key={o.id}>
                  <div>{o.id} • {o.user}</div>
                  <div>{o.total} Birr</div>
                  <div className={`status ${o.status.toLowerCase()}`}>{o.status}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {view==="products" && (
          <section>
            <h2>Products</h2>
            <div className="list">
              {products.map(p => (
                <div className="list-row" key={p.id}>
                  <div>{p.name}</div>
                  <div>{p.price} Birr</div>
                  <div><button className="table-btn">Edit</button></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {view==="add" && (
          <section>
            <h2>Add Product</h2>
            <p>Use the product upload form (separate component) to add new items.</p>
          </section>
        )}
      </main>
    </div>
  );
};

export default Admin;
