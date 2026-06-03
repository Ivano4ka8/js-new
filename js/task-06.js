const inputEl = document.querySelector("#validation-input");



const onValidateInput = () => {

    if (inputEl.value.length === Number(inputEl.dataset.length)) {
        inputEl.classList.remove("invalid")
        inputEl.classList.add("valid")
    } else {
        inputEl.classList.remove("valid")
        inputEl.classList.add("invalid")
    }
};
