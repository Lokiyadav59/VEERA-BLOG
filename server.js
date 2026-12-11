const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// HOME API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to VEERA BLOG API 🚀",
        creator: "VEERA YADAV",
        status: "Server Running Successfully",
        version: "1.0.0"
    });
});

// AUTHENTICATION ROUTES
app.use("/api/auth", require("./routes/authRoutes"));

// BLOG POST ROUTES
app.use("/api/posts", require("./routes/postRoutes"));

// NOT FOUND ROUTE
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

// SERVER START
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`VEERA BLOG Server running on port ${PORT}`);
});