const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 },
);

revealElements.forEach((element) => observer.observe(element));

// Menu mobile
const menuBtn = document.querySelector(".header__menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});
// Fermer le menu après un clic sur un lien
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});
// Fermer le menu en cliquant sur la page
document.querySelector("main").addEventListener("click", () => {
  menu.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
});
