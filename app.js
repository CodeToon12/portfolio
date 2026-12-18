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

document.querySelectorAll(".card, .proj, .stack-col, .contact-box, .step").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

// año automático en el pie
document.getElementById("year").textContent = new Date().getFullYear();
// tema claro/oscuro: respeta la preferencia del sistema y guarda la elección
const root = document.documentElement;
const leerTema = () => {
  try { return localStorage.getItem("tema"); } catch (e) { return null; }
};
const guardarTema = (v) => {
  try { localStorage.setItem("tema", v); } catch (e) {}
};
const inicial = leerTema() || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.setAttribute("data-theme", inicial);

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  guardarTema(next);
});
