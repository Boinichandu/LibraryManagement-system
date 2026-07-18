window.onload = function () {
    loadReturnRequests();
};

async function loadReturnRequests() {
    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/borrow/admin/return-requests");
        const requests = await response.json();
        const table = document.getElementById("returnTable");
        table.innerHTML = "";

        if (!requests.length) {
            table.innerHTML = `<tr><td colspan="7">No Return Requests Found</td></tr>`;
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
                        <button class="approve" onclick="acceptReturn(${request.requestId})"><i class="fa-solid fa-check"></i> Accept</button>
                        <button class="reject" onclick="rejectReturn(${request.requestId})"><i class="fa-solid fa-xmark"></i> Reject</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error(error);
        alert("Unable to load return requests.");
    }
}

function searchReturnRequest() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#returnTable tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(input) ? "" : "none";
    });
}

async function acceptReturn(requestId) {
    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/approve-return/${requestId}`, { method: "PUT" });
        const message = await response.text();
        alert(message);
        loadReturnRequests();
    } catch (error) {
        console.error(error);
        alert("Unable to approve return.");
    }
}

async function rejectReturn(requestId) {
    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/reject/${requestId}`, { method: "PUT" });
        const message = await response.text();
        alert(message);
        loadReturnRequests();
    } catch (error) {
        console.error(error);
        alert("Unable to reject return request.");
    }
}

function goBack() {
    window.location.href = "adminDashboard.html";
}