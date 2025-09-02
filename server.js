const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();

const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");

// Set the port from environment variable or default to 3000
const port = process.env.PORT || 3000;

// Connect to MongoDB
// Use environment variable for MongoDB connection string
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log(`✅ Connected to MongoDB: ${mongoose.connection.name}`))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));

// Set view engine
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => {
  res.render("index.ejs");
});

// Controllers
const authController = require("./controllers/auth.js");
app.use("/auth", authController);

// Start server
app.listen(port, () => {
  console.log(`🚀 The express app is ready on port ${port}!`);
});
