const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  sender: String,
  message: String,
  room: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Message", MessageSchema);