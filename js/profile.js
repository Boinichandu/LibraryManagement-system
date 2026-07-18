window.onload = async function () {
    loadProfile();
};

async function loadProfile() {
    const userId = localStorage.getItem("userId");

    if (!userId) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/users/${userId}/profile`);

        if (!response.ok) {
            throw new Error("Profile fetch failed");
        }

        const profile = await response.json();

        document.querySelector(".profile-card .status")
            .innerText = (profile.status || "ACTIVE").toUpperCase();

        document.querySelector(".score p")
            .innerText = `${profile.readerScore || 92} / 100`;

        document.querySelectorAll(".row p")[0].innerText = profile.fullName || "-";
        document.querySelectorAll(".row p")[1].innerText = profile.email || "-";
        document.querySelectorAll(".row p")[2].innerText = profile.phone || "-";
        document.querySelectorAll(".row p")[3].innerText = `${profile.totalBorrowed || 0} Books`;
        document.querySelectorAll(".row p")[4].innerText = `${profile.currentlyBorrowed || 0} Books`;
        document.querySelectorAll(".row p")[5].innerText = `${profile.overdueBooks || 0} Book${profile.overdueBooks === 1 ? "" : "s"}`;

    } catch (error) {
        console.error(error);
        alert("Unable to load profile details.");
    }
}

function logout() {
    const confirmLogout = confirm("Are you sure you want to logout?");
    if (!confirmLogout) {
        return;
    }
    localStorage.clear();
    window.location.href = "login.html";
}

window.addEventListener("DOMContentLoaded", () => {
    const logoutButton = document.querySelector(".logout");
    if (logoutButton) {
        logoutButton.onclick = logout;
    }
});
