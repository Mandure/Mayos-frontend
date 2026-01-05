//pages/AdminProduct.jsx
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
    image: null,      // cropped file
    imageUrl: "",     // Cloudinary URL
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
  setTempFile(files[0]);

  // RESET cropper state ✅
  setCrop({ x: 0, y: 0 });
  setZoom(1);
  setCroppedAreaPixels(null);

  setShowCropper(true);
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

    if (form.image) {
      fd.append("image", form.image, "cropped.jpg");         // Cropped image
      fd.append("originalImage", tempFile || form.image);    // Original image
    } else if (form.imageUrl) {
      fd.append("imageUrl", form.imageUrl);
    }

    try {
      if (editingId) {
        await updateProduct(editingId, fd);
      } else {
        await createProduct(fd);
      }

      setForm({
        name: "",
        price: "",
        description: "",
        image: null,
        imageUrl: "",
      });
      setEditingId(null);
      setTempFile(null);
      setShowCropper(false);
      loadProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to save product. Check console.");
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
      imageUrl: p.image || "",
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

        {/* File Upload */}
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />

  {/* Cropper Modal */}
{showCropper && tempFile && (
  <div className="cropper-modal">
    <div className="cropper-container">
      <Cropper
        image={URL.createObjectURL(tempFile)} // original file
        crop={crop}
        zoom={zoom}
        aspect={1}
        cropShape="rect"
        showGrid={true}
        zoomWithScroll={true}
        onCropChange={setCrop}
        onZoomChange={setZoom}
        onCropComplete={(_, croppedPixels) => setCroppedAreaPixels(croppedPixels)}
        restrictPosition={false}
      />

      {/* Buttons stay inside the modal */}
      <div className="cropper-actions">
        <button
          type="button"
          onClick={async () => {
            if (!tempFile) return;

            // Keep original for upload
            const originalFile = tempFile;

            const objectUrl = URL.createObjectURL(tempFile);
            const img = new Image();
            img.src = objectUrl;

            img.onload = async () => {
              URL.revokeObjectURL(objectUrl); // free memory

              // If image already 800x800 → skip cropping
              if (img.width === 800 && img.height === 800) {
                setForm((prev) => ({ ...prev, image: originalFile }));
              } else {
                const croppedFile = await cropProductImage(img.src, croppedAreaPixels);
                setForm((prev) => ({ ...prev, image: croppedFile }));
              }

              // Show cropped in admin panel
              setShowCropper(false);

              // DO NOT clear tempFile yet, keep original for upload
            };
          }}
        >
          Save Crop
        </button>

        <button
          type="button"
          onClick={() => {
            setShowCropper(false);
            setTempFile(null); // cancel cropping: discard tempFile
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}



        {/* Cloudinary URL */}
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

        {/* Preview */}
        {form.image && (
  <>
    <p>Cropped</p>
    <img src={URL.createObjectURL(form.image)} />
  </>
)}

{tempFile && (
  <>
    <p>Original</p>
    <img src={URL.createObjectURL(tempFile)} />
  </>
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
