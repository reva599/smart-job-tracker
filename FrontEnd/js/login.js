
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const message = document.getElementById("formMessage");

        // Clear previous message
        message.textContent = "";
        message.className = "form-message";

        try {
            // Authenticate using backend
            const response = await login(email, password);

            // Successful login
            message.className = "form-message success";
            message.textContent = response.message;

            // Redirect to dashboard
            window.location.href = "dashboard.html";

        } catch (error) {
            // Failed login
            message.className = "form-message error";
            message.textContent = error.message;
        }
    });
}
