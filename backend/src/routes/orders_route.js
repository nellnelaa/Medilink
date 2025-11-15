const express = require("express");
const { authorization } = require("../middlewares/auth_middleware.js");
const { user, admin, vendor } = require("../constants/auth");

const {
  validateGetOrderHistory,
  validateGetOrderDetail,
  validateCreateOrder,
  validateUpdateOrderStatus,
} = require("../middlewares/orders_middleware.js");

const {
  createOrderController,
  getOrderHistoryController,
  getOrderDetailController,
  updateOrderStatusController,
  getOrdersByUserController,
} = require("../controllers/orders_controller.js");

const { cancelOrderService } = require("../services/orders_service.js");
cancelOrderService;

const router = express.Router();

router
  .route("/")
  .get(authorization(user, admin), validateGetOrderHistory, getOrderHistoryController)
  .post(authorization(user, admin), validateCreateOrder, createOrderController)

router
  .route("/user")
  .get(authorization(user, admin), getOrdersByUserController);


router
  .route("/:id")
  .get(authorization(user, admin), validateGetOrderDetail, getOrderDetailController);

router
  .route("/:id/status") 
  .patch(
    authorization(admin, vendor),
    validateUpdateOrderStatus,
    updateOrderStatusController
  );

router.route("/:id/cancel").patch(authorization(user), async (req, res) => {
  try {
    const canceledOrder = await cancelOrderService(req.params.id, req.user.id);
    res.json({
      success: true,
      message: "Order dibatalkan",
      data: canceledOrder,
    });
  } catch (err) {
    res.status(err.status || 500).json({
      success: false,
      message: err.message,
    });
  }
});



module.exports = router;
