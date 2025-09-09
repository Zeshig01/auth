const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,   // username must be provided
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,   // email must be provided
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,   // password must be provided
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
