(function () {
  'use strict';

  var C = window.LOVE || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C); }
  function svgUse(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function drive(id, w) { return /^(https?:|assets\/|\.\/)/.test(id) ? id : 'https://lh3.googleusercontent.com/d/' + id + '=w' + (w || 1000); }

  /* ---------- Đổ chữ ---------- */
  $$('[data-bind]').forEach(function (el) {
    var v = get(el.getAttribute('data-bind'));
    if (v != null && v !== '') el.textContent = v;
  });
  $$('[data-list]').forEach(function (ul) {
    (get(ul.getAttribute('data-list')) || []).forEach(function (t, i, arr) {
      var li = document.createElement('li');
      li.innerHTML = svgUse('i-check') + '<span>' + esc(t) + (i === arr.length - 1 ? ' ♡' : '') + '</span>';
      ul.appendChild(li);
    });
  });
  $('#letter-body').innerHTML = (C.letter || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

  /* ---------- Ảnh ---------- */
  function fillPhoto(box, id, alt, w) {
    if (!box || !id) return;
    var img = new Image();
    img.alt = alt || '';
    img.decoding = 'async';
    img.loading = 'lazy';
    img.onload = function () { box.classList.add('has-img'); };
    img.onerror = function () { img.remove(); };
    img.src = drive(id, w);
    box.appendChild(img);
  }
  var P = C.photos || {};
  $$('[data-photo]').forEach(function (box) { fillPhoto(box, P[box.getAttribute('data-photo')], box.getAttribute('data-label')); });

  /* ---------- Ngày sinh & đếm ngược ---------- */
  var bd = (C.birthDate || '2003-02-09').split('-').map(Number);
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  $('#intro-date').textContent = pad(bd[2]) + ' · ' + pad(bd[1]) + ' · ' + bd[0];
  (function countdown() {
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var next = new Date(now.getFullYear(), bd[1] - 1, bd[2]);
    if (next < today) next = new Date(now.getFullYear() + 1, bd[1] - 1, bd[2]);
    var days = Math.round((next - today) / 864e5), age = next.getFullYear() - bd[0];
    $('#countdown').textContent = days === 0
      ? '♡ Hôm nay là sinh nhật tuổi ' + age + ' của anh ♡'
      : 'Còn ' + days + ' ngày nữa là sinh nhật tuổi ' + age + ' ♡';
  })();

  /* ---------- Our Journey ---------- */
  var J = (C.journey && C.journey.steps) || [];
  var icons = { coffee: 'i-coffee', hands: 'i-hands', flower: 'i-flower', plane: 'i-plane' };
  $('#journey-steps').innerHTML = J.map(function (s, i) {
    return '<li class="step" data-reveal style="--d:' + (0.1 * i).toFixed(1) + 's">' +
      '<div class="step__frame"><div class="ph" data-step="' + i + '"></div>' + svgUse(icons[s.icon] || 'i-heart', 'step__icon') + '</div>' +
      '<p class="step__title">' + esc(s.title) + '</p>' +
      '<p class="step__date">' + (s.date ? '(' + esc(s.date) + ')' : '♡') + '</p></li>';
  }).join('');
  J.forEach(function (s, i) { fillPhoto($('[data-step="' + i + '"]'), s.photo, s.title, 400); });

  /* ---------- Gallery ---------- */
  var G = (C.gallery || []).filter(function (g) { return g && g.id; });
  var grid = $('#gallery-grid');
  var shown = 6;
  var fallbackLabels = ['Hoàng hôn', 'Hoa tặng em', 'Phố đêm', 'Gấu bông', 'Hai đứa', 'Bánh sinh nhật'];
  for (var gi = 0; gi < shown; gi++) {
    var it = G[gi];
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    b.innerHTML = '<div class="ph" data-label="' + esc(it ? (it.caption || '') : fallbackLabels[gi]) + '"></div>';
    if (it) {
      fillPhoto($('.ph', b), it.id, it.caption, 500);
      b.setAttribute('aria-label', 'Xem ảnh ' + (it.caption || gi + 1));
      b.addEventListener('click', (function (k) { return function () { openLb(k); }; })(gi));
    } else {
      b.disabled = true;
    }
    grid.appendChild(b);
  }
  $('#gallery-more').addEventListener('click', function () {
    if (G.length) openLb(0);
    else this.textContent = 'Ảnh sẽ được thêm sớm ♡';
  });

  /* ---------- Xem ảnh lớn ---------- */
  var lb = $('#lightbox'), lbIdx = 0, sx = 0;
  function showLb(i) {
    lbIdx = (i + G.length) % G.length;
    $('#lb-img').src = drive(G[lbIdx].id, 1600);
    $('#lb-img').alt = G[lbIdx].caption || '';
    $('#lb-cap').textContent = G[lbIdx].caption || '';
    $('#lb-count').textContent = (lbIdx + 1) + ' / ' + G.length;
  }
  function openLb(i) { showLb(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $('.lightbox__close').addEventListener('click', closeLb);
  $('.lightbox__nav--prev').addEventListener('click', function () { showLb(lbIdx - 1); });
  $('.lightbox__nav--next').addEventListener('click', function () { showLb(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) showLb(lbIdx + (dx < 0 ? 1 : -1)); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
  });

  /* ---------- Bầu trời sao ---------- */
  (function stars() {
    var cv = $('#stars'), ctx = cv.getContext('2d'), list = [], w = 0, h = 0, dpr = 1, raf = 0;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(w * h / 5200);
      list = [];
      for (var i = 0; i < n; i++) list.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, s: .6 + Math.random() * 1.6 });
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < list.length; i++) {
        var s = list[i], a = reduceMotion ? .7 : .35 + .65 * Math.abs(Math.sin(s.p + t * .0006 * s.s));
        ctx.globalAlpha = a;
        ctx.fillStyle = i % 9 === 0 ? '#f6dfff' : '#ffffff';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
    }
    function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
    size();
    window.addEventListener('resize', function () { clearTimeout(size.t); size.t = setTimeout(size, 200); });
    if (!reduceMotion) {
      raf = requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
      });
    }
  })();

  /* ---------- Điều hướng ---------- */
  var nav = $('#nav'), links = $('#nav-links'), menuBtn = $('#menu-btn');
  function onScroll() { nav.classList.toggle('is-solid', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  menuBtn.addEventListener('click', function () {
    var o = links.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) links.classList.remove('is-open'); });
  if ('IntersectionObserver' in window) {
    var map = {};
    $$('a', links).forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          $$('a', links).forEach(function (a) { a.classList.remove('is-active'); });
          map[e.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Hiệu ứng khi cuộn (xuống lẫn lên) ---------- */
  $$('.tile, .wish__photo, .thanks__photo').forEach(function (el, i) {
    if (!el.hasAttribute('data-reveal')) { el.setAttribute('data-reveal', 'zoom'); el.style.setProperty('--d', (i % 6) * 0.07 + 's'); }
  });
  $$('.checks').forEach(function (ul) {
    $$('li', ul).forEach(function (li, i) { li.setAttribute('data-reveal', 'left'); li.style.setProperty('--d', (0.15 + i * 0.08).toFixed(2) + 's'); });
  });
  function startReveal() {
    var items = $$('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var el = e.target;
        if (e.isIntersecting) { el.classList.remove('from-top'); el.classList.add('is-in'); }
        else {
          // ra khỏi màn hình: đặt lại để lần sau cuộn tới lại chạy hiệu ứng, đúng chiều cuộn
          el.classList.remove('is-in');
          el.classList.toggle('from-top', e.boundingClientRect.top < 0);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Thị sai (parallax) cho mây, hoa, bóng bay & ẩn/hiện thanh menu ---------- */
  (function scrollFx() {
    var px = $$('[data-parallax]'), lastY = window.scrollY, ticking = false;
    function run() {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight;
      if (!reduceMotion) px.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var c = r.top + r.height / 2 - vh / 2;
        el.style.translate = '0 ' + (c * parseFloat(el.getAttribute('data-parallax'))).toFixed(1) + 'px';
      });
      if (document.body.classList.contains('is-open') && !links.classList.contains('is-open')) {
        nav.classList.toggle('is-hidden', y > lastY + 4 && y > 240);
        if (y < lastY - 4) nav.classList.remove('is-hidden');
      }
      lastY = y;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    window.addEventListener('resize', run);
    run();
  })();

  /* ============================================================
     NHẠC NỀN – MV chính thức trên YouTube (khung video phải hiển thị khi phát)
     ============================================================ */
  var M = C.music || {};
  var player = $('#player'), mv = $('#mv'), bgm = $('#bgm-btn');
  var yt = null, ready = false, want = false, prog = 0;
  $('#pl-title').textContent = M.title || 'Nhạc nền';
  $('#mv-title').textContent = M.title || '';
  function setUI(on) {
    player.classList.toggle('is-playing', on);
    bgm.setAttribute('aria-pressed', on ? 'true' : 'false');
    $('span', bgm).textContent = on ? 'BGM On' : 'BGM Off';
  }
  function openMv() { mv.classList.add('is-open'); mv.setAttribute('aria-hidden', 'false'); }
  function closeMv() { mv.classList.remove('is-open'); mv.setAttribute('aria-hidden', 'true'); }
  function play() { openMv(); if (ready) yt.playVideo(); else want = true; }
  function pause() { want = false; if (ready) yt.pauseVideo(); closeMv(); setUI(false); }
  function playing() { return ready && yt.getPlayerState && yt.getPlayerState() === 1; }
  function tick() {
    if (!ready || !yt.getDuration) return;
    var d = yt.getDuration() || 0, t = yt.getCurrentTime() || 0;
    $('#pl-progress').style.width = d ? (t / d * 100).toFixed(2) + '%' : '0';
  }
  if (M.youtube) {
    window.onYouTubeIframeAPIReady = function () {
      yt = new YT.Player('yt-player', {
        width: 200, height: 200, videoId: M.youtube,
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: function () { ready = true; if (want) yt.playVideo(); },
          onStateChange: function (e) {
            if (e.data === 1) { setUI(true); openMv(); clearInterval(prog); prog = setInterval(tick, 500); }
            else if (e.data === 2) { setUI(false); clearInterval(prog); }
            else if (e.data === 0) { yt.seekTo(0); yt.playVideo(); }
          }
        }
      });
    };
    var s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
  }
  $('#pl-toggle').addEventListener('click', function () { playing() ? pause() : play(); });
  bgm.addEventListener('click', function () { playing() ? pause() : play(); });
  $('#pl-replay').addEventListener('click', function () { if (ready) { yt.seekTo(0); play(); } });
  $('#pl-video').addEventListener('click', function () { mv.classList.contains('is-open') ? pause() : play(); });
  $('#mv-close').addEventListener('click', pause);
  // Kéo khung video sang chỗ khác cho đỡ che nội dung
  (function drag() {
    var head = $('.mv__head'), sx = 0, sy = 0, ox = 0, oy = 0, on = false;
    head.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      var r = mv.getBoundingClientRect();
      on = true; sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
      mv.classList.add('is-dragging'); head.setPointerCapture(e.pointerId);
    });
    head.addEventListener('pointermove', function (e) {
      if (!on) return;
      var x = Math.min(Math.max(ox + e.clientX - sx, 4), window.innerWidth - mv.offsetWidth - 4);
      var y = Math.min(Math.max(oy + e.clientY - sy, 60), window.innerHeight - mv.offsetHeight - 70);
      mv.style.left = x + 'px'; mv.style.top = y + 'px'; mv.style.right = 'auto'; mv.style.bottom = 'auto';
    });
    function end() { on = false; mv.classList.remove('is-dragging'); }
    head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
  })();
  $('#to-top').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  /* ---------- Mở thiệp: bóc con dấu → nắp phong bì mở → thư trượt lên → vào thiệp ---------- */
  var opened = false;
  $('#open-btn').addEventListener('click', function () {
    if (opened) return; opened = true;
    play(); // ngay trong lần chạm để trình duyệt cho phép phát tiếng
    var intro = $('#intro'), env = $('#envelope'), fast = reduceMotion ? 0 : 1;
    env.classList.add('is-open');
    setTimeout(function () { intro.classList.add('is-zoom'); }, 1700 * fast);
    setTimeout(function () {
      intro.classList.add('is-leaving');
      document.body.classList.remove('is-locked');
      document.body.classList.add('is-open');
      window.scrollTo(0, 0);
      startReveal();
    }, 2200 * fast);
    setTimeout(function () { intro.style.display = 'none'; }, 3400 * fast);
  });

  /* ============================================================
     LƯU BÚT – Google Form ghi, Google Sheet đọc; chưa cấu hình thì lưu trên máy
     ============================================================ */
  var GB = C.guestbook || {};
  var remote = !!(GB.formAction && GB.nameField && GB.messageField);
  var LS = 'chapter24-guestbook';
  var list = $('#gb-list'), form = $('#gb-form'), status = $('#gb-status');
  var palette = ['#b9a4ea', '#f2a7c6', '#8fb3e6', '#e7b78c', '#9ccfb8', '#c792d6'];
  function color(name) { var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0; return palette[h % palette.length]; }
  function ago(t) {
    if (!t) return '';
    var s = Math.max(1, (Date.now() - t) / 1000);
    if (s < 60) return 'vừa xong';
    if (s < 3600) return Math.floor(s / 60) + ' phút trước';
    if (s < 86400) return Math.floor(s / 3600) + ' giờ trước';
    if (s < 86400 * 30) return Math.floor(s / 86400) + ' ngày trước';
    var d = new Date(t); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function render(items) {
    if (!items.length) { list.innerHTML = '<li class="gb-empty">Chưa có lời nhắn nào – hãy là người đầu tiên nhé ♡</li>'; return; }
    list.innerHTML = items.map(function (m) {
      var n = String(m.name || 'Ẩn danh').trim();
      return '<li class="gb-item"><span class="gb-avatar" style="background:' + color(n) + '">' + esc(n.charAt(0).toUpperCase()) + '</span>' +
        '<div><p class="gb-name">' + esc(n) + '</p><p class="gb-msg">' + esc(m.message) + '</p>' +
        (m.time ? '<p class="gb-time">' + ago(m.time) + '</p>' : '') + '</div></li>';
    }).join('');
  }
  function local() { try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; } }
  function saveLocal(arr) { try { localStorage.setItem(LS, JSON.stringify(arr.slice(0, 50))); } catch (e) {} }
  function parseCSV(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function parseTime(s) {
    var m = /(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(s || '');
    if (m) return new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)).getTime();
    var t = Date.parse(s); return isNaN(t) ? 0 : t;
  }
  var seed = (GB.seed || []).map(function (m) { return { name: m.name, message: m.message }; });
  var pending = [];
  function load() {
    if (!(remote && GB.sheetCsv)) { render(local().concat(seed)); return; }
    fetch(GB.sheetCsv + (GB.sheetCsv.indexOf('?') > -1 ? '&' : '?') + 't=' + Date.now())
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        var rows = parseCSV(txt).slice(1).filter(function (r) { return r[1] || r[2]; });
        var items = rows.map(function (r) { return { time: parseTime(r[0]), name: r[1], message: r[2] }; }).reverse();
        pending = pending.filter(function (p) { return !items.some(function (i) { return i.message === p.message && i.name === p.name; }); });
        render(pending.concat(items, seed));
      })
      .catch(function () { render(pending.concat(seed)); });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#gb-name').value.trim(), msg = $('#gb-msg').value.trim();
    if (!name || !msg) return;
    var item = { name: name, message: msg, time: Date.now() };
    var btn = $('button[type="submit"]', form); btn.disabled = true;
    function done(text) {
      status.textContent = text; btn.disabled = false; form.reset();
      setTimeout(function () { status.textContent = ''; }, 5000);
    }
    if (remote) {
      var body = new URLSearchParams();
      body.append(GB.nameField, name); body.append(GB.messageField, msg);
      fetch(GB.formAction, { method: 'POST', mode: 'no-cors', body: body })
        .then(function () { pending.unshift(item); load(); done('Đã gửi lời nhắn, cảm ơn bạn ♡'); })
        .catch(function () { btn.disabled = false; status.textContent = 'Chưa gửi được, bạn thử lại nhé.'; });
    } else {
      var arr = local(); arr.unshift(item); saveLocal(arr); render(arr.concat(seed));
      done('Đã lưu lời nhắn ♡');
    }
  });
  load();
  if (remote && GB.sheetCsv) setInterval(function () { if (!document.hidden) load(); }, 60000);
})();
