const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");

const prisma = new PrismaClient();

const getFeedbacksRepo = async (name, email, text) => {
  let query = {};

  let andQuery = [];

  if (name) {
    andQuery.push({
      name: { contains: name, mode: "insensitive" },
    });
  }
  if (email) {
    andQuery.push({
      email: { contains: email, mode: "insensitive" },
    });
  }
  if (text) {
    andQuery.push({
      text: { contains: text, mode: "insensitive" },
    });
  }

  if (andQuery.length > 0) {
    query.where = {
      AND: andQuery,
    };
  }

  const searchedFeedbacks = await prisma.feedback.findMany(query);

  const serializedFeedbacks = JSONBigInt.stringify(searchedFeedbacks);
  return JSONBigInt.parse(serializedFeedbacks);
};

const getFeedbackByIdRepo = async (id) => {
  const feedback = await prisma.feedback.findFirst({
    where: {
      id: id,
    },
  });
  const serializedFeedbacks = JSONBigInt.stringify(feedback);
  return JSONBigInt.parse(serializedFeedbacks);
};

const createFeedbackRepo = async (data) => {
  const newFeedback = await prisma.feedback.create({
    data,
  });

  const serializedFeedbacks = JSONBigInt.stringify(newFeedback);
  return JSONBigInt.parse(serializedFeedbacks);
};

const updateFeedbackRepo = async (id, data) => {
  const updatedFeedback = await prisma.feedback.update({
    where: { id },
    data,
  });

  const serializedFeedbacks = JSONBigInt.stringify(updatedFeedback);
  return JSONBigInt.parse(serializedFeedbacks);
};

const deleteFeedbackRepo = async (id) => {
  const deletedFeedback = await prisma.feedback.delete({
    where: { id },
  });

  const serializedFeedbacks = JSONBigInt.stringify(deletedFeedback);
  return JSONBigInt.parse(serializedFeedbacks);
};

module.exports = {
  getFeedbacksRepo,
  getFeedbackByIdRepo,
  createFeedbackRepo,
  updateFeedbackRepo,
  deleteFeedbackRepo,
};
