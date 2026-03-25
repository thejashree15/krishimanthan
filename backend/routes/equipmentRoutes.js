const express = require("express");
const router = express.Router();
const Equipment = require("../models/Equipment");

// GET all equipment
router.get("/", async (req, res) => {
  const data = await Equipment.find();
  res.json(data);
});

// ADD equipment
router.post("/", async (req, res) => {
  const newItem = new Equipment(req.body);
  await newItem.save();
  res.json(newItem);
});

module.exports = router;