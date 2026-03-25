const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ ROUTES (ALL CONNECTED PROPERLY)
app.use("/api/equipment", require("./routes/equipmentRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));       // AI Recommendation
app.use("/api/chat", require("./routes/chatRoutes"));   // Chatbot

// ✅ Import model (for seeding)
const Equipment = require("./models/Equipment");

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    // 🌱 Seed Data (AUTO INSERT)
    const count = await Equipment.countDocuments();

    if (count === 0) {
      await Equipment.insertMany([
        { name: "Tractor", price: 1000, location: "Bangalore" },
        { name: "Harvester", price: 2000, location: "Mysore" }
      ]);
      console.log("🌱 Default equipment added");
    } else {
      console.log("📦 Equipment already exists");
    }
  })
  .catch(err => console.log("❌ Mongo Error:", err));

// ✅ Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});