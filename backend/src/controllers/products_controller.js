const { successResponse } = require("../utils/response.js");
const { BadRequestError } = require("../utils/request.js");
const {
  getProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
} = require("../services/products_service.js");

const getProductsController = async (req, res) => {
  const data = await getProductsService(req.query);

  const message =
    data.length === 0 ? "Tidak ada produk yang tersedia" : "Request berhasil";

  successResponse(res, data, message);
};

const getProductByIdController = async (req, res) => {
  const { id } = req.params;
  const data = await getProductByIdService(id);
  successResponse(res, data);
};

const createProductController = async (req, res) => {
  const { body } = req;

  if (req.user && req.user.role_id === 3) {
    body.vendor_id = req.user.id;
  }

  const data = await createProductService(body);
  successResponse(res, data);
};

const updateProductController = async (req, res) => {
  const { id } = req.params;
  const { body } = req;

  const data = await updateProductService(id, body);
  if (!data) throw new BadRequestError("Missing update data.");
  successResponse(res, data);
};

const deleteProductController = async (req, res) => {
  const { id } = req.params;
  const data = await deleteProductService(id);
  successResponse(res, data);
};

module.exports = {
  getProductsController,
  getProductByIdController,
  createProductController,
  updateProductController,
  deleteProductController,
};
