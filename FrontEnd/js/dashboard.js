
 // ============================================
 // 1. AUTHENTICATION CHECK
 // ============================================

 const token = getToken();
 const user = getCurrentUser();

 if (!token || !user) {
     window.location.replace("login.html");
 } else {
     const welcomeName = document.getElementById("welcomeName");

     if (welcomeName) {
         welcomeName.textContent = user.name.split(" ")[0];
     }
 }

 // ============================================
 // 2. LOGOUT FUNCTIONALITY
 // ============================================

 const logoutButton = document.getElementById("logoutButton");

 if (logoutButton) {
     logoutButton.addEventListener("click", function () {
         logout();
     });
 }

 // ============================================
 // 3. DISPLAY DASHBOARD STATISTICS
 // ============================================

 function displayStatistics(applications) {

     const totalApplications = document.getElementById("totalApplications");
     const pendingApplications = document.getElementById("pendingApplications");
     const interviewApplications = document.getElementById("interviewApplications");
     const offerApplications = document.getElementById("offerApplications");

     totalApplications.textContent = applications.length;

     // In progress (exclude Selected and Rejected)
     const inProgress = applications.filter(function (app) {
         return app.status !== "Selected" &&
                app.status !== "Rejected";
     });

     pendingApplications.textContent = inProgress.length;

     // Interviews
     const interviews = applications.filter(function (app) {
         return app.status === "Interview";
     });

     interviewApplications.textContent = interviews.length;

     // Offers (Selected)
     const offers = applications.filter(function (app) {
         return app.status === "Selected";
     });

     offerApplications.textContent = offers.length;
 }

 // ============================================
 // 4. DISPLAY RECENT APPLICATIONS
 // ============================================

 function displayRecentApplications(applications) {

     const applicationTable = document.getElementById("applicationTable");

     if (!applicationTable) {
         console.error("Application table element not found.");
         return;
     }

     applicationTable.innerHTML = "";

     // Empty state
     if (applications.length === 0) {

         applicationTable.innerHTML = `
             <tr class="empty-row">
                 <td colspan="3">
                     <span class="empty-icon">▤</span>
                     <strong>Your next opportunity starts here</strong>
                     <small>Add an application to start tracking your progress.</small>
                     <a href="application.html">
                         ＋ Add your first application
                     </a>
                 </td>
             </tr>
         `;

         return;
     }

     // Newest applications first (up to 5)
     const recentApplications = applications
         .slice()
         .sort(function (a, b) {
             return Number(b.id) - Number(a.id);
         })
         .slice(0, 5);

     recentApplications.forEach(function (app) {

         const row = document.createElement("tr");

         // Company and role
         const companyCell = document.createElement("td");

         const companyName = document.createElement("strong");
         companyName.textContent = app.company || "Unknown Company";

         const roleName = document.createElement("small");
         roleName.textContent = app.role || "Unknown Role";

         companyCell.appendChild(companyName);
         companyCell.appendChild(roleName);

         // Applied date
         const dateCell = document.createElement("td");

         const appliedDate = app.applied_date || app.appliedDate || "";

         dateCell.textContent = appliedDate
             ? String(appliedDate).substring(0, 10)
             : "—";

         // Status
         const statusCell = document.createElement("td");

         const statusBadge = document.createElement("span");
         statusBadge.className = "status-badge";
         statusBadge.textContent = app.status || "Unknown";

         statusCell.appendChild(statusBadge);

         row.appendChild(companyCell);
         row.appendChild(dateCell);
         row.appendChild(statusCell);

         applicationTable.appendChild(row);
     });
 }

 // ============================================
 // 5. FETCH APPLICATIONS FROM BACKEND
 // ============================================

 async function getApplicationsFromBackend() {

     const response = await apiGet("/applications");

     // Support different backend response structures
     if (Array.isArray(response)) {
         return response;
     }

     if (Array.isArray(response.applications)) {
         return response.applications;
     }

     if (Array.isArray(response.data)) {
         return response.data;
     }

     console.error("Unexpected applications API response:", response);
     return [];
 }

 // ============================================
 // 6. INITIALIZE DASHBOARD
 // ============================================

 async function initializeDashboard() {

     try {

         const applications = await getApplicationsFromBackend();

         displayStatistics(applications);
         displayRecentApplications(applications);

         console.log("Dashboard initialized from backend.");
         console.log("Applications loaded:", applications.length);

     } catch (error) {

         console.error("Dashboard API error:", error);

         const applicationTable = document.getElementById("applicationTable");

         if (applicationTable) {
             applicationTable.innerHTML = `
                 <tr>
                     <td colspan="3">
                         Failed to load applications from the server.
                         Please refresh the page or log in again.
                     </td>
                 </tr>
             `;
         }
     }
 }

 if (token && user) {
     initializeDashboard();
 }
