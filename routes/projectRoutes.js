const express = require("express");
const router = express.Router();

router.post("/create", (req, res) => {
    res.send("Project created");
});

router.put("/:id/update", (req, res) => {
    res.send("Project updated");
});

router.post("/:id/set-funding-goal", (req, res) => {
    res.send("Funding goal set");
});

router.post("/:id/set-funding-deadline", (req, res) => {
    res.send("Funding deadline set");
});

router.get("/:id", (req, res) => {
    res.send("Project details");
});

module.exports = router;