const pool = require("../config/db");

// GET all applications for a specific user
async function getAllApplications(userId) {
    const result = await pool.query(
        `SELECT * FROM applications
         WHERE user_id = $1
         ORDER BY id ASC`,
        [userId]
    );

    return result.rows;
}

// GET application by ID for a specific user
async function getApplicationById(id, userId) {
    const result = await pool.query(
        `SELECT * FROM applications
         WHERE id = $1 AND user_id = $2`,
        [id, userId]
    );

    return result.rows[0] || null;
}

// CREATE application for a specific user
async function createApplication(applicationData, userId) {
    const {
        company,
        role,
        location,
        job_type,
        applied_date,
        status,
        job_url,
        description,
        resume_name
    } = applicationData;

    const result = await pool.query(
        `INSERT INTO applications
        (company, role, location, job_type, applied_date, status,
         job_url, description, resume_name, user_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *`,
        [
            company,
            role,
            location,
            job_type,
            applied_date,
            status,
            job_url,
            description,
            resume_name,
            userId
        ]
    );

    return result.rows[0];
}

// UPDATE application for a specific user
async function updateApplication(id, userId, applicationData) {
    const {
        company,
        role,
        location,
        job_type,
        applied_date,
        status,
        job_url,
        description,
        resume_name
    } = applicationData;

    const result = await pool.query(
        `UPDATE applications
         SET company = $1,
             role = $2,
             location = $3,
             job_type = $4,
             applied_date = $5,
             status = $6,
             job_url = $7,
             description = $8,
             resume_name = $9
         WHERE id = $10 AND user_id = $11
         RETURNING *`,
        [
            company,
            role,
            location,
            job_type,
            applied_date,
            status,
            job_url,
            description,
            resume_name,
            id,
            userId
        ]
    );

    return result.rows[0] || null;
}

// DELETE application for a specific user
async function deleteApplication(id, userId) {
    const result = await pool.query(
        `DELETE FROM applications
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [id, userId]
    );

    return result.rows[0] || null;
}

module.exports = {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};