const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");

const prisma = new PrismaClient();

const parseBigInt = (data) => {
  if (!data) return null;
  const serialized = JSONBigInt.stringify(data);
  return JSONBigInt.parse(serialized);
};

const createProductRepo = async (data) => {
  const newProduct = await prisma.products.create({
    data,
  });
  return parseBigInt(newProduct);
};

const getProductsRepo = async (queryFilters) => {
  const query = {};
  const where = {};

  if (queryFilters.category_id) {
    where.category_id = BigInt(queryFilters.category_id);
  }

  if (queryFilters.name) {
    where.name = {
      contains: queryFilters.name,
      mode: "insensitive",
    };
  }

  where.is_active = true;

  if (Object.keys(where).length > 0) {
    query.where = where;
  }

  const searchedProducts = await prisma.products.findMany(query);
  return parseBigInt(searchedProducts);
};

const getProductByIdRepo = async (id) => {
  const product = await prisma.products.findFirst({
    where: {
      id: id,
    },
    include: {
      categories: { select: { name: true } },
      vendors: { select: { shop_name: true } },
    },
  });
  return parseBigInt(product);
};

const updateProductRepo = async (id, data) => {
  const updatedProduct = await prisma.products.update({
    where: { id },
    data,
  });
  return parseBigInt(updatedProduct);
};

const deleteProductRepo = async (id) => {
  const deletedProduct = await prisma.products.update({
    where: { id },
    data: {
      is_active: false,
    },
  });
  return parseBigInt(deletedProduct);
};

module.exports = {
  createProductRepo,
  getProductsRepo,
  getProductByIdRepo,
  updateProductRepo,
  deleteProductRepo,
};
