const closedFaceElement = document.querySelector(".closed");
const openFaceElement = document.querySelector(".open");

function closedFace() {
    if (closedFaceElement.classList.contains("closed")) {
        openFaceElement.classList.add("active");
        closedFaceElement.classList.remove("active");
    }
}

function openFace() {
    if (openFaceElement.classList.contains("open")) {
        closedFaceElement.classList.add("active");
        openFaceElement.classList.remove("active");
    }
}