/* Botree DMS page: page-specific interactions (suite tabs come from script.js [data-tabs]) */
(function () {
  'use strict';
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- FAQ: one open at a time ---------- */
  var ds = $$('.faq details');
  ds.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) ds.forEach(function (o) { if (o !== d) o.open = false; }); }); });

  /* ---------- Product demo: plays like a video. A cursor clicks each module in turn ---------- */
  var pd = document.querySelector('[data-prod]');
  if (pd) {
    var fit = pd.querySelector('.pd-fit'), app = pd.querySelector('.pd-app'), cur$ = pd.querySelector('.pd-cursor');
    var caps = $$('.pd-cap', pd), views = $$('.a-view', pd), navs = $$('.a-ni', pd), dots = $$('.pd-prog button', pd);
    var N = caps.length, cur = -1, ticking = false, timers = [], playing = false, inView = false;
    var DWELL = 3000, MOVE = 550, WAIT = 300, ENTER = 1000;
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
    var narrow = window.matchMedia('(max-width: 900px)');
    var fitApp = function () {
      var w = fit.clientWidth, h = fit.clientHeight, aw = app.offsetWidth, ah = app.offsetHeight;
      if (!w || !h || !aw) return;
      // desktop: whole app visible, a little smaller than the column, with black space around it
      var s = narrow.matches ? w / aw : Math.min(w * 1.22 / aw, h / ah); // desktop: about 18% of the app runs past the right edge
      app.style.setProperty('--s', s.toFixed(4));
    };
    var show = function (i) {
      if (i === cur) return; cur = i;
      pd.style.setProperty('--step', i);
      [caps, views, navs].forEach(function (list) { list.forEach(function (el, j) { el.classList.toggle('on', j === i); }); });
      dots.forEach(function (d, j) { d.classList.remove('on'); d.classList.toggle('done', j < i); d.setAttribute('aria-current', j === i ? 'step' : 'false'); });
      void pd.offsetWidth; // restart the timer fill on the active segment
      dots[i].classList.add('on');
    };
    // cursor lives inside the app, so it scales with it; positions are in unscaled app pixels
    var pointAt = function (el, fx, fy) {
      var ar = app.getBoundingClientRect(), r = el.getBoundingClientRect(), k = app.offsetWidth / ar.width;
      return { x: (r.left - ar.left + r.width * fx) * k, y: (r.top - ar.top + r.height * fy) * k };
    };
    var moveTo = function (pt) { cur$.style.transform = 'translate(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px)'; };
    var park = function () {
      var t = pointAt(navs[cur], 0.3, 0.55);
      cur$.classList.remove('enter'); cur$.style.transition = 'none';
      moveTo({ x: t.x + 140, y: app.offsetHeight + 60 }); cur$.style.opacity = '0';
      void cur$.offsetWidth; cur$.style.transition = ''; cur$.style.opacity = '';
      cur$.classList.add('out');
    };
    var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var clear = function () { timers.forEach(clearTimeout); timers = []; };
    // one beat: glide down to the next module and click it (no detours)
    var beat = function (i, first) {
      clear();
      if (calm.matches) { show(i); later(function () { beat((i + 1) % N); }, DWELL); return; }
      // first beat: the hand rises in from below straight onto the next module; later beats glide down
      var dur = first ? ENTER : MOVE;
      if (first) { cur$.classList.remove('out'); cur$.classList.add('enter'); }
      moveTo(pointAt(navs[i], 0.3, 0.55));
      later(function () {
        cur$.classList.remove('enter');
        cur$.classList.remove('click'); void cur$.offsetWidth; cur$.classList.add('click');
        navs[i].classList.remove('tap'); void navs[i].offsetWidth; navs[i].classList.add('tap');
        pd.style.setProperty('--dwell', DWELL + 'ms');
        show(i);
        later(function () { beat((i + 1) % N); }, DWELL - MOVE);
      }, dur);
    };
    var play = function () {
      if (playing) return; playing = true; pd.classList.add('is-playing'); pd.classList.remove('is-paused');
      // Master is already open; the hand comes up from below and clicks the next module
      pd.style.setProperty('--dwell', (WAIT + ENTER) + 'ms');
      var d = dots[cur]; d.classList.remove('on'); void d.offsetWidth; d.classList.add('on');
      clear(); later(function () { beat((cur + 1) % N, true); }, WAIT);
    };
    var pause = function () { playing = false; clear(); pd.classList.add('is-paused'); park(); };
    // jump to a module (progress segments, sidebar, deep links), then keep playing from there
    var jump = function (i) { clear(); playing = false; show(i); if (inView) { playing = true; later(function () { beat((i + 1) % N); }, DWELL); } };
    dots.forEach(function (d, i) { d.addEventListener('click', function () { jump(i); }); });
    navs.forEach(function (n, i) { n.addEventListener('click', function () { jump(i); }); });
    // the visitor's own pointer becomes a named cursor while it is over the demo
    var panel = pd.querySelector('.pd-panel'), me = pd.querySelector('.pd-me');
    if (me && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      panel.addEventListener('pointermove', function (e) {
        var r = panel.getBoundingClientRect(), k = panel.offsetWidth / r.width;
        me.style.transform = 'translate(' + ((e.clientX - r.left) * k).toFixed(1) + 'px,' + ((e.clientY - r.top) * k).toFixed(1) + 'px)';
        panel.classList.add('has-me');
      });
      panel.addEventListener('pointerleave', function () { panel.classList.remove('has-me'); });
    }
    var fromHash = function () { var k = caps.findIndex(function (c) { return c.id && '#' + c.id === location.hash; }); if (k > -1) { pd.scrollIntoView(); jump(k); } };
    // entry growth: the black panel scales up as it rises into view
    // scroll handler: entry growth (--e) and play / pause by how much of the demo is on screen
    var update = function () {
      ticking = false;
      var r = pd.getBoundingClientRect(), vh = window.innerHeight;
      pd.style.setProperty('--e', clamp(1 - r.top / (vh * 0.9)).toFixed(3));
      var seen = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height, vh);
      var now = seen > 0.5;
      if (now !== inView) { inView = now; if (inView && !document.hidden) play(); else pause(); }
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', function () { fitApp(); update(); });
    window.addEventListener('hashchange', fromHash);
    if ('ResizeObserver' in window) new ResizeObserver(fitApp).observe(fit);
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else if (inView) play(); });
    fitApp(); show(0); update();
    // the hand waits out of sight below the app until the demo starts
    requestAnimationFrame(function () { if (!playing) park(); });
    if (location.hash) setTimeout(fromHash, 60);
  }

  /* ---------- Take full control: cards play their illustration once in view ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.35 });
    $$('.ct-card').forEach(function (c) { io.observe(c); });
  }

  /* ---------- Suite: laptop screens are drawn at 960px and scaled to the glass ---------- */
  var fits = Array.prototype.slice.call(document.querySelectorAll('[data-fit]'));
  if (fits.length) {
    var fitAll = function () { fits.forEach(function (el) { var g = el.parentNode; if (g.offsetWidth) el.style.setProperty('--k', (g.offsetWidth / 960).toFixed(4)); }); };
    fitAll(); window.addEventListener('resize', fitAll);
    document.querySelectorAll('[data-tabs] [role="tab"]').forEach(function (b) { b.addEventListener('click', function () { requestAnimationFrame(fitAll); }); });
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(fitAll); fits.forEach(function (el) { ro.observe(el.parentNode); }); }
  }

  /* ---------- Suite list: hovering a product name shows its device (fine pointers, short intent delay) ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.su-list .su-row').forEach(function (row) {
      var tab = row.querySelector('[role="tab"]'), t = 0;
      row.addEventListener('mouseenter', function () { t = setTimeout(function () { if (tab.getAttribute('aria-selected') !== 'true') tab.click(); }, 140); });
      row.addEventListener('mouseleave', function () { clearTimeout(t); });
    });
  }
})();
