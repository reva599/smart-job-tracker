
const { Pool } = require("pg");
require("dotenv").config();

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("DATABASE_URL exists:", Boolean(process.env.DATABASE_URL));
console.log("DATABASE_URL length:", process.env.DATABASE_URL?.length || 0);

// Support either a hosted database URL or local PostgreSQL settings.
const databaseUrl = process.env.DATABASE_URL?.trim();

const requiredEnv = databaseUrl
    ? []
    : [
        "PG_HOST",
        "PG_PORT",
        "PG_DATABASE",
        "PG_USER",
        "PG_PASSWORD"
    ];

// Validate required environment variables.
const missingEnv = requiredEnv.filter(
    (variable) => !process.env[variable]
);

if (missingEnv.length > 0) {
    console.error(
        `Missing required database environment variables: ${missingEnv.join(", ")}`
    );
    process.exit(1);
}

// Configure the PostgreSQL connection.
const poolConfig = databaseUrl
    ? {
        // Hosted PostgreSQL (Neon).
        // Keep sslmode=require in the supplied connection URL.
        connectionString: databaseUrl,
        connectionTimeoutMillis: 5000
    }
    : {
        // Local PostgreSQL.
        host: process.env.PG_HOST,
        port: Number(process.env.PG_PORT),
        database: process.env.PG_DATABASE,
        user: process.env.PG_USER,
        password: process.env.PG_PASSWORD,
        connectionTimeoutMillis: 5000
    };

const pool = new Pool(poolConfig);

// Handle unexpected PostgreSQL pool errors.
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error.message);
});

module.exports = pool;
