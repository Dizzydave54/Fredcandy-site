const directoryPath = window.location.pathname.includes("/pages/")
    ? "../components/directory.html"
    : "components/directory.html";

fetch(directoryPath)
    .then(response => response.text())
    .then(data => {
        document.getElementById("directory").innerHTML = data;
    });