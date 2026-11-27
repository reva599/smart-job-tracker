// ==========================================
// Smart Job Tracker - Applications List
// ==========================================

// ==========================================
// 1. JWT AUTHENTICATION CHECK
// ==========================================

if (!isAuthenticated()) {
    window.location.replace("login.html");
}

// ==========================================
// 2. LOGOUT
// ==========================================

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", () => {
        logout();
    });
}

// ==========================================
// 3. HTML ELEMENTS
// ==========================================

const applicationsList = document.getElementById("applicationsList");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const applicationCount = document.getElementById("applicationCount");
const emptyMessage = document.getElementById("emptyMessage");

// ==========================================
// 4. APPLICATION DATA
// ==========================================

let applications = [];

// ==========================================
// 5. HTML ESCAPING (SECURITY)
// ==========================================

function escapeHTML(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// ==========================================
// 5.1 DATE FORMATTING
// ==========================================

function formatDate(dateValue) {

    if (!dateValue || dateValue === "N/A") {
        return "N/A";
    }

    const date = new Date(dateValue);

    if (isNaN(date.getTime())) {
        return dateValue;
    }

    const day = String(date.getUTCDate()).padStart(2, "0");

    const monthNames = [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ];

    const month = monthNames[date.getUTCMonth()];
    const year = date.getUTCFullYear();

    return `${day} ${month} ${year}`;
}

// ==========================================
// 6. FETCH APPLICATIONS FROM BACKEND
// ==========================================

async function loadApplications() {

    try {
        const response = await apiGet("/applications");

        // Support common API response structures
        if (Array.isArray(response)) {
            applications = response;
        } else if (Array.isArray(response.applications)) {
            applications = response.applications;
        } else if (Array.isArray(response.data)) {
            applications = response.data;
        } else {
            applications = [];
        }

        renderApplications();

    } catch (error) {

        console.error("Failed to load applications:", error);

        applicationsList.innerHTML = `
            <tr>
                <td colspan="5">
                    Failed to load applications.
                    Please check your backend server.
                </td>
            </tr>
        `;

        if (applicationCount) {
            applicationCount.textContent = "0 applications";
        }

        if (emptyMessage) {
            emptyMessage.hidden = true;
        }
    }
}

// ==========================================
// 7. RENDER TABLE
// ==========================================

function renderApplications() {

    if (!applicationsList) return;

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedStatus = statusFilter
        ? statusFilter.value
        : "All";

    const filteredApplications = applications.filter((application) => {

        const company = String(application.company || "").toLowerCase();
        const role = String(application.role || application.job_role || "").toLowerCase();
        const location = String(application.location || "").toLowerCase();

        const matchesSearch =
            company.includes(searchTerm) ||
            role.includes(searchTerm) ||
            location.includes(searchTerm);

        const matchesStatus =
            selectedStatus === "All" ||
            application.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    // Update application count
    if (applicationCount) {
        applicationCount.textContent =
            `${filteredApplications.length} application${filteredApplications.length !== 1 ? "s" : ""}`;
    }

    // Clear previous rows
    applicationsList.innerHTML = "";

    // Empty state
    if (filteredApplications.length === 0) {

        if (emptyMessage) {
            emptyMessage.hidden = false;
        }

        return;
    }

    if (emptyMessage) {
        emptyMessage.hidden = true;
    }

    // Create table rows
    filteredApplications.forEach((application) => {

        const id = application.id;
        const company = application.company || "N/A";
        const role = application.role || application.job_role || "N/A";
        const location = application.location || "N/A";
        const rawDate = application.date || application.applied_date || application.application_date || "N/A";
        const date = formatDate(rawDate);
        const status = application.status || "Applied";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <strong>${escapeHTML(company)}</strong>
                <br>
                <span>${escapeHTML(role)}</span>
            </td>

            <td>${escapeHTML(location)}</td>

            <td>${escapeHTML(date)}</td>

            <td>
                <span class="status-badge">
                    ${escapeHTML(status)}
                </span>
            </td>

            <td>
                <button
                    class="edit-btn"
                    data-id="${escapeHTML(id)}"
                    type="button"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    data-id="${escapeHTML(id)}"
                    type="button"
                >
                    Delete
                </button>
            </td>
        `;

        applicationsList.appendChild(row);
    });

    // Attach edit events
    document.querySelectorAll(".edit-btn").forEach((button) => {
        button.addEventListener("click", () => {
            editApplication(button.dataset.id);
        });
    });

    // Attach delete events
    document.querySelectorAll(".delete-btn").forEach((button) => {
        button.addEventListener("click", () => {
            deleteApplication(button.dataset.id);
        });
    });
}

// ==========================================
// 8. SEARCH
// ==========================================

if (searchInput) {
    searchInput.addEventListener("input", renderApplications);
}

// ==========================================
// 9. STATUS FILTER
// ==========================================

if (statusFilter) {
    statusFilter.addEventListener("change", renderApplications);
}

// ==========================================
// 10. EDIT APPLICATION
// ==========================================

async function editApplication(id) {

    const application = applications.find(
        (app) => String(app.id) === String(id)
    );

    if (!application) {
        alert("Application not found.");
        return;
    }

    const company = prompt(
        "Company name:",
        application.company || ""
    );
    if (company === null) return;

    const role = prompt(
        "Job role:",
        application.role || ""
    );
    if (role === null) return;

    const location = prompt(
        "Location:",
        application.location || ""
    );
    if (location === null) return;

    const job_type = prompt(
        "Job type:",
        application.job_type || ""
    );
    if (job_type === null) return;

   const applied_date = prompt(
    "Applied date (YYYY-MM-DD):",
    application.applied_date
        ? application.applied_date.substring(0, 10)
        : ""
);
    if (applied_date === null) return;

    const status = prompt(
        "Status (Applied, Interview, Pending, Selected, Rejected):",
        application.status || "Applied"
    );
    if (status === null) return;

    const job_url = prompt(
        "Job URL:",
        application.job_url || ""
    );
    if (job_url === null) return;

    const description = prompt(
        "Job description:",
        application.description || ""
    );
    if (description === null) return;

    const resume_name = prompt(
        "Resume name:",
        application.resume_name || ""
    );
    if (resume_name === null) return;


    const trimmedAppliedDate = applied_date.trim();
    const formattedAppliedDate = /^\d{4}-\d{2}-\d{2}/.test(trimmedAppliedDate)
        ? trimmedAppliedDate.substring(0, 10)
        : trimmedAppliedDate;

    const updatedApplication = {
        company: company.trim(),
        role: role.trim(),
        location: location.trim(),
        job_type: job_type.trim(),
        applied_date: formattedAppliedDate,
        status: status.trim(),
        job_url: job_url.trim(),
        description: description.trim(),
        resume_name: resume_name.trim()
    };

    try {

        await apiPut(`/applications/${id}`, updatedApplication);

        alert("Application updated successfully!");

        await loadApplications();

    } catch (error) {

        console.error("Update failed:", error);

        alert("Failed to update application: " + error.message);
    }
}

// ==========================================
// 11. DELETE APPLICATION
// ==========================================

async function deleteApplication(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {

        await apiDelete(`/applications/${id}`);

        alert("Application deleted successfully!");

        await loadApplications();

    } catch (error) {

        console.error("Delete failed:", error);
        alert("Failed to delete application: " + error.message);
    }
}

// ==========================================
// 12. INITIALIZE PAGE
// ==========================================

loadApplications();