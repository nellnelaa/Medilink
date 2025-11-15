const express = require("express");
const { authorization } = require("../middlewares/auth_middleware.js");
const {
  validateGetCategories,
  validateGetCategoryById,
  validateCreateCategory,
  validateUpdateCategory,
  validateDeleteCategory,
} = require("../middlewares/categories_middleware.js");
const {
  getCategoriesController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  deleteCategoryController,
} = require("../controllers/categories_controller.js");
const { admin } = require("../constants/auth");

const router = express.Router();

router
  .route("/")
  .get(validateGetCategories, getCategoriesController)
  .post(authorization(admin), validateCreateCategory, createCategoryController);

router
  .route("/:id")
  .get(validateGetCategoryById, getCategoryByIdController)
  .put(authorization(admin), validateUpdateCategory, updateCategoryController)
  .delete(authorization(admin), validateDeleteCategory, deleteCategoryController);

module.exports = router;
