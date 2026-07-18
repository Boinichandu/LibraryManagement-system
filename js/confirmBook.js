function confirmBorrow() {

    const agree = document.getElementById("agree");

    if (!agree || !agree.checked) {
        alert("Please accept the library rules first.");
        return;
    }

    const userId = localStorage.getItem("userId");
    const selectedBook = JSON.parse(localStorage.getItem("selectedBook")) || {};

    if (!userId) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    if (!selectedBook.id) {
        alert("No book selected.");
        window.location.href = "searchBooks.html";
        return;
    }

    fetch("https://librarymanagement-system-backend-2.onrender.com/borrow/request", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: Number(userId),
            bookId: selectedBook.id,
            status: "PENDING"
        })
    })
    .then(async response => {
        const text = await response.text();
        alert(text);

        if (text === "Borrow Request Sent Successfully") {
            window.location.href = "myBorrowedBooks.html";
        }
    })
    .catch(error => {
        console.error(error);
        alert("Unable to send borrow request.");
    });
}