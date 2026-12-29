"use strict";

const wishlistRows = document.querySelector(".wishlist-rows");

function renderWishlist() {
  const wishlist = getWishlist();

  if (wishlist.length === 0) {
    wishlistRows.innerHTML = '<tr><td class="empty-row" colspan="7">Your wishlist is empty.</td></tr>';
    return;
  }

  wishlistRows.innerHTML = wishlist
    .map((id, index) => {
      const product = findProduct(id);
      return `
        <tr>
          <td>${index + 1}</td>
          <td><a class="table-image" href="${productLink(product)}"><img src="${productImage(product)}" alt=""></a></td>
          <td><a class="table-name" href="${productLink(product)}">${product.name}</a></td>
          <td class="in-stock">In stock</td>
          <td>${formatPrice(product.price)}</td>
          <td><button class="button" type="button" data-add-cart="${id}">Add to cart</button></td>
          <td>
            <button class="table-remove" type="button" data-remove-wishlist="${id}" aria-label="Remove ${product.name}">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </td>
        </tr>`;
    })
    .join("");
}

// Draw again only when the wishlist itself changes
let shownWishlist = "";

function updateWishlist() {
  const current = JSON.stringify(getWishlist());

  if (current !== shownWishlist) {
    shownWishlist = current;
    renderWishlist();
  }
}

document.addEventListener("listchange", updateWishlist);
updateWishlist();
