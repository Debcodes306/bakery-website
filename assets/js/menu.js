// menu.js

const tabButtons = document.querySelectorAll(".tab-btn");
const menuSections = document.querySelectorAll(".menu-items");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    // active button
    tabButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // hide all
    menuSections.forEach(section => {
      section.classList.add("hidden");
    });

    // show selected
    const target = document.getElementById(category);
    if (target) {
      target.classList.remove("hidden");
    }
  });
});
