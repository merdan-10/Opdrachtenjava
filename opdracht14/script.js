const modal = document.getElementById("modal");
const openKnop = document.getElementById("openKnop");
const sluitKnop = document.getElementById("sluitKnop");
const verifieerKnop = document.getElementById("verifieerKnop");
const leeftijdInput = document.getElementById("leeftijd");
const fout = document.getElementById("fout");
const teJong = document.getElementById("teJong");

openKnop.addEventListener("click", function () {
  modal.style.display = "block";
});

sluitKnop.addEventListener("click", function () {
  modal.style.display = "none";
});

verifieerKnop.addEventListener("click", function () {
  const leeftijd = parseInt(leeftijdInput.value, 10);

  if (isNaN(leeftijd)) {
    fout.textContent = "Vul een geldige leeftijd in.";
    return;
  }

  if (leeftijd >= 18) {
    window.location.href = "https://www.wikipedia.org";
  } else {
    modal.style.display = "none";
    teJong.style.display = "flex";
  }
});