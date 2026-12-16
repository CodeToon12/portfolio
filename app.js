// Pequeños toques: menú móvil, aparición al hacer scroll y año del pie.

const burger = document.getElementById("navBurger");
const links = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  links.classList.toggle("open");
});

// cierra el menú al elegir una sección
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => links.classList.remove("open"))
);

// aparición suave de las tarjetas
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("on");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".card, .proj, .stack-col, .contact-box").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

// año automático en el pie
document.getElementById("year").textContent = new Date().getFullYear();