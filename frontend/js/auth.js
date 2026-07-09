// ======================================
// Register User
// ======================================

async function registerUser(event) {

    event.preventDefault();

    const full_name = document.getElementById("full_name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const password = document.getElementById("password").value.trim();

    if (!full_name || !email || !phone || !password) {

        alert("Please fill all fields.");

        return;

    }

    try {

        const response = await fetch(REGISTER_API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                full_name,

                email,

                phone,

                password

            })

        });

        const data = await response.json();

        if (data.success) {

            alert("Registration Successful");

            window.location.href = "login.html";

        }

        else {

            alert(data.message);

        }

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

    }

}

// ======================================
// Login User
// ======================================

async function loginUser(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    if (!email || !password) {

        alert("Please fill all fields.");

        return;

    }

    try {

        const response = await fetch(LOGIN_API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                email,

                password

            })

        });

        const data = await response.json();

        if (data.success) {

            localStorage.setItem(

                TOKEN_KEY,

                data.token

            );

            localStorage.setItem(

                USER_KEY,

                JSON.stringify(data.user)

            );

            alert("Login Successful");

            if (data.user.role === "admin") {

                window.location.href = "admin.html";

            }

            else {

                window.location.href = "dashboard.html";

            }

        }

        else {

            alert(data.message);

        }

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

    }

}

// ======================================
// Logout
// ======================================

function logout() {

    localStorage.removeItem(TOKEN_KEY);

    localStorage.removeItem(USER_KEY);

    window.location.href = "login.html";

}

// ======================================
// Check Login
// ======================================

function checkLogin() {

    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {

        window.location.href = "login.html";

    }

}

// ======================================
// Get Token
// ======================================

function getToken() {

    return localStorage.getItem(TOKEN_KEY);

}

// ======================================
// Get Logged User
// ======================================

function getCurrentUser() {

    return JSON.parse(

        localStorage.getItem(USER_KEY)

    );

}

// ======================================
// Authorization Header
// ======================================

function getAuthHeaders() {

    return {

        "Content-Type": "application/json",

        "Authorization": `Bearer ${getToken()}`

    };

}