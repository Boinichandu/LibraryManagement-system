// ================================
// Load Books When Page Opens
// ================================

window.onload = function () {

    loadBooks();

};

// ================================
// Load Books
// ================================

function loadBooks() {

    let books = JSON.parse(localStorage.getItem("allBooks")) || [];

    document.getElementById("totalBooks").innerText = books.length;

    let container = document.getElementById("booksContainer");

    container.innerHTML = "";

    if (books.length === 0) {

        container.innerHTML = `
            <h2 style="text-align:center;color:#777;">
                No Books Available
            </h2>
        `;

        return;

    }

    books.forEach(book => {

        container.innerHTML += `

        <div class="book-card">

            <img src="${book.image}" alt="${book.title}">

            <div class="book-content">

                <h2>${book.title}</h2>

                <p><strong>Author :</strong> ${book.author}</p>

                <p><strong>ISBN :</strong> ${book.isbn}</p>

                <p><strong>Theme :</strong> ${book.theme}</p>

                <p><strong>Copies :</strong> ${book.copies}</p>

                <div class="buttons">

                    <button class="view-btn"
                        onclick="viewBook('${book.isbn}')">

                        <i class="fa-solid fa-eye"></i>

                        View

                    </button>

                    <button class="edit-btn"
                        onclick="editBook('${book.isbn}')">

                        <i class="fa-solid fa-pen"></i>

                        Edit

                    </button>

                    <button class="delete-btn"
                        onclick="deleteBook('${book.isbn}')">

                        <i class="fa-solid fa-trash"></i>

                        Delete

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

// ================================
// Search Books
// ================================

function searchBooks() {

    let value = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let cards = document.querySelectorAll(".book-card");

    cards.forEach(card => {

        let text = card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// ================================
// View Book
// ================================

function viewBook(isbn) {

    localStorage.setItem("selectedBookISBN", isbn);

    window.location.href = "../books.html";

}

// ================================
// Edit Book
// ================================

function editBook(isbn) {

    localStorage.setItem("editBookISBN", isbn);

    window.location.href = "editBook.html";

}

// ================================
// Delete Book
// ================================

function deleteBook(isbn) {

    let confirmDelete = confirm("Delete this book?");

    if (!confirmDelete) {

        return;

    }

    let books = JSON.parse(localStorage.getItem("allBooks")) || [];

    books = books.filter(book => book.isbn !== isbn);

    localStorage.setItem("allBooks", JSON.stringify(books));

    loadBooks();

}

// ================================
// Dashboard
// ================================

function goDashboard() {

    window.location.href = "adminDashboard.html";

}