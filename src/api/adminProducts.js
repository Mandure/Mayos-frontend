import axios from "./axios"; // your configured axios instance

export const getAdminProducts = () =>
  axios.get("/admin/products");

export const createProduct = (data) =>
  axios.post("/admin/products", data);

export const updateProduct = (id, data) =>
  axios.patch(`/admin/products/${id}`, data);

export const deleteProduct = (id) =>
  axios.delete(`/admin/products/${id}`);
