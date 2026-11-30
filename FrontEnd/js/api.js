
// Detect local development environment
const isLocalEnvironment = [
    "localhost",
    "127.0.0.1"
].includes(window.location.hostname);

// API URL for local and production environments
const API_BASE_URL = isLocalEnvironment
    ? "http://localhost:3000/api"
    : "https://smart-job-tracker-1-1mj0.onrender.com/api";


// Generic API request function
async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    // Attach JWT token if available
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers
        });

        // Parse response
        const data = await response.json();

        // Handle expired or invalid authentication
        if (
            response.status === 401 &&
            token &&
            !endpoint.includes("/auth/login") &&
            !endpoint.includes("/auth/register")
        ) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            alert("Your session has expired. Please login again.");

            window.location.href = "login.html";

            throw new Error("Session expired");
        }

        // Handle other API errors
        if (!response.ok) {
            throw new Error(data.message || "API request failed");
        }

        return data;

    } catch (error) {
        console.error("API Error:", error.message);
        throw error;
    }
}


// GET request
async function apiGet(endpoint) {
    return apiRequest(endpoint, {
        method: "GET"
    });
}


// POST request
async function apiPost(endpoint, body) {
    return apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(body)
    });
}


// PUT request
async function apiPut(endpoint, body) {
    return apiRequest(endpoint, {
        method: "PUT",
        body: JSON.stringify(body)
    });
}


// DELETE request
async function apiDelete(endpoint) {
    return apiRequest(endpoint, {
        method: "DELETE"
    });
}
