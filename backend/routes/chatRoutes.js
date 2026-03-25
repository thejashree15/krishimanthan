const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  console.log("Chat API hit"); // 👈 check in terminal
  res.json({ reply: "Backend connected ✅" });
});

module.exports = router;