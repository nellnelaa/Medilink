const {
  getFeedbacksRepo,
  getFeedbackByIdRepo,
  createFeedbackRepo,
  updateFeedbackRepo,
  deleteFeedbackRepo,
} = require("../repositories/feedbacks_repository.js");
const {
  BadRequestError,
  NotFoundError,
  InternalServerError,
} = require("../utils/request.js");

const getFeedbacksService = async (name, email, text) => {
  return getFeedbacksRepo(name, email, text);
};

const getFeedbackByIdService = async (id) => {
  const data = await getFeedbackByIdRepo(id);
  if (!data) {
    throw new NotFoundError("Feedback is not found!");
  }
  return data;
};

const createFeedbackService = async (data) => {
  const newFeedback = await createFeedbackRepo(data);
  return newFeedback;
};

const updateFeedbackService = async (id, data) => {
  const existingFeedback = await getFeedbackByIdRepo(id);
  if (!existingFeedback) {
    throw new NotFoundError("Feedback is not found!");
  }

  const updatedFeedback = await updateFeedbackRepo(id, data);
  if (!updatedFeedback) {
    throw new InternalServerError("Failed to update Feedback");
  }

  return updatedFeedback;
};

const deleteFeedbackService = async (id) => {
  const existingFeedback = await getFeedbackByIdRepo(id);
  if (!existingFeedback) {
    throw new NotFoundError("Feedback data is not found!");
  }

  const deletedFeedback = await deleteFeedbackRepo(id);
  if (!deletedFeedback) {
    throw new InternalServerError("Failed to delete spec");
  }

  return deletedFeedback;
};

module.exports = {
  getFeedbacksService,
  getFeedbackByIdService,
  createFeedbackService,
  updateFeedbackService,
  deleteFeedbackService,
};
