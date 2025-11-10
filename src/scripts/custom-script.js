function observeEffects(selector, delayStep = 500, stagger = false) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = stagger ? i * delayStep : delayStep;
          setTimeout(() => {
            entry.target.classList.add("effect");
          }, delay);
        } else {
          entry.target.classList.remove("effect");
        }
      });
    },
    {
      threshold: 0.5,
    }
  );
  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
}

observeEffects(".effect-1");
observeEffects(".effect-2");
observeEffects(".effect-3");
observeEffects(".effect-4", 500, true);

let clicked = false;

const handleClick = () => {
  clicked = !clicked;

  localStorage.setItem("theme", clicked ? "dark" : "light");

  themeRender();
};

const themeRender = () => {
  const switcherIcon = document.getElementById("themeController");
  const theme = localStorage.getItem("theme") || "dark";

  document.documentElement.setAttribute("data-bs-theme", theme);

  switcherIcon.innerHTML =
    theme === "dark"
      ? '<i class="bi bi-brightness-high-fill text-light"></i>'
      : '<i class="bi bi-moon-fill text-light"></i>';
};

window.addEventListener("DOMContentLoaded", themeRender);
