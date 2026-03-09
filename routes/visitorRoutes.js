const express = require("express");
const router = express.Router();

router.post("/create-profile", (req, res) => {
    res.send("Visitor profile created");
});

router.put("/:id/update-profile", (req, res) => {
    res.send("Visitor profile updated");
});

router.get("/projects", (req, res) => {
    res.send("All projects");
});

router.get("/projects/category", (req, res) => {
    res.send("Projects by category");
});

module.exports = router;