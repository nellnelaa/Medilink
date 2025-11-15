const express = require("express");
const { authorization } = require("../middlewares/auth_middleware.js");
const {
  validateGetFeedbacks,
  validateGetFeedbackById,
  validateCreateFeedback,
  validateUpdateFeedback,
  validateDeleteFeedback,
} = require("../middlewares/feedbacks_middleware.js");
const {
  getFeedbacksController, 
  getFeedbackByIdController,
  createFeedbackController,
  updateFeedbackController,
  deleteFeedbackController,
} = require("../controllers/feedbacks_controller.js");
const { user,admin } = require("../constants/auth");

const router = express.Router();

router
  .route("/")
  .get(validateGetFeedbacks, getFeedbacksController)
  .post(authorization(user), validateCreateFeedback, createFeedbackController);

router
  .route("/:id")
  .get(validateGetFeedbackById, getFeedbackByIdController)
  .put(authorization(admin),validateUpdateFeedback, updateFeedbackController)
  .delete(authorization(admin),validateDeleteFeedback, deleteFeedbackController);

module.exports = router;
