require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");
const userRoutes = require("./routes/userRoutes");
const connectDB = require("./config/db");
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/users", userRoutes);
// Home API
app.get("/", (req, res) => {
    res.send("Welcome to CivicFix Backend API");
});
// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "CivicFix Backend is working successfully!"
    });
});
// Start Server after MongoDB connection
const PORT = process.env.PORT || 5000;
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Server could not start:", error.message);
    });
