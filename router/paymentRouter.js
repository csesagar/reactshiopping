const expresss = require("express");
const paymentRouter = expresss.Router();
const { validationResult, body } = require("express-validator");
const bcrypt = require("bcryptjs");
const gravatr = require("gravatar");
// const UserTable = require("../models/User");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middlewares/TokenVerifier");
const mongoose = require('mongoose');

module.exports = paymentRouter;

