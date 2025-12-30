//pages/AdminProducts.jsx
import { useEffect, useState } from "react";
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

  const [form, setForm] = useState({
  name: "",
  price: "",
  description: "",
  image: null,     // file
  imageUrl: "",    // cloudinary link
});


  /* ================= LOAD PRODUCTS ================= */
  const loadProducts = async () => {
  const data = await getAdminProducts();
  setProducts(data);
};

  useEffect(() => {
    loadProducts();
  }, []);

 /* ================= HANDLE INPUT ================= */
const handleChange = (e) => {
  const { name, value, files, type } = e.target;

  setForm((prev) => ({
    ...prev,
    // file input → store File object
    [name]: type === "file" ? (files && files[0] ? files[0] : null) : value,
  }));
};

/* ================= CREATE / UPDATE ================= */
const handleSubmit = async (e) => {
  e.preventDefault();

  // Check required fields
  if (!form.name || !form.price || (!form.image && !form.imageUrl)) {
    return alert("Please provide name, price, and an image (file or URL).");
  }

  const fd = new FormData();
  fd.append("name", form.name);
  fd.append("price", form.price);
  fd.append("description", form.description);

  if (form.image) {
    fd.append("image", form.image); // uploaded file
  } else if (form.imageUrl) {
    fd.append("imageUrl", form.imageUrl); // cloudinary URL
  }

  try {
    if (editingId) {
      await updateProduct(editingId, fd);
    } else {
      await createProduct(fd);
    }

    // Reset form fully after submit
    setForm({
      name: "",
      price: "",
      description: "",
      image: null,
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
    });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;
    await deleteProduct(id);
    loadProducts();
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

  {/* OPTION 1: Upload file */}
  <input
    type="file"
    name="image"
    accept="image/*"
    onChange={handleChange}
  />

  {/* OPTION 2: Cloudinary URL */}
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
</form>


      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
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
