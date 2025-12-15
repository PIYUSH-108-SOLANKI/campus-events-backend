const Feedback = require("../models/Feedback");
const RSVP = require("../models/RSVP");

const addFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const eventId = req.params.eventId;
    const userId = req.user.id;

    // check if user RSVP'd
    const hasRSVP = await RSVP.findOne({
      event: eventId,
      user: userId,
    });

    if (!hasRSVP) {
      return res.status(403).json({
        message: "You can give feedback only if you attended the event",
      });
    }

    const feedback = await Feedback.create({
      event: eventId,
      user: userId,
      rating,
      comment,
    });

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already submitted feedback for this event",
      });
    }
    res.status(500).json({ error: error.message });
  }
};

const getEventFeedback = async (req, res) => {
  const feedbacks = await Feedback.find({ event: req.params.eventId })
    .populate("user", "name email")
    .select("rating comment createdAt");

  res.json({
    totalFeedbacks: feedbacks.length,
    feedbacks,
  });
};

module.exports = { addFeedback, getEventFeedback };
