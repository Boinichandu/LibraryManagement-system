const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please fill all fields.");
        return;
    }

    try {

        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/users/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })

        });

        const result = await response.json();

        if (result.message !== "Login Successful") {

            alert(result.message);
            return;

        }

        // Store logged-in user details
        localStorage.setItem("username", username);
        localStorage.setItem("role", result.role);
        localStorage.setItem("userId", result.userId);

        // Verify selected role
        if (role !== result.role) {
            alert("Please select the correct login role.");
            return;
        }

        // Redirect
        if (result.role === "ADMIN") {

            window.location.href = "admin/adminDashboard.html";

        } else {

            window.location.href = "dashboard.html";

        }

    } catch (error) {

        console.error(error);

        alert("Unable to connect to server.");

    }

});