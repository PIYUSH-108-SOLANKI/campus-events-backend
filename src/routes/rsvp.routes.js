const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");
const { rsvpEvent, getRSVPCount, cancelRSVP, getAttendeesByEvent, getRSVPStatus } = require("../controllers/rsvp.controller");

// STUDENT ONLY
router.post(
  "/:eventId",
  protect,
  authorizeRoles("STUDENT"),
  rsvpEvent
);
router.get("/count/:eventId", getRSVPCount);
// Student cancel RSVP
router.delete(
  "/:eventId",
  protect,
  authorizeRoles("STUDENT"),
  cancelRSVP
);
// Organizer / Admin - view attendee list
router.get(
  "/attendees/:eventId",
  protect,
  authorizeRoles("ORGANIZER", "ADMIN"),
  getAttendeesByEvent
);

router.get(
  "/status/:eventId",
  protect,
  authorizeRoles("STUDENT"),
  getRSVPStatus
);


module.exports = router;
