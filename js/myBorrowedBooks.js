window.onload = function () {
    renderBooks();
    updateSummary();
};

function renderBooks() {

    let books = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

    let table = document.getElementById("borrowTable");

    table.innerHTML = "";

    books.forEach((book) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td>${book.borrowDate}</td>
            <td>${book.dueDate}</td>
            <td><span class="borrowed">Borrowed</span></td>
            <td>
                <button class="return-btn">Return Book</button>
            </td>
        `;

        // Add event listener dynamically
        row.querySelector(".return-btn").addEventListener("click", function () {
            returnBook(book);
        });

        table.appendChild(row);
    });
}

function returnBook(book) {

    // store selected book for return request page
    localStorage.setItem("returnBook", JSON.stringify(book));

    // redirect to return request page
    window.location.href = "returnRequest.html";
}

function updateSummary() {

    let books = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

    document.getElementById("totalBorrowed").innerText = books.length;

    let today = new Date();

    let due = 0;

    books.forEach(b => {
        if (new Date(b.dueDate) < today) {
            due++;
        }
    });

    document.getElementById("booksDue").innerText = due;

    let score = localStorage.getItem("readerScore") || 80;
    document.getElementById("readerScore").innerText = score;
}