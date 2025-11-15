const express = require("express");
const { authorization } = require("../middlewares/auth_middleware.js");
const { user,admin } = require("../constants/auth"); 

const {
  validateGetCart,
  validateAddItemToCart,
  validateRemoveItemFromCart,
} = require("../middlewares/carts_middleware.js");

const {
  getCartController,
  addItemToCartController,
  removeItemFromCartController,
  clearCartController,
} = require("../controllers/carts_controller.js");

const router = express.Router();

router
  .route("/")
  .get(authorization(user, admin), validateGetCart, getCartController)
  .post(authorization(user, admin), validateAddItemToCart, addItemToCartController);

router
  .route("/item/:id") 
  .delete(
    authorization(user,admin),
    validateRemoveItemFromCart,
    removeItemFromCartController
  );

router
  .route("/clear")
  .delete(authorization(user, admin), clearCartController);

module.exports = router;
