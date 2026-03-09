const express = require("express");
const app = express();

app.use(express.json());

// Import routes
const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");
const backerRoutes = require("./routes/backerRoutes");
const visitorRoutes = require("./routes/visitorRoutes");
const commentRoutes = require("./routes/commentRoutes");
const updateRoutes = require("./routes/updateRoutes");

// Use routes
app.use("/user", userRoutes);
app.use("/project", projectRoutes);
app.use("/backer", backerRoutes);
app.use("/visitor", visitorRoutes);
app.use("/comment", commentRoutes);
app.use("/update", updateRoutes);

// Visitor browsing
app.get("/projects", (req, res) => {
    res.send("List of projects");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});