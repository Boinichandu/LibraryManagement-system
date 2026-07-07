function confirmBorrow() {

    // (future: save to backend or localStorage)
    let book = {
        title: "Clean Code",
        author: "Robert C. Martin",
        isbn: "978-0132350884"
    };

    let borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

    borrowedBooks.push(book);

    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));

    // redirect to borrowed books page
    window.location.href = "myBorrowedBooks.html";
}