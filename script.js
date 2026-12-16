const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");

// Theme preference is stored locally in the browser.
const savedTheme = localStorage.getItem("suraj-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = nextTheme;
  localStorage.setItem("suraj-theme", nextTheme);
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme === "light" ? "dark" : "light"} theme`);
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Rotating hero words.
const rotatingWord = document.getElementById("rotatingWord");
const words = ["Practice", "Curiosity", "Experiment", "Possibility"];
let wordIndex = 0;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  window.setInterval(() => {
    rotatingWord.style.opacity = "0";
    rotatingWord.style.transform = "translateY(8px)";
    window.setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.textContent = words[wordIndex];
      rotatingWord.style.transform = "translateY(-8px)";
      requestAnimationFrame(() => {
        rotatingWord.style.opacity = "1";
        rotatingWord.style.transform = "translateY(0)";
      });
    }, 220);
  }, 2400);
}

// Expand/collapse project descriptions.
document.querySelectorAll("[data-project]").forEach((card) => {
  const trigger = card.querySelector(".project-trigger");
  trigger.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
    trigger.querySelector(".project-open").textContent = isOpen ? "−" : "＋";
  });
});

// Subtle footer word rotation.
const footerWord = document.getElementById("footerWord");
const footerWords = ["Curiosity", "Experiment", "Learning"];
let footerIndex = 0;
if (!reduceMotion) {
  window.setInterval(() => {
    footerWord.style.opacity = "0";
    window.setTimeout(() => {
      footerIndex = (footerIndex + 1) % footerWords.length;
      footerWord.textContent = footerWords[footerIndex];
      footerWord.style.opacity = "1";
    }, 180);
  }, 3000);
}

document.getElementById("year").textContent = new Date().getFullYear();
