const openbtn = document.getElementById("openbtn");
const closebtn = document.getElementById("closebtn");
const modal = document.getElementById("modal");

openbtn.addEventListener("click", () => {
    modal.style.display = "block";
});

closebtn.addEventListener("click", () => {
    modal.style.display = "none";
});

const burger = document.querySelector('#burger');
const menu = document.querySelector('#menu');
const close = document.querySelector('#close');

burger.addEventListener('click', () => {
  menu.classList.add('active');
});

close.addEventListener('click', () => {
  menu.classList.remove('active');
});

const modalButtons = document.querySelectorAll('.js-open-modal');
const modal = document.getElementById('myModal');

modalButtons.forEach(button => {
  button.addEventListener('click', () => {
    modal.classList.add('is-open'); // Открываем модальное окно
  });
});
