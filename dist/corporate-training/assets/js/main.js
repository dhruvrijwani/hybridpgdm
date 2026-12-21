/* Welingkar 360° Hybrid PGDM, corporate landing page: page behaviour. No libraries. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasIO = 'IntersectionObserver' in window;
  document.documentElement.classList.remove('no-js');

  /* ---- Header: phone menu ---- */
  var hdr = $('.hdr'), burger = $('.hdr__burger');
  function menu(open) {
    hdr.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (burger) {
    burger.addEventListener('click', function () { menu(!hdr.classList.contains('is-open')); });
    $$('.hdr__nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('is-open')) { menu(false); burger.focus(); } });
  }

  /* ---- Count-up for the proof figures ---- */
  function countUp(el) {
    var raw = el.getAttribute('data-count'), target = parseFloat(raw); if (isNaN(target) || reduce.matches) return;
    var dec = (raw.split('.')[1] || '').length, t0 = null, dur = 1400;
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur); el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if (hasIO) {
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); } }); }, { threshold: .6 });
    $$('[data-count]').forEach(function (n) { io2.observe(n); });
  }

  /* ---- Harvard: the 42 courses fill in once ---- */
  var dots = $('.hbi__dots');
  if (dots) {
    $$('i', dots).forEach(function (el, k) { el.style.setProperty('--k', k); });
    if (!hasIO) dots.classList.add('is-in');
    else {
      var io3 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { dots.classList.add('is-in'); io3.disconnect(); } }, { threshold: .4 });
      io3.observe(dots);
    }
  }

  /* ---- You are GenWe: one panel open at a time on wide screens, all open on phones ---- */
  var panels = $$('.who__p'), wideWho = window.matchMedia('(min-width: 900px)');
  function openPanel(p) {
    panels.forEach(function (o) {
      var on = o === p; o.classList.toggle('is-on', on);
      $('button', o).setAttribute('aria-expanded', on || !wideWho.matches ? 'true' : 'false');
    });
  }
  panels.forEach(function (p) {
    $('button', p).addEventListener('click', function () { openPanel(p); });
    p.addEventListener('mouseenter', function () { if (wideWho.matches && window.matchMedia('(hover: hover)').matches) openPanel(p); });
  });
  if (panels.length) openPanel(panels[0]);

  /* ---- Legacy: library to auditorium, driven by scroll ---- */
  var wipe = $('[data-wipe]');
  function wipeTo() {
    if (!wipe || reduce.matches) return;
    var r = wipe.getBoundingClientRect(), start = window.innerHeight * .92, end = 40, p = (start - r.top) / (start - end);
    wipe.style.setProperty('--w', (88 - Math.max(0, Math.min(1, p)) * 80).toFixed(1) + '%');
  }

  /* ---- FAQ: one answer open at a time ---- */
  $$('[data-accordion]').forEach(function (group) {
    var items = $$('.ac', group);
    items.forEach(function (item) {
      var btn = $('button', item);
      btn.addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        items.forEach(function (o) { o.classList.remove('is-open'); $('button', o).setAttribute('aria-expanded', 'false'); });
        if (open) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });
  });

  /* ---- Specialisations: tiles open on phones; on wider screens every line is already visible ---- */
  var wide = window.matchMedia('(min-width: 640px)'), specBtns = $$('.spec__btn');
  function specMode() { specBtns.forEach(function (b) { b.tabIndex = wide.matches ? -1 : 0; b.setAttribute('aria-expanded', wide.matches || b.closest('.spec').classList.contains('is-open') ? 'true' : 'false'); }); }
  specBtns.forEach(function (b) { b.addEventListener('click', function () { b.closest('.spec').classList.toggle('is-open'); specMode(); }); });
  if (specBtns.length) { specMode(); if (wide.addEventListener) wide.addEventListener('change', specMode); }

  /* ---- On scroll: legacy photo and the phone apply bar ---- */
  var mbar = $('.mbar'), hero = $('.hero');
  function onScroll() {
    wipeTo();
    if (hdr) hdr.classList.toggle('is-stuck', window.scrollY > 12);
    if (mbar && hero) mbar.classList.toggle('is-on', hero.getBoundingClientRect().bottom < 80);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Header: mark the link for the section in view ---- */
  var links = $$('.hdr__nav a[href^="#"]');
  if (links.length && hasIO) {
    var map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io4 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a === map[e.target.id]); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach(function (s) { io4.observe(s); });
    var topics = $$('.topics a');
    var io5 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) topics.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-14% 0px -82% 0px' });
    $$('.topic').forEach(function (t) { io5.observe(t); });
  }

  /* ---- Impact stories: play in a dialog, stop on close ---- */
  var vp = $('.vplayer'), players = $$('[data-video]');
  if (vp && typeof vp.showModal === 'function') {
    var vid = $('.vplayer__video', vp), lastBtn = null;
    players.forEach(function (b) {
      b.addEventListener('click', function () {
        lastBtn = b; vp.setAttribute('data-shape', b.getAttribute('data-shape') || 'landscape');
        vid.poster = b.getAttribute('data-poster') || ''; vid.src = b.getAttribute('data-video');
        vp.showModal(); var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
      });
    });
    $('.vplayer__close', vp).addEventListener('click', function () { vp.close(); });
    vp.addEventListener('click', function (e) { if (e.target === vp) vp.close(); });
    vp.addEventListener('close', function () { vid.pause(); vid.removeAttribute('src'); vid.load(); if (lastBtn) lastBtn.focus(); });
  } else {
    players.forEach(function (b) { b.addEventListener('click', function () { window.open(b.getAttribute('data-video'), '_blank', 'noopener'); }); });
  }

  /* ---- Lead form (ExtraaEdge form-24, shared with the main landing page) ----
     Once the widget has drawn its form: hide the loading note, and send people
     who submit here to this page's own thank-you page, in the same tab.
     The shared CRM form itself is not changed. */
  var FORM = 'form-24', crm = $('.form-card__crm');
  function ownThankYou() {
    var c = window.formConfiguration && window.formConfiguration[FORM] && window.formConfiguration[FORM].config;
    if (!c || !c.feedback) return false;
    var url = location.origin + location.pathname.replace(/\/(index\.html)?$/, '') + '/thank-you/', f = c.feedback;
    f.success = f.success || {};
    f.success.autoRedirect = { isActive: true, href: url, target: '_self' };
    if (f.leadAlreadyExists && f.leadAlreadyExists.control && f.leadAlreadyExists.control.url) f.leadAlreadyExists.control.url = { href: url, target: '_self' };
    return true;
  }
  if (crm && 'MutationObserver' in window) {
    var ready = function () {
      if (!$('form', crm)) return false;
      crm.parentNode.classList.add('is-ready');
      return ownThankYou();
    };
    if (!ready()) {
      var mo = new MutationObserver(function () { if (ready()) mo.disconnect(); });
      mo.observe(crm, { childList: true, subtree: true });
    }
  }
})();
