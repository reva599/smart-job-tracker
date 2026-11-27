// Registration Form
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("formMessage");
        const submitButton = registerForm.querySelector('button[type="submit"]');

        message.className = "form-message error";
        message.textContent = "";

        // Name and email validation
        if (!name || !email) {
            message.textContent = "Name and email are required.";
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            message.textContent = "Please enter a valid email address.";
            return;
        }

        // Password validation
        if (password.length < 8) {
            message.textContent = "Password must contain at least 8 characters.";
            return;
        }

        // Confirm password validation
        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match. Please try again.";
            return;
        }

        // Prevent duplicate submissions
        submitButton.disabled = true;
        submitButton.textContent = "Creating account...";

        try {
            // Register through the backend API
            const response = await register(name, email, password);

            message.className = "form-message success";
            message.textContent =
                response.message || "Registration successful! You can now log in.";

            registerForm.reset();

        } catch (error) {
            message.className = "form-message error";
            message.textContent = error.message || "Registration failed. Please try again.";

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Create account";
        }
    });
}


// Password visibility toggle
const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("togglePassword");

if (passwordInput && toggleButton) {
    toggleButton.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleButton.textContent = "Hide Password";
        } else {
            passwordInput.type = "password";
            toggleButton.textContent = "Show Password";
        }

    });
}