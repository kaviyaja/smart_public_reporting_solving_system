// =====================================
// Check User Login
// =====================================

checkLogin();

// =====================================
// Load Categories
// =====================================

async function loadCategories() {

    try {

        const response = await fetch(CATEGORY_API, {

            method: "GET",

            headers: getAuthHeaders()

        });

        const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        const categorySelect = document.getElementById("category");

        categorySelect.innerHTML = `
            <option value="">Select Category</option>
        `;

        result.data.forEach(category => {

            categorySelect.innerHTML += `

                <option value="${category.id}">

                    ${category.name}

                </option>

            `;

        });

    }

    catch (error) {

        console.log(error);

        alert("Unable to load categories.");

    }

}

// =====================================
// Submit Issue
// =====================================

const issueForm = document.getElementById("issueForm");

issueForm.addEventListener("submit", submitIssue);

async function submitIssue(e) {

    e.preventDefault();

    const formData = new FormData();

    formData.append(
        "title",
        document.getElementById("title").value
    );

    formData.append(
        "description",
        document.getElementById("description").value
    );

    formData.append(
        "priority",
        document.getElementById("priority").value
    );

    formData.append(
        "category_id",
        document.getElementById("category").value
    );

    formData.append(
        "address",
        document.getElementById("address").value
    );

    formData.append(
        "city",
        document.getElementById("city").value
    );

    formData.append(
        "state",
        document.getElementById("state").value
    );

    formData.append(
        "postal_code",
        document.getElementById("postal_code").value
    );

    formData.append(
        "latitude",
        document.getElementById("latitude").value
    );

    formData.append(
        "longitude",
        document.getElementById("longitude").value
    );

    const image = document.getElementById("image").files[0];

    if (image) {

        formData.append("image", image);

    }

    try {

        const response = await fetch(CREATE_ISSUE_API, {

            method: "POST",

            headers: {

                Authorization: `Bearer ${getToken()}`

            },

            body: formData

        });

        const result = await response.json();

        if (result.success) {

            alert("Issue Reported Successfully");

            window.location.href = "dashboard.html";

        }

        else {

            alert(result.message);

        }

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

    }

}