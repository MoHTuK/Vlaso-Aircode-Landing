window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  if (window.scrollY > 0) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Ссылки и модалка
const privacyLink = document.querySelector('a[href=""]'); // ваша ссылка Privacy policy
const modal = document.getElementById("privacyModal");
const closeBtn = document.querySelector(".modal .close");

// Открытие модального окна
privacyLink.addEventListener("click", function (event) {
  event.preventDefault();
  modal.style.display = "block";
  document.body.style.overflow = "hidden"; // блокируем скролл страницы
});

// Закрытие модалки крестиком
closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
  document.body.style.overflow = "auto"; // возвращаем прокрутку
});

// Закрытие при клике вне модалки
window.addEventListener("click", function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto"; // возвращаем прокрутку
  }
});
