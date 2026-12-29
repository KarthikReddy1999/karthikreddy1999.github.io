/* Karthik Reddy portfolio UI behaviour. Markup is server-rendered by tools/ui.py. */
(function () {
  'use strict';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var data = JSON.parse(($('#kr-data') || {}).textContent || '{"items":[],"icons":{}}');

  /* ---------------------------------------------------------------- toast */
  var toast = document.createElement('div');
  toast.className = 'kr-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  function say(text) {
    toast.textContent = text;
    toast.classList.add('kr-show');
    clearTimeout(say.t);
    say.t = setTimeout(function () { toast.classList.remove('kr-show'); }, 1800);
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }
  function copy(text) {
    var done = function () { say('Copied ' + text); };
    var fallback = function () { if (legacyCopy(text)) done(); else location.href = 'mailto:' + text; };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }
  $$('[data-kr-copy]').forEach(function (b) {
    b.addEventListener('click', function (ev) { ev.preventDefault(); copy(b.getAttribute('data-kr-copy')); });
  });
  $$('[data-kr-top]').forEach(function (a) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
  });

  /* ------------------------------------------------------- scroll progress */
  var bar = $('.kr-progress');
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------- reveal on first sight */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('kr-seen');
      io.unobserve(en.target);
    });
  }, { threshold: 0.2 });
  $$('.kr-footer').forEach(function (el) { io.observe(el); });

  /* the dock steps aside while the footer is on screen */
  var foot = $('.kr-footer');
  if (foot) new IntersectionObserver(function (en) {
    document.documentElement.classList.toggle('kr-at-footer', en[0].isIntersecting);
  }, { threshold: 0.05 }).observe(foot);

  /* ----------------------------- align About page doodles to journey section */
  var aboutDoodles = $('.kr-about-doodles');
  function findJourney() {
    var secs = $$('.journey-section');
    for (var i = 0; i < secs.length; i++) {
      var r = secs[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return secs[i];
    }
    return null;
  }
  function syncAboutDoodles() {
    if (!aboutDoodles) return;
    var sec = findJourney();
    if (!sec) { aboutDoodles.style.display = 'none'; return; }
    aboutDoodles.style.display = '';
    var bodyRect = document.body.getBoundingClientRect();
    var r = sec.getBoundingClientRect();
    aboutDoodles.style.top = (r.top - bodyRect.top) + 'px';
    aboutDoodles.style.left = (r.left - bodyRect.left) + 'px';
    aboutDoodles.style.width = r.width + 'px';
    aboutDoodles.style.right = 'auto';
    aboutDoodles.style.height = r.height + 'px';
  }
  if (aboutDoodles) {
    syncAboutDoodles();
    addEventListener('resize', syncAboutDoodles, { passive: true });
    addEventListener('load', syncAboutDoodles);
    setTimeout(syncAboutDoodles, 400);
    setTimeout(syncAboutDoodles, 1200);
    var secEl = findJourney();
    if (secEl && window.ResizeObserver) new ResizeObserver(syncAboutDoodles).observe(secEl);
  }

  /* --------------------------------------- toolbox: tags that fall and drag */
  var pit = $('[data-kr-physics]');
  function startPhysics() {
    var M = window.Matter;
    if (!pit || !M || reduced || pit.dataset.started) return;
    pit.dataset.started = '1';
    var W = pit.clientWidth, H = pit.clientHeight, tags = $$('.kr-tag', pit);
    var sizes = tags.map(function (t) { return [t.offsetWidth, t.offsetHeight]; });
    pit.classList.add('kr-live-physics');
    var engine = M.Engine.create({ gravity: { y: 1 } }), wall = { isStatic: true, render: { visible: false } };
    M.Composite.add(engine.world, [
      M.Bodies.rectangle(W / 2, H + 50, W * 2, 100, wall), M.Bodies.rectangle(-50, H / 2, 100, H * 4, wall),
      M.Bodies.rectangle(W + 50, H / 2, 100, H * 4, wall)]);
    var bodies = tags.map(function (t, i) {
      var b = M.Bodies.rectangle(40 + Math.random() * (W - 80), -60 - i * 28, sizes[i][0], sizes[i][1],
        { chamfer: { radius: sizes[i][1] / 2 }, restitution: 0.35, friction: 0.2, angle: (Math.random() - 0.5) * 0.6 });
      M.Composite.add(engine.world, b);
      return b;
    });
    var mouse = M.Mouse.create(pit);
    mouse.element.removeEventListener('wheel', mouse.mousewheel);  // keep page scrolling
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
    M.Composite.add(engine.world, M.MouseConstraint.create(engine, { mouse: mouse, constraint: { stiffness: 0.2, render: { visible: false } } }));
    M.Runner.run(M.Runner.create(), engine);
    (function draw() {
      bodies.forEach(function (b, i) {
        tags[i].style.transform = 'translate(' + (b.position.x - sizes[i][0] / 2) + 'px,' + (b.position.y - sizes[i][1] / 2) + 'px) rotate(' + b.angle + 'rad)';
      });
      requestAnimationFrame(draw);
    })();
  }
  if (pit) {
    new IntersectionObserver(function (en, obs) {
      if (en[0].isIntersecting) { obs.disconnect(); startPhysics(); }
    }, { threshold: 0.3 }).observe(pit);
  }

  /* ------------------------------------------------------- command palette */
  var pal, input, list, sel = 0, shown = [];
  function buildPalette() {
    pal = document.createElement('div');
    pal.className = 'kr-pal';
    pal.hidden = true;
    pal.innerHTML = '<div class="kr-pal-box" role="dialog" aria-modal="true" aria-label="Search the site">' +
      '<input type="text" placeholder="Search pages, projects, contact…" aria-label="Search" autocomplete="off"><ul role="listbox"></ul></div>';
    document.body.appendChild(pal);
    input = $('input', pal);
    list = $('ul', pal);
    pal.addEventListener('click', function (ev) { if (ev.target === pal) closePalette(); });
    input.addEventListener('input', function () { sel = 0; render(); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        sel = (sel + (ev.key === 'ArrowDown' ? 1 : -1) + shown.length) % Math.max(1, shown.length);
        render();
      } else if (ev.key === 'Enter' && shown[sel]) { run(shown[sel]); }
    });
  }
  function render() {
    var q = input.value.trim().toLowerCase(), group = '';
    shown = data.items.filter(function (it) { return !q || (it.label + ' ' + (it.hint || '') + ' ' + it.group).toLowerCase().indexOf(q) >= 0; });
    list.innerHTML = '';
    shown.forEach(function (it, i) {
      if (it.group !== group) {
        group = it.group;
        var g = document.createElement('li');
        g.className = 'kr-pal-group';
        g.textContent = group;
        list.appendChild(g);
      }
      var li = document.createElement('li');
      li.className = 'kr-pal-item';
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', i === sel);
      li.innerHTML = data.icons[it.icon] || '';
      li.appendChild(document.createTextNode(it.label));
      if (it.hint) { var sm = document.createElement('small'); sm.textContent = it.hint; li.appendChild(sm); }
      li.addEventListener('mousemove', function () { if (sel !== i) { sel = i; render(); } });
      li.addEventListener('click', function () { run(it); });
      list.appendChild(li);
    });
  }
  function run(it) {
    closePalette();
    if (it.copy) return copy(it.copy);
    if (/^https?:/.test(it.href)) open(it.href, '_blank', 'noopener');
    else location.href = it.href;
  }
  function openPalette() {
    if (!pal) buildPalette();
    pal.hidden = false;
    input.value = '';
    sel = 0;
    render();
    input.focus();
  }
  function closePalette() { if (pal) pal.hidden = true; }
  addEventListener('keydown', function (ev) {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); pal && !pal.hidden ? closePalette() : openPalette(); }
    else if (ev.key === 'Escape') closePalette();
  });
  $$('[data-kr-palette]').forEach(function (b) { b.addEventListener('click', openPalette); });
})();
