const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
  name: String,
  price: Number,
  location: String,
});

module.exports = mongoose.model("Equipment", equipmentSchema);