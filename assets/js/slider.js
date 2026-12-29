"use strict";

const SLIDE_TIME = 500;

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

// Endless carousel. The slides are copied before and after the real ones,
// after each move the track jumps back to the real slides without animation.
function createCarousel(track, { visible = 1, vertical = false, onChange = () => {} } = {}) {
  const slides = [...track.children];
  const count = slides.length;
  const copy = (slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    return clone;
  };

  track.prepend(...slides.map(copy));
  track.append(...slides.map(copy));

  let position = count;
  let isMoving = false;

  function place(isAnimated) {
    const offset = (position - (visible - 1) / 2) * (100 / visible);
    track.style.transition = isAnimated ? `transform ${SLIDE_TIME}ms` : "none";
    track.style.transform = `translate${vertical ? "Y" : "X"}(-${offset}%)`;
  }

  function move(step) {
    if (isMoving || step === 0) {
      return;
    }

    isMoving = true;
    position += step;
    place(true);

    const index = (position + count) % count;
    onChange(index, step);

    setTimeout(() => {
      position = count + index;
      place(false);
      isMoving = false;
    }, SLIDE_TIME);
  }

  place(false);

  return {
    move,
    goTo: (index) => move(index - (position - count)),
    getPosition: () => position,
  };
}
