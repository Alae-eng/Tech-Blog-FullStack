document.addEventListener("DOMContentLoaded", function () {
    const searchBtn = document.querySelector(".searchBtn"); // No need for querySelectorAll
    const searchBar = document.querySelector(".searchBar");
    const searchInput = document.getElementById("searchInput");
    const searchClose = document.getElementById("searchClose");

    if (!searchBtn || !searchBar || !searchClose) {
        console.error("Some elements are missing!");
        return;
    }

    searchBtn.addEventListener("click", function () {
        searchBar.classList.toggle("open");
        searchInput.focus();
    });

    searchClose.addEventListener("click", function () {
        searchBar.classList.remove("open");
    });
});
