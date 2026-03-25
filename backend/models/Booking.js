const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  equipment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Equipment", // 🔗 connects to Equipment model
  },
  driver: String,
  status: {
    type: String,
    default: "In Use"
  }
});

module.exports = mongoose.model("Booking", bookingSchema);