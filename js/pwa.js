/* pwa.js — service worker registration, install prompt, mobile nav drawer.
   Loaded last; manipulates the DOM without touching app.js. */
(function () {
  "use strict";

  /* ---------- 1. Service worker (offline) ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      // Secure context only (https or localhost). Silently skip on file://.
      if (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1") {
        navigator.serviceWorker.register("service-worker.js").catch(function (e) {
          console.warn("SW registration failed:", e);
        });
      }
    });
  }

  /* ---------- 2. Mobile nav drawer + top bar ---------- */
  function buildMobileChrome() {
    if (document.querySelector(".mobile-topbar")) return;

    var bar = document.createElement("div");
    bar.className = "mobile-topbar";
    bar.innerHTML =
      '<button class="hamburger" aria-label="Toggle menu">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
      '<div class="mt-brand"><span class="mt-logo">🛰️</span> NetPlus Prep</div>';
    document.body.appendChild(bar);

    var scrim = document.createElement("div");
    scrim.className = "scrim";
    document.body.appendChild(scrim);

    function close() { document.body.classList.remove("nav-open"); }
    function toggle() { document.body.classList.toggle("nav-open"); }

    bar.querySelector(".hamburger").addEventListener("click", toggle);
    scrim.addEventListener("click", close);

    // Navigating (any sidebar button) closes the drawer. Delegated, so it
    // keeps working even though app.js re-renders the nav on every route.
    var nav = document.getElementById("sidebar-nav");
    if (nav) nav.addEventListener("click", function (e) {
      if (e.target.closest(".nav-item")) close();
    });
  }

  /* ---------- 3. Install prompt ---------- */
  function setupInstall() {
    var standalone = window.matchMedia("(display-mode: standalone)").matches ||
                     window.navigator.standalone === true;
    if (standalone) return; // already installed

    var pill = document.createElement("button");
    pill.className = "install-pill";
    pill.innerHTML = "⤓ Install app";
    pill.style.display = "none";
    document.body.appendChild(pill);

    var deferred = null;
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferred = e;
      pill.style.display = "inline-flex";
    });

    pill.addEventListener("click", function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.finally(function () {
        deferred = null;
        pill.style.display = "none";
      });
    });

    window.addEventListener("appinstalled", function () {
      pill.style.display = "none";
    });
  }

  function init() {
    buildMobileChrome();
    setupInstall();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
