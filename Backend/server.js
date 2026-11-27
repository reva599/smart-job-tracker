// ==========================================
// Smart Job Tracker - Express Server
// ==========================================

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ==========================================
// 1. REQUEST LOGGER
// ==========================================

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// ==========================================
// CORS CONFIGURATION
// ==========================================

const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "http://127.0.0.1:5501",
    "http://localhost:5501",
    "https://smart-job-tracker-zltr.netlify.app"
];

// Normalize FRONTEND_URL (remove trailing slash)
if (process.env.FRONTEND_URL) {
    const frontendURL = process.env.FRONTEND_URL.replace(/\/$/, "");

    if (!allowedOrigins.includes(frontendURL)) {
        allowedOrigins.push(frontendURL);
    }
}

app.use(cors({
    origin: function (origin, callback) {

        // Allow requests without origin (Postman, server requests)
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.log("Blocked CORS origin:", origin);
        return callback(new Error("Origin not allowed by CORS"));
    },

    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],

    allowedHeaders: ["Content-Type", "Authorization"]
}));

// ==========================================
// 3. BODY PARSING
// ==========================================

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// ==========================================
// 4. ROUTES
// ==========================================

const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

// ==========================================
// 5. ROOT ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.status(200).send("Smart Job Tracker API is running");
});

// ==========================================
// 6. STATUS ROUTE
// ==========================================

app.get("/api/status", (req, res) => {
    res.status(200).json({
        message: "Smart Job Tracker API is working",
        status: "success"
    });
});

// ==========================================
// 7. 404 ROUTE
// ==========================================

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// ==========================================
// 8. INVALID JSON ERROR HANDLER
// ==========================================

app.use((error, req, res, next) => {

    if (
        error instanceof SyntaxError &&
        error.status === 400 &&
        "body" in error
    ) {
        return res.status(400).json({
            message: "Invalid JSON format in request body"
        });
    }

    next(error);
});

// ==========================================
// 9. GLOBAL ERROR HANDLER
// ==========================================

app.use((error, req, res, next) => {

    console.error("Server error:", error.message);

    // Allow only valid client error status codes
    const statusCode =
        Number.isInteger(error.statusCode) &&
        error.statusCode >= 400 &&
        error.statusCode <= 499
            ? error.statusCode
            : 500;

    let message = "Internal server error";

    // Expose only known, intentional client-facing errors
    if (statusCode === 403 && error.message === "Origin not allowed by CORS") {
        message = "Origin not allowed by CORS";
    }
        res.status(statusCode).json({
            message
        });
    });

// ==========================================
// 10. EXPORT APP
// ==========================================

module.exports = app;