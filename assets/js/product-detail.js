"use strict";

// The product comes from the address: product-detail.html?id=2
const product = findProduct(new URLSearchParams(location.search).get("id")) || products[0];

document.title = `${product.name} | Christ - Christmas Gift Shop`;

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
