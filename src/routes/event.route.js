const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

const {
  createEvent,
  getAllEvents,
  approveEvent,
  getEventById,
  getMyEvents,
  getPendingEvents,
} = require("../controllers/event.controller");

// Organizer only
router.post(
  "/create",
  protect,
  authorizeRoles("ORGANIZER"),
  createEvent
);

// Public / Student
router.get("/", getAllEvents);
// Admin only - approve event

router.put(
  "/approve/:id",
  protect,
  authorizeRoles("ADMIN"),
  approveEvent
);

// Must come BEFORE /:id to avoid conflict
router.get(
  "/my",
  protect,
  authorizeRoles("ORGANIZER"),
  getMyEvents
);
router.get(
  "/pending",
  protect,
  authorizeRoles("ADMIN"),
  getPendingEvents
);

router.get("/:id", getEventById);


module.exports = router;