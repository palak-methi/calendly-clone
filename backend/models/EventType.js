const mongoose = require("mongoose");

const eventTypeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  duration: {
    type: Number,
    required: true
  },

  slug: {
    type: String,
    unique: true
  },

  description: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("EventType", eventTypeSchema);