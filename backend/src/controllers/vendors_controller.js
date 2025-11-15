const { successResponse } = require("../utils/response.js");
const { BadRequestError } = require("../utils/request.js");
const {
  getVendorsService,
  getVendorByIdService,
  createVendorService,
  updateVendorService,
  deleteVendorService,
} = require("../services/vendors_service.js");

const getVendorsController = async (req, res) => {
  const { status, shop_name } = req.query;

  const data = await getVendorsService(status, shop_name);

  const message =
    data.length === 0 ? "Tidak ada vendor yang ditemukan." : "Request berhasil";

  successResponse(res, data, message);
};

const getVendorByIdController = async (req, res) => {
  const id = BigInt(req.params.id); 
  const data = await getVendorByIdService(id);
  successResponse(res, data);
};

const createVendorController = async (req, res) => {
  const { body } = req;

  if (req.user && req.user.id) {
    body.user_id = req.user.id;
  }

  const data = await createVendorService(body);
  successResponse(res, data);
};

const updateVendorController = async (req, res) => {
  const id = BigInt(req.params.id); 
  const { body } = req;

  const data = await updateVendorService(id, body);
  if (!data) throw new BadRequestError("Missing update data.");
  successResponse(res, data);
};

const deleteVendorController = async (req, res) => {
  const id = BigInt(req.params.id); 
  const data = await deleteVendorService(id);
  successResponse(res, data);
};

module.exports = {
  getVendorsController,
  getVendorByIdController,
  createVendorController,
  updateVendorController,
  deleteVendorController,
};
