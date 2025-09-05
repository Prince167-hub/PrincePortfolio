// ===== Theme Toggle =====
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Set initial theme based on localStorage
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  toggleBtn.textContent = "☀️ Light Mode";
}

// Toggle theme on click
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ===== Typewriter for Role =====
const roleEl = document.getElementById("role");
const roles = [
  "Web Developer",
  "React • Node.js • MySQL",
  "Clean UI • Fast UX"
];
let roleIndex = 0, charIndex = 0, typing = true;

function typeLoop() {
  const current = roles[roleIndex];
  if (typing) {
    roleEl.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) { typing = false; setTimeout(typeLoop, 1100); return; }
  } else {
    roleEl.textContent = current.slice(0, charIndex--);
    if (charIndex === 0) { typing = true; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeLoop, typing ? 70 : 40);
}
typeLoop();

// ===== Scroll Reveal (IntersectionObserver) =====
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(sec => {
  sec.classList.add("hidden");
  observer.observe(sec);
});
