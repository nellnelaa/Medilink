const { z } = require("zod");
const { BadRequestError } = require("../utils/request");

const validateBigIntId = z.object({
  id: z.coerce.bigint(),
});

const validateProductIdParams = async (req, res, next) => {
  const resultValidateParams = validateBigIntId.safeParse(req.params);
  if (!resultValidateParams.success) {
    throw new BadRequestError(resultValidateParams.error.errors);
  }
  next();
};

exports.validateGetProducts = async (req, res, next) => {
  const validateQuery = z.object({
    name: z.string().optional(),
    category_id: z.string().optional(), 
  });

  const resultValidateQuery = validateQuery.safeParse(req.query);
  if (!resultValidateQuery.success) {
    throw new BadRequestError(resultValidateQuery.error.errors);
  }
  next();
};

exports.validateGetProductById = validateProductIdParams;

exports.validateCreateProduct = async (req, res, next) => {
  const validateBody = z.object({
    name: z.string().min(3),
    description: z.string().optional(),
    price: z.coerce.number().positive(), 
    stock: z.coerce.number().int().min(0), 
    category_id: z.string(), 
    vendor_id: z.string().optional(), 
    image_url: z.string().optional(),
    is_active: z.coerce.boolean().optional(),
  });

  const resultValidateBody = validateBody.safeParse(req.body);
  if (!resultValidateBody.success) {
    throw new BadRequestError(resultValidateBody.error.errors);
  }

  req.body = resultValidateBody.data;
  next();
};

exports.validateUpdateProduct = async (req, res, next) => {
  validateProductIdParams(req, res, () => {
    const validateBody = z.object({
      name: z.string().min(3).optional(),
      description: z.string().optional(),
      price: z.coerce.number().positive().optional(),
      stock: z.coerce.number().int().min(0).optional(),
      category_id: z.string().optional(),
      vendor_id: z.string().optional(),
      image_url: z.string().optional(),
      is_active: z.coerce.boolean().optional(),
    });

    const resultValidateBody = validateBody.safeParse(req.body);
    if (!resultValidateBody.success) {
      throw new BadRequestError(resultValidateBody.error.errors);
    }

    req.body = resultValidateBody.data;
    next();
  });
};

exports.validateDeleteProduct = validateProductIdParams;
