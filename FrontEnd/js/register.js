const registerForm = document.getElementById("registerForm");
if(registerForm){
    registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("formMessage");

    message.className = "form-message error";

    if(!name || !email) {
        message.textContent = "Name and email are required.";
        return;
    }
    //Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match. Please try again.";
        return;
    }

    const users = JSON.parse(localStorage.getItem("smartJobTrackerUsers") || "{}");

    if (users[email]) {
        message.textContent = "An account with this email already exists. Please log in.";
        return;
    }

    users[email] = { name, password };
    localStorage.setItem("smartJobTrackerUsers", JSON.stringify(users));

    message.className = "form-message success";
    message.textContent = "Registration completed successfully! You can now log in.";
    registerForm.reset();
    });
}
// 2. Password visibility toggle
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

