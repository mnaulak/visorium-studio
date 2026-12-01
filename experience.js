/* ===================================================================
   Visorium Studio — experience.js
   JS-lagret för de filmiska interaktionerna som CSS inte klarar själv:

     1. Scroll-progressbar  — fallback för webbläsare utan CSS scroll-timeline
                              (Safari/Firefox); uppdaterar --scrollp på <html>.
     2. 3D-tilt + glans     — alla kort lutar mot muspekaren med en ljusglans
                              som följer pekaren (insane 3D interactions).
     3. Magnetiska knappar  — primära knappar dras mjukt mot pekaren.
     4. Count-up-siffror    — statistik som "10+" räknas upp när den syns.
     5. Aurora-glöd         — ett mjukt ljus som följer muspekaren över sidan.

   Allt är progressiv förbättring: pekskärmar och prefers-reduced-motion
   får en lugn, statisk upplevelse utan att något går sönder.
   =================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  /* ----------------------------------------------------------------
   * 1. Scroll-progressbar — JS-fallback via CSS-variabeln --scrollp.
   *    I webbläsare med scroll-timeline vinner CSS-animationen ändå.
   * ---------------------------------------------------------------- */
  (function progressBar() {
    if (reduced) return;
    var raf = 0;
    function update() {
      raf = 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      document.documentElement.style.setProperty('--scrollp', p.toFixed(4));
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  })();

  /* ----------------------------------------------------------------
   * 2. 3D-tilt med glans på alla kort (.card, .work).
   *    Kortet lutar mot pekaren; en radial ljusglans följer med.
   * ---------------------------------------------------------------- */
  (function tiltCards() {
    if (reduced || !finePointer) return;
    var MAX_TILT = 4; // grader – följsamt 3D-djup utan att kännas svajigt

    function attach(el) {
      var glare = document.createElement('span');
      glare.className = 'tilt-glare';
      glare.setAttribute('aria-hidden', 'true');
      el.appendChild(glare);

      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * MAX_TILT * 2;
        var ry = (px - 0.5) * MAX_TILT * 2;
        el.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
        el.style.setProperty('--glare-x', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--glare-y', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    }

    var els = document.querySelectorAll('.card, .work');
    Array.prototype.forEach.call(els, attach);
  })();

  /* ----------------------------------------------------------------
   * 3. Magnetiska knappar — primära CTA:er dras mjukt mot pekaren.
   * ---------------------------------------------------------------- */
  (function magneticButtons() {
    if (reduced || !finePointer) return;
    var STRENGTH = 5; // px max-förflyttning – subtil men levande

    Array.prototype.forEach.call(document.querySelectorAll('.btn-accent, .to-top, .aig-launch'), function (el) {
      el.classList.add('magnetic');
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        var dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        el.style.setProperty('--mag-x', (dx * STRENGTH).toFixed(1) + 'px');
        el.style.setProperty('--mag-y', (dy * STRENGTH).toFixed(1) + 'px');
      });
      el.addEventListener('mouseleave', function () {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    });
  })();

  /* ----------------------------------------------------------------
   * 4. Count-up — siffror som "10+" räknas upp när de blir synliga.
   *    Endast rena tal (ev. med +) animeras; text som "B2B" lämnas.
   * ---------------------------------------------------------------- */
  (function countUp() {
    var els = document.querySelectorAll('.stat-num');
    if (!els.length) return;

    function animate(el, end, suffix) {
      var DURATION = 1400;
      var t0 = null;
      function tick(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / DURATION);
        var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    var targets = [];
    Array.prototype.forEach.call(els, function (el) {
      var m = /^(\d+)(\+?)$/.exec(el.textContent.trim());
      if (m) targets.push({ el: el, end: parseInt(m[1], 10), suffix: m[2] });
    });
    if (!targets.length) return;

    if (reduced || !('IntersectionObserver' in window)) return; // originaltexten står redan där

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var t = null;
        targets.forEach(function (x) { if (x.el === en.target) t = x; });
        if (t) { t.el.textContent = '0' + t.suffix; animate(t.el, t.end, t.suffix); }
      });
    }, { threshold: 0.5 });
    targets.forEach(function (t) { io.observe(t.el); });
  })();

  /* ----------------------------------------------------------------
   * 4b. Aura-integration: EN bakgrundsvideo bakom HELA sidan (fixed).
   *     "Spiralen" följer med från topp till botten, konsekvent nyans.
   *     Ett ljust lager läggs över så sajten förblir ljus och läsbar.
   *     Hoppar över spardata-läge och reducerad rörelse (där räcker den
   *     stillsamma varma bas-gradienten). Körs på alla skärmstorlekar,
   *     även mobil (iOS/Android spelar ljudlösa inline-videor automatiskt).
   * ---------------------------------------------------------------- */
  (function siteBackground() {
    if (document.querySelector('.site-bgfx')) return;
    var conn = navigator.connection;
    // Egen, lätt video (faststart = börjar spela direkt): 1,1 MB / 0,2 MB på mobil.
    var small = (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) ||
                (conn && /(^|-)2g$/.test(conn.effectiveType || ''));
    var SRC = small ? 'bilder/bakgrund/bg-480.mp4' : 'bilder/bakgrund/bg-720.mp4';
    var wrap = document.createElement('div');
    wrap.className = 'site-bgfx';
    wrap.setAttribute('aria-hidden', 'true');
    // Stillbild (videons första bildruta) syns direkt – videon tonar sedan
    // in ovanpå när den spelar, så bakgrunden finns där från första sekunden.
    // Stillbild + video ligger i ett gemensamt lager med samma genomskinlighet,
    // så övertoningen är sömlös och slutresultatet identiskt med bara video.
    var media = document.createElement('div');
    media.className = 'site-bgfx-media';
    var still = document.createElement('div');
    still.className = 'site-bgfx-poster';
    media.appendChild(still);
    wrap.appendChild(media);
    // Reducerad rörelse eller spardata: bara stillbilden, ingen video.
    if (reduced || (conn && conn.saveData)) {
      var veil0 = document.createElement('div');
      veil0.className = 'site-bgfx-veil';
      wrap.appendChild(veil0);
      document.body.insertBefore(wrap, document.body.firstChild);
      return;
    }
    var v = document.createElement('video');
    v.autoplay = true; v.loop = true; v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    // Dekorativ bakgrund: inga kontroller, ingen Picture-in-Picture, ingen
    // cast/skip-knapp – de svarta symbolerna ska aldrig dyka upp.
    v.controls = false;
    v.disablePictureInPicture = true;
    v.setAttribute('disablepictureinpicture', '');
    v.setAttribute('disableremoteplayback', '');
    v.setAttribute('controlslist', 'nodownload nofullscreen noremoteplayback noplaybackrate');
    v.setAttribute('tabindex', '-1');
    v.style.pointerEvents = 'none';
    v.src = SRC;
    var veil = document.createElement('div');
    veil.className = 'site-bgfx-veil';
    media.appendChild(v);
    wrap.appendChild(veil);
    document.body.insertBefore(wrap, document.body.firstChild);
    // Tona in först när videon faktiskt SPELAR – annars kan iOS (t.ex. i
    // energisparläge, där autoplay blockeras) visa en stillbild med play-ikon.
    v.addEventListener('playing', function () { v.classList.add('is-on'); });
    function tryPlay() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    tryPlay();
    // Om autoplay blockerades (energisparläge m.m.): starta vid första
    // beröring/klick/scroll – då tillåter mobilwebbläsarna uppspelning.
    function kick() {
      if (v.paused) tryPlay();
      ['touchstart', 'pointerdown', 'scroll'].forEach(function (ev) { window.removeEventListener(ev, kick); });
    }
    ['touchstart', 'pointerdown', 'scroll'].forEach(function (ev) { window.addEventListener(ev, kick, { passive: true }); });
    // Fortsätt spela när man kommer tillbaka till fliken/appen.
    document.addEventListener('visibilitychange', function () { if (!document.hidden && v.paused) tryPlay(); });
  })();

  /* ----------------------------------------------------------------
   * 5. Aurora-glöd som följer muspekaren över hela sidan.
   *    Mjuk lerp så ljuset "flyter" efter istället för att rycka.
   * ---------------------------------------------------------------- */
  (function auroraCursor() {
    if (reduced || !finePointer) return;
    var glow = document.createElement('div');
    glow.className = 'aura-cursor';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);

    var mx = window.innerWidth / 2, my = window.innerHeight / 3;
    var gx = mx, gy = my;
    var running = false;

    function frame() {
      gx += (mx - gx) * 0.08;
      gy += (my - gy) * 0.08;
      glow.style.transform = 'translate(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px)';
      if (Math.abs(mx - gx) + Math.abs(my - gy) > 0.5) {
        requestAnimationFrame(frame);
      } else {
        running = false;
      }
    }
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      glow.classList.add('is-on');
      if (!running) { running = true; requestAnimationFrame(frame); }
    }, { passive: true });
  })();
  /* ----------------------------------------------------------------
   * 6. Aktiv sektion i menyn — "var är jag?"
   *    Länken för sektionen som ligger mitt i bild får .is-active
   *    (understrykning som glider in). Bara den synliga vyn räknas.
   * ---------------------------------------------------------------- */
  (function activeNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('#nav a[data-nav]:not(.nav-cta)'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    function setActive(key) {
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === key); });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(en.target.getAttribute('data-section'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('[data-section]'), function (s) { io.observe(s); });
  })();

  /* ----------------------------------------------------------------
   * 7. Smart header på mobil — glider undan vid scroll nedåt (mer yta
   *    för innehållet) och kommer tillbaka direkt vid minsta scroll uppåt.
   *    Alltid synlig högst upp och när något i headern har fokus.
   * ---------------------------------------------------------------- */
  (function smartHeader() {
    var header = document.getElementById('header');
    if (!header || !window.matchMedia) return;
    var mq = window.matchMedia('(max-width: 760px)');
    var lastY = window.scrollY, ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY, dy = y - lastY;
      if (!mq.matches || y < 140 || dy < -4) header.classList.remove('is-hidden');
      else if (dy > 8 && !header.contains(document.activeElement)) header.classList.add('is-hidden');
      if (Math.abs(dy) > 4) lastY = y;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
  })();
  /* ----------------------------------------------------------------
   * 8. Flytande dock — visas när hero passerats, döljs när kontakt-
   *    sektionen eller sidfoten syns (då finns CTA:n redan i bild).
   * ---------------------------------------------------------------- */
  (function floatingDock() {
    var dock = document.getElementById('dock');
    if (!dock) return;
    var blockers = 0, ticking = false;
    function update() {
      ticking = false;
      dock.classList.toggle('show', window.scrollY > window.innerHeight * 0.6 && blockers === 0);
    }
    if ('IntersectionObserver' in window) {
      var seen = new Set();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target);
        });
        blockers = seen.size; update();
      }, { rootMargin: '0px 0px -15% 0px' });
      Array.prototype.forEach.call(document.querySelectorAll('[data-section="kontakt"], .site-footer'), function (el) { io.observe(el); });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* ----------------------------------------------------------------
   * 9. Bildspår i heron (Företag + Privat) — små bilder dyker upp vid
   *    pekaren, lutar slumpvis ±10° och tonar ut på 1 s. Gäller bara inom
   *    hero-sektionen (gränsen = nästa sektion). Bara mus/styrplatta.
   * ---------------------------------------------------------------- */
  (function imageTrail() {
    if (reduced || !finePointer) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-trail]'), function (box) {
      var srcs = box.getAttribute('data-trail').split(',').map(function (n) { return 'bilder/strip/' + n.trim() + '.webp'; });
      var i = 0, last = 0, lx = -999, ly = -999, live = 0, warmed = false;
      function warm() { if (warmed) return; warmed = true; srcs.forEach(function (s) { var im = new Image(); im.src = s; }); }
      box.addEventListener('pointerenter', function () { warm(); document.body.classList.add('trail-active'); });
      box.addEventListener('pointerleave', function () { document.body.classList.remove('trail-active'); });
      box.addEventListener('pointermove', function (e) {
        var now = performance.now();
        var r = box.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        if (now - last < 80 || Math.abs(x - lx) + Math.abs(y - ly) < 40 || live >= 10) return;
        last = now; lx = x; ly = y;
        var img = document.createElement('img');
        img.src = srcs[i++ % srcs.length];
        img.alt = ''; img.setAttribute('aria-hidden', 'true'); img.className = 'trail-img';
        img.style.left = x + 'px'; img.style.top = y + 'px';
        img.style.setProperty('--r', (Math.random() * 20 - 10).toFixed(1) + 'deg');
        box.appendChild(img); live++;
        img.addEventListener('animationend', function () { img.remove(); live--; });
      });
    });
  })();
  /* ----------------------------------------------------------------
   * 10. Kundloggor — rullar automatiskt i sidled. Raden fylls med kopior
   *     tills den täcker skärmen, dubbleras sedan för en sömlös loop.
   *     Jämn fart (~40 px/s). Reducerad rörelse: stilla, centrerad rad.
   * ---------------------------------------------------------------- */
  (function logoMarquee() {
    Array.prototype.forEach.call(document.querySelectorAll('.logos'), function (box) {
      var track = box.querySelector('.logos-track');
      if (!track) return;
      if (reduced) { box.classList.add('is-static'); return; }
      var base = Array.prototype.slice.call(track.children);
      function addSet() {
        base.forEach(function (li) {
          var c = li.cloneNode(true);
          c.setAttribute('aria-hidden', 'true');
          track.appendChild(c);
        });
      }
      function build() {
        // ta bort tidigare kopior och bygg om (t.ex. efter att loggbilder laddats)
        while (track.children.length > base.length) track.removeChild(track.lastChild);
        var need = Math.max(box.clientWidth, window.innerWidth) * 1.1, guard = 0;
        while (track.scrollWidth < need && guard++ < 30) addSet();
        var half = Array.prototype.slice.call(track.children);
        half.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
        track.style.setProperty('--logos-dur', Math.max(12, (track.scrollWidth / 2) / 40).toFixed(1) + 's');
      }
      // Bygg först när raden faktiskt syns (den dolda fliken har bredd 0).
      var built = false;
      function ensure() { if (box.offsetWidth > 0) { build(); built = true; } }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { if (en[0].isIntersecting && !built) ensure(); }).observe(box);
      } else { ensure(); }
      Array.prototype.forEach.call(track.querySelectorAll('img'), function (im) {
        if (!im.complete) im.addEventListener('load', function () { if (built) build(); }, { once: true });
      });
      var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (box.offsetWidth > 0) build(); }, 200); });
    });
  })();
})();
