
/* =========================
   AUTHENTICATION FUNCTIONS
========================= */

// Register new user
async function register(name, email, password) {
    try {
        const response = await apiPost("/auth/register", {
            name,
            email,
            password
        });

        return response;

    } catch (error) {
        throw error;
    }
}


// Login existing user
async function login(email, password) {
    try {
        const response = await apiPost("/auth/login", {
            email,
            password
        });

        // Store JWT token after successful login
        if (response.token) {
            localStorage.setItem("token", response.token);
        }

        // Store user information
        if (response.user) {
            localStorage.setItem(
                "user",
                JSON.stringify(response.user)
            );
        }

        return response;

    } catch (error) {
        throw error;
    }
}


// Logout user
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
}


// Check whether user is authenticated
function isAuthenticated() {
    return !!localStorage.getItem("token");
}


// Get stored JWT token
function getToken() {
    return localStorage.getItem("token");
}


// Get stored user information
function getCurrentUser() {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
}
