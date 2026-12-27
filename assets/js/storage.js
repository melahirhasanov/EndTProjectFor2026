"use strict";

// The cart is saved as [{ id, quantity }], the wishlist as [id, id]

function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
  // Tells the header, cart and wishlist to draw themselves again
  document.dispatchEvent(new Event("listchange"));
}

// ---------- Cart ----------
function getCart() {
  return readList("cart").filter((item) => findProduct(item.id));
}

function addToCart(id, quantity = 1) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);

  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ id, quantity });
  }

  saveList("cart", cart);
}

function changeQuantity(id, quantity) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);

  if (item) {
    item.quantity = quantity;
    saveList("cart", cart);
  }
}

function removeFromCart(id) {
  saveList("cart", getCart().filter((item) => item.id !== id));
}

function getCartCount() {
  return getCart().reduce((count, item) => count + item.quantity, 0);
}

function getCartTotal() {
  return getCart().reduce((total, item) => total + findProduct(item.id).price * item.quantity, 0);
}

// ---------- Wishlist ----------
function getWishlist() {
  return readList("wishlist").filter((id) => findProduct(id));
}

function isInWishlist(id) {
  return getWishlist().includes(id);
}

function removeFromWishlist(id) {
  saveList("wishlist", getWishlist().filter((wishlistId) => wishlistId !== id));
}

function toggleWishlist(id) {
  if (isInWishlist(id)) {
    removeFromWishlist(id);
  } else {
    saveList("wishlist", [...getWishlist(), id]);
  }
}
