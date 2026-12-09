function getNumbers() {
  const number1 = parseFloat(document.getElementById("number1").value);
  const number2 = parseFloat(document.getElementById("number2").value);
  return { number1, number2 };
}

function showAnswer(result) {
  document.getElementById("answer").textContent = `Antwoord: ${result}`;
}

function Multiply() {
  const { number1, number2 } = getNumbers();
  showAnswer(number1 * number2);
}

function Divide() {
  const { number1, number2 } = getNumbers();
  showAnswer(number1 / number2);
}

function Sum() {
  const { number1, number2 } = getNumbers();
  showAnswer(number1 + number2);
}

function Minus() {
  const { number1, number2 } = getNumbers();
  showAnswer(number1 - number2);
}
