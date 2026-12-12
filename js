// 1. Mobile navigation toggle
const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primary-nav");

if (menuBtn && primaryNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a nav link is clicked
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. House category filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const houseCards = document.querySelectorAll(".house-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    houseCards.forEach((card) => {
      const match = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// 3. Contact form submission feedback
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("userName").value.trim();
    formFeedback.textContent = `Thanks, ${name}! Our Pro.H team will contact you shortly.`;
    contactForm.reset();
  });
}