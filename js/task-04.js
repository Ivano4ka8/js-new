let counterValue = 0;

const counterEl = document.querySelector("#value");

const buttons = document.querySelectorAll("button");

buttons.forEach(button =>
    button.addEventListener("click", onBtnClick));

function onBtnClick (event)  {
    if (event.target.dataset.action === "decrement") {
          counterValue -= 1;
      }
      else {
          counterValue += 1;
      }
      console.log(counterValue);
      counterEl.textContent= counterValue;
}