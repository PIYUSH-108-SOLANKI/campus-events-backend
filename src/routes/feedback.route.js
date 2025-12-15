const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");
const { addFeedback, getEventFeedback } = require("../controllers/feedback.controller");

// Student feedback
router.post(
  "/:eventId",
  protect,
  authorizeRoles("STUDENT"),
  addFeedback
);
// Organizer / Admin view feedback
router.get(
  "/:eventId",
  protect,
  authorizeRoles("ORGANIZER", "ADMIN"),
  getEventFeedback
);

module.exports = router;
