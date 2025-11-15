const { z } = require("zod");
const { BadRequestError } = require("../utils/request");

const vendorStatus = z.enum(["pending", "approved", "rejected"]);

const validateBigIntId = z.object({
  id: z.coerce.bigint(),
});

const validateVendorIdParams = async (req, res, next) => {
  const resultValidateParams = validateBigIntId.safeParse(req.params);
  if (!resultValidateParams.success) {
    throw new BadRequestError(resultValidateParams.error.errors);
  }
  next();
};

exports.validateGetVendors = async (req, res, next) => {
  const validateQuery = z.object({
    status: vendorStatus.optional(),
    shop_name: z.string().optional(),
  });

  const resultValidateQuery = validateQuery.safeParse(req.query);
  if (!resultValidateQuery.success) {
    throw new BadRequestError(resultValidateQuery.error.errors);
  }
  next();
};

exports.validateGetVendorById = validateVendorIdParams;

exports.validateCreateVendor = async (req, res, next) => {
  const validateBody = z.object({
    shop_name: z.string().min(3),
    shop_description: z.string().optional(),
  });

  const resultValidateBody = validateBody.safeParse(req.body);
  if (!resultValidateBody.success) {
    throw new BadRequestError(resultValidateBody.error.errors);
  }

  req.body = resultValidateBody.data;

  next();
};

exports.validateUpdateVendor = async (req, res, next) => {
  validateVendorIdParams(req, res, () => {
    const validateBody = z.object({
      shop_name: z.string().min(3).optional(),
      shop_description: z.string().optional(),
      status: vendorStatus.optional(), 
    });

    const resultValidateBody = validateBody.safeParse(req.body);
    if (!resultValidateBody.success) {
      throw new BadRequestError(resultValidateBody.error.errors);
    }

    req.body = resultValidateBody.data;
    next();
  });
};

exports.validateDeleteVendor = validateVendorIdParams;
