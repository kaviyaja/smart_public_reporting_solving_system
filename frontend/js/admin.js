// =====================================
// Check Login
// =====================================

checkLogin();

let users = [];
let issues = [];
let categories = [];

// =====================================
// Load Dashboard
// =====================================

async function loadAdminDashboard() {

    const user = getCurrentUser();

if (!user || user.role !== "admin") {

    alert("Admin login required");

    window.location.href = "login.html";

    return;

}

    document.getElementById("adminName").innerHTML =
        "Welcome, " + user.full_name;

    await loadUsers();

    await loadIssues();

    await loadCategories();

}

// =====================================
// Load Users
// =====================================

async function loadUsers() {

    try {

        const response = await fetch(USERS_API, {

    method: "GET",

    headers: getAuthHeaders()

});

if (!response.ok) {

    console.log(await response.text());

    return;

}

const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        users = result.data;

        document.getElementById("totalUsers").innerHTML =
            users.length;

        const table =
            document.getElementById("usersTable");

        table.innerHTML = "";

        users.forEach(user => {

            table.innerHTML += `

            <tr>

                <td>${user.full_name}</td>

                <td>${user.email}</td>

                <td>${user.phone}</td>

                <td>${user.role}</td>

            </tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// =====================================
// Load Issues
// =====================================

async function loadIssues() {

    try {

        const response = await fetch(ADMIN_ISSUES_API, {
    method: "GET",
    headers: getAuthHeaders()
});

if (!response.ok) {
    console.log(await response.text());
    return;
}

const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        issues = result.data;

        document.getElementById("totalIssues").innerHTML =
            issues.length;

        let pending = 0;

        let resolved = 0;

        issues.forEach(issue => {

            if (issue.status === "Pending") {

                pending++;

            }

            if (issue.status === "Resolved") {

                resolved++;

            }

        });

        document.getElementById("pendingIssues").innerHTML =
            pending;

        document.getElementById("resolvedIssues").innerHTML =
            resolved;

        const table =
            document.getElementById("issuesTable");

        table.innerHTML = "";

        issues.forEach(issue => {

            table.innerHTML += `

            <tr>

                <td>${issue.title}</td>

                <td>${issue.city || "-"}</td>

                <td>${issue.priority}</td>

                <td>${issue.status}</td>

                <td>

                    <button

                        class="status-btn"

                        onclick="changeStatus('${issue.id}')">

                        Change Status

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// =====================================
// Change Issue Status
// =====================================

async function changeStatus(id) {

    const status = prompt(
        "Enter Status:\n\nPending\nAssigned\nIn Progress\nResolved\nRejected"
    );

    if (!status) {
        return;
    }

    try {

        const response = await fetch(
    `${UPDATE_ISSUE_STATUS_API}/${id}/status`,
    {
        method: "PUT",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status
        })
    }
);

if (!response.ok) {
    console.log(await response.text());
    return;
}

const result = await response.json();

        if (result.success) {

            alert("Issue Status Updated Successfully");

            loadIssues();

        } else {

            alert(result.message);

        }

    }
    catch (error) {

        console.log(error);

        alert("Unable to update status.");

    }

}

// =====================================
// Load Categories
// =====================================

async function loadCategories() {

    try {

        const response = await fetch(ADMIN_CATEGORY_API, {
    method: "GET",
    headers: getAuthHeaders()
});

if (!response.ok) {
    console.log(await response.text());
    return;
}

const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        categories = result.data;

        const table = document.getElementById("categoryTable");

        table.innerHTML = "";

        categories.forEach(category => {

            table.innerHTML += `

            <tr>

                <td>${category.name}</td>

                <td>${category.description || "-"}</td>

                <td>

                    <button

                        class="edit-btn"

                        onclick="editCategory('${category.id}')">

                        Edit

                    </button>

                    <button

                        class="delete-btn"

                        onclick="deleteCategory('${category.id}')">

                        Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// =====================================
// Add Category
// =====================================

async function addCategory() {

    const name = document

        .getElementById("categoryName")

        .value;

    const description = document

        .getElementById("categoryDescription")

        .value;

    if (name === "") {

        alert("Category name is required.");

        return;

    }

    try {

        const response = await fetch(
    ADMIN_CATEGORY_API,
    {
        method: "POST",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            description
        })
    }
);

if (!response.ok) {

    console.log(await response.text());

    return;

}

const result = await response.json();

        alert(result.message);

        document.getElementById("categoryName").value = "";

        document.getElementById("categoryDescription").value = "";

        loadCategories();

    }

    catch (error) {

        console.log(error);

        alert("Unable to add category.");

    }

}

// =====================================
// Delete Category
// =====================================

async function deleteCategory(id) {

    const confirmDelete = confirm(

        "Delete this category?"

    );

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(

            `${ADMIN_CATEGORY_API}/${id}`,

            {

                method: "DELETE",

                headers: getAuthHeaders()

            }

        );

        if (!response.ok) {

    console.log(await response.text());

    return;

}

const result = await response.json();

        alert(result.message);

        loadCategories();

    }

    catch (error) {

        console.log(error);

        alert("Unable to delete category.");

    }

}
// =====================================
// Edit Category
// =====================================

async function editCategory(id) {

    const category = categories.find(c => c.id === id);

    if (!category) {

        alert("Category not found.");

        return;

    }

    const name = prompt(

        "Enter Category Name",

        category.name

    );

    if (!name) {

        return;

    }

    const description = prompt(

        "Enter Description",

        category.description || ""

    );

    try {
const response = await fetch(
    `${ADMIN_CATEGORY_API}/${id}`,
    {
        method: "PUT",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            description
        })
    }
);

if (!response.ok) {

    console.log(await response.text());

    return;

}

const result = await response.json();

        alert(result.message);

        loadCategories();

    }

    catch (error) {

        console.log(error);

        alert("Unable to update category.");

    }

}

// =====================================
// Refresh Dashboard
// =====================================

async function refreshDashboard() {

    await loadUsers();

    await loadIssues();

    await loadCategories();

}

// =====================================
// Logout
// =====================================

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "login.html";

}