// ===============================
// Load books from localStorage
// ===============================

let books = JSON.parse(localStorage.getItem("allBooks")) || [];

// ===============================
// Save Book
// ===============================

function saveBook() {

    let image = document.getElementById("image").value.trim();
    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let isbn = document.getElementById("isbn").value.trim();
    let theme = document.getElementById("theme").value;
    let publisher = document.getElementById("publisher").value.trim();
    let language = document.getElementById("language").value.trim();
    let pages = document.getElementById("pages").value;
    let publishedYear = document.getElementById("publishedYear").value;
    let copies = document.getElementById("copies").value;
    let description = document.getElementById("description").value.trim();

    // ===============================
    // Validation
    // ===============================

    if (
        image === "" ||
        title === "" ||
        author === "" ||
        isbn === "" ||
        publisher === "" ||
        language === "" ||
        pages === "" ||
        publishedYear === "" ||
        copies === "" ||
        description === ""
    ) {

        alert("Please fill all fields.");

        return;
    }

    // ===============================
    // Check duplicate ISBN
    // ===============================

    let exists = books.some(book => book.isbn === isbn);

    if (exists) {

        alert("A book with this ISBN already exists.");

        return;
    }

    // ===============================
    // Create Book Object
    // ===============================

    let book = {

        image,
        title,
        author,
        isbn,
        theme,
        publisher,
        language,
        pages,
        publishedYear,
        copies,
        description

    };

    // ===============================
    // Save
    // ===============================

    books.push(book);

    localStorage.setItem("allBooks", JSON.stringify(books));

    alert("Book added successfully.");

    // Redirect

    window.location.href = "manageBooks.html";

}

// ===============================
// Back Button
// ===============================

function goBack() {

    window.location.href = "adminDashboard.html";

}