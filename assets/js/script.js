"use strict";

// Code that every page uses: header, scroll up button

// ---------- Sticky menu ----------
const headerTop = document.querySelector(".header-top");
const headerBottom = document.querySelector(".header-bottom");
const scrollUpButton = document.querySelector(".scroll-up");

function handleScroll() {
  headerBottom.classList.toggle("stick", window.scrollY >= headerTop.offsetHeight);
  scrollUpButton.classList.toggle("show", window.scrollY > 300);
}

window.addEventListener("scroll", handleScroll);
handleScroll();

scrollUpButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Mobile menu ----------
const menuButton = document.querySelector(".menu-button");
const navbar = document.querySelector(".navbar");

menuButton.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}"></i>`;
});

document.querySelectorAll(".submenu-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isOpen = button.parentElement.classList.toggle("open");
    button.textContent = isOpen ? "-" : "+";
  });
});

// ---------- Search ----------
const searchButton = document.querySelector(".search-button");
const searchForm = document.querySelector(".search-form");

searchButton.addEventListener("click", () => {
  const isOpen = searchForm.classList.toggle("open");
  searchButton.setAttribute("aria-expanded", isOpen);
  searchButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-xmark" : "fa-magnifying-glass"}"></i>`;

  if (isOpen) {
    searchForm.querySelector("input").focus();
  }
});
