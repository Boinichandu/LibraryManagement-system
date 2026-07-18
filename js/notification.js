window.onload = function () {
    loadNotifications();
};

async function loadNotifications() {
    const userId = localStorage.getItem("userId");

    if (!userId) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/notifications/${userId}`);
        const notifications = await response.json();
        const container = document.getElementById("notificationContainer");

        container.innerHTML = "";

        if (!notifications.length) {
            container.innerHTML = "<p>No notifications found.</p>";
            return;
        }

        notifications.forEach(item => {
            const card = document.createElement("div");
            card.className = `card ${item.type || "info"}`;

            const iconClass = item.type === "danger"
                ? "fa-solid fa-clock"
                : item.type === "warning"
                    ? "fa-solid fa-triangle-exclamation"
                    : item.type === "success"
                        ? "fa-solid fa-circle-check"
                        : "fa-solid fa-rotate-left";

            const message = item.dueDate
                ? `${item.message} Due: <b>${item.dueDate}</b>.`
                : item.message;

            card.innerHTML = `
                <div class="icon">
                    <i class="${iconClass}"></i>
                </div>
                <div class="content">
                    <h3>${item.title}</h3>
                    <p>${message}</p>
                </div>
            `;

            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        alert("Unable to load notifications.");
    }
}
