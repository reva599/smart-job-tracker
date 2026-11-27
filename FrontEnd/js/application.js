
 // JWT Authentication check
if (!isAuthenticated()) {
    window.location.replace("login.html");
}

const applicationForm = document.getElementById("applicationForm");
const message = document.getElementById("formMessage");
const submitButton = applicationForm.querySelector('button[type="submit"]');

// 1. Detect Edit Mode from URL
const params = new URLSearchParams(window.location.search);
const editId = params.get("edit");

let editingApplication = null;

// 2. Load existing application from backend in Edit Mode
if (editId) {

    apiGet(`/applications/${editId}`)
        .then(function (response) {

            editingApplication = response.application || response;

            if (!editingApplication) {
                alert("Application not found.");
                window.location.href = "applications.html";
                return;
            }

            // Fill form using backend data
            document.getElementById("company").value =
                editingApplication.company || "";

            document.getElementById("role").value =
                editingApplication.role || "";

            document.getElementById("location").value =
                editingApplication.location || "";

            document.getElementById("jobType").value =
                editingApplication.job_type || "";

            document.getElementById("appliedDate").value =
                editingApplication.applied_date
                    ? editingApplication.applied_date.substring(0, 10)
                    : "";

            document.getElementById("status").value =
                editingApplication.status || "";

            document.getElementById("jobUrl").value =
                editingApplication.job_url || "";

            document.getElementById("description").value =
                editingApplication.description || "";

            // Change button text
            submitButton.textContent = "Update Application";

            // Change heading
            const heading = document.querySelector(".application-section h2");

            if (heading) {
                heading.textContent = "Edit Job Application";
            }

        })
        .catch(function (error) {

            console.error("Error loading application:", error);

            alert("Failed to load application.");

            window.location.href = "applications.html";

        });
}

// 3. Form submission
applicationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const company = document.getElementById("company").value.trim();
    const role = document.getElementById("role").value.trim();
    const location = document.getElementById("location").value.trim();
    const jobType = document.getElementById("jobType").value;
    const appliedDate = document.getElementById("appliedDate").value;
    const status = document.getElementById("status").value;
    const jobUrl = document.getElementById("jobUrl").value.trim();
    const description = document.getElementById("description").value.trim();

    const resumeInput = document.getElementById("resume");

    const newResumeName = resumeInput.files.length > 0
        ? resumeInput.files[0].name
        : "";

    message.className = "form-message error";

    // 4. Validate required values
    if (!company || !role || !location || !jobType || !appliedDate || !status) {
        message.textContent = "Please complete all required fields.";
        return;
    }

    // 5. Validate URL if provided
    if (jobUrl) {
        try {
            const url = new URL(jobUrl);

            if (url.protocol !== "https:" && url.protocol !== "http:") {
                message.textContent = "Job URL must use HTTP or HTTPS.";
                return;
            }
        } catch (error) {
            message.textContent = "Please enter a valid job URL.";
            return;
        }
    }

    // 6. Edit existing application (Backend API - PUT)
    if (editingApplication) {
    const updatedApplication = {
        company: company,
        role: role,
        location: location,
        job_type: jobType,
        applied_date: appliedDate.substring(0, 10),
        status: status,
        job_url: jobUrl,
        description: description,
        resume_name: newResumeName
    };
    console.log("Applied Date Value:", appliedDate);
    console.log("Applied Date Sent:", updatedApplication.applied_date);
    console.log("Update Payload:", updatedApplication);

        apiPut(`/applications/${editId}`, updatedApplication)
            .then(function (response) {

                message.className = "form-message success";
                message.textContent = "Application updated successfully!";

                console.log("Updated Application:", response);

                // Return to applications list
                setTimeout(function () {
                    window.location.href = "applications.html";
                }, 1200);

            })
            .catch(function (error) {

                message.className = "form-message error";
                message.textContent =
                    "Failed to update application: " + error.message;

                console.error("Update application error:", error);

            });

        return;
    }

    // 7. Add new application (Backend API - POST)

    // Prepare payload using backend field names
    const newApplication = {
        company: company,
        role: role,
        location: location,
        job_type: jobType,
        applied_date: appliedDate,
        status: status,
        job_url: jobUrl,
        description: description,
        resume_name: newResumeName
    };

    // Send application to backend
    apiPost("/applications", newApplication)
        .then(function (response) {

            message.className = "form-message success";
            message.textContent = "Job application saved successfully!";

            console.log("Created Application:", response);

            applicationForm.reset();

        })
        .catch(function (error) {

            message.className = "form-message error";
            message.textContent =
                "Failed to save application: " + error.message;

            console.error("Create application error:", error);

        });
});
