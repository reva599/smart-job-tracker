
const applicationModel = require("../models/applicationModel");

const {
    cleanString,
    isValidStatus
} = require("../utils/validation");

// Create an application error with an HTTP status
function createError(message, statusCode = 400) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

// Validate request body
function validateBody(body) {
    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {
        throw createError("Request body must be a valid JSON object");
    }
}

// Validate required string fields
function validateRequiredString(value, fieldName) {
    if (typeof value !== "string") {
        throw createError(`${fieldName} must be a string`);
    }

    if (value.trim() === "") {
        throw createError(`${fieldName} cannot be empty`);
    }
}

// Validate optional string fields
function validateOptionalString(value, fieldName) {
    if (value === undefined || value === null || value === "") {
        return null;
    }

    if (typeof value !== "string") {
        throw createError(`${fieldName} must be a string`);
    }

    const trimmedValue = value.trim();

    return trimmedValue === "" ? null : trimmedValue;
}
// Validate optional date (YYYY-MM-DD)
function validateOptionalDate(value) {
    if (value === undefined || value === null || value === "") {
        return null;
    }

    if (typeof value !== "string") {
        throw createError("Applied date must be a valid date");
    }

    const trimmedDate = value.trim();

    if (trimmedDate === "") {
        return null;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate)) {
        throw createError("Applied date must be in YYYY-MM-DD format");
    }

    const date = new Date(`${trimmedDate}T00:00:00Z`);

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== trimmedDate
    ) {
        throw createError("Applied date is invalid");
    }

    return trimmedDate;
}

// Validate optional job URL
function validateOptionalUrl(value) {
    if (value === undefined || value === null || value === "") {
        return null;
    }

    if (typeof value !== "string") {
        throw createError("Job URL must be a string");
    }

    const trimmedUrl = value.trim();

    if (trimmedUrl === "") {
        return null;
    }

    try {
        const parsedUrl = new URL(trimmedUrl);

        if (
            (parsedUrl.protocol !== "http:" &&
             parsedUrl.protocol !== "https:") ||
            !parsedUrl.hostname.includes(".")
        ) {
            throw createError("Please enter a valid HTTP or HTTPS URL");
        }

        return trimmedUrl;

    } catch (error) {
        if (error.statusCode) {
            throw error;
        }

        throw createError("Please enter a valid URL");
    }
}

// Validate ID
function validateId(idParam) {
    if (!/^\d+$/.test(String(idParam))) {
        throw createError("Invalid application ID");
    }

    const id = Number(idParam);

    if (!Number.isSafeInteger(id) || id <= 0) {
        throw createError("Invalid application ID");
    }

    return id;
}

// Validate authenticated user ID
function validateUserId(userId) {
    const id = Number(userId);

    if (!Number.isSafeInteger(id) || id <= 0) {
        throw createError("Invalid authenticated user ID", 401);
    }

    return id;
}

// Validate status
function validateApplicationStatus(status) {
    if (!isValidStatus(status)) {
        throw createError(
            "Invalid status. Allowed values: Applied, Interview, Pending, Selected, Rejected"
        );
    }

    return cleanString(status);
}

// Build validated application data
function validateApplicationData(body) {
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
    } = body;

    // Required fields
    validateRequiredString(company, "Company");
    validateRequiredString(role, "Role");
    validateRequiredString(status, "Status");

    return {
        company: cleanString(company),
        role: cleanString(role),
        location: validateOptionalString(location, "Location"),
        job_type: validateOptionalString(job_type, "Job type"),
        applied_date: validateOptionalDate(applied_date),
        status: validateApplicationStatus(status),
        job_url: validateOptionalUrl(job_url),
        description: validateOptionalString(description, "Description"),
        resume_name: validateOptionalString(resume_name, "Resume name")
    };
}

// GET all applications for a user
function getAllApplications(userId) {
    const validUserId = validateUserId(userId);

    return applicationModel.getAllApplications(validUserId);
}

// GET application by ID for a user
async function getApplicationById(idParam, userId) {
    const id = validateId(idParam);
    const validUserId = validateUserId(userId);

    return applicationModel.getApplicationById(id, validUserId);
}

// CREATE application for a user
async function createApplication(body, userId) {
    validateBody(body);

    const validUserId = validateUserId(userId);
    const applicationData = validateApplicationData(body);

    return applicationModel.createApplication(
        applicationData,
        validUserId
    );
}

// UPDATE all editable application fields for a user
async function updateApplication(idParam, userId, body) {
    const id = validateId(idParam);
    const validUserId = validateUserId(userId);

    validateBody(body);

    const applicationData = validateApplicationData(body);

    return applicationModel.updateApplication(
        id,
        validUserId,
        applicationData
    );
}

// DELETE application belonging to a user
async function deleteApplication(idParam, userId) {
    const id = validateId(idParam);
    const validUserId = validateUserId(userId);

    return applicationModel.deleteApplication(id, validUserId);
}

module.exports = {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};
