const {
  createProductRepo,
  getProductsRepo,
  getProductByIdRepo,
  updateProductRepo,
  deleteProductRepo,
} = require("../repositories/products_repository.js");
const { NotFoundError, InternalServerError } = require("../utils/request.js");
const categoriesRepo = require("../repositories/categories_repository"); 
const vendorsRepo = require("../repositories/vendors_repository"); 

const getProductsService = async (queryFilters) => {
  return getProductsRepo(queryFilters);
};

const getProductByIdService = async (id) => {
  const data = await getProductByIdRepo(BigInt(id));
  if (!data) {
    throw new NotFoundError("Product is not found!");
  }
  return data;
};

const createProductService = async (data) => {
  if (data.category_id) {
    const categoryExists = await categoriesRepo.getCategoryByIdRepo(
      BigInt(data.category_id)
    );
    if (!categoryExists) {
      throw new NotFoundError("Category is invalid!");
    }
  }

  if (data.vendor_id) {
    const vendorExists = await vendorsRepo.getVendorByIdRepo(
      BigInt(data.vendor_id)
    );
    if (!vendorExists) {
      throw new NotFoundError("Vendor is invalid!");
    }
  }

  data.category_id = BigInt(data.category_id);
  data.vendor_id = BigInt(data.vendor_id);

  const newProduct = await createProductRepo(data);
  return newProduct;
};

const updateProductService = async (id, data) => {
  const productId = BigInt(id);
  const existingProduct = await getProductByIdRepo(productId);
  if (!existingProduct) {
    throw new NotFoundError("Product is not found!");
  }

  if (data.category_id) data.category_id = BigInt(data.category_id);
  if (data.vendor_id) data.vendor_id = BigInt(data.vendor_id);

  const updatedProduct = await updateProductRepo(productId, data);
  if (!updatedProduct) {
    throw new InternalServerError("Failed to update Product");
  }

  return updatedProduct;
};

const deleteProductService = async (id) => {
  const productId = BigInt(id);
  const existingProduct = await getProductByIdRepo(productId);
  if (!existingProduct) {
    throw new NotFoundError("Product data is not found!");
  }

  const deletedProduct = await deleteProductRepo(productId);
  if (!deletedProduct) {
    throw new InternalServerError("Failed to delete product (Soft Delete)");
  }

  return deletedProduct;
};

module.exports = {
  getProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
};
