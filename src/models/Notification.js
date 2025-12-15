const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    title: String,
    message: String,
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
    },
    role: {
      type: String,
      enum: ["STUDENT", "ORGANIZER", "ADMIN"],
      default: "STUDENT",
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
