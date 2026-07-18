window.onload = function () {
    loadBorrowedBooks();
};

function loadBorrowedBooks() {

    const userId = localStorage.getItem("userId");

    if (!userId) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/user/${userId}`)
        .then(response => response.json())
        .then(data => {

            renderBooks(data);
            updateSummary(data);

        })
        .catch(error => console.log(error));
}

function renderBooks(books) {

    let table = document.getElementById("borrowTable");

    table.innerHTML = "";

    books.forEach(book => {

        let row = document.createElement("tr");

        row.innerHTML = `

            <td>${book.title}</td>

            <td>${book.author}</td>

            <td>${book.isbn}</td>

            <td>${book.borrowDate}</td>

            <td>${book.dueDate}</td>

            <td>
                <span class="borrowed">${book.status}</span>
            </td>

            <td>
                <button class="return-btn"
                        onclick="returnBook(${book.requestId})">
                    Return Book
                </button>
            </td>

        `;

        table.appendChild(row);

    });

}

function returnBook(requestId) {

    fetch(`https://librarymanagement-system-backend-2.onrender.com/borrow/return/${requestId}`, {

        method: "PUT"

    })
    .then(response => response.text())
    .then(message => {

        alert(message);

        loadBorrowedBooks();

    })
    .catch(error => console.log(error));

}

function updateSummary(books) {

    document.getElementById("totalBorrowed").innerText = books.length;

    let today = new Date();

    let due = 0;

    books.forEach(book => {

        if (book.dueDate) {

            if (new Date(book.dueDate) < today) {
                due++;
            }

        }

    });

    document.getElementById("booksDue").innerText = due;

    if (books.length > 0) {

        document.getElementById("readerScore").innerText =
            books[0].readerScore;

    } else {

        document.getElementById("readerScore").innerText = 0;

    }

}