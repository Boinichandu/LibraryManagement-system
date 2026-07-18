window.onload = async function () {
    await loadSummary();
};

async function loadSummary() {
    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/users/dashboard-summary");
        const summary = await response.json();

        document.getElementById("totalBooks").innerText = summary.totalBooks;
        document.getElementById("totalUsers").innerText = summary.totalUsers;
        document.getElementById("borrowedBooks").innerText = summary.borrowedBooks;
        document.getElementById("pendingRequests").innerText = summary.pendingRequests;
    } catch (error) {
        console.error(error);
    }
}

function goToAddBook() {
    window.location.href = "addBook.html";
}

function goToManageBooks() {
    window.location.href = "manageBooks.html";
}

function goToBorrowRequests() {
    window.location.href = "borrowRequests.html";
}

function goToReturnRequests() {
    window.location.href = "returnRequestsAdmin.html";
}

function goToManageUsers() {
    window.location.href = "manageUsers.html";
}

function goToReports() {
    window.location.href = "reports.html";
}

function logout() {
    const confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
        window.location.href = "../login.html";
    }
}