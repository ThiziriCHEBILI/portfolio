// Menu mobile
const menuBtn = document.querySelector(".header__menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Fermer le menu
function closeMenu() {
  menu.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
}

// Après un clic sur un lien du menu
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Après un clic sur la page
document.querySelector("main").addEventListener("click", closeMenu);
