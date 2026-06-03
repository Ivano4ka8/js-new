// Напиши скрипт створення і очищення колекції елементів. Користувач вводить кількість елементів в input і натискає кнопку Створити, після чого рендериться колекція. Натисненням на кнопку Очистити, колекція елементів очищається.

// Створи функцію createBoxes(amount), яка приймає один параметр - число. Функція створює стільки <div>, скільки вказано в amount і додає їх у div#boxes.

// Розміри найпершого <div> - 30px на 30px.
// Кожен елемент після першого повинен бути ширшим і вищим від попереднього на 10px.
// Всі елементи повинні мати випадковий колір фону у форматі HEX. Використовуй готову функцію getRandomHexColor для отримання кольору.

// Створи функцію destroyBoxes(), яка очищає вміст div#boxes, у такий спосіб видаляючи всі створені елементи.


function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const amountEl = document.querySelector("input[type=number]");
const btnCreateEl = document.querySelector("button[data-create]");
const btnDestroyEl = document.querySelector("button[data-destroy]");

const boxesEl = document.querySelector("#boxes");


function createBoxes(amount) {

  const boxesMarkup = [];
  for (let i = 0; i <= amount; i += 1) { 
    const box = document.createElement("div");
    const size = 30 + i * 10;
  box.style.width = `${size}px`;
  box.style.height = `${size}px`;
  box.style.backgroundColor = getRandomHexColor();
  boxesMarkup.push(box)
  }
  boxesEl.append(...boxesMarkup);
  }



function destroyBoxes () {
  boxesEl.innerHTML = "";
}


btnCreateEl.addEventListener("click", ()=>createBoxes(amountEl.value));

btnDestroyEl.addEventListener("click", destroyBoxes)


