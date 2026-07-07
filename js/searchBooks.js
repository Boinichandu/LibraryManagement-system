console.log("searchBooks.js loaded");

// ===============================
// Sample Books (Temporary)
// ===============================

const books = [
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        isbn: "978-0132350884",
        theme: "Technology",
        publisher: "Prentice Hall",
        language: "English",
        pages: 464,
        published: "2008",
        copies: 12,
        description: "A handbook of agile software craftsmanship.",
        image: "https://m.media-amazon.com/images/I/41SH-SvWPxL.jpg"
    },
    {
        title: "Head First Java",
        author: "Kathy Sierra",
        isbn: "978-0596009205",
        theme: "Technology",
        publisher: "O'Reilly",
        language: "English",
        pages: 688,
        published: "2005",
        copies: 8,
        description: "A beginner-friendly Java book.",
        image: "https://m.media-amazon.com/images/I/81kqrwS1nNL.jpg"
    }
];

localStorage.setItem("allBooks", JSON.stringify(books));

// ===============================
// Search Function
// ===============================

function searchBook() {
    let value = document.getElementById("searchInput").value;
    console.log("Searching:", value);
    console.log(localStorage.getItem("allBooks"));
}

// ===============================
// View Book Details
// ===============================

function viewBookDetails(isbn) {

    console.log("Clicked ISBN:", isbn);

    localStorage.setItem("selectedBookISBN", isbn);

    window.location.href = "books.html";
}