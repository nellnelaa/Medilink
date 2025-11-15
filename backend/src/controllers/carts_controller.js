const { successResponse } = require("../utils/response.js");
const {
  getOrCreateCartService,
  upsertCartItemService,
  removeCartItemService,
} = require("../services/carts_service.js");

const getCartController = async (req, res) => {
  const userId = req.user.id; 
  const data = await getOrCreateCartService(userId);
  successResponse(res, data, "Keranjang berhasil dimuat");
};

const addItemToCartController = async (req, res) => {
  const userId = req.user.id;
  const { product_id, quantity } = req.body;

  const data = await upsertCartItemService(userId, product_id, quantity);
  successResponse(res, data, "Item berhasil ditambahkan/diperbarui");
};

const removeItemFromCartController = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params; 

  const data = await removeCartItemService(userId, id);
  successResponse(res, data, "Item berhasil dihapus dari keranjang");
};
const clearCartController = async (req, res) => {
  const userId = req.user.id;
  const data = await clearCartService(userId);
  successResponse(res, data, "Keranjang berhasil dikosongkan");
};

module.exports = {
  getCartController,
  addItemToCartController,
  removeItemFromCartController,
  clearCartController,
};
