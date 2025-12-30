// src/pages/Products.jsx
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/api";
import { CartContext } from "../context/CartContext"; // ✅ IMPORT
import "../styles/Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext); // ✅ USE CONTEXT

console.log("VITE_API_URL:", import.meta.env.VITE_API_URL);


  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      console.log(res); // <-- see what comes from backend
      // if your API returns { products: [...] }
      setProducts(res.products || res); 
    } catch (err) {
      console.error(err);
    }
  };
  fetchProducts();
}, []);

  return (
    <div className="products-container">
      <h6>This website still on mentainance </h6>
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
