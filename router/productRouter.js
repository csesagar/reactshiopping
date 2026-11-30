const expresss = require("express");
const productRouter = expresss.Router();
const { validationResult, body } = require("express-validator");
const bcrypt = require("bcryptjs");
const gravatr = require("gravatar");
const ProductTable = require("../models/Product");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middlewares/TokenVerifier");
const mongoose = require("mongoose");

/*
    @info : Upload a Product
    @url : http://127.0.0.1:5000/api/products/upload
    @method : post
    @fields : name , brand , price , qty , image , category , description , usage
    @access ; private

    {
    "name": "Samsung Galaxy S24",
    "brand": "Samsung",
    "price": 59999,
    "qty": 20,
    "image": "https://example.com/images/samsung-s24.jpg",
    "category": "Electronics",
    "description": "Samsung Galaxy S24 with 8GB RAM, 256GB storage and AMOLED display.",
    "usage": "Calling, gaming, photography and daily use."
}
 */
productRouter.post(
  "/upload",
  [
    body("name").not().isEmpty().withMessage("Name is Required"),
    body("brand").not().isEmpty().withMessage("Brand is Required"),
    body("price").not().isEmpty().withMessage("Price is Required"),
    body("qty").not().isEmpty().withMessage("Qty is Required"),
    body("image").not().isEmpty().withMessage("Image is Required"),
    body("category").not().isEmpty().withMessage("Category is Required"),
    body("description").not().isEmpty().withMessage("Description is Required"),
    body("usage").not().isEmpty().withMessage("Usage is Required"),
  ],
  verifyToken,
  async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).json({ errors: errors.array() });
    }
    try {
      let { name, brand, price, qty, image, category, description, usage } =
        request.body;
      let product = new ProductTable({
        name,
        brand,
        price,
        qty,
        image,
        category,
        description,
        usage,
      });
      await product.save();
      response.status(200).json({ msg: "Product is Uploaded Successfully" });
    } catch (error) {
      console.error(error);
      response.status(500).json({ errors: [{ msg: error.message }] });
    }
  },
);

/*
    @info : Get Men's Collection
    @url : http://127.0.0.1:5000/api/products/men
    @method : get
    @fields : no-fields
    @access : public
 */
productRouter.get("/men", async (request, response) => {
  try {
    let products = await ProductTable.find({ category: "MEN" });
    response.status(200).json(products);
  } catch (error) {
    console.error(error);
    response.status(500).json({ errors: [{ msg: error.message }] });
  }
});

/*
    @info : Get Women's Collection
    @url : http://127.0.0.1:5000/api/products/women
    @method : get
    @fields : no-fields
    @access : public
 */
productRouter.get("/women", async (request, response) => {
  try {
    let products = await ProductTable.find({ category: "WOMEN" });
    response.status(200).json(products);
  } catch (error) {
    console.error(error);
    response.status(500).json({ errors: [{ msg: error.message }] });
  }
});

/*
    @info : Get Kids's Collection
    @url : http://127.0.0.1:5000/api/products/kids
    @method : get
    @fields : no-fields
    @access : public
 */
productRouter.get("/kids", async (request, response) => {
  try {
    let products = await ProductTable.find({ category: "KIDS" });
    response.status(200).json(products);
  } catch (error) {
    console.error(error);
    response.status(500).json({ errors: [{ msg: error.message }] });
  }
});

/*
    @info : Get a Product
    @url : http://127.0.0.1:5000/api/products/:productId
    @method : get
    @fields : no-fields
    @access : public
 */
productRouter.get("/:productId", async (request, response) => {
  try {
    let productId = request.params.productId;
    let product = await ProductTable.findById(productId);
    if (!product) {
      return response
        .status(404)
        .json({ errors: [{ msg: "No Product Found" }] });
    }
    response.status(200).json(product);
  } catch (error) {
    console.error(error);
    response.status(500).json({ errors: [{ msg: error.message }] });
  }
});

module.exports = productRouter;
