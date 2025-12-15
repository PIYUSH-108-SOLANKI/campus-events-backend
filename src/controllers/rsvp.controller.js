const RSVP = require("../models/RSVP");
const Event = require("../models/Event");

// STUDENT RSVP to event
const rsvpEvent = async (req, res) => {
  try {
    const eventId = req.params.eventId;

    // only approved events can be RSVP'd
    const event = await Event.findOne({ _id: eventId, approved: true });
    if (!event) {
      return res
        .status(404)
        .json({ message: "Event not found or not approved" });
    }

    const rsvp = await RSVP.create({
      event: eventId,
      user: req.user.id,
    });

    res.status(201).json({
      message: "RSVP successful",
      rsvp,
    });
  } catch (error) {
    // duplicate RSVP
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already RSVP'd to this event",
      });
    }
    res.status(500).json({ error: error.message });
  }
};
const getRSVPCount = async (req, res) => {
  const count = await RSVP.countDocuments({ event: req.params.eventId });
  res.json({ attendeesCount: count });
};
const cancelRSVP = async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const userId = req.user.id;

    const rsvp = await RSVP.findOneAndDelete({
      event: eventId,
      user: userId,
    });

    if (!rsvp) {
      return res.status(404).json({
        message: "RSVP not found for this event",
      });
    }

    res.json({
      message: "RSVP cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const getAttendeesByEvent = async (req, res) => {
  try {
    const eventId = req.params.eventId;

    const attendees = await RSVP.find({ event: eventId })
      .populate("user", "name email role")
      .select("user createdAt");

    res.json({
      eventId,
      totalAttendees: attendees.length,
      attendees,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getRSVPStatus = async (req, res) => {
  const rsvp = await RSVP.findOne({
    event: req.params.eventId,
    user: req.user.id,
  });

  res.json({ rsvped: !!rsvp });
};



module.exports = { rsvpEvent, getRSVPCount, cancelRSVP,getAttendeesByEvent,getRSVPStatus };
