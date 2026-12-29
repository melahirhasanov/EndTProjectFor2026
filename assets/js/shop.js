"use strict";

// ---------- Products, filtered by ?search= from the header form ----------
const searchText = (new URLSearchParams(location.search).get("search") || "").trim();
const foundProducts = products.filter((product) =>
  product.name.toLowerCase().includes(searchText.toLowerCase())
);

renderProducts(foundProducts);
document.querySelector(".empty-message").hidden = foundProducts.length > 0;
document.querySelector(".pagination").hidden = searchText !== "";

// ---------- Pagination ----------
const pageButtons = [...document.querySelectorAll(".pagination button:not(.pagination-next)")];

function showPage(index) {
  pageButtons.forEach((button, i) => button.classList.toggle("active", i === index));
  document.querySelector(".shop").scrollIntoView({ behavior: "smooth" });
}

pageButtons.forEach((button, index) => {
  button.addEventListener("click", () => showPage(index));
});

document.querySelector(".pagination-next").addEventListener("click", () => {
  const activeIndex = pageButtons.findIndex((button) => button.classList.contains("active"));
  showPage((activeIndex + 1) % pageButtons.length);
});
