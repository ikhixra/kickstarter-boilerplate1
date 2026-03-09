const express = require("express");
const router = express.Router();

router.post("/project/:id/comment", (req, res) => {
    res.send("Comment added");
});

router.get("/project/:id/comments", (req, res) => {
    res.send("Project comments");
});

module.exports = router;