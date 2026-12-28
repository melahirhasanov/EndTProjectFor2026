"use strict";

// Runs callback(1) when the user drags to the left, callback(-1) to the right
function addSwipe(element, callback) {
  let startX = null;

  element.addEventListener("dragstart", (event) => event.preventDefault());

  element.addEventListener("pointerdown", (event) => {
    startX = event.target.closest("a, button") ? null : event.clientX;
  });

  window.addEventListener("pointerup", (event) => {
    if (startX !== null && Math.abs(event.clientX - startX) > 50) {
      callback(event.clientX < startX ? 1 : -1);
    }
    startX = null;
  });
}

function setActive(elements, index) {
  elements.forEach((element, i) => element.classList.toggle("active", i === index));
}
