const categoriesEl = document.querySelector("#categories");

const categoriesItemsEl = document.querySelectorAll(".item");




const makeExpressions = () => {
    console.log(`Number of categories: ${categoriesItemsEl.length}`);

    categoriesItemsEl.forEach((element) => {
        console.log(`Category: ${element.firstElementChild.textContent}`);
        console.log(`Elements: ${element.lastElementChild.children.length}`)
    })
}



makeExpressions();