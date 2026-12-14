// Reddit Wrapped: swipeable stack of cards (Data Story page)
(function () {
  document.querySelectorAll(".wrapped-deck").forEach(function (root) {
    var deck = root.querySelector(".wrapped");
    var cards = Array.prototype.slice.call(deck.querySelectorAll(".wrapped__card"));
    var counter = root.querySelector(".wrapped__counter");
    var order = cards.map(function (_, i) { return i; }); // order[0] = card on top

    // Place every card in the stack: the top one in front, the next two peeking behind it
    function layout() {
      order.forEach(function (cardIndex, pos) {
        var card = cards[cardIndex];
        var depth = Math.min(pos, 2);
        card.style.zIndex = cards.length - pos;
        card.style.transform = "translateY(" + depth * 16 + "px) scale(" + (1 - depth * 0.05) + ")";
        card.style.opacity = pos < 3 ? 1 : 0;
        card.setAttribute("aria-hidden", pos !== 0);
      });
      counter.textContent = (order[0] + 1) + " / " + cards.length;
    }

    // dir = 1: top card goes to the back; dir = -1: last card comes back on top
    function go(dir) {
      if (dir > 0) order.push(order.shift());
      else order.unshift(order.pop());
      layout();
    }

    // Throw the top card out of the screen, then put it at the back of the stack
    function throwTop(dir) {
      var card = cards[order[0]];
      card.style.transform = "translateX(" + dir * 500 + "px) rotate(" + dir * 20 + "deg)";
      card.style.opacity = 0;
      setTimeout(function () {
        card.style.transition = "none";
        go(1);
        void card.offsetWidth;   // apply the new position without animation
        card.style.transition = "";
      }, 300);
    }

    // Swipe with the mouse or a finger
    var startX = null, dx = 0, top = null;
    deck.addEventListener("pointerdown", function (e) {
      top = cards[order[0]];
      if (!top.contains(e.target)) return;
      startX = e.clientX;
      dx = 0;
      top.style.transition = "none";
      deck.setPointerCapture(e.pointerId);
    });
    deck.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      dx = e.clientX - startX;
      top.style.transform = "translateX(" + dx + "px) rotate(" + dx / 20 + "deg)";
    });
    function release() {
      if (startX === null) return;
      startX = null;
      top.style.transition = "";
      if (Math.abs(dx) > 80) throwTop(dx > 0 ? 1 : -1);
      else layout();      // not far enough: the card goes back in place
    }
    deck.addEventListener("pointerup", release);
    deck.addEventListener("pointercancel", release);

    // Arrow buttons and keyboard arrows
    root.querySelectorAll(".wrapped__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = Number(btn.getAttribute("data-dir"));
        if (dir > 0) throwTop(1); else go(-1);
      });
    });
    deck.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") throwTop(1);
      if (e.key === "ArrowLeft") go(-1);
    });

    layout();
  });
})();
