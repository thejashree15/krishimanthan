const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  res.json({
    suggestion: "Use Tractor and Harvester for better productivity 🌾"
  });
});

module.exports = router;