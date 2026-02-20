import axios from "axios";

const API_URL = "http://localhost:8080/products";

// ✅ CREATE
export const saveProduct = (product) => {
  return axios.post(`${API_URL}/saveProduct`, product);
};

// ✅ READ ALL
export const getAllProduct = () => {
  return axios.get(`${API_URL}`);
};

// ✅ READ BY ID
export const getProductById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

// ✅ DELETE
export const deleteProduct = (id) => {
  return axios.delete(`${API_URL}/delete/${id}`);
};

// ✅ UPDATE
export const updateProduct = (product) => {
  return axios.put(`${API_URL}/updateProduct/${product.productId}`, product);
};
