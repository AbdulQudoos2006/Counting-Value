let count = 0;

let countVal = document.querySelector(".count");
let incrementVal = document.querySelector(".increment");
let decrementVal = document.querySelector(".decrement");
let resetVal = document.querySelector(".reset");

incrementVal.addEventListener("click", () => {
  count++;
  countVal.textContent = count;
});

decrementVal.addEventListener("click", () => {
  count--;
  countVal.textContent = count;
});

resetVal.addEventListener("click", () => {
  count = 0;
  countVal.textContent = count;
})