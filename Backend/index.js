// ==========================================
// Smart Job Tracker - Server Entry Point
// ==========================================

require("dotenv").config();

// Validate JWT secret before loading the application
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("Startup failed: JWT_SECRET is missing or too weak.");
    process.exit(1);
}

const app = require("./server");

// Configurable port
const PORT = process.env.PORT || 3000;

// Start server
const server = app.listen(PORT, () => {
    console.log(`Smart Job Tracker server running on port ${PORT}`);
});

// Handle server startup errors
server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use.`);
    } else {
        console.error("Server startup error:", err.message);
    }

    process.exit(1);
});