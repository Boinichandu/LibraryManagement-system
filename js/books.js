// ================================
// Load Book Details
// ================================

window.onload = function () {

    loadBookDetails();

};

// ================================
// Load Selected Book
// ================================

function loadBookDetails() {

    let isbn = localStorage.getItem("selectedBookISBN");

    if (!isbn) {

        alert("No book selected.");

        window.location.href = "searchBooks.html";

        return;

    }

    let books = JSON.parse(localStorage.getItem("allBooks")) || [];

    let book = books.find(b => b.isbn === isbn);

    if (!book) {

        alert("Book not found.");

        window.location.href = "searchBooks.html";

        return;

    }

    // Image
    document.getElementById("bookImage").src = book.image;

    // Details
    document.getElementById("title").innerText = book.title;

    document.getElementById("theme").innerText = book.theme;

    document.getElementById("author").innerText = book.author;

    document.getElementById("isbn").innerText = book.isbn;

    document.getElementById("publisher").innerText = book.publisher;

    document.getElementById("language").innerText = book.language;

    document.getElementById("pages").innerText = book.pages;

    document.getElementById("published").innerText = book.published;

    document.getElementById("copies").innerText = book.copies;

    document.getElementById("description").innerText = book.description;

}

// ================================
// Borrow Book
// ================================

function borrowBook() {

    let isbn = document.getElementById("isbn").innerText;

    localStorage.setItem("selectedBookISBN", isbn);

    window.location.href = "confirmBook.html";

}

// ================================
// Back Button
// ================================

function goBack() {

    window.location.href = "searchBooks.html";

}