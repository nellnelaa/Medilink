const ordersRepo = require("../repositories/orders_repository.js");
const cartRepo = require("../repositories/carts_repository.js");
const productsRepo = require("../repositories/products_repository");
const usersRepo = require("../repositories/users_repository.js"); // TAMBAHKAN
const { sendOrderInvoiceEmail } = require("./email_service.js"); // TAMBAHKAN
const { v4: uuidv4 } = require("uuid");
const {
  NotFoundError,
  BadRequestError,
  Forbidden,
} = require("../utils/request.js");

const createOrderService = async (userId, body) => {
  const userIdBigInt = BigInt(userId);

  const cart = await cartRepo.getCartByUserIdRepo(userIdBigInt);
  if (!cart || cart.cart_items.length === 0) {
    throw new BadRequestError("Keranjang belanja kosong.");
  }

  const cartItems = cart.cart_items;
  let totalAmount = 0;
  const newStockUpdates = [];

  for (const item of cartItems) {
    const product = await productsRepo.getProductByIdRepo(
      BigInt(item.product_id)
    );
    if (!product || !product.is_active) {
      throw new BadRequestError(
        `Produk ${item.product_id} tidak valid atau tidak aktif.`
      );
    }

    if (product.stock < item.quantity) {
      throw new BadRequestError(
        `Stok produk ${product.name} tidak mencukupi. Sisa stok: ${product.stock}`
      );
    }

    totalAmount += Number(product.price) * item.quantity;
    newStockUpdates.push({
      product_id: BigInt(item.product_id),
      new_stock: product.stock - item.quantity,
    });

    item.products = product;
  }

  const orderData = {
    user_id: userIdBigInt,
    order_number: `ORD-${uuidv4()}`,
    total_amount: totalAmount,
    status: "Pending",
    shipping_address: body.shipping_address,
    payment_method: body.payment_method,
  };

  const newOrder = await ordersRepo.createOrderRepo(
    orderData,
    cartItems,
    newStockUpdates
  );

  // ========== TAMBAHKAN KODE INI ==========
  // Kirim email invoice
  try {
    console.log("\n🚀 Attempting to send invoice email...");

    // Dapatkan data user
    const userData = await usersRepo.getUserByIdRepo(userIdBigInt);

    if (!userData) {
      console.log("⚠️  User data not found, skipping email");
    } else if (!userData.email) {
      console.log("⚠️  User email not found, skipping email");
    } else {
      // Siapkan data lengkap untuk email
      const completeOrderData = {
        ...newOrder,
        orders_item: cartItems.map((item) => ({
          ...item,
          price: item.products.price,
          products: {
            name: item.products.name,
          },
        })),
      };

      const emailResult = await sendOrderInvoiceEmail(
        completeOrderData,
        userData
      );
      console.log(`✅ Invoice email sent to ${userData.email}`);
      console.log(`🔗 Preview: ${emailResult.previewUrl}`);
    }
  } catch (emailError) {
    console.error("❌ Failed to send invoice email:", emailError.message);
    // Tidak throw error agar order tetap tersimpan meski email gagal
  }
  // ========================================

  return newOrder;
};

const getOrderHistoryService = async () => {
  return ordersRepo.getAllOrdersRepo();
};

const getOrderDetailService = async (
  currentUserId,
  orderId,
  currentUserRole
) => {
  const order = await ordersRepo.getOrderByIdRepo(BigInt(orderId));
  if (!order) throw new NotFoundError("Pesanan tidak ditemukan.");

  const isAdmin = currentUserRole === 1; // jika admin = 1
  if (!isAdmin && BigInt(order.user_id) !== BigInt(currentUserId)) {
    throw new Forbidden("Anda tidak memiliki akses ke pesanan ini.");
  }

  return order;
};

const updateOrderStatusService = async (
  orderId,
  newStatus,
  currentUserId,
  currentUserRole
) => {
  const order = await ordersRepo.getOrderByIdRepo(BigInt(orderId));
  if (!order) throw new NotFoundError("Pesanan tidak ditemukan.");

  const isAdmin = currentUserRole === 1; // ubah sesuai role admin di DB
  if (!isAdmin && BigInt(order.user_id) !== BigInt(currentUserId)) {
    throw new Forbidden("Anda tidak memiliki akses memperbarui pesanan ini.");
  }

  const updatedOrder = await ordersRepo.updateOrderStatusRepo(
    BigInt(orderId),
    newStatus
  );
  return updatedOrder;
};

const getOrdersByUserService = async (userId) => {
  return await ordersRepo.getOrdersByUserRepo(userId);
};

const cancelOrderService = async (orderId, userId) => {
  const order = await ordersRepo.getOrderByIdRepo(BigInt(orderId));
  if (!order) throw new NotFoundError("Order tidak ditemukan");

  if (BigInt(order.user_id) !== BigInt(userId)) {
    throw new Forbidden("Tidak berhak membatalkan order ini");
  }

  if (order.status !== "Pending") {
    throw new BadRequestError("Hanya order Pending yang bisa dibatalkan");
  }

  return await ordersRepo.updateOrderStatusRepo(BigInt(orderId), "Cancelled"); 
};

module.exports = {
  createOrderService,
  getOrderHistoryService,
  getOrderDetailService,
  updateOrderStatusService,
  getOrdersByUserService,
  cancelOrderService,
};
