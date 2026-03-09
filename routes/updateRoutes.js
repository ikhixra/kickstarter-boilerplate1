const express = require("express");
const router = express.Router();

router.post("/project/:id/post-update", (req, res) => {
    res.send("Project update posted");
});

router.get("/project/:id/updates", (req, res) => {
    res.send("Project updates list");
});

module.exports = router;