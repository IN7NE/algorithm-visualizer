const barsContainer = document.getElementById("bars");
const newArrayBtn = document.getElementById("newArray");
const sizeSlider = document.getElementById("sizeSlider");
const sizeValue = document.getElementById("sizeValue");
let array = [];

function generateArray(size) {
  array = [];
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * 95) + 5); // values 5 to 99
  }
  renderBars(array);
}

function renderBars(arr) {
  barsContainer.innerHTML = "";
  arr.forEach((value) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}%`;
    barsContainer.appendChild(bar);
  });
}

newArrayBtn.addEventListener("click", () => {
  generateArray(Number(sizeSlider.value));
});

sizeSlider.addEventListener("input", () => {
  sizeValue.textContent = sizeSlider.value;
  generateArray(Number(sizeSlider.value));
});


generateArray(Number(sizeSlider.value));