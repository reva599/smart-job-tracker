
function isValidRequiredString(value) {
    return (
        typeof value === "string" &&
        value.trim().length > 0
    );
}

function cleanString(value) {
    return value.trim();
}

// Allowed application statuses
const allowedStatuses = [
    "Applied",
    "Interview",
    "Pending",
    "Selected",
    "Rejected"
];

// Validate application status
function isValidStatus(status) {
    return (
        typeof status === "string" &&
        allowedStatuses.includes(status.trim())
    );
}

module.exports = {
    isValidRequiredString,
    cleanString,
    isValidStatus,
    allowedStatuses
};
