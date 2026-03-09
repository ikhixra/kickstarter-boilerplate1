const express = require("express");
const router = express.Router();

router.post("/create-profile", (req, res) => {
    res.send("Backer profile created");
});

router.post("/project/:id/invest", (req, res) => {
    res.send("Project funded");
});

router.post("/project/:id/cancel-investment", (req, res) => {
    res.send("Investment cancelled");
});

router.get("/investor/:id/funded-projects", (req, res) => {
    res.send("List of funded projects");
});

module.exports = router;