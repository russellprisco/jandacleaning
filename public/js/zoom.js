/* Tap a photo to see it bigger (SeeYourNew.site, shared by all client sites).
   - Works on <img> and on photo boxes drawn as background images (role="img").
   - Skips logos, icons, tiny pictures, decorative pictures (alt=""), and anything that
     already does something when tapped (links, buttons, the quote sheet, header, footer).
   - Before/after sliders keep their drag; they get a small "see bigger" button instead.
   - Swipe or use the arrows to move through the other photos in the same section.
   - Opt out: data-no-zoom on the photo or any parent. Force in: data-zoom.
   Light look on purpose (owner rule: no dark mode). */
(function () {
  if (window.__synZoom) return; window.__synZoom = 1;
  var SKIP = 'a,button,label,summary,select,textarea,header,footer,nav,dialog,form,[role=dialog],[role=button],.sheet,[data-no-zoom]';
  var css = '.syn-zm{cursor:zoom-in}' +
    '.syn-zb{position:absolute;right:10px;bottom:10px;z-index:6;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#1d2a33;box-shadow:0 2px 10px rgba(0,0,0,.3);display:grid;place-items:center;cursor:pointer;padding:0}' +
    '.syn-zb:focus-visible,.syn-lb button:focus-visible{outline:3px solid #1b64d8;outline-offset:2px}' +
    '.syn-lb{position:fixed;inset:0;z-index:2147483000;background:rgba(250,250,248,.97);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 12px 16px;opacity:0;transition:opacity .18s;touch-action:pan-y pinch-zoom;color:#1d2a33;font-family:inherit}' +
    '.syn-lb.on{opacity:1}' +
    '.syn-lb [hidden]{display:none!important}' +
    '.syn-lb figure{margin:0;display:flex;flex-direction:column;align-items:center;max-width:100%;max-height:100%;min-height:0}' +
    '.syn-lb img{display:block;max-width:min(96vw,1400px);max-height:calc(100vh - 150px);max-height:calc(100dvh - 150px);width:auto;height:auto;object-fit:contain;border-radius:10px;box-shadow:0 6px 30px rgba(0,0,0,.18);background:#fff}' +
    '.syn-lb figcaption{margin-top:12px;font-size:16px;line-height:1.35;text-align:center;max-width:680px;padding:0 8px}' +
    '.syn-lb .syn-tag{display:inline-block;font-weight:700;font-size:13px;padding:5px 10px;border-radius:999px;background:#1d2a33;color:#fff;margin-right:8px;vertical-align:1px}' +
    '.syn-lb .syn-x,.syn-lb .syn-p,.syn-lb .syn-n{position:absolute;width:48px;height:48px;border-radius:50%;border:1px solid rgba(0,0,0,.12);background:#fff;color:#1d2a33;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.15);padding:0}' +
    '.syn-lb .syn-x{top:10px;right:10px}' +
    '.syn-lb .syn-p{left:10px;top:50%;margin-top:-24px}.syn-lb .syn-n{right:10px;top:50%;margin-top:-24px}' +
    '.syn-lb .syn-c{position:absolute;top:22px;left:0;right:0;text-align:center;font-size:14px;font-weight:700;pointer-events:none}' +
    '@media (max-width:640px){.syn-lb .syn-p,.syn-lb .syn-n{top:auto;bottom:14px;margin-top:0}.syn-lb{padding-bottom:76px}.syn-lb img{max-height:calc(100vh - 190px);max-height:calc(100dvh - 190px)}}' +
    '@media (prefers-reduced-motion:reduce){.syn-lb{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var X = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var P = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var N = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var Z = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function bgUrl(el) {
    var b = getComputedStyle(el).backgroundImage || '';
    var m = b.match(/url\((['"]?)(.*?)\1\)/);
    return m ? m[2] : '';
  }
  function srcOf(el) {
    if (el.getAttribute('data-full')) return el.getAttribute('data-full');
    if (el.tagName === 'IMG') return el.currentSrc || el.src;
    return bgUrl(el);
  }
  function label(el) { return el.getAttribute('alt') || el.getAttribute('aria-label') || ''; }
  function shown(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }
  function inSlider(el) {
    var p = el.parentNode; // sliders and scratch/scrub effects (a canvas drawn over the photo) keep their own touch
    return !!(p && p.querySelector && p.querySelector(':scope > input[type=range], :scope > canvas'));
  }
  function ok(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute('data-zoom')) return !!srcOf(el);
    if (el.closest(SKIP) || el.closest('.syn-lb')) return false;
    if (el.tagName === 'IMG') {
      if (!el.hasAttribute('alt') || el.getAttribute('alt') === '' || el.getAttribute('aria-hidden') === 'true') return false;
    } else if (el.getAttribute('role') !== 'img' || !bgUrl(el)) return false;
    if (/logo|icon|badge|sprite/i.test((el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className) + ' ' + (el.getAttribute('src') || ''))) return false;
    if (inSlider(el)) return false;
    var r = el.getBoundingClientRect();
    return r.width >= 120 && r.height >= 90;
  }
  function cap(el) {
    var f = el.closest('figure');
    var fc = f && f.querySelector('figcaption');
    var t = (fc && fc.textContent.trim()) || el.getAttribute('data-cap') || label(el);
    return t;
  }
  function group(el) {
    var box = el.closest('section,[data-zoom-group],main') || document.body;
    var all = box.querySelectorAll('img,[role=img]'), out = [];
    for (var i = 0; i < all.length; i++) if (shown(all[i]) && ok(all[i])) out.push(all[i]);
    if (out.indexOf(el) < 0) out = [el];
    return out.map(function (x) { return { src: srcOf(x), alt: label(x), cap: cap(x), el: x }; });
  }

  // ---- viewer
  var lb, im, fc, cnt, items = [], at = 0, back = null;
  function build() {
    lb = document.createElement('div');
    lb.className = 'syn-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo, bigger');
    lb.innerHTML = '<p class="syn-c" aria-live="polite"></p><figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="syn-p" aria-label="Previous photo">' + P + '</button>' +
      '<button type="button" class="syn-n" aria-label="Next photo">' + N + '</button>' +
      '<button type="button" class="syn-x" aria-label="Close photo">' + X + '</button>';
    im = lb.querySelector('img'); fc = lb.querySelector('figcaption'); cnt = lb.querySelector('.syn-c');
    lb.querySelector('.syn-x').onclick = close;
    lb.querySelector('.syn-p').onclick = function () { go(-1); };
    lb.querySelector('.syn-n').onclick = function () { go(1); };
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'Tab') { // keep focus inside
        var b = [].filter.call(lb.querySelectorAll('button'), function (x) { return !x.hidden; });
        var i = b.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { b[b.length - 1].focus(); e.preventDefault(); }
        else if (!e.shiftKey && i === b.length - 1) { b[0].focus(); e.preventDefault(); }
      }
    });
    var sx = null, sy = 0;
    lb.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } else sx = null; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return; var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
    }, { passive: true });
    document.body.appendChild(lb);
  }
  function show() {
    var it = items[at];
    im.src = it.src; im.alt = it.alt;
    fc.innerHTML = '';
    if (it.tag) { var s = document.createElement('span'); s.className = 'syn-tag'; s.textContent = it.tag; fc.appendChild(s); }
    if (it.cap) fc.appendChild(document.createTextNode(it.cap));
    fc.hidden = !it.cap && !it.tag;
    var many = items.length > 1;
    lb.querySelector('.syn-p').hidden = lb.querySelector('.syn-n').hidden = !many;
    cnt.textContent = many ? (at + 1) + ' of ' + items.length : '';
  }
  function go(d) { if (items.length < 2) return; at = (at + d + items.length) % items.length; show(); }
  var oldOverflow = '';
  function open(list, i, from) {
    if (!lb) build();
    items = list; at = i; back = from; show();
    oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    lb.style.display = 'flex';
    requestAnimationFrame(function () { lb.classList.add('on'); });
    lb.querySelector('.syn-x').focus();
  }
  function close() {
    if (!lb || lb.style.display === 'none') return;
    lb.classList.remove('on'); lb.style.display = 'none';
    document.documentElement.style.overflow = oldOverflow;
    if (back && back.focus) back.focus({ preventScroll: true });
  }

  // ---- before/after sliders: add a "see bigger" button, show Before then After
  function sliderItems(box) {
    var imgs = [].filter.call(box.querySelectorAll('img'), function (x) { return srcOf(x); });
    function isBefore(x) { return /before/i.test(label(x) + ' ' + x.getAttribute('src')) || /(^|\s)(bf|jb|b)(\s|$)/.test(x.className); }
    imgs.sort(function (a, b) { return isBefore(b) - isBefore(a); });
    var fig = box.closest('figure,.pair');
    var name = fig && (fig.querySelector('figcaption,p'));
    var nm = name ? name.textContent.trim() : '';
    return imgs.map(function (x) {
      var b = isBefore(x);
      return { src: srcOf(x), alt: label(x), tag: b ? 'Before' : 'After', cap: nm || label(x).replace(/,?\s*(before|after)$/i, ''), el: x };
    });
  }
  function addSliderButtons(root) {
    var rs = (root || document).querySelectorAll('input[type=range]');
    for (var i = 0; i < rs.length; i++) {
      var box = rs[i].parentNode;
      if (!box || box.__synZ || box.closest('[data-no-zoom],header,footer,dialog,[role=dialog],.sheet')) continue;
      if (box.querySelectorAll('img').length < 2) continue;
      box.__synZ = 1;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'syn-zb'; b.setAttribute('aria-label', 'See the before and after photos bigger'); b.innerHTML = Z;
      box.appendChild(b);
    }
  }

  // ---- mark photos so they show the zoom cursor and can be reached by keyboard
  function mark(root) {
    var all = (root || document).querySelectorAll('img,[role=img]');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.__synM) continue;
      if (ok(el)) { el.__synM = 1; el.classList.add('syn-zm'); if (!el.hasAttribute('tabindex')) el.tabIndex = 0; }
    }
    addSliderButtons(root);
  }

  document.addEventListener('click', function (e) {
    var zb = e.target.closest && e.target.closest('.syn-zb');
    if (zb) { e.preventDefault(); var its = sliderItems(zb.parentNode); if (its.length) open(its, 0, zb); return; }
    var el = e.target.closest && e.target.closest('img,[role=img]');
    if (!el || !ok(el)) return;
    var g = group(el), i = 0;
    for (var k = 0; k < g.length; k++) if (g[k].el === el) i = k;
    open(g, i, el);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('syn-zm')) {
      e.preventDefault(); e.target.click();
    }
  });

  function start() {
    mark();
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { mark(); }, 150); })
        .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    }
    window.addEventListener('load', function () { mark(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
