"use strict";

renderProducts(products);

// ---------- Hero slider: slides fade, the text comes from both sides ----------
const hero = document.querySelector(".hero");
const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroDots = [...document.querySelectorAll(".hero-dots button")];
let heroIndex = 0;

function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  setActive(heroSlides, heroIndex);
  setActive(heroDots, heroIndex);
}

heroDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showHeroSlide(index));
});

addSwipe(hero, (step) => showHeroSlide(heroIndex + step));

// ---------- Customer reviews ----------
const reviewDots = [...document.querySelectorAll(".testimonial-dots button")];
const reviews = createCarousel(document.querySelector(".testimonial-track"), {
  onChange: (index) => setActive(reviewDots, index),
});

reviewDots.forEach((dot, index) => {
  dot.addEventListener("click", () => reviews.goTo(index));
});

addSwipe(document.querySelector(".testimonial-slider"), reviews.move);

// ---------- Newsletter ----------
const newsletterForm = document.querySelector(".newsletter-form");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector(".form-message").textContent = "Thank you for subscribing!";
  newsletterForm.reset();
});
