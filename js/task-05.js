const inputEl = document.querySelector("#name-input");

const nameSpanEl = document.querySelector("#name-output");


const changeName = (event) => {
    if (inputEl.value !== "") {
        nameSpanEl.textContent = event.currentTarget.value;
    } else {
        nameSpanEl.textContent="Anonymous"
    }
}

inputEl.addEventListener("input", changeName)