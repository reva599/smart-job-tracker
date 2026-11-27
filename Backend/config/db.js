const { Pool } = require("pg");
require("dotenv").config();

// Required database environment variables
const requiredEnv = [
    "PG_HOST",
    "PG_PORT",
    "PG_DATABASE",
    "PG_USER",
    "PG_PASSWORD"
];

// Validate environment variables
const missingEnv = requiredEnv.filter(
    (variable) => !process.env[variable]
);

if (missingEnv.length > 0) {
    console.error(
        `Missing required database environment variables: ${missingEnv.join(", ")}`
    );
    process.exit(1);
}

// Create PostgreSQL connection pool
const pool = new Pool({
    host: process.env.PG_HOST,
    port: Number(process.env.PG_PORT),
    database: process.env.PG_DATABASE,
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    connectionTimeoutMillis: 5000
});

// Handle pool errors
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error.message);
});

// Export pool for other backend modules
module.exports = pool;