/* Copyright (c) 2026 vwal. See LICENSE.txt. Header controls and browser-local display preference. */
(function () {
  "use strict";
  const key = "assimil8or-custom-theme";
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const valid = value => value === "light" || value === "dark";
  let preference = null;
  try {
    const saved = window.localStorage.getItem(key);
    if (valid(saved)) preference = saved;
  } catch (_) { /* Storage may be blocked; the switch still works for this page. */ }

  function apply() {
    const mode = preference || (system.matches ? "dark" : "light");
    root.dataset.theme = mode;
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.setAttribute("aria-checked", String(mode === "dark"));
      button.hidden = false;
    }
  }
  // Runs before the stylesheet/body to avoid flashing the wrong saved theme.
  apply();
  document.addEventListener("DOMContentLoaded", function () {
    const projects = document.querySelector(".firmware-projects");
    if (projects) {
      document.addEventListener("click", function (event) {
        if (projects.open && !projects.contains(event.target)) projects.open = false;
      });
      projects.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && projects.open) {
          projects.open = false;
          projects.querySelector("summary").focus();
          event.preventDefault();
        }
      });
      projects.addEventListener("focusout", function (event) {
        if (event.relatedTarget && !projects.contains(event.relatedTarget)) projects.open = false;
      });
    }
    const button = document.getElementById("theme-toggle");
    if (!button) return;
    button.addEventListener("click", function () {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try { window.localStorage.setItem(key, preference); } catch (_) {}
      apply();
    });
    apply();
  }, { once: true });
  if (system.addEventListener) system.addEventListener("change", apply);
  window.addEventListener("storage", function (event) {
    if (event.key !== key && event.key !== null) return;
    preference = valid(event.newValue) ? event.newValue : null;
    apply();
  });
})();
