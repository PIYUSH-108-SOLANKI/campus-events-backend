const mongoose = require("mongoose");

const rsvpSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// prevent same user from RSVP-ing twice
rsvpSchema.index({ event: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("RSVP", rsvpSchema);
