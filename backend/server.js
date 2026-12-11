
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// CORS
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// HOME API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to VEERA BLOG API",
        creator: "VEERA YADAV",
        status: "Server Running Successfully"
    });
});

// AUTH ROUTES
app.use("/api/auth", require("./routes/authRoutes"));

// BLOG ROUTES
app.use("/api/posts", require("./routes/postRoutes"));

// ERROR HANDLER
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Server error",
        error: err.message
    });
});

// NOT FOUND
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

// DATABASE AND SERVER
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`VEERA BLOG Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
    });
