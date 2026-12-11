/* Light and dark mode. Follows the device until someone presses the switch, then remembers their pick in this browser.
   Load it in <head> (not deferred) so the page never flashes the wrong mode. Any element with data-theme-toggle is a switch. */
(function () {
  var KEY = "osu.theme", root = document.documentElement, mq = matchMedia("(prefers-color-scheme: dark)");
  try { var saved = localStorage.getItem(KEY); if (saved === "light" || saved === "dark") root.dataset.theme = saved; } catch (e) {}
  function current() { return root.dataset.theme || (mq.matches ? "dark" : "light"); }
  function paint() {
    var dark = current() === "dark", label = dark ? "Switch to light mode" : "Switch to dark mode";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) { b.setAttribute("aria-label", label); b.title = label; b.setAttribute("aria-pressed", String(dark)); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-theme-toggle]"); if (!b) return;
    var next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch (err) {}
    paint();
  });
  if (mq.addEventListener) mq.addEventListener("change", paint);
  document.addEventListener("DOMContentLoaded", paint);
})();
