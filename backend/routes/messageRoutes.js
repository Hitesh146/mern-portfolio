const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// POST /api/contact -> save contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, body } = req.body;

    if (!name || !email || !subject || !body) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const msg = await Message.create({ name, email, subject, body });
    res.status(201).json({ message: "Message saved successfully", data: msg });
  } catch (error) {
    console.error("Error saving message:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/contact -> list messages (for demo)
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
