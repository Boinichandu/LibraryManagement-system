const form = document.querySelector("form");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("agree");

    if (fullName === "") {
        alert("Please enter Full Name");
        return;
    }

    if (!email.includes("@")) {
        alert("Enter a valid Email");
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter a valid Mobile Number");
        return;
    }

    if (username === "") {
        alert("Please enter Username");
        return;
    }

    if (password.length < 8) {
        alert("Password must contain at least 8 characters");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    if (!terms.checked) {
        alert("Please accept Terms & Conditions");
        return;
    }

    const userData = {
        fullName: fullName,
        email: email,
        username: username,
        password: password,
        role: "USER"
    };

    try {

        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/users/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)

        });

        const result = await response.text();

        alert(result);

        if (result === "Registration Successful") {
            window.location.href = "login.html";
        }

    } catch (error) {

        alert("Unable to connect to server.");

        console.error(error);

    }

});