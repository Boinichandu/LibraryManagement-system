// ===============================
// ADMIN DASHBOARD NAVIGATION
// ===============================

// Add Book
function goToAddBook() {

    window.location.href = "addBook.html";

}

// Manage Books
function goToManageBooks() {

    window.location.href = "manageBooks.html";

}

// Borrow Requests
function goToBorrowRequests() {

    window.location.href = "borrowRequests.html";

}

// Return Requests
function goToReturnRequests() {

    window.location.href = "returnRequestsAdmin.html";

}

// Manage Users
function goToManageUsers() {

    window.location.href = "manageUsers.html";

}

// Reports
function goToReports() {

    window.location.href = "reports.html";

}

// Logout
function logout() {

    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        window.location.href = "adminLogin.html";

    }

}