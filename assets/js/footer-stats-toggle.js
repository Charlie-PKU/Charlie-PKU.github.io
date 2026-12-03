(function () {
  var clickCount = 0;
  var resetTimer = null;

  function revealStats(stats) {
    stats.hidden = false;
    stats.classList.add("is-visible");
  }

  function bindFooterShortcut() {
    var footer = document.querySelector(".footer-wrap footer");
    var stats = document.querySelector(".footer-stats");

    if (!footer || !stats) {
      return;
    }

    footer.addEventListener("click", function (event) {
      if (stats.classList.contains("is-visible") || (event.target && event.target.closest("a, button"))) {
        return;
      }

      clickCount += 1;
      window.clearTimeout(resetTimer);

      if (clickCount === 3) {
        revealStats(stats);
        clickCount = 0;
        return;
      }

      resetTimer = window.setTimeout(function () {
        clickCount = 0;
      }, 700);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindFooterShortcut);
  } else {
    bindFooterShortcut();
  }
})();
