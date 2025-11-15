const express = require("express");
const { authorization } = require("../middlewares/auth_middleware.js"); 
const { admin, vendor, user} = require("../constants/auth");

const {
  validateGetVendors,
  validateGetVendorById,
  validateCreateVendor,
  validateUpdateVendor,
  validateDeleteVendor,
} = require("../middlewares/vendors_middleware.js");

const {
  getVendorsController,
  getVendorByIdController,
  createVendorController,
  updateVendorController,
  deleteVendorController,
} = require("../controllers/vendors_controller.js");

const router = express.Router();

router
  .route("/")
  .get(validateGetVendors, getVendorsController)
  .post(
    authorization(admin, user),
    validateCreateVendor,
    createVendorController
  );

router
  .route("/:id")
  .get(validateGetVendorById, getVendorByIdController)
  .put(
    authorization(admin, vendor),
    validateUpdateVendor,
    updateVendorController
  )
  .delete(authorization(admin), validateDeleteVendor, deleteVendorController);

module.exports = router;
