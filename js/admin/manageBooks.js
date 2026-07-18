window.onload = function () {
    loadBooks();
};

async function loadBooks() {
    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/books");
        const books = await response.json();

        localStorage.setItem("allBooks", JSON.stringify(books));
        document.getElementById("totalBooks").innerText = books.length;

        const container = document.getElementById("booksContainer");
        container.innerHTML = "";

        if (!books.length) {
            container.innerHTML = `<h2 style="text-align:center;color:#777;">No Books Available</h2>`;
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
                        <p><strong>Theme :</strong> ${book.category || "General"}</p>
                        <p><strong>Copies :</strong> ${book.availableCopies}</p>
                        <div class="buttons">
                            <button class="view-btn" onclick="viewBook(${book.id})">
                                <i class="fa-solid fa-eye"></i> View
                            </button>
                            <button class="delete-btn" onclick="deleteBook(${book.id})">
                                <i class="fa-solid fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error(error);
        alert("Unable to load books from server.");
    }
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

function viewBook(bookId) {
    localStorage.setItem("selectedBookId", bookId);
    window.location.href = "../books.html";
}

async function deleteBook(bookId) {
    const confirmDelete = confirm("Delete this book?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`https://librarymanagement-system-backend-2.onrender.com/${bookId}`, {
            method: "DELETE"
        });

        const message = await response.text();
        alert(message);
        loadBooks();
    } catch (error) {
        console.error(error);
        alert("Unable to delete book.");
    }
}

// ================================
// Dashboard
// ================================

function goDashboard() {

    window.location.href = "adminDashboard.html";

}