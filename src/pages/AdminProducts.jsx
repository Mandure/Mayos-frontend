// pages/AdminProducts.jsx
import { useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import cropProductImage from "../utils/cropProductImage";
import {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/api";

import "../styles/AdminProducts.css";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Cropper states
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [showCropper, setShowCropper] = useState(false);
  const [tempFile, setTempFile] = useState(null);

  // Form
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: null,          // cropped file (for admin card)
    originalImage: null,  // original file (for product detail)
    imageUrl: "",         // optional Cloudinary URL
  });

  /* ================= LOAD PRODUCTS ================= */
  const loadProducts = async () => {
    try {
      const data = await getAdminProducts();
      setProducts(data);
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    const { name, type, files, value } = e.target;

    if (type === "file" && files && files[0]) {
      const file = files[0];
      setTempFile(file);                            // for cropper preview
      setForm((prev) => ({ ...prev, originalImage: file })); // store original
      setShowCropper(true);                         // open cropper modal
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.price || (!form.image && !form.imageUrl)) {
      return alert("Please provide name, price, and an image (file or URL).");
    }

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("price", form.price);
    fd.append("description", form.description);

    // Append cropped image for admin cards
    if (form.image) fd.append("image", form.image, "product-cropped.jpg");

    // Append original image for product detail
    if (form.originalImage) fd.append("originalImage", form.originalImage, form.originalImage.name);

    // If using Cloudinary URL instead
    if (!form.image && !form.originalImage && form.imageUrl) {
      fd.append("imageUrl", form.imageUrl);
    }

    try {
      if (editingId) await updateProduct(editingId, fd);
      else await createProduct(fd);

      // Reset form
      setForm({
        name: "",
        price: "",
        description: "",
        image: null,
        originalImage: null,
        imageUrl: "",
      });
      setEditingId(null);
      loadProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to save product. Check console for details.");
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      price: p.price,
      description: p.description || "",
      image: null,
      originalImage: null,
      imageUrl: p.image || "",
    });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;
    try {
      await deleteProduct(id);
      loadProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete product.");
    }
  };

  /* ================= SEARCH ================= */
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-container">
      <h2>Admin Products</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="admin-form">
        <input
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        {/* FILE UPLOAD */}
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />

        {/* CROP MODAL */}
        {showCropper && tempFile && (
          <div className="cropper-modal">
            <div className="cropper-container">
              <Cropper
                image={URL.createObjectURL(tempFile)}
                crop={crop}
                zoom={zoom}
                aspect={4 / 3}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, croppedAreaPixels) =>
                  setCroppedAreaPixels(croppedAreaPixels)
                }
              />
            </div>
            <div className="cropper-actions">
              <button
                type="button"
                onClick={async () => {
                  const croppedFile = await cropProductImage(
                    URL.createObjectURL(tempFile),
                    croppedAreaPixels
                  );
                  setForm((prev) => ({ ...prev, image: croppedFile }));
                  setShowCropper(false);
                  setTempFile(null);
                }}
              >
                Save Crop
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCropper(false);
                  setTempFile(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* CLOUDINARY URL */}
        <input
          name="imageUrl"
          placeholder="Or paste Cloudinary image URL"
          value={form.imageUrl}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <button type="submit">
          {editingId ? "Update Product" : "Add Product"}
        </button>

        {/* PREVIEW */}
        {form.image && !showCropper && (
          <img
            src={URL.createObjectURL(form.image)}
            alt="Cropped Preview"
            className="preview-img"
          />
        )}
      </form>

      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* PRODUCTS GRID */}
      <div className="admin-grid">
        {filtered.map((p) => (
          <div key={p._id} className="admin-card">
            <img src={p.image} alt={p.name} />
            <h4>{p.name}</h4>
            <p>{p.price} ETB</p>
            <div className="admin-actions">
              <button onClick={() => handleEdit(p)}>Edit</button>
              <button className="danger" onClick={() => handleDelete(p._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
