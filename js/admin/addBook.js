async function saveBook() {

    const image = document.getElementById("image").value.trim();
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const isbn = document.getElementById("isbn").value.trim();
    const category = document.getElementById("theme").value;
    const publisher = document.getElementById("publisher").value.trim();
    const language = document.getElementById("language").value.trim();
    const pages = Number(document.getElementById("pages").value);
    const publishedYear = Number(document.getElementById("publishedYear").value);
    const availableCopies = Number(document.getElementById("copies").value);
    const description = document.getElementById("description").value.trim();

    if (
        image === "" ||
        title === "" ||
        author === "" ||
        isbn === "" ||
        publisher === "" ||
        language === "" ||
        !pages ||
        !publishedYear ||
        !availableCopies ||
        description === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    const book = {
        image,
        title,
        author,
        isbn,
        category,
        description,
        publisher,
        language,
        pages,
        publishedYear,
        totalCopies: availableCopies,
        availableCopies
    };

    try {
        const response = await fetch("https://librarymanagement-system-backend-2.onrender.com/books", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(book)
        });

        const result = await response.text();
        alert(result);

        if (response.ok) {
            window.location.href = "manageBooks.html";
        }
    } catch (error) {
        console.error(error);
        alert("Unable to save book.");
    }
}

// ===============================
// Back Button
// ===============================

function goBack() {

    window.location.href = "adminDashboard.html";

}