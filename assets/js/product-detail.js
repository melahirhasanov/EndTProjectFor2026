"use strict";

// The product comes from the address: product-detail.html?id=2
const product = findProduct(new URLSearchParams(location.search).get("id")) || products[0];

document.title = `${product.name} | Christ - Christmas Gift Shop`;
document.querySelector(".detail-name").textContent = product.name;
document.querySelector(".detail-price").textContent = formatPrice(product.price);

// ---------- Gallery ----------
const gallery = document.querySelector(".gallery");
const mainTrack = document.querySelector(".gallery-main-track");
const thumbsTrack = document.querySelector(".gallery-thumbs-track");
const detailImages = `${root}assets/images/product-details/`;

if (product.id === 1) {
  const numbers = [1, 2, 3, 4];
  mainTrack.innerHTML = numbers.map((n) => `<img src="${detailImages}${n}.jpg" alt="${product.name}">`).join("");
  thumbsTrack.innerHTML = numbers.map((n) => `<img src="${detailImages}thumb-${n}.jpg" alt="">`).join("");

  const mainCarousel = createCarousel(mainTrack);
  const thumbsCarousel = createCarousel(thumbsTrack, {
    visible: 3,
    vertical: true,
    onChange: (index, step) => mainCarousel.move(step),
  });

  document.querySelector(".gallery-up").addEventListener("click", () => thumbsCarousel.move(-1));
  document.querySelector(".gallery-down").addEventListener("click", () => thumbsCarousel.move(1));
  addSwipe(document.querySelector(".gallery-main"), thumbsCarousel.move);

  [...thumbsTrack.children].forEach((thumb, index) => {
    thumb.addEventListener("click", () => thumbsCarousel.move(index - thumbsCarousel.getPosition()));
  });
} else {
  // The other products have only one image
  gallery.classList.add("single");
  mainTrack.innerHTML = `<img src="${productImage(product)}" alt="${product.name}">`;
}

// ---------- Quantity and cart ----------
const quantityInput = document.querySelector(".quantity input");

function getQuantity() {
  return Math.max(1, parseInt(quantityInput.value, 10) || 1);
}

document.querySelectorAll(".quantity button").forEach((button) => {
  button.addEventListener("click", () => {
    quantityInput.value = Math.max(1, getQuantity() + Number(button.dataset.step));
  });
});

quantityInput.addEventListener("change", () => {
  quantityInput.value = getQuantity();
});

const addButton = document.querySelector(".detail-add");

addButton.addEventListener("click", () => {
  addToCart(product.id, getQuantity());
  showAdded(addButton);
});

// ---------- Wishlist, email, print ----------
document.querySelector(".detail-wishlist").dataset.wishlist = product.id;
updateHearts();

document.querySelector(".detail-email").href =
  `mailto:?subject=${encodeURIComponent(product.name)}&body=${encodeURIComponent(location.href)}`;

document.querySelector(".detail-print").addEventListener("click", () => window.print());

// ---------- Tabs ----------
const tabButtons = document.querySelectorAll(".tab-buttons button");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".tab-buttons .active").classList.remove("active");
    document.querySelector(".tab.active").classList.remove("active");
    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});
