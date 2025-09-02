import { Category } from "../models/category.model.js";

// Service to create a new category
// It checks if the category already exists by name and creates a new one if not
export async function createCategoryService({ name }) {
  const existing = await Category.findOne({ where: { name } });
  if (existing) throw new Error("Category already exists");

  return await Category.create({ name });
}

// Service to get all categories
// It retrieves all categories from the database and returns them as an array
export async function getAllCategoriesService() {
  return await Category.findAll();
}

// Service to get a category by ID
// It checks if the category exists and returns it
export async function getCategoryByIdService(id) {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");
  return category;
}

// Service to update a category
// It checks if the category exists and updates its name
export async function updateCategoryService(id, { name }) {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");

  await category.update({ name });
  return category;
}

// Service to delete a category by ID
// It checks if the category exists before attempting to delete
export async function deleteCategoryService(id) {
  const category = await Category.findByPk(id);
  if (!category) throw new Error("Category not found");

  await category.destroy();
  return;
}
