/* ==========================================================================
   ARENAS · Secuencia fotográfica continua
   Fundido cruzado y zoom sutil, avance automático sin controles.
   Las fotos secundarias se cargan de a una, antes de necesitarse.
   ========================================================================== */
(function () {
  "use strict";

  var DESKTOP_QUERY = "(min-width: 768px)";
  var LOAD_TIMEOUT = 6000;

  function ArenasCarousel(opts) {
    this.hero = opts.hero;
    this.viewport = opts.viewport;
    this.interval = opts.interval || 3000;
    this.reduced = !!opts.reducedMotion;
    this.fallback = opts.fallback;

    this.slides = (opts.slides || []).map(this._createSlide, this);
    this.current = -1;
    this.timer = null;
    this.userPaused = this.reduced;   // con movimiento reducido no hay avance automático
    this.focusPaused = false;
    this.hidden = false;
    this.busy = false;

    this._init();
  }

  ArenasCarousel.prototype._createSlide = function (cfg) {
    var el = document.createElement("div");
    el.className = "slide";
    el.setAttribute("aria-hidden", "true");
    var pic = document.createElement("picture");
    var img = new Image();
    img.alt = cfg.alt || "";
    img.decoding = "async";
    img.draggable = false;
    if (cfg.focus) img.style.objectPosition = cfg.focus;
    pic.appendChild(img);
    el.appendChild(pic);
    return { cfg: cfg, el: el, pic: pic, img: img, state: "idle", promise: null };
  };

  ArenasCarousel.prototype._load = function (slide) {
    if (slide.promise) return slide.promise;
    slide.state = "loading";
    slide.promise = new Promise(function (resolve) {
      if (slide.cfg.desktop) {
        var source = document.createElement("source");
        source.media = DESKTOP_QUERY;
        source.srcset = slide.cfg.desktop;
        slide.pic.insertBefore(source, slide.img);
      }
      slide.img.onload = function () { slide.state = "ready"; resolve(true); };
      slide.img.onerror = function () { slide.state = "failed"; resolve(false); };
      slide.img.src = slide.cfg.mobile;
    });
    return slide.promise;
  };

  ArenasCarousel.prototype._loadOrTimeout = function (slide) {
    var timeout = new Promise(function (r) { setTimeout(function () { r(false); }, LOAD_TIMEOUT); });
    return Promise.race([this._load(slide), timeout]);
  };

  ArenasCarousel.prototype._init = function () {
    var self = this;
    if (!this.slides.length && this.fallback) {
      this.slides = [this._createSlide({ mobile: this.fallback, alt: "" })];
    }
    if (!this.slides.length) return;

    this._show(0, 1).then(function (shown) {
      if (!shown && self.fallback && !self._usedFallback) {
        self._usedFallback = true;
        self.slides = [self._createSlide({ mobile: self.fallback, alt: "" })];
        self._show(0, 1);
      }
      if (self.slides.length > 1) {
        self._buildControls();
        self._bind();
        self._schedule();
      }
    });
  };

  ArenasCarousel.prototype._buildControls = function () {};

  /* Muestra el slide pedido o el próximo disponible en la dirección dada. */
  ArenasCarousel.prototype._show = async function (index, dir) {
    var n = this.slides.length;
    var i = index;
    var tries = 0;
    while (tries < n) {
      var ok = await this._loadOrTimeout(this.slides[i]);
      if (ok) break;
      i = (i + dir + n) % n;
      tries++;
    }
    if (tries >= n) return false;
    if (i === this.current) return true;

    var next = this.slides[i];
    var prev = this.slides[this.current];
    if (!next.el.isConnected) this.viewport.appendChild(next.el);
    void next.el.offsetWidth;   // fuerza el reflujo para que la transición corra

    next.el.classList.remove("is-leaving");
    next.el.classList.add("is-active");
    next.el.removeAttribute("aria-hidden");

    if (prev && prev !== next) {
      prev.el.classList.remove("is-active");
      prev.el.classList.add("is-leaving");
      prev.el.setAttribute("aria-hidden", "true");
      clearTimeout(prev.leaveTimer);
      prev.leaveTimer = setTimeout(function () { prev.el.classList.remove("is-leaving"); }, 1600);
    }
    this.current = i;
    this.hero.dispatchEvent(new CustomEvent("arenas:slide", { bubbles: true, detail: { index: i, message: next.cfg.message } }));

    // Precarga la siguiente foto disponible
    for (var k = 1; k < n; k++) {
      var cand = this.slides[(i + k) % n];
      if (cand.state !== "failed") { this._load(cand); break; }
    }
    return true;
  };

  ArenasCarousel.prototype._canRun = function () {
    return !this.userPaused && !this.focusPaused && !this.hidden && this.slides.length > 1;
  };

  ArenasCarousel.prototype._schedule = function () {
    var self = this;
    clearTimeout(this.timer);
    if (!this._canRun()) return;
    this.timer = setTimeout(function () { self.next(true); }, this.interval);
  };

  ArenasCarousel.prototype.next = async function (auto) {
    if (this.busy) return;
    this.busy = true;
    await this._show((this.current + 1) % this.slides.length, 1);
    this.busy = false;
    this._schedule();
  };

  ArenasCarousel.prototype.prev = async function () {
    if (this.busy) return;
    this.busy = true;
    await this._show((this.current - 1 + this.slides.length) % this.slides.length, -1);
    this.busy = false;
    this._schedule();
  };

  ArenasCarousel.prototype.goTo = async function (i) {
    if (this.busy || i === this.current) return;
    this.busy = true;
    await this._show(i, 1);
    this.busy = false;
    this._schedule();
  };

  ArenasCarousel.prototype._bind = function () {
    var self = this;
    // Sin controles: solo se pausa si la pestaña no está visible
    document.addEventListener("visibilitychange", function () {
      self.hidden = document.hidden;
      self._schedule();
    });
  };

  window.ArenasCarousel = ArenasCarousel;
})();
