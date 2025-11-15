const {
  createVendorRepo,
  getVendorsRepo,
  getVendorByIdRepo,
  updateVendorRepo,
  deleteVendorRepo,
} = require("../repositories/vendors_repository.js");
const { NotFoundError, InternalServerError } = require("../utils/request.js");

const getVendorsService = async (status, shop_name) => {
  return getVendorsRepo(status, shop_name);
};

const getVendorByIdService = async (id) => {
  const data = await getVendorByIdRepo(id);
  if (!data) {
    throw new NotFoundError("Vendor is not found!");
  }
  return data;
};

const createVendorService = async (data) => {
  const newVendor = await createVendorRepo(data);
  return newVendor;
};

const updateVendorService = async (id, data) => {
  const existingVendor = await getVendorByIdRepo(id);
  if (!existingVendor) {
    throw new NotFoundError("Vendor is not found!");
  }

  const updatedVendor = await updateVendorRepo(id, data);
  if (!updatedVendor) {
    throw new InternalServerError("Failed to update Vendor");
  }

  return updatedVendor;
};

const deleteVendorService = async (id) => {
  const existingVendor = await getVendorByIdRepo(id);
  if (!existingVendor) {
    throw new NotFoundError("Vendor data is not found!");
  }

  const deletedVendor = await deleteVendorRepo(id);
  if (!deletedVendor) {
    throw new InternalServerError("Failed to delete Vendor");
  }

  return deletedVendor;
};

module.exports = {
  getVendorsService,
  getVendorByIdService,
  createVendorService,
  updateVendorService,
  deleteVendorService,
};
