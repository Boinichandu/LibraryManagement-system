// ================================
// Load Book Details
// ================================

window.onload = function () {
    loadBookDetails();
};

async function loadBookDetails() {
    const bookId = localStorage.getItem("selectedBookId");

    if (!bookId) {
        alert("No book selected.");
        window.location.href = "searchBooks.html";
        return;
    }

    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/books/${bookId}`);
        const book = await response.json();

        localStorage.setItem("selectedBook", JSON.stringify(book));

        document.getElementById("bookImage").src = book.image;
        document.getElementById("title").innerText = book.title;
        document.getElementById("theme").innerText = book.category || "General";
        document.getElementById("author").innerText = book.author;
        document.getElementById("isbn").innerText = book.isbn;
        document.getElementById("publisher").innerText = book.publisher || "-";
        document.getElementById("language").innerText = book.language || "-";
        document.getElementById("pages").innerText = book.pages || 0;
        document.getElementById("published").innerText = book.publishedYear || "-";
        document.getElementById("copies").innerText = book.availableCopies || 0;
        document.getElementById("description").innerText = book.description;
    } catch (error) {
        console.error(error);
        alert("Unable to load book details.");
        window.location.href = "searchBooks.html";
    }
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