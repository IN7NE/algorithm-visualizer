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



const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function bubbleSort() {
  const bars = document.getElementsByClassName("bar");

  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
   
      bars[j].style.background = "#f59e0b";
      bars[j + 1].style.background = "#f59e0b";
      await sleep(50);

      if (array[j] > array[j + 1]) {
      
        [array[j], array[j + 1]] = [array[j + 1], array[j]];

     
        bars[j].style.height = `${array[j]}%`;
        bars[j + 1].style.height = `${array[j + 1]}%`;
      }

      bars[j].style.background = "#60a5fa";
      bars[j + 1].style.background = "#60a5fa";
    }

    bars[array.length - i - 1].style.background = "#22c55e";
  }
  bars[0].style.background = "#22c55e";
}
document.getElementById("sortBtn").addEventListener("click", bubbleSort);