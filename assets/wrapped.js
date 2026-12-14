// Reddit Wrapped: a deck of cards you can swipe

var deck = document.querySelector(".wrapped");
var cards = document.querySelectorAll(".wrapped__card");
var counter = document.querySelector(".wrapped__counter");

// order[0] is the card on top of the deck
var order = [];
for (var i = 0; i < cards.length; i++) {
  order.push(i);
}

// Place the cards: the top one in front, the next two a bit lower and smaller behind it
function layout() {
  for (var pos = 0; pos < order.length; pos++) {
    var card = cards[order[pos]];
    var depth = Math.min(pos, 2);
    card.style.zIndex = cards.length - pos;
    card.style.transform = "translateY(" + depth * 16 + "px) scale(" + (1 - depth * 0.05) + ")";
    card.style.opacity = pos < 3 ? 1 : 0;
  }
  counter.textContent = (order[0] + 1) + " / " + cards.length;
}

// Throw the top card to the right (dir = 1) or to the left (dir = -1), then put it at the back
function next(dir) {
  var card = cards[order[0]];
  card.style.transform = "translateX(" + dir * 500 + "px) rotate(" + dir * 20 + "deg)";
  card.style.opacity = 0;
  order.push(order.shift());
  setTimeout(layout, 300);
}

// Bring back the last card on top
function previous() {
  order.unshift(order.pop());
  layout();
}

// Swipe with the mouse or a finger
var startX = null;
var dx = 0;

deck.addEventListener("pointerdown", function (e) {
  startX = e.clientX;
  dx = 0;
  cards[order[0]].style.transition = "none";  // the card follows the finger without delay
  deck.setPointerCapture(e.pointerId);
});

deck.addEventListener("pointermove", function (e) {
  if (startX === null) return;
  dx = e.clientX - startX;
  cards[order[0]].style.transform = "translateX(" + dx + "px) rotate(" + dx / 20 + "deg)";
});

function release() {
  if (startX === null) return;
  startX = null;
  cards[order[0]].style.transition = "";
  if (Math.abs(dx) > 80) {
    next(dx > 0 ? 1 : -1);
  } else {
    layout();  // not far enough: the card goes back in place
  }
}
deck.addEventListener("pointerup", release);
deck.addEventListener("pointercancel", release);

// Arrow buttons
document.querySelector(".wrapped__next").addEventListener("click", function () { next(1); });
document.querySelector(".wrapped__prev").addEventListener("click", previous);

layout();
