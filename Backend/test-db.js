const pool = require("./config/db");

async function testConnection() {
    try {
        const result = await pool.query(`
            SELECT
                current_database() AS database_name,
                current_user AS username,
                NOW() AS server_time
        `);

        console.log("✅ Database connection successful!");
        console.log("Database:", result.rows[0].database_name);
        console.log("User:", result.rows[0].username);
        console.log("Server Time:", result.rows[0].server_time);

    } catch (error) {
        console.error("❌ Database connection failed!");
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

testConnection();