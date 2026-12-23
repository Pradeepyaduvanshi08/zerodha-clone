const { Schema, model } = require("mongoose");

const HoldingsSchema = new Schema({
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  avg: { type: Number, required: true },
  price: { type: Number, required: true },
  net: String,
  day: String,
  isLoss: Boolean,
});

module.exports = { HoldingsModel: model("holding", HoldingsSchema) };