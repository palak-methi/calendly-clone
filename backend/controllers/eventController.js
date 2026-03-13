const EventType = require("../models/EventType");

// Create Event Type
exports.createEvent = async (req, res) => {
  try {
    const { title, duration, slug, description } = req.body;

    const event = new EventType({
      title,
      duration,
      slug,
      description
    });

    const savedEvent = await event.save();

    res.status(201).json(savedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Events
exports.getEvents = async (req, res) => {
  try {
    const events = await EventType.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Event
exports.deleteEvent = async (req, res) => {
  try {
    await EventType.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};