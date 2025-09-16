const modal = document.getElementById("modal");
const openBtn = document.querySelector(".box-sel"); // твоя кнопка
const closeBtn = document.querySelector(".close");
const form = document.getElementById("orderForm");

// открыть модалку
openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// закрыть по крестику
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// закрыть по клику вне окна
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// обработка формы
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  console.log("Заказ:", data);

  alert(`Спасибо, ${data.name}! Мы получили ваш заказ: ${data.orderType}`);
  modal.style.display = "none";
  form.reset();
});