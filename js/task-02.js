const ingredients = [
  'Potatoes',
  'Mushrooms',
  'Garlic',
  'Tomatos',
  'Herbs',
  'Condiments',
];

const ingredientsEl = document.querySelector("#ingredients");

const makeIngridients=ingredients.map((element) => {
      const ingridientEl = document.createElement("li");
    ingridientEl.textContent = element;
    ingridientEl.classList.add("item")

    return ingridientEl;
  })

ingredientsEl.append(...makeIngridients)

