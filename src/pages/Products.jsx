// src/pages/Products.jsx
import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProducts } from "../api/api";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Products.css"; // your CSS file

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        setProducts(res.products || res);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (!user) {
      // Show a styled toast notification
      toast.info(
        <div className="toast-content">
          <span>You need to login to add products to cart.</span>
          <button className="toast-login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        </div>,
        {
          position: "top-center",
          autoClose: false,
          closeOnClick: true,
        }
      );
      return;
    }

    // User is logged in
    addToCart(product);
    toast.success("Product added to cart!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <div className="products-container">
      <h6>This website is still under maintenance</h6>
      <h2>Available Products</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <Link to={`/product/${p._id}`} className="product-link">
             <div className="image-wrapper">
             <img src={p.image} alt={p.name} />
            </div>
            <h3>{p.name}</h3>
           </Link>


            <p className="price">{p.price} ETB</p>

            <button
              className="add-to-cart-btn"
              onClick={() => handleAddToCart(p)}
            >
              🛒 Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Toast container */}
      <ToastContainer toastClassName="my-toast" />
    </div>
  );
}
