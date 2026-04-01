const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const contactForm = document.getElementById("contactForm");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
root.setAttribute("data-theme", savedTheme);
updateThemeButton(savedTheme);

// Theme toggle
themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeButton(next);
});

function updateThemeButton(theme) {
  themeToggle.textContent = theme === "light" ? "🌙 Dark" : "☀️ Light";
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal + skill bar animation
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");

      if (entry.target.id === "skills") {
        document.querySelectorAll(".bar span").forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });
      }
    }
  });
}, { threshold: 0.15 });

reveals.forEach((section) => observer.observe(section));

// Contact form demo
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been received.");
  contactForm.reset();
});