// ========= Show Welcome Message Once =========
window.addEventListener("load", () => {
  if (!sessionStorage.getItem("welcomeShown")) {
    alert("👋 Welcome to my portfolio website!");
    sessionStorage.setItem("welcomeShown", "true");
  }
});

// ========= Smooth Scroll for Navigation =========
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ========= Dark Mode Toggle =========
const toggleButton = document.createElement("button");
toggleButton.textContent = "🌙 Dark Mode";
toggleButton.style.position = "fixed";
toggleButton.style.bottom = "20px";
toggleButton.style.right = "20px";
toggleButton.style.background = "linear-gradient(135deg, #0073e6, #00bcd4)";
toggleButton.style.color = "white";
toggleButton.style.border = "none";
toggleButton.style.padding = "10px 15px";
toggleButton.style.borderRadius = "8px";
toggleButton.style.cursor = "pointer";
toggleButton.style.fontSize = "14px";
toggleButton.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
toggleButton.style.transition = "0.3s";
document.body.appendChild(toggleButton);

let darkMode = false;
toggleButton.addEventListener("click", () => {
  darkMode = !darkMode;
  document.body.style.background = darkMode
    ? "linear-gradient(135deg, #1e1e1e, #121212)"
    : "linear-gradient(135deg, #e3f2fd, #ffffff)";
  document.body.style.color = darkMode ? "#f5f5f5" : "#333";
  document.querySelectorAll("header, nav, .container, .content, form, footer").forEach(el => {
    el.style.background = darkMode
      ? "rgba(30, 30, 30, 0.9)"
      : "white";
    el.style.color = darkMode ? "#f5f5f5" : "#333";
  });
  toggleButton.textContent = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// ========= Contact Form Alert =========
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Your message has been sent successfully!");
    form.reset();
  });
}
