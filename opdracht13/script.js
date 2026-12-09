function getNumbers() {
  const number1 = parseFloat(document.getElementById("number1").value);
  const number2 = parseFloat(document.getElementById("number2").value);
  return { number1, number2 };
}

function showAnswer(result) {
  document.getElementById("answer").textContent = `Antwoord: ${result}`;
}

function calculate(operation) {
  const { number1, number2 } = getNumbers();

  if (number1 > 0 && number2 > 0) {
    showAnswer(operation(number1, number2));
  } else {
    document.getElementById("answer").textContent = "het getal is te laag";
  }
}

function Multiply() {
  calculate((number1, number2) => number1 * number2);
}

function Divide() {
  calculate((number1, number2) => number1 / number2);
}

function Sum() {
  calculate((number1, number2) => number1 + number2);
}

function Minus() {
  calculate((number1, number2) => number1 - number2);
}
