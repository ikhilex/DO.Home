// 1. Mobile navigation toggle
const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primary-nav");

if (menuBtn && primaryNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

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

// 3. Auto-fill apartment choice in booking form
const userPrefInput = document.getElementById("userPref");
document.querySelectorAll(".card-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (userPrefInput && link.dataset.unit) {
      userPrefInput.value = link.dataset.unit;
    }
  });
});

// 4. Inside photos gallery modal per listing
const listingGalleries = {
  "oribanwa-1bed": {
    title: "Inside Photos — 1 Bedroom Flat, Oribanwa Phase 2",
    photos: [
      { src: "assets/1000098920.jpg", label: "Living room with POP ceiling" },
      { src: "assets/1000098933.jpg", label: "Parlor & TV console area" },
      { src: "assets/1000098939.jpg", label: "Living area angle" },
      { src: "assets/1000098941.jpg", label: "Entrance & parlor view" },
      { src: "assets/1000098916.jpg", label: "Spacious tiled room with POP ceiling" },
      { src: "assets/1000098901.jpg", label: "Wide room & window view" },
      { src: "assets/1000098936.jpg", label: "Built-in wooden wardrobe" },
      { src: "assets/1000098909.jpg", label: "Bathroom with water heater & mirror" },
      { src: "assets/1000098914.jpg", label: "Walk-in rain shower" }
    ]
  },
  "divine-home": {
    title: "Inside Photos — 3 Bedroom Flat, Divine Home Estate",
    photos: [
      { src: "assets/1000098880.jpg", label: "Compound & parking area" },
      { src: "assets/1000098882.jpg", label: "T