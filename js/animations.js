/* ==========================================================================
   ARENAS · Animaciones
   Frases que aparecen y desaparecen, revelado al scroll, parallax y brillo
   de las tarjetas. Todo respeta prefers-reduced-motion.
   ========================================================================== */
(function () {
  "use strict";

  var FADE_OUT = 900;   // coincide con la transición CSS de .phrase
  var GAP = 350;        // pausa entre una frase que sale y la siguiente

  /* ---------- Frases animadas ----------
     Modo vinculado: si cada foto declara su mensaje (message: n en config.js), el texto
     cambia junto con su foto. Si no, las frases rotan solas en el orden indicado. */
  function PhraseCycler(nodes, config, reduced) {
    this.nodes = nodes;
    this.order = (config.phraseOrder && config.phraseOrder.length) ? config.phraseOrder : [0];
    this.hold = typeof config.phraseHold === "number" ? config.phraseHold : 5200;
    this.pos = 0;
    this.timer = null;
    this.current = 0;
    var slides = config.slides || [];
    this.linked = slides.length > 1 && slides.every(function (s) { return typeof s.message === "number"; });
    if (reduced || nodes.length < 2) return;   // sin movimiento: queda la primera frase fija
    if (this.linked) { this._bindLinked(); return; }
    this._bindVisibility();
    this._schedule();
  }

  PhraseCycler.prototype._swap = function (toIdx) {
    var self = this;
    if (toIdx === this.current) return;
    clearTimeout(this.swapTimer);
    this.nodes[this.current].classList.remove("is-active");
    this.swapTimer = setTimeout(function () {
      self.nodes[toIdx].classList.add("is-active");
      self.current = toIdx;
    }, 500);
    this.current = toIdx;
  };

  PhraseCycler.prototype._bindLinked = function () {
    var self = this;
    document.addEventListener("arenas:slide", function (e) {
      var idx = e.detail && e.detail.message;
      if (typeof idx === "number" && self.nodes[idx]) self._swap(idx);
    });
  };

  PhraseCycler.prototype._duration = function () {
    return this.hold + (Math.random() * 600 - 300);   // variación leve para evitar sensación mecánica
  };

  PhraseCycler.prototype._schedule = function () {
    var self = this;
    clearTimeout(this.timer);
    var idx = this.order[this.pos % this.order.length];
    this.timer = setTimeout(function () {
      self.nodes[idx].classList.remove("is-active");
      self.pos++;
      var nextIdx = self.order[self.pos % self.order.length];
      self.timer = setTimeout(function () {
        self.nodes[nextIdx].classList.add("is-active");
        self._schedule();
      }, FADE_OUT + GAP);
    }, this._duration());
  };

  PhraseCycler.prototype._bindVisibility = function () {
    var self = this;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { clearTimeout(self.timer); }
      else {
        var idx = self.order[self.pos % self.order.length];
        self.nodes.forEach(function (n, i) { n.classList.toggle("is-active", i === idx); });
        self._schedule();
      }
    });
  };

  /* ---------- Revelado progresivo ---------- */
  function initReveal(reduced) {
    var items = document.querySelectorAll("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Parallax y desvanecido del hero al hacer scroll ---------- */
  function initScroll(reduced) {
    var media = document.querySelector("[data-hero-media]");
    var copy = document.querySelector("[data-hero-copy]");
    var hint = document.querySelector("[data-scroll-hint]");
    var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || 0;
      var vh = window.innerHeight;
      if (hint) hint.classList.toggle("is-hidden", y > 40);
      if (reduced) return;
      if (y < vh * 1.2) {
        if (media) media.style.transform = "translate3d(0," + (y * 0.16).toFixed(1) + "px,0)";
        if (copy) {
          copy.style.transform = "translate3d(0," + (-y * 0.08).toFixed(1) + "px,0)";
          copy.style.opacity = String(Math.max(0, 1 - y / (vh * 0.55)).toFixed(3));
        }
      }
      layers.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var f = parseFloat(el.getAttribute("data-parallax")) || 0.1;
        el.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * f * -1).toFixed(1) + "px,0)";
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Luz que sigue al puntero en las tarjetas ---------- */
  function initCardLight() {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
    });
  }

  window.ArenasAnimations = {
    PhraseCycler: PhraseCycler,
    initReveal: initReveal,
    initScroll: initScroll,
    initCardLight: initCardLight
  };
})();
