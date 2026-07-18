window.onload = function () {
    loadUsers();
};

async function loadUsers() {
    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/users");
        const users = await response.json();
        const table = document.getElementById("userTable");
        table.innerHTML = "";

        if (!users.length) {
            table.innerHTML = `<tr><td colspan="6">No Users Found</td></tr>`;
            return;
        }

        users.forEach(user => {
            table.innerHTML += `
                <tr>
                    <td>${user.fullName}</td>
                    <td>${user.email}</td>
                    <td>${user.phone || "-"}</td>
                    <td>${user.borrowedBooks || 0}</td>
                    <td><span class="status ${user.status ? user.status.toLowerCase() : 'active'}">${user.status || 'ACTIVE'}</span></td>
                    <td>
                        <button class="delete" onclick="deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error(error);
        alert("Unable to load users.");
    }
}

function searchUser() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#userTable tr");
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(input) ? "" : "none";
    });
}

async function deleteUser(userId) {
    const confirmDelete = confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/users/${userId}`, { method: "DELETE" });
        const message = await response.text();
        alert(message);
        loadUsers();
    } catch (error) {
        console.error(error);
        alert("Unable to delete user.");
    }
}

function goBack() {
    window.location.href = "adminDashboard.html";
}