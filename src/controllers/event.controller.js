const Event = require("../models/Event");
const Notification = require("../models/Notification");


const createEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      location,
      organizer: req.user.id, // from JWT
    });

    res.status(201).json({
      message: "Event created successfully (pending admin approval)",
      event,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({ approved: true }).populate(
      "organizer",
      "name email"
    );

    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const approveEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    event.approved = true;
    await event.save();

    const notification = await Notification.create({
      title: "New Event Approved",
      message: `${event.title} is happening soon!`,
      event: event._id,
      role: "STUDENT",
    });

    // 🔥 SOCKET EMIT
    global.io.emit("new-notification", notification);

    res.json({
      message: "Event approved & notification sent",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event || !event.approved) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
const getMyEvents = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const events = await Event.find({
      organizer: req.user.id,  // Changed from createdBy to organizer
    });

    res.json(events);
  } catch (err) {
    console.error("GET MY EVENTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
const getPendingEvents = async (req, res) => {
  try {
    const events = await Event.find({ approved: false })
      .populate("organizer", "name email");

    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch pending events" });
  }
};
module.exports = { createEvent, getAllEvents, approveEvent, getEventById,getMyEvents,getPendingEvents };
