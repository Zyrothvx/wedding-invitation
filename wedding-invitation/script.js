function openInvitation() {

    // Start wedding music
    const music = document.getElementById("weddingMusic");

    music.play();

    // Close invitation cover
    document
        .getElementById("cover")
        .classList.remove("active");

    // Show first page
    document
        .getElementById("page1")
        .classList.add("active");

}
let currentPage = 1;

const totalPages = 6;

function nextPage() {
    
function previousPage() {

    if (currentPage <= 1) {
        return;
    }

    document
        .getElementById("page" + currentPage)
        .classList.remove("active");

    currentPage--;

    document
        .getElementById("page" + currentPage)
        .classList.add("active");
}
    if (currentPage >= totalPages) {
        return;
    }

    document
        .getElementById("page" + currentPage)
        .classList.remove("active");

    currentPage++;

    document
        .getElementById("page" + currentPage)
        .classList.add("active");
}

function restartInvitation() {

    // Hide the current page
    document
        .getElementById("page" + currentPage)
        .classList.remove("active");

    // Reset page number
    currentPage = 1;

    // Show Wedding Invitation cover
    document
        .getElementById("cover")
        .classList.add("active");

}
function backToCover() {

    document
        .getElementById("page1")
        .classList.remove("active");

    document
        .getElementById("cover")
        .classList.add("active");

}
