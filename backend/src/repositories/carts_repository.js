const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");

const prisma = new PrismaClient();

const parseBigInt = (data) => {
  if (!data) return null;
  const serialized = JSONBigInt.stringify(data);
  return JSONBigInt.parse(serialized);
};

const getCartByUserIdRepo = async (userId) => {
  const cart = await prisma.cart.findFirst({
    where: {
      user_id: userId,
    },
    include: {
      cart_items: {
        include: {
          products: {
            select: { id: true, name: true, price: true, image_url: true }, 
          },
        },
      },
    },
  });
  return parseBigInt(cart);
};

const createCartRepo = async (userId) => {
  const newCart = await prisma.cart.create({
    data: {
      user_id: userId,
    },
    include: { cart_items: true },
  });
  return parseBigInt(newCart);
};

const upsertCartItemRepo = async (cartId, productId, quantity) => {
  const cartItem = await prisma.cart_items.upsert({
    where: {
      // Upsert memerlukan unique constraint gabungan (cart_id + product_id),
      // namun karena skema Anda tidak memilikinya, kita akan menggunakan findFirst
      // dan update/create terpisah di Service.
      // Di repo, kita hanya akan melakukan UPDATE jika item ada, atau CREATE.
      id: 0, // Placeholder untuk menghindari error schema, logic di service
    },
    update: {
      quantity: quantity,
    },
    create: {
      cart_id: cartId,
      product_id: productId,
      quantity: quantity,
    },
  });
  return parseBigInt(cartItem);
};

const removeCartItemRepo = async (itemId) => {
  const deletedItem = await prisma.cart_items.delete({
    where: {
      id: itemId,
    },
  });
  return parseBigInt(deletedItem);
};

const findCartItemByProduct = async (cartId, productId) => {
  const item = await prisma.cart_items.findFirst({
    where: {
      cart_id: cartId,
      product_id: productId,
    },
  });
  return parseBigInt(item);
};
const clearCartItemsByUserId = async (userId) => {
  const cart = await prisma.cart.findFirst({
    where: { user_id: userId },
    include: { cart_items: true },
  });

  if (!cart || !cart.cart_items.length) return [];

  await prisma.cart_items.deleteMany({
    where: { cart_id: BigInt(cart.id) },
  });

  return getCartByUserIdRepo(userId);
};

module.exports = {
  getCartByUserIdRepo,
  createCartRepo,
  upsertCartItemRepo,
  removeCartItemRepo,
  findCartItemByProduct,
  clearCartItemsByUserId,
};
