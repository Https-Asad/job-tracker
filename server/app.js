
const express = require("express");
const cors = require("cors");

const jobRoutes = require("./routes/jobRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Job Tracker API is running"
    });
});


app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Job Tracker API is running"
    });
});

app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);


module.exports = app;
