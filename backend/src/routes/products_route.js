const express = require("express");
const { authorization } = require("../middlewares/auth_middleware.js");
const { admin, vendor } = require("../constants/auth"); 

const {
  validateGetProducts,
  validateGetProductById,
  validateCreateProduct,
  validateUpdateProduct,
  validateDeleteProduct,
} = require("../middlewares/products_middleware.js");

const {
  getProductsController,
  getProductByIdController,
  createProductController,
  updateProductController,
  deleteProductController,
} = require("../controllers/products_controller.js");

const router = express.Router();

router
  .route("/")
  .get(validateGetProducts, getProductsController)
  .post(
    authorization(admin, vendor),
    validateCreateProduct,
    createProductController
  );

router
  .route("/:id")
  .get(validateGetProductById, getProductByIdController)
  .put(
    authorization(admin, vendor),
    validateUpdateProduct,
    updateProductController
  )
  .delete(authorization(admin), validateDeleteProduct, deleteProductController);

module.exports = router;
