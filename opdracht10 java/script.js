const productPrijs = 10;
const beschikbaarGeld = Number(prompt("Hoeveel geld heb je beschikbaar om het product te kopen?"));

if (beschikbaarGeld >= productPrijs) {
  alert("Je hebt genoeg geld om het product te kopen.");
} else {
  alert("Je hebt niet genoeg geld om het product te kopen.");
}