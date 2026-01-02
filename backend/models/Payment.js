const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  residentName: String,
  month: String,
  amount: Number,
  status: String
});

module.exports = mongoose.model("Payment", PaymentSchema);
