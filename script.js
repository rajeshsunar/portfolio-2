const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const reveals = document.querySelectorAll(".reveal");
const cards = document.querySelectorAll(".card");
const timelineItems = document.querySelectorAll(".timeline-item");

// Add decorative blobs dynamically
addBackgroundBlobs();

// Saved theme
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

// Reveal observer (stagger + skills animation)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");

      // stagger cards inside section
      const sectionCards = entry.target.querySelectorAll(".card");
      sectionCards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 80}ms`;
      });

      // animate bars when skills section appears
      if (entry.target.id === "skills") {
        document.querySelectorAll(".bar span").forEach((bar, i) => {
          setTimeout(() => (bar.style.width = bar.dataset.width), i * 90);
        });
      }

      if (entry.target.id === "experience") {
        timelineItems.forEach((item, i) => {
          setTimeout(() => item.classList.add("show"), i * 140);
        });
      }
    }
  });
}, { threshold: 0.16 });

reveals.forEach((el) => revealObserver.observe(el));

// 3D tilt + glow follow on cards
cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateY = ((x - midX) / midX) * 4;   // max ~4deg
    const rotateX = -((y - midY) / midY) * 4;

    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Magnetic effect for key buttons
document.querySelectorAll(".btn").forEach((btn) => {
  btn.classList.add("magnetic");

  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

// Contact form demo
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector("button[type='submit']");
  btn.textContent = "Sent ✓";
  btn.disabled = true;
  setTimeout(() => {
    alert("Thank you! Your message has been received.");
    contactForm.reset();
    btn.textContent = "Send Message";
    btn.disabled = false;
  }, 450);
});

// Optional subtle parallax on sections
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY * 0.04;
  document.querySelectorAll(".section").forEach((sec, i) => {
    sec.style.backgroundPositionY = `${scrollY * (i % 2 === 0 ? 1 : -1)}px`;
  });
});

// Insert background blobs
function addBackgroundBlobs() {
  const b1 = document.createElement("div");
  const b2 = document.createElement("div");
  const b3 = document.createElement("div");
  b1.className = "bg-blob blob-1";
  b2.className = "bg-blob blob-2";
  b3.className = "bg-blob blob-3";
  document.body.append(b1, b2, b3);
}