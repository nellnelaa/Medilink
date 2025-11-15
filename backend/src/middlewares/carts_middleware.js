const { z } = require("zod");
const { BadRequestError } = require("../utils/request");

const validateIdParams = async (req, res, next) => {
  const validateParams = z.object({
    id: z.coerce.bigint(), 
  });

  const resultValidateParams = validateParams.safeParse(req.params);
  if (!resultValidateParams.success) {
    throw new BadRequestError(resultValidateParams.error.errors);
  }
  next();
};

exports.validateGetCart = (req, res, next) => next();

exports.validateAddItemToCart = async (req, res, next) => {
  const validateBody = z.object({
    product_id: z.coerce.string(), 
    quantity: z.coerce.number().int().min(1), 
  });

  const resultValidateBody = validateBody.safeParse(req.body);
  if (!resultValidateBody.success) {
    throw new BadRequestError(resultValidateBody.error.errors);
  }

  req.body = resultValidateBody.data;
  next();
};

exports.validateRemoveItemFromCart = validateIdParams;
