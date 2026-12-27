"use strict";

// Path to the project folder: "./" on the home page, "../" inside /pages
const root = document.body.dataset.root;

const products = [
  { id: 1, name: "Holiday Candle", price: 38, isNew: true },
  { id: 2, name: "Christmas Tree", price: 38, isNew: false },
  { id: 3, name: "Santa Claus Doll", price: 38, isNew: false },
  { id: 4, name: "Holiday Cap", price: 38, isNew: true },
  { id: 5, name: "Holiday Doll", price: 38, isNew: false },
  { id: 6, name: "Holiday Candle", price: 38, isNew: false },
];

function findProduct(id) {
  return products.find((product) => product.id === Number(id));
}

function productImage(product) {
  return `${root}assets/images/product/${product.id}.jpg`;
}

function productLink(product) {
  return `${root}pages/product-detail.html?id=${product.id}`;
}

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}
