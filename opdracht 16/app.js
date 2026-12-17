// Oefening 1 - Winkelmandje maken
let winkelmandje = [
    "Bananen",
    "Whiskey",
    "Chips",
    "Bonen",
    "Aardappelen"
];

function updateWinkelmandje() {

    // Oefening 1 - Aantal producten
    document.querySelector("#oefening1").innerText =
        "Je hebt " + winkelmandje.length + " producten in je winkelmandje.";

    // Oefening 2 - Alle producten tonen zonder join()
    document.querySelector("#oefening2").innerText =
        "Uw producten zijn: " + winkelmandje;

    // Oefening 3 - Vierde product
    document.querySelector("#oefening3").innerText =
        winkelmandje.length >= 4
        ? winkelmandje[3] + " staat op de vierde plek in uw winkelmandje."
        : "Er is geen vierde product.";

    // Oefening 4 - Kopie maken en aanpassen
    let kopie = [...winkelmandje];

    let whiskeyIndex = kopie.indexOf("Whiskey");

    if (whiskeyIndex !== -1) {
        kopie[whiskeyIndex] = "Bier";
    }

    document.querySelector("#oefening4").innerText =
        "Origineel: " + winkelmandje.join(", ") +
        "\nAangepast: " + kopie.join(", ");

    // Oefening 5 - Producten tonen
    document.querySelector("#oefening5").innerText =
        "Het winkelmandje bevat nu: " + winkelmandje.join(", ");

    // Oefening 6 - If/Else
    if (winkelmandje.length > 1) {
        document.querySelector("#oefening6").innerText =
            winkelmandje.join(", ");
    } else {
        document.querySelector("#oefening6").innerText =
            "U heeft niet genoeg producten om te tonen.";
    }

    // Oefening 7 - Controleren op Drop
    if (winkelmandje.length >= 5 && winkelmandje[4] === "Drop") {
        document.querySelector("#oefening7").innerText =
            winkelmandje.join(", ");
    } else {
        document.querySelector("#oefening7").innerText =
            "U heeft geen Drop in uw winkelmandje.";
    }

    // Oefening 8 - Join()
    document.querySelector("#oefening8").innerText =
        winkelmandje.join(", ");

    // Extra - Aantal producten
    document.querySelector("#extra").innerText =
        "Aantal producten: " + winkelmandje.length;
}


// Oefening 5 - Product toevoegen
function addProduct() {

    let input = document.querySelector("#productInput");
    let product = input.value.trim();

    if (product !== "") {
        winkelmandje.push(product);

        input.value = "";

        updateWinkelmandje();
    } else {
        alert("Vul eerst een product in!");
    }
}


// Oefening 9 - Producten verwijderen met splice()
let winkelmandjeOef9 = [...winkelmandje];

let origineel = winkelmandjeOef9.join(", ");

winkelmandjeOef9.splice(0, 2);

document.querySelector("#oefening9").innerText =
    "Origineel: " + origineel +
    "\nNa verwijderen: " + winkelmandjeOef9.join(", ");


// Oefening 10 - Producten sorteren
let gesorteerd = [...winkelmandje];

gesorteerd.sort();

document.querySelector("#oefening10").innerText =
    gesorteerd.join(", ");


// Extra opdracht 1 - Product verwijderen
function removeProduct() {

    let input = document.querySelector("#verwijderInput");
    let product = input.value.trim();

    let index = winkelmandje.indexOf(product);

    if (index !== -1) {

        winkelmandje.splice(index, 1);

        input.value = "";

        updateWinkelmandje();

    } else {
        alert("Product niet gevonden!");
    }
}


// Extra opdracht 3 - Winkelmandje leegmaken
function emptyCart() {

    winkelmandje = [];

    updateWinkelmandje();
}


// Alles tonen bij het openen
updateWinkelmandje();