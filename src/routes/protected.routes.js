const express = require("express");
const router = express.Router();
const protect = require("../middlewares/auth.middleware");

router.get("/dashboard", protect, (req, res) => {
  res.json({
    message: "Welcome to protected route",
    user: req.user,
  });
});

module.exports = router;

