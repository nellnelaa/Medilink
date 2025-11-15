const { successResponse } = require("../utils/response.js");
const {
  createOrderService,
  getOrderHistoryService,
  getOrderDetailService,
  getOrdersByUserService,
  updateOrderStatusService,
} = require("../services/orders_service.js");

const createOrderController = async (req, res) => {
  const userId = req.user.id; 
  const { body } = req;

  const data = await createOrderService(userId, body);
  successResponse(
    res,
    data,
    "Pesanan berhasil dibuat. Keranjang belanja telah dikosongkan."
  );
};

const getOrderHistoryController = async (req, res) => {
  const data = await getOrderHistoryService();
  const message =
    data.length === 0
      ? "Tidak ada riwayat pesanan."
      : "Riwayat pesanan berhasil dimuat.";

  successResponse(res, data, message);
};

const getOrderDetailController = async (req, res) => {
  const { id } = req.params;
  const currentUserId = req.user.id;
  const currentUserRole = req.user.role_id;

  const data = await getOrderDetailService(currentUserId, id, currentUserRole);

  successResponse(res, data, "Detail pesanan berhasil dimuat");
};

const updateOrderStatusController = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const currentUserId = req.user.id;
  const currentUserRole = req.user.role_id;

  const data = await updateOrderStatusService(
    id,
    status,
    currentUserId,
    currentUserRole
  );
  successResponse(
    res,
    data,
    `Status pesanan berhasil diperbarui menjadi ${status}`
  );
};

const getOrdersByUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    let orders = await getOrdersByUserService(userId);

    // convert semua BigInt ke string
    orders = JSON.parse(
      JSON.stringify(orders, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return successResponse(res, { data: orders });
  } catch (err) {
    console.error(err);
    return errorResponse(res, { message: "Gagal mengambil pesanan" });
  }
};


module.exports = {
  createOrderController,
  getOrderHistoryController,
  getOrderDetailController,
  updateOrderStatusController,
  getOrdersByUserController,
};
