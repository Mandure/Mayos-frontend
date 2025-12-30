// pages/ProductDetail.jsx
import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/api";
import { CartContext } from "../context/CartContext";
import Modal from "react-modal";
import "../styles/ProductDetail.css";

Modal.setAppElement("#root"); // required for accessibility

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    alert("Added to cart!");
  };

  if (loading) return <div>Loading product...</div>;
  if (!product) return <div>Product not found</div>;

  // Use the original image if it exists, fallback to cropped image
  const displayImage = product.originalImage || product.image;

  return (
    <div className="product-detail-page">
      <div className="product-detail-card">
        {/* IMAGE */}
        <div
          className="product-image"
          onClick={() => setIsModalOpen(true)}
          style={{ cursor: "zoom-in" }}
        >
          <img
            src={displayImage}
            alt={product.name}
            onContextMenu={(e) => e.preventDefault()} // disable right-click
          />
        </div>

        {/* INFO */}
        <div className="product-info">
          <h1 className="product-name">{product.name}</h1>
          <p className="product-description">{product.description}</p>
          <p className="product-price">Price: {product.price} ETB</p>
          <button className="btn add-to-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* FULL SIZE IMAGE MODAL */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        contentLabel="Product Image"
        overlayClassName="modal-overlay"
        className="modal-content"
      >
        <img
          src={displayImage}
          alt={product.name}
          style={{ width: "100%", height: "auto" }}
          onContextMenu={(e) => e.preventDefault()}
        />
        <button
          className="modal-close-btn"
          onClick={() => setIsModalOpen(false)}
        >
          ✕
        </button>
      </Modal>
    </div>
  );
}
