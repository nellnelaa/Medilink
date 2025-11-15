const {
  getCategoriesRepo,
  getCategoryByIdRepo,
  createCategoryRepo,
  updateCategoryRepo,
  deleteCategoryRepo,
} = require("../repositories/categories_repository.js");
const {
  BadRequestError,
  NotFoundError,
  InternalServerError,
} = require("../utils/request.js");

const getCategoriesService = async (name) => {
  return getCategoriesRepo(name);
};

const getCategoryByIdService = async (id) => {
  const data = await getCategoryByIdRepo(id);
  if (!data) {
    throw new NotFoundError("Category is not found!");
  }
  return data;
};

const createCategoryService = async (data) => {
  const newCategory = await createCategoryRepo(data);
  return newCategory;
};

const updateCategoryService = async (id, data) => {
  const existingCategory = await getCategoryByIdRepo(id);
  if (!existingCategory) {
    throw new NotFoundError("Category is not found!");
  }

  const updatedCategory = await updateCategoryRepo(id, data);
  if (!updatedCategory) {
    throw new InternalServerError("Failed to update Category");
  }

  return updatedCategory;
};

const deleteCategoryService = async (id) => {
  const existingCategory = await getCategoryByIdRepo(id);
  if (!existingCategory) {
    throw new NotFoundError("Category data is not found!");
  }

  const deletedCategory = await deleteCategoryRepo(id);
  if (!deletedCategory) {
    throw new InternalServerError("Failed to delete spec");
  }

  return deletedCategory;
};

module.exports = {
  getCategoriesService,
  getCategoryByIdService,
  createCategoryService,
  updateCategoryService,
  deleteCategoryService,
};
