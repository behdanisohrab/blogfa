(function () {
  "use strict";

  var KEY = "blogfa-theme";
  var root = document.documentElement;

  function systemTheme() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function apply(theme, disableTransition) {
    if (disableTransition) {
      root.classList.add("no-transitions");
    }
    root.setAttribute("data-theme", theme);
    var lightSheet = document.getElementById("giallo-light");
    var darkSheet = document.getElementById("giallo-dark");
    if (lightSheet && darkSheet) {
      lightSheet.media = theme === "light" ? "all" : "not all";
      darkSheet.media = theme === "dark" ? "all" : "not all";
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        isDark ? "تغییر به پوسته روشن" : "تغییر به پوسته تیره"
      );
      var label = btn.querySelector(".theme-toggle__label");
      if (label) label.textContent = isDark ? "روشن" : "تیره";
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#141413" : "#FAF8F4");
    }
    if (disableTransition) {
      void root.offsetHeight;
      root.classList.remove("no-transitions");
    }
  }

  function savedTheme() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === "light" || v === "dark") return v;
    } catch (e) {}
    return null;
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(savedTheme() || systemTheme(), false);

    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(KEY, next);
        } catch (e) {}
        apply(next, true);
      });
    }

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) {
        mq.addEventListener("change", function () {
          if (!savedTheme()) apply(systemTheme(), true);
        });
      }
    }
  });
})();
