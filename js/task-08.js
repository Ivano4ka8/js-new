const formEl = document.querySelector(".login-form");


const onSubmitForm = (event) => {
    event.preventDefault();
     const form = event.target;
  const login = form.elements.email.value;
    const password = form.elements.password.value;
   
    if (login === "" || password === "") {
        alert("ALL FIELDS MUST BE FILLED!!!")
    } else {

        const data = {
            login,
            password
        }
        
          console.log(data);
    }

  
    form.reset();
}

formEl.addEventListener("submit", onSubmitForm)
