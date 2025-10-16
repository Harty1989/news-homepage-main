"use strict";

// Mobile Menu Toggle
const mobileMenu = document.getElementById("mobile-menu");
const closeMobileMenu = document.getElementById("close-btn");

closeMobileMenu.addEventListener("click", () => {
  mobileMenu.classList.add("hidden");
  document.querySelector("body").classList.remove("bg-black/70");
});

// Open Mobile Menu
document.getElementById("menu-btn").addEventListener("click", () => {
  mobileMenu.classList.remove("hidden");
  document.querySelector("body").classList.add("bg-black/70");
});
