document.getElementById("searchBtn").addEventListener('click', function () {
    let search = document.getElementById('searchInput').value.trim();

    if (search !== ""){
        localStorage.setItem("query", search)
        window.location.href = "results.html";
    }
})