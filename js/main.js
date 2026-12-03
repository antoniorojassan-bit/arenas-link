/* ==========================================================================
   ARENAS · Arranque: enlaces centralizados + inicialización de módulos
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.ARENAS_CONFIG || {};
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Enlaces ---------- */
  function withUtm(url) {
    if (!url || !cfg.utm || !cfg.utm.enabled) return url;
    try {
      var u = new URL(url, window.location.href);
      if (!u.searchParams.has("utm_source")) u.searchParams.set("utm_source", cfg.utm.source);
      if (!u.searchParams.has("utm_medium")) u.searchParams.set("utm_medium", cfg.utm.medium);
      if (!u.searchParams.has("utm_campaign")) u.searchParams.set("utm_campaign", cfg.utm.campaign);
      return u.toString();
    } catch (e) { return url; }
  }

  function resolveLink(key) {
    var l = cfg.links || {};
    switch (key) {
      case "store": return withUtm(l.store);
      case "catalog": return withUtm(l.catalog);
      case "instagram": return l.instagram || "";
      case "whatsapp":
        if (!l.whatsapp || !l.whatsapp.number) return "";
        var digits = String(l.whatsapp.number).replace(/\D/g, "");
        var text = l.whatsapp.message ? "?text=" + encodeURIComponent(l.whatsapp.message) : "";
        return "https://wa.me/" + digits + text;
      default: return "";
    }
  }

  document.querySelectorAll("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    var url = resolveLink(key);
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.hidden = false;
    } else {
      // Destino pendiente: no se inventa nada. En el pie se oculta; en las tarjetas no navega.
      if (a.closest(".footer")) { a.closest("li").hidden = true; return; }
      a.setAttribute("aria-disabled", "true");
      a.dataset.pending = "true";
      a.addEventListener("click", function (e) { e.preventDefault(); });
      console.warn("[ARENAS] Falta definir el destino de \"" + key + "\" en js/config.js");
    }
  });

  /* ---------- Scroll suave del indicador ---------- */
  var hint = document.querySelector("[data-scroll-hint]");
  if (hint) hint.addEventListener("click", function (e) {
    var target = document.getElementById("universo");
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  /* ---------- Módulos ---------- */
  var A = window.ARENAS_ANIM || window.ArenasAnimations;

  new A.PhraseCycler(Array.prototype.slice.call(document.querySelectorAll("[data-phrase]")), cfg, reduced);
  A.initReveal(reduced);
  A.initScroll(reduced);
  A.initCardLight();

  var hero = document.getElementById("inicio");
  new window.ArenasCarousel({
    hero: hero,
    viewport: document.querySelector("[data-carousel-viewport]"),
    slides: cfg.slides,
    interval: cfg.slideInterval,
    fallback: cfg.fallbackImage,
    reducedMotion: reduced,
    prev: document.querySelector("[data-carousel-prev]"),
    next: document.querySelector("[data-carousel-next]"),
    controls: document.querySelector("[data-carousel-controls]"),
    dots: document.querySelector("[data-carousel-dots]"),
    toggle: document.querySelector("[data-carousel-toggle]")
  });
})();
