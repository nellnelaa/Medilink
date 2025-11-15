const { successResponse } = require("../utils/response.js");
const {
  getFeedbacksService,
  getFeedbackByIdService,
  createFeedbackService,
  updateFeedbackService,
  deleteFeedbackService,
} = require("../services/feedbacks_service.js");

const getFeedbacksController = async (req, res) => {
  const { name, email, text } = req.query;

  const data = await getFeedbacksService(name, email, text);

  const message =
    data.length === 0 ? "Feedback tidak ditemukan." : "Request berhasil";
  successResponse(res, data, message);
};

const getFeedbackByIdController = async (req, res) => {
  const { id } = req.params;
  const data = await getFeedbackByIdService(id);
  successResponse(res, data);
};

const createFeedbackController = async (req, res) => {
  const user_id = req.user ? req.user.id : null;
  const { body } = req;
  if (user_id) {
    body.user_id = user_id;
  }
  const data = await createFeedbackService(body);
  successResponse(res, data);
};

const updateFeedbackController = async (req, res) => {
  const { id } = req.params;
  const { body } = req;

  const data = await updateFeedbackService(id, body);
  if (!data) throw new BadRequestError("Missing update data.");
  successResponse(res, data);
};

const deleteFeedbackController = async (req, res) => {
  const { id } = req.params;
  const data = await deleteFeedbackService(id);
  successResponse(res, data);
};

module.exports = {
  getFeedbacksController,
  getFeedbackByIdController,
  createFeedbackController,
  updateFeedbackController,
  deleteFeedbackController,
};
