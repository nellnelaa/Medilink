const {
  getCartByUserIdRepo,
  createCartRepo,
  upsertCartItemRepo,
  removeCartItemRepo,
  findCartItemByProduct,
  clearCartItemsByUserId,
} = require("../repositories/carts_repository.js");
const productsRepo = require("../repositories/products_repository"); 
const { NotFoundError, BadRequestError } = require("../utils/request.js");

const getOrCreateCartService = async (userId) => {
  const userIdBigInt = BigInt(userId);
  let cart = await getCartByUserIdRepo(userIdBigInt);

  if (!cart) {
    cart = await createCartRepo(userIdBigInt);
  }
  return cart;
};

const upsertCartItemService = async (userId, productId, quantity) => {
  const userIdBigInt = BigInt(userId);
  const productIdBigInt = BigInt(productId);

  const cart = await getOrCreateCartService(userIdBigInt);
  const cartIdBigInt = BigInt(cart.id);

  const product = await productsRepo.getProductByIdRepo(productIdBigInt);
  if (!product || !product.is_active) {
    throw new NotFoundError("Product is not found or inactive!");
  }
  if (product.stock < quantity) {
    throw new BadRequestError(
      `Stok tidak cukup. Stok tersedia: ${product.stock}`
    );
  }

  const existingItem = await findCartItemByProduct(
    cartIdBigInt,
    productIdBigInt
  );

  let updatedItem;

  if (existingItem) {
    const newQuantity = existingItem.quantity + quantity;
    if (newQuantity <= 0) {
      throw new BadRequestError(
        "Gunakan endpoint DELETE untuk menghapus item atau kurangi kuantitas."
      );
    }
    if (product.stock < newQuantity) {
      throw new BadRequestError(
        `Penambahan melebihi stok. Stok tersedia: ${product.stock}`
      );
    }

    updatedItem = await prisma.cart_items.update({
      where: { id: BigInt(existingItem.id) },
      data: { quantity: newQuantity },
    });
  } else {
    if (quantity <= 0) {
      throw new BadRequestError(
        "Kuantitas harus lebih dari 0 untuk menambah item baru."
      );
    }
    updatedItem = await upsertCartItemRepo(
      cartIdBigInt,
      productIdBigInt,
      quantity
    );
  }

  return getCartByUserIdRepo(userIdBigInt);
};

const removeCartItemService = async (userId, itemId) => {
  const itemIdBigInt = BigInt(itemId);
  const userIdBigInt = BigInt(userId);

  const itemToDelete = await prisma.cart_items.findUnique({
    where: { id: itemIdBigInt },
    include: { cart: true },
  });

  if (!itemToDelete) {
    throw new NotFoundError("Item keranjang tidak ditemukan.");
  }

  if (BigInt(itemToDelete.cart.user_id) !== userIdBigInt) {
    throw new BadRequestError(
      "Anda tidak memiliki izin untuk menghapus item ini."
    );
  }

  const deletedItem = await removeCartItemRepo(itemIdBigInt);

  return getCartByUserIdRepo(userIdBigInt);
};

const clearCartService = async (userId) => {
  const userIdBigInt = BigInt(userId);
  return await clearCartItemsByUserId(userIdBigInt);
};

module.exports = {
  getOrCreateCartService,
  upsertCartItemService,
  removeCartItemService,
  clearCartService,
};
