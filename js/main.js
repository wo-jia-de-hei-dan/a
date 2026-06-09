/* ============ NNEZ2427 · main.js v2 (Lenis + GSAP) ============ */
(function () {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------- Lenis 平滑滚动 ---------- */
  let lenis;
  function initLenis() {
    if (typeof Lenis === 'undefined' || reduceMotion) return;
    lenis = new Lenis({
      duration: 1.3,
      easing: function (t) { return 1 - Math.pow(1 - t, 4); },
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    // GSAP ScrollTrigger 同步
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    // 导航滚动同步
    lenis.on('scroll', function () {
      if (lenis.scroll > 40) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }

  /* ---------- Split Text (逐词/逐行动画) ---------- */
  function splitText(el) {
    if (!el || el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    var lines = el.textContent.trim().split(/\n/);
    el.innerHTML = '';
    lines.forEach(function (lineText) {
      var lineEl = document.createElement('span');
      lineEl.className = 'line';
      // 按空格分词
      var words = lineText.trim().split(/\s+/);
      words.forEach(function (word, i) {
        var wordEl = document.createElement('span');
        wordEl.className = 'word';
        // 检查是否需要 accent
        if (/^(生存|友谊|NNEZ2427|净土|我们的世界|你的生存故事|「友谊」)$/.test(word)) {
          wordEl.classList.add('accent-word');
        }
        wordEl.textContent = word;
        lineEl.appendChild(wordEl);
        if (i < words.length - 1) {
          lineEl.appendChild(document.createTextNode(' '));
        }
      });
      el.appendChild(lineEl);
    });
  }

  /* ---------- 预加载 ---------- */
  window.addEventListener('load', function () {
    var pre = document.getElementById('preloader');
    if (pre) setTimeout(function () { pre.classList.add('done'); }, 800);
    initLenis();
  });
  setTimeout(function () {
    var pre = document.getElementById('preloader');
    if (pre) pre.classList.add('done');
  }, 2200);

  /* ---------- 年份 ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- 运行计时（自 2026-01-01 起） ---------- */
  var START = new Date('2026-01-01T00:00:00+08:00').getTime();
  var ucDays = document.getElementById('ucDays');
  var ucHours = document.getElementById('ucHours');
  var ucMins = document.getElementById('ucMins');
  var ucSecs = document.getElementById('ucSecs');
  var heroDays = document.getElementById('uptimeDays');
  function pad(n) { return String(n).padStart(2, '0'); }
  var lastDays = -1;
  function tickUptime() {
    var diff = Date.now() - START;
    if (diff < 0) diff = 0;
    var totalSec = Math.floor(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    if (ucDays) ucDays.textContent = days;
    if (ucHours) ucHours.textContent = pad(hours);
    if (ucMins) ucMins.textContent = pad(mins);
    if (ucSecs) ucSecs.textContent = pad(secs);
    if (heroDays && days !== lastDays) { heroDays.textContent = days; lastDays = days; }
  }
  if (ucDays || heroDays) { tickUptime(); setInterval(tickUptime, 1000); }

  /* ---------- 导航滚动 ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  if (!lenis) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(function () { onScroll(); ticking = false; }); ticking = true; }
    }, { passive: true });
  }
  onScroll();

  /* ---------- 移动菜单 ---------- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  function toggleMenu(open) {
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
  }
  burger.addEventListener('click', function () { toggleMenu(!menu.classList.contains('open')); });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { toggleMenu(false); });
  });

  /* ---------- 平滑锚点 ---------- */
  document.querySelectorAll('[data-link], a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id && id.startsWith('#') && id.length > 1) {
        var t = document.querySelector(id);
        if (t) {
          e.preventDefault();
          if (lenis) lenis.scrollTo(t, { offset: -60 });
          else t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      }
    });
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) toTop.addEventListener('click', function () {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- GSAP ScrollTrigger 动画系统 ---------- */
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Split Text 初始化
    document.querySelectorAll('[data-split="lines"]').forEach(splitText);

    // Hero 标题页面加载揭示（不等滚动）
    var heroTitle = document.querySelector('.hero-title[data-split="lines"]');
    if (heroTitle) {
      setTimeout(function () { heroTitle.classList.add('revealed'); }, 1000);
    }

    // Reveal 动画（排除 hero 标题，它已用 CSS 动画）
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      var delay = parseFloat(el.dataset.delay) || 0;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: function () {
          setTimeout(function () { el.classList.add('revealed'); }, delay * 1000);
        },
        once: true,
      });
    });

    // 数字递增
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseInt(el.dataset.count, 10);
      if (target === 0) { el.textContent = '0'; return; }
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: function () {
          if (reduceMotion) { el.textContent = target; return; }
          var dur = 1.5, start = performance.now();
          (function step(now) {
            var p = Math.min((now - start) / (dur * 1000), 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
          })(start);
        },
        once: true,
      });
    });

    // Nav 滚动同步
    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: function (self) {
        if (self.direction === 1 && window.scrollY > 40) nav.classList.add('scrolled');
      }
    });
  }

  /* ---------- 复制 ---------- */
  var toastEl;
  function showToast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }
  function copyText(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }).catch(function () { resolve(false); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.focus(); ta.select();
        try { resolve(document.execCommand('copy')); } catch (e) { resolve(false); }
        document.body.removeChild(ta);
      }
    });
  }
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.dataset.copy;
      copyText(text).then(function (ok) {
        if (ok) {
          var old = btn.textContent;
          btn.textContent = '已复制 ✓'; btn.classList.add('copied');
          showToast('已复制：' + text);
          setTimeout(function () { btn.textContent = old; btn.classList.remove('copied'); }, 1800);
        } else { showToast('复制失败，请手动复制：' + text); }
      });
    });
  });

  /* ---------- 卡片光效跟随 ---------- */
  if (!isTouch) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
    /* 磁性按钮 */
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var yy = e.clientY - r.top - r.height / 2;
        btn.style.transform = 'translate(' + (x * 0.2) + 'px,' + (yy * 0.3) + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- 背景粒子 ---------- */
  var canvas = document.getElementById('bg-canvas');
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext('2d');
    var W, H, dpr, particles = [], raf;
    var count = window.innerWidth < 768 ? 26 : 55;
    var color = 'rgba(156,204,101,';
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.width = window.innerWidth * dpr;
      H = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    }
    function init() {
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22 * dpr,
          vy: (Math.random() - 0.5) * 0.22 * dpr,
          r: (Math.random() * 1.6 + 0.5) * dpr,
          a: Math.random() * 0.45 + 0.12
        });
      }
    }
    var maxDist = 130;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color + p.a + ')'; ctx.fill();
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          var md = maxDist * dpr;
          if (d < md) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = color + (0.1 * (1 - d / md)) + ')';
            ctx.lineWidth = dpr * 0.5; ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }
    resize(); init(); draw();
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { resize(); init(); }, 250); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) cancelAnimationFrame(raf); else draw();
    });
  }

  /* ---------- Hero 视差 ---------- */
  if (!isTouch && !reduceMotion) {
    var hero = document.querySelector('.hero');
    window.addEventListener('scroll', function () {
      var s = window.scrollY;
      if (s < window.innerHeight && hero) {
        hero.style.transform = 'translateY(' + (s * 0.15) + 'px)';
        hero.style.opacity = String(Math.max(1 - s / (window.innerHeight * 0.85), 0));
      }
    }, { passive: true });
  }

  /* ---------- Marquee 双份复制（无缝循环） ---------- */
  document.querySelectorAll('.marquee-list').forEach(function (list) {
    // 已经在 HTML 中放了两份，无需额外处理
  });

  /* ---------- GSAP 初始化（等待库加载） ---------- */
  function tryInitGSAP() {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      initGSAP();
    } else {
      setTimeout(tryInitGSAP, 100);
    }
  }
  // 延迟启动，确保 Lenis 先加载
  setTimeout(tryInitGSAP, 200);
})();
