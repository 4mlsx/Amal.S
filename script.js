// Theme handling for Amal's site (converted from crawl.gg).
//
// Original stack pieces replaced here:
//   - next-themes (attribute="class", system default) -> theme sync below
//
// No framework, no build step.

(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Theme: follow the OS setting unless the visitor saved a choice     */
  /* in localStorage under "theme" ("light" | "dark"), like next-themes */
  /* ------------------------------------------------------------------ */

  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (e) {
      /* storage blocked: just follow the OS */
    }
    var dark = saved === "dark" || (saved !== "light" && media.matches);
    document.documentElement.classList.toggle("dark", dark);
  }

  applyTheme();
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", applyTheme);
  } else if (typeof media.addListener === "function") {
    media.addListener(applyTheme); // older Safari
  }
  window.addEventListener("storage", function (event) {
    if (event.key === "theme") applyTheme();
  });
})();
