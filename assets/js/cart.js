"use strict";

const cartRows = document.querySelector(".cart-rows");

function renderCart() {
  const cart = getCart();

  document.querySelector(".cart-subtotal").textContent = formatPrice(getCartTotal());
  document.querySelector(".cart-total").textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartRows.innerHTML = '<tr><td class="empty-row" colspan="7">Your cart is empty.</td></tr>';
    return;
  }

  cartRows.innerHTML = cart
    .map((item, index) => {
      const product = findProduct(item.id);
      return `
        <tr>
          <td>${index + 1}</td>
          <td><a class="table-image" href="${productLink(product)}"><img src="${productImage(product)}" alt=""></a></td>
          <td><a class="table-name" href="${productLink(product)}">${product.name}</a></td>
          <td>
            <div class="quantity" data-id="${item.id}">
              <button type="button" data-step="-1" aria-label="Decrease"><i class="fa-solid fa-angle-left"></i></button>
              <input type="text" inputmode="numeric" value="${item.quantity}" aria-label="Quantity">
              <button type="button" data-step="1" aria-label="Increase"><i class="fa-solid fa-angle-right"></i></button>
            </div>
          </td>
          <td>${formatPrice(product.price)}</td>
          <td>${formatPrice(product.price * item.quantity)}</td>
          <td>
            <button class="table-remove" type="button" data-remove-cart="${item.id}" aria-label="Remove ${product.name}">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </td>
        </tr>`;
    })
    .join("");
}

// step is 1 or -1 for the arrows, 0 when the number was typed
function saveQuantity(quantityBox, step) {
  const typed = parseInt(quantityBox.querySelector("input").value, 10) || 1;
  changeQuantity(Number(quantityBox.dataset.id), Math.max(1, typed + step));
}

cartRows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");

  if (button) {
    saveQuantity(button.closest(".quantity"), Number(button.dataset.step));
  }
});

cartRows.addEventListener("change", (event) => {
  saveQuantity(event.target.closest(".quantity"), 0);
});

document.querySelector(".update-cart").addEventListener("click", () => {
  cartRows.querySelectorAll(".quantity").forEach((quantityBox) => saveQuantity(quantityBox, 0));
});

document.querySelector(".coupon-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector(".coupon-message").textContent = "This coupon code is not valid.";
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  document.querySelector(".checkout-message").textContent =
    getCart().length === 0 ? "Your cart is empty." : "Online payment is not available yet.";
});

document.addEventListener("listchange", renderCart);
renderCart();
