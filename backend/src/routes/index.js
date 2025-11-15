const express = require("express");
const authRouter = require("./auth_route");
// const studentsRouter = require("./students_route");
// const tagsRouter = require("./tags_route");
const productsRouter = require("./products_route");
const categoriesRouter = require("./categories_route");
const feedbacksRouter = require("./feedbacks_route");
const vendorsRouter = require("./vendors_route");
const cartsRouter = require("./carts_route");
const ordersRouter = require("./orders_route");

const router = express.Router();

router.use("/auth", authRouter);
// router.use("/students", studentsRouter);
// router.use("/tags", tagsRouter);
router.use("/products", productsRouter);
router.use("/categories", categoriesRouter);
router.use("/feedbacks", feedbacksRouter);
router.use("/vendors", vendorsRouter);
router.use("/carts", cartsRouter);
router.use("/orders", ordersRouter);

module.exports = router;
