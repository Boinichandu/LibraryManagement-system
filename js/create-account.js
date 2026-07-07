// ===============================
// CREATE ACCOUNT VALIDATION
// ===============================

// Get Form
const form = document.querySelector("form");

// Get Input Fields
const fullName = document.querySelector("input[type='text']");
const email = document.querySelector("input[type='email']");
const mobile = document.querySelector("input[type='tel']");
const password = document.querySelectorAll("input[type='password']")[0];
const confirmPassword = document.querySelectorAll("input[type='password']")[1];
const terms = document.getElementById("agree");

// Form Submit
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Full Name Validation
    if (fullName.value.trim() === "") {
        alert("Please enter your Full Name.");
        fullName.focus();
        return;
    }

    // Email Validation
    if (!email.value.includes("@") || !email.value.includes(".")) {
        alert("Please enter a valid Email Address.");
        email.focus();
        return;
    }

    // Mobile Validation
    if (!/^[0-9]{10}$/.test(mobile.value)) {
        alert("Please enter a valid 10-digit Mobile Number.");
        mobile.focus();
        return;
    }

    // Password Length
    if (password.value.length < 8) {
        alert("Password must contain at least 8 characters.");
        password.focus();
        return;
    }

    // Password Match
    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match.");
        confirmPassword.focus();
        return;
    }

    // Terms & Conditions
    if (!terms.checked) {
        alert("Please accept the Library Terms & Conditions.");
        return;
    }

    // Success Message
    alert("Account Created Successfully!");

    // Redirect to Login Page
    window.location.href = "login.html";

});