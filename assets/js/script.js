"use strict";

// Code that every page uses: header, mini cart, scroll up button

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

// ---------- Mini cart ----------
const miniCart = document.querySelector(".mini-cart");
const miniCartButton = document.querySelector(".mini-cart-button");

function setMiniCartOpen(isOpen) {
  miniCart.classList.toggle("open", isOpen);
  miniCartButton.setAttribute("aria-expanded", isOpen);
}

function renderMiniCart() {
  const cart = getCart();

  document.querySelector(".cart-count").textContent = getCartCount();
  document.querySelector(".mini-cart-total span").textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    document.querySelector(".mini-cart-items").innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  document.querySelector(".mini-cart-items").innerHTML = cart
    .map((item) => {
      const product = findProduct(item.id);
      return `
        <div class="mini-cart-item">
          <a href="${productLink(product)}"><img src="${productImage(product)}" alt=""></a>
          <div>
            <a href="${productLink(product)}">${product.name}</a>
            <p>${item.quantity} x ${formatPrice(product.price)}</p>
          </div>
          <button type="button" data-remove-cart="${product.id}" aria-label="Remove ${product.name}">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>`;
    })
    .join("");
}

miniCartButton.addEventListener("click", () => {
  setMiniCartOpen(!miniCart.classList.contains("open"));
});

// ---------- Clicks on remove buttons ----------
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!event.target.closest(".account-menu")) {
    setMiniCartOpen(false);
  }

  if (!button) {
    return;
  }

  const { removeCart } = button.dataset;

  if (removeCart) {
    removeFromCart(Number(removeCart));
  }
});

document.addEventListener("listchange", renderMiniCart);
// The "storage" event comes when the lists change in another tab
window.addEventListener("storage", () => document.dispatchEvent(new Event("listchange")));
renderMiniCart();
