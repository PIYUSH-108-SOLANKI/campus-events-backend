const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of hanging
})
.then(() => {
  console.log("MongoDB connection established successfully");
})
.catch((err) => {
  console.error("MongoDB connection error:", err.message);
  console.log("Server will continue without database connection...");
});

const db = mongoose.connection;

db.on("connected", () => {
  console.log("Database connected successfully");
});

db.on("disconnected", () => {
  console.log("Database disconnected");
});

db.on("error", (err) => {
  console.error("Database error:", err);
});

module.exports = db;
