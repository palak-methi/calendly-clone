const Availability = require("../models/Availability");

// Create availability
exports.createAvailability = async (req, res) => {
  try {
    const { day, startTime, endTime } = req.body;

    const availability = new Availability({
      day,
      startTime,
      endTime
    });

    const savedAvailability = await availability.save();

    res.status(201).json(savedAvailability);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get availability
exports.getAvailability = async (req, res) => {
  try {
    const availability = await Availability.find();
    res.json(availability);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete availability
exports.deleteAvailability = async (req, res) => {
  try {
    await Availability.findByIdAndDelete(req.params.id);
    res.json({ message: "Availability deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};