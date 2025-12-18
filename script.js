// script.js
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });
});

//cursor
console.log("Cursor script loaded");

const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

if (!dot || !outline) {
  console.error("Cursor elements not found");
}

document.addEventListener("mousemove", (e) => {
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";

  outline.style.left = e.clientX + "px";
  outline.style.top = e.clientY + "px";
});
