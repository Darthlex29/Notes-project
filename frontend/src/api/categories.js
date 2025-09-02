import axios from "./axios";

// GET /api/categories
export const getCategoriesRequest = () => axios.get("/categories");

// GET /api/categories/:id.
export const getCategoryByIdRequest = (id) => axios.get(`/categories/${id}`);

// POST /api/categories
export const createCategoryRequest = (category) => axios.post("/categories", category);

// PUT /api/categories/:id
export const updateCategoryRequest = (id, category) => axios.put(`/categories/${id}`, category);

// DELETE /api/categories/:id
export const deleteCategoryRequest = (id) => axios.delete(`/categories/${id}`);