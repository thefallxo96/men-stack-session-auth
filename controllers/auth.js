const express = require("express");
const router = express.Router();

module.exports = router;

// Placeholder for authentication routes (e.g., login, signup, logout)

router.get("/sign-up", (req, res) => {
  res.render("auth/sign-up.ejs");
});


// route

router.get("/sign-up", (req, res) => {
  res.render("auth/sign-up.ejs");
});
