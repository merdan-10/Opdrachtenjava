let count = 0;

const counter = document.querySelector("#counter");
const clickButton = document.querySelector("#click-button");

clickButton.addEventListener("click", () => {
  count += 1;

  if (count === 10) {
    count = 0;
  }

  counter.textContent = count;
});
