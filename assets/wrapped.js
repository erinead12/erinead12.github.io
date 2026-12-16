// Reddit Wrapped: a deck of cards you go through with the arrows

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

// Throw the top card to the right, then put it at the back
function next() {
  var card = cards[order[0]];
  card.style.transform = "translateX(500px) rotate(20deg)";
  card.style.opacity = 0;
  order.push(order.shift());
  setTimeout(layout, 300);
}

// Bring back the last card on top
function previous() {
  order.unshift(order.pop());
  layout();
}

// Arrow buttons
document.querySelector(".wrapped__next").addEventListener("click", next);
document.querySelector(".wrapped__prev").addEventListener("click", previous);

layout();
