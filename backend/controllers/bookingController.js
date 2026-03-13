const Booking = require("../models/Booking");


// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const { eventId, inviteeName, inviteeEmail, date, startTime, endTime } = req.body;

    // Check if slot already booked
    const existingBooking = await Booking.findOne({
      date,
      startTime
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "This time slot is already booked"
      });
    }

    const booking = new Booking({
      eventId,
      inviteeName,
      inviteeEmail,
      date,
      startTime,
      endTime
    });

    const savedBooking = await booking.save();

    res.status(201).json(savedBooking);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all bookings
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("eventId");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};