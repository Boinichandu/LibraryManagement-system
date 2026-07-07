function goToProfile(){
    window.location.href = "profile.html";
}
function goToNotifications(){
    window.location.href = "notification.html";
}
function searchBook() {

    let query = document.getElementById("searchInput").value;

    if(query.trim() === "") {
        alert("Please enter a book name to search");
        return;
    }

    // store search value temporarily
    localStorage.setItem("searchQuery", query);

    // redirect to search page
    window.location.href = "searchBooks.html";
}
// searchBooks.js

let query = localStorage.getItem("searchQuery");

if(query) {
    console.log("Searching for:", query);

    // later we will filter books from backend
}