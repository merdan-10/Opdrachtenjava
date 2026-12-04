let budget = 100;
let product = 60;

let resultaat = document.getElementById("resultaat");

if (budget >= product) {
    resultaat.innerText = "U heeft genoeg geld!";
    resultaat.style.color = "green";
} else {
    resultaat.innerText = "Helaas, te weinig geld";
    resultaat.style.color = "red";
}