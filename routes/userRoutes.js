const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
    res.send("User registered");
});

router.post("/login", (req, res) => {
    res.send("User logged in");
});

router.post("/logout", (req, res) => {
    res.send("User logged out");
});

router.put("/:id/update", (req, res) => {
    res.send("User profile updated");
});

router.post("/:id/reset-password", (req, res) => {
    res.send("Password reset");
});

module.exports = router;