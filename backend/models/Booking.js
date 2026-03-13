const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "EventType"
  },

  inviteeName: {
    type: String,
    required: true
  },

  inviteeEmail: {
    type: String,
    required: true
  },

  date: {
    type: String,
    required: true
  },

  startTime: {
    type: String,
    required: true
  },

  endTime: {
    type: String,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);