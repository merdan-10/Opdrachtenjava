function calculateMinutes(seconden) {
    let minuten = seconden / 60;

    console.log(minuten);

    document.getElementById("antwoord").innerHTML = minuten + " minuten";
}

calculateMinutes(120);