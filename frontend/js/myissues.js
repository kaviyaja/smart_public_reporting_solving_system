// =====================================
// Check Login
// =====================================

checkLogin();

let allIssues = [];

// =====================================
// Load My Issues
// =====================================

async function loadMyIssues() {

    try {

        const response = await fetch(MY_ISSUES_API, {

            method: "GET",

            headers: getAuthHeaders()

        });

        const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        allIssues = result.data;

        displayIssues(allIssues);

    }

    catch (error) {

        console.log(error);

        alert("Unable to load issues.");

    }

}

// =====================================
// Display Issues
// =====================================

function displayIssues(issues) {

    const table = document.getElementById("issueTable");

    table.innerHTML = "";

    if (issues.length === 0) {

        table.innerHTML = `

            <tr>

                <td colspan="5">

                    No Issues Found

                </td>

            </tr>

        `;

        return;

    }

    issues.forEach(issue => {

        let statusClass = "";

        if (issue.status === "Pending") {

            statusClass = "pending";

        }

        else if (issue.status === "Assigned") {

            statusClass = "assigned";

        }

        else if (issue.status === "In Progress") {

            statusClass = "progress";

        }

        else if (issue.status === "Resolved") {

            statusClass = "resolved";

        }

        else {

            statusClass = "rejected";

        }

        table.innerHTML += `

        <tr>

            <td>${issue.title}</td>

            <td>${issue.priority}</td>

            <td class="${statusClass}">

                ${issue.status}

            </td>

            <td>${issue.city || "-"}</td>

            <td>

                <button

                    class="edit-btn"

                    onclick="editIssue('${issue.id}')">

                    Edit

                </button>

                <button

                    class="delete-btn"

                    onclick="deleteIssue('${issue.id}')">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// =====================================
// Search
// =====================================

function searchIssues() {

    const keyword = document

        .getElementById("search")

        .value

        .toLowerCase();

    const filtered = allIssues.filter(issue =>

        issue.title.toLowerCase().includes(keyword)

    );

    displayIssues(filtered);

}

// =====================================
// Filter Status
// =====================================

function filterStatus() {

    const status = document

        .getElementById("statusFilter")

        .value;

    if (status === "") {

        displayIssues(allIssues);

        return;

    }

    const filtered = allIssues.filter(issue =>

        issue.status === status

    );

    displayIssues(filtered);

}

// =====================================
// Delete Issue
// =====================================

async function deleteIssue(id) {

    const confirmDelete = confirm(

        "Are you sure you want to delete this issue?"

    );

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(

            `${CREATE_ISSUE_API}/${id}`,

            {

                method: "DELETE",

                headers: getAuthHeaders()

            }

        );

        const result = await response.json();

        alert(result.message);

        loadMyIssues();

    }

    catch (error) {

        console.log(error);

        alert("Unable to delete issue.");

    }

}

// =====================================
// Edit Issue
// =====================================

async function editIssue(id) {

    const title = prompt(

        "Enter New Title"

    );

    if (!title) {

        return;

    }

    const description = prompt(

        "Enter New Description"

    );

    if (!description) {

        return;

    }

    try {

        const response = await fetch(

            `${CREATE_ISSUE_API}/${id}`,

            {

                method: "PUT",

                headers: getAuthHeaders(),

                body: JSON.stringify({

                    title,

                    description

                })

            }

        );

        const result = await response.json();

        alert(result.message);

        loadMyIssues();

    }

    catch (error) {

        console.log(error);

        alert("Unable to update issue.");

    }

}