const expresss = require("express");
const orderRouter = expresss.Router();
const { validationResult, body } = require("express-validator");
const bcrypt = require("bcryptjs");
const gravatr = require("gravatar");
const UserTable = require("../models/User");
const OrderTable = require("../models/Order");

const jwt = require("jsonwebtoken");
const verifyToken = require("../middlewares/TokenVerifier");
const mongoose = require("mongoose");

/*
    @info : To Place an Order
    @url : http://127.0.0.1:5000/api/orders/place
    @method : post
    @fields : items , tax , total
    @access ; private
 */
orderRouter.post(
  "/place",
  [
    body("items").not().isEmpty().withMessage("Items should not be empty"),
    body("tax").not().isEmpty().withMessage("Tax should not be empty"),
    body("total").not().isEmpty().withMessage("Total should not be empty"),
  ],
  verifyToken,
  async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).json({ errors: errors.array() });
    }

    try {
      let { items, tax, total } = request.body;
      let requestUser = request.headers["user"]; // see verifyToken Logic
      let user = await UserTable.findById(requestUser.id);
      let order = new OrderTable({
        name: user.name,
        email: user.email,
        mobile: user.address.mobile,
        items: items,
        tax: tax,
        total: total,
      });
      order = await order.save(); // save to database
      response
        .status(200)
        .json({ msg: "Order Placed Successfully", order: order });
    } catch (error) {
      console.error(error);
      response.status(500).json({ errors: [{ msg: error.message }] });
    }
  },
);

/*
    @info : Get All Orders
    @url : http://127.0.0.1:5000/api/orders/
    @method : get
    @fields : no-fields
    @access ; private
 */
orderRouter.get("/", verifyToken, async (request, response) => {
  try {
    let requestUser = request.headers["user"]; // see verifyToken Logic
    let user = await UserTable.findById(requestUser.id);
    let orders = await OrderTable.find({ email: user.email });
    response.status(200).json({ orders: orders });
  } catch (error) {
    console.error(error);
    response.status(500).json({ errors: [{ msg: error.message }] });
  }
});
module.exports = orderRouter;
