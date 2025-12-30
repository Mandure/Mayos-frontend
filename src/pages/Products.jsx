// src/pages/Products.jsx
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/api";
import { CartContext } from "../context/CartContext"; // ✅ IMPORT
import "../styles/Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext); // ✅ USE CONTEXT

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="products-container">
      <h2>Available Products</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <Link to={`/product/${p._id}`}>
              <img src={p.image} alt={p.name} className="product-image" />
              <h3>{p.name}</h3>
            </Link>

            <p className="price">{p.price} ETB</p>

            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(p)}
            >
              🛒 Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
