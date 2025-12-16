const express = require("express");
const cors = require("cors");

const app = express();

// middlewares
app.use(
  cors({
    origin: "*", 
  })
);
app.use(express.json());

// routes
app.use("/api/test", require("./routes/testRoute"));
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/protected", require("./routes/protected.routes"));
app.use("/api/events", require("./routes/event.route"));
app.use("/api/rsvp", require("./routes/rsvp.routes"));
app.use("/api/feedback", require("./routes/feedback.route"));
app.use("/api/notifications", require("./routes/notification.route"));






module.exports = app;
