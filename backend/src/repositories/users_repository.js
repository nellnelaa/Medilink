const { PrismaClient } = require("@prisma/client");
const JSONBigInt = require("json-bigint");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

const parseBigInt = (data) => {
  if (!data) return null;
  const serialized = JSONBigInt.stringify(data);
  return JSONBigInt.parse(serialized);
};

exports.createUser = async (data) => {
  const saltRounds = 10;
  data.password = await bcrypt.hash(data.password, saltRounds);

  if (data.dob) {
    data.dob = new Date(data.dob);
  }
  if (data.role_id) {
    data.role_id = parseInt(data.role_id, 10);
  }

  const newUser = await prisma.users.create({
    data,
  });

  return parseBigInt(newUser);
};

exports.getUserByEmail = async (email) => {
  const user = await prisma.users.findFirst({
    where: {
      email,
    },
  });

  return parseBigInt(user);
};

exports.getUserById = async (id) => {
  const user = await prisma.users.findFirst({
    where: {
      id,
    },
  });

  return parseBigInt(user);
};

// Tambahkan fungsi baru untuk mendapatkan user detail untuk invoice
exports.getUserByIdRepo = async (userId) => {
  const user = await prisma.users.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      username: true,
      email: true,
      contact_no: true,
      paypal_id: true,
      address: true,
      city: true,
    },
  });

  return parseBigInt(user);
};
