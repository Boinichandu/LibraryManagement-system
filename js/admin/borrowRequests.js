window.onload = function () {
    loadRequests();
};

async function loadRequests() {
    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/borrow/admin/borrow-requests");
        const requests = await response.json();
        const table = document.getElementById("requestTable");
        table.innerHTML = "";

        if (!requests.length) {
            table.innerHTML = `<tr><td colspan="7">No Borrow Requests Found</td></tr>`;
            return;
        }

        requests.forEach(request => {
            table.innerHTML += `
                <tr>
                    <td>${request.userName}</td>
                    <td>${request.email}</td>
                    <td>${request.title}</td>
                    <td>${request.isbn}</td>
                    <td>${request.requestDate || "-"}</td>
                    <td><span class="status ${request.status.toLowerCase()}">${request.status}</span></td>
                    <td>
                        <button class="approve" onclick="approveRequest(${request.requestId})"><i class="fa-solid fa-check"></i> Approve</button>
                        <button class="reject" onclick="rejectRequest(${request.requestId})"><i class="fa-solid fa-xmark"></i> Reject</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error(error);
        alert("Unable to load borrow requests.");
    }
}

async function approveRequest(requestId) {
    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/approve/${requestId}`, { method: "PUT" });
        const message = await response.text();
        alert(message);
        loadRequests();
    } catch (error) {
        console.error(error);
        alert("Unable to approve request.");
    }
}

async function rejectRequest(requestId) {
    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/reject/${requestId}`, { method: "PUT" });
        const message = await response.text();
        alert(message);
        loadRequests();
    } catch (error) {
        console.error(error);
        alert("Unable to reject request.");
    }
}

function goBack() {
    window.location.href = "adminDashboard.html";
}