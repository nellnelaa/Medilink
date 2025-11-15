const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");

const prisma = new PrismaClient();

const parseBigInt = (data) => {
  if (!data) return null;
  const serialized = JSONBigInt.stringify(data);
  return JSONBigInt.parse(serialized);
};

const createOrderRepo = async (orderData, cartItems, newStockUpdates) => {
  const transaction = await prisma.$transaction(async (tx) => {
    const newOrder = await tx.orders.create({
      data: {
        ...orderData,
        order_date: new Date(),
      },
    });

    const orderItemsData = cartItems.map((item) => ({
      order_id: newOrder.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.products.price, 
    }));

    await tx.orders_item.createMany({
      data: orderItemsData,
    });

    for (const update of newStockUpdates) {
      await tx.products.update({
        where: { id: update.product_id },
        data: { stock: update.new_stock },
      });
    }

    const cartItemIds = cartItems.map((item) => BigInt(item.id));
    await tx.cart_items.deleteMany({
      where: {
        id: { in: cartItemIds },
      },
    });

    return newOrder;
  });

  return parseBigInt(transaction);
};

const getAllOrdersRepo = async () => {
  const orders = await prisma.orders.findMany({
    orderBy: {
      order_date: "desc",
    },
    include: {
      orders_item: {
        include: {
          products: { select: { name: true, image_url: true } },
        },
      },
    },
  });

  return parseBigInt(orders); 
};

const getOrderByIdRepo = async (orderId) => {
  const order = await prisma.orders.findFirst({
    where: {
      id: orderId,
    },
    include: {
      orders_item: {
        include: {
          products: { select: { name: true, image_url: true } },
        },
      },
    },
  });
  return parseBigInt(order);
};

const updateOrderStatusRepo = async (orderId, newStatus) => {
  const updatedOrder = await prisma.orders.update({
    where: {
      id: orderId,
    },
    data: {
      status: newStatus,
    },
  });
  return parseBigInt(updatedOrder);
};

const getOrdersByUserRepo = async (userId) => {
  const userIdBigInt = BigInt(userId);
  return await prisma.orders.findMany({
    where: { user_id: userIdBigInt },
    include: {
      orders_item: {
        include: {
          products: true,
        },
      },
    },
    orderBy: {
      order_date: "desc", 
    },
  });
};

module.exports = {
  createOrderRepo,
  getAllOrdersRepo,
  getOrderByIdRepo,
  updateOrderStatusRepo,
  getOrdersByUserRepo,
};
