const { z } = require("zod");
const { BadRequestError } = require("../utils/request");

const validateBigIntId = z.object({
  id: z.coerce.bigint(),
});

exports.validateGetOrderDetail = async (req, res, next) => {
  const resultValidateParams = validateBigIntId.safeParse(req.params);
  if (!resultValidateParams.success) {
    throw new BadRequestError(resultValidateParams.error.errors);
  }
  next();
};

exports.validateCreateOrder = async (req, res, next) => {
  const validateBody = z.object({
    shipping_address: z.string().min(10, "Alamat pengiriman harus detail."),
    payment_method: z.string().min(3),
  });

  const resultValidateBody = validateBody.safeParse(req.body);
  if (!resultValidateBody.success) {
    throw new BadRequestError(resultValidateBody.error.errors);
  }

  req.body = resultValidateBody.data;
  next();
};

exports.validateGetOrderHistory = (req, res, next) => next();

const orderStatusType = z.enum([
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
]);

exports.validateUpdateOrderStatus = async (req, res, next) => {
  await exports.validateGetOrderDetail(req, res, () => {
    const validateBody = z.object({
      status: orderStatusType,
    });

    const resultValidateBody = validateBody.safeParse(req.body);
    if (!resultValidateBody.success) {
      throw new BadRequestError(resultValidateBody.error.errors);
    }

    req.body = resultValidateBody.data;
    next();
  });
};
