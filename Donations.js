const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  quantity: {
    type: Number,
    required: true,
  },

  expiry: {
    type: String, // or Date if your group prefers
    required: true,
  },

  photoURL: {
    type: String,
    required: false,
  },

  description: {
    type: String,
    required: false,
  },

  donorID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",   // links to your User model
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Donation", donationSchema);
