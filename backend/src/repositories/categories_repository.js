const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");

const prisma = new PrismaClient();

const getCategoriesRepo = async (name) => {
  let query = {};
  let orQuery = [];

  if (name) {
    orQuery.push({
      name: { contains: name, mode: "insensitive" },
    });
  }

  if (orQuery.length > 0) {
    query.where = {
      OR: orQuery,
    };
  }

  const searchedCategories = await prisma.categories.findMany(query);

  const serializedCategories = JSONBigInt.stringify(searchedCategories);
  return JSONBigInt.parse(serializedCategories);
};

const getCategoryByIdRepo = async (id) => {
  const Category = await prisma.categories.findFirst({
    where: {
      id: id,
    },
  });
  const serializedCategories = JSONBigInt.stringify(Category);
  return JSONBigInt.parse(serializedCategories);
};

const createCategoryRepo = async (data) => {
  const newCategory = await prisma.categories.create({
    data,
  });

  const serializedCategories = JSONBigInt.stringify(newCategory);
  return JSONBigInt.parse(serializedCategories);
};

const updateCategoryRepo = async (id, data) => {
  const updatedCategory = await prisma.categories.update({
    where: { id },
    data,
  });

  const serializedCategorys = JSONBigInt.stringify(updatedCategory);
  return JSONBigInt.parse(serializedCategorys);
};

const deleteCategoryRepo = async (id) => {
  const deletedCategory = await prisma.categories.delete({
    where: { id },
  });

  const serializedCategorys = JSONBigInt.stringify(deletedCategory);
  return JSONBigInt.parse(serializedCategorys);
};

module.exports = {
  getCategoriesRepo,
  getCategoryByIdRepo,
  createCategoryRepo,
  updateCategoryRepo,
  deleteCategoryRepo,
};
