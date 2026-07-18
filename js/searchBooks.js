window.onload = function () {
    loadBooks();
};

async function loadBooks() {
    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/books");
        const books = await response.json();

        localStorage.setItem("allBooks", JSON.stringify(books));
        renderBooks(books);
    } catch (error) {
        console.error(error);
        alert("Unable to load books from server.");
    }
}

function renderBooks(books) {
    const container = document.querySelector(".books-container");
    container.innerHTML = "";

    if (!books.length) {
        container.innerHTML = "<p>No books found.</p>";
        return;
    }

    books.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";
        card.innerHTML = `
            <img src="${book.image || ''}" alt="${book.title}">
            <h2>${book.title}</h2>
            <p>${book.author}</p>
            <p>${book.category || 'General'}</p>
            <button onclick="viewBookDetails(${book.id})">View More Details</button>
        `;
        container.appendChild(card);
    });
}

function searchBook() {
    const value = document.getElementById("searchInput").value.trim().toLowerCase();
    const books = JSON.parse(localStorage.getItem("allBooks")) || [];

    if (!value) {
        renderBooks(books);
        return;
    }

    const filtered = books.filter(book =>
        (book.title || "").toLowerCase().includes(value) ||
        (book.author || "").toLowerCase().includes(value) ||
        (book.isbn || "").toLowerCase().includes(value)
    );

    renderBooks(filtered);
}

function viewBookDetails(bookId) {
    localStorage.setItem("selectedBookId", bookId);
    window.location.href = "books.html";
}