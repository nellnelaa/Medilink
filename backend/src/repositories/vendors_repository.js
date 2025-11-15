const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");

const prisma = new PrismaClient();

const parseBigInt = (data) => {
  if (!data) return null;
  const serialized = JSONBigInt.stringify(data);
  return JSONBigInt.parse(serialized);
};

const createVendorRepo = async (data) => {
  const newVendor = await prisma.vendors.create({
    data,
  });
  return parseBigInt(newVendor);
};

const getVendorsRepo = async (status, shop_name) => {
  let query = {};
  let whereQuery = {};

  if (status) {
    whereQuery.status = status;
  }

  if (shop_name) {
    whereQuery.shop_name = {
      contains: shop_name,
      mode: "insensitive",
    };
  }

  if (Object.keys(whereQuery).length > 0) {
    query.where = whereQuery;
  }

  const searchedVendors = await prisma.vendors.findMany(query);
  return parseBigInt(searchedVendors);
};

const getVendorByIdRepo = async (id) => {
  const vendor = await prisma.vendors.findFirst({
    where: {
      id: id,
    },
  });
  return parseBigInt(vendor);
};

const updateVendorRepo = async (id, data) => {
  const updatedVendor = await prisma.vendors.update({
    where: { id },
    data,
  });
  return parseBigInt(updatedVendor);
};

const deleteVendorRepo = async (id) => {
  const deletedVendor = await prisma.vendors.delete({
    where: { id },
  });
  return parseBigInt(deletedVendor);
};

module.exports = {
  createVendorRepo,
  getVendorsRepo,
  getVendorByIdRepo,
  updateVendorRepo,
  deleteVendorRepo,
};
