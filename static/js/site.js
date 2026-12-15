// interface words in the page's language
function say(en, it) { return document.documentElement.lang.indexOf('it') === 0 ? it : en; }

// Posts: tap or click a picture to see it large; tap again, or press Escape, to close.
(function () {
  var pictures = document.querySelectorAll('.article-content img');
  if (!pictures.length || !window.HTMLDialogElement) return;
  var box = document.createElement('dialog');
  box.className = 'zoom';
  box.innerHTML = '<button type="button" autofocus>✕</button><img alt="">';
  box.firstChild.setAttribute('aria-label', say('Close', 'Chiudi'));
  var big = box.lastChild, from, closing = false;
  var moves = !matchMedia('(prefers-reduced-motion: reduce)').matches && !!big.animate;
  // the transform that lays the big picture exactly over the small one it came from
  function over() {
    var a = from.getBoundingClientRect(), b = big.getBoundingClientRect();
    return 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + a.width / b.width + ',' + a.height / b.height + ')';
  }
  // flow back into the page, then close
  function shut() {
    if (!moves) return box.close();
    if (closing) return;
    closing = true;
    box.classList.add('closing');
    var back = big.animate([{ transform: 'none' }, { transform: 'scale(1.03,.97)', offset: .2 }, { transform: over() }], { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    var done = function () { if (!closing) return; closing = false; box.close(); box.classList.remove('closing'); back.cancel(); };
    back.onfinish = done;
    setTimeout(done, 500); // close even if the animation never ticks
  }
  box.addEventListener('click', shut);
  box.addEventListener('cancel', function (e) { e.preventDefault(); shut(); }); // the Escape key
  document.body.appendChild(box);
  pictures.forEach(function (img) {
    if (img.closest('a, button')) return;   // a linked picture keeps its link
    function open() {
      if (img.dataset.onDot) return;        // the tap was for a chart's dot
      box.lastChild.src = img.currentSrc || img.src;
      box.lastChild.alt = img.alt;
      from = img;
      box.showModal();
      box.scrollTo((box.scrollWidth - box.clientWidth) / 2, 0);
      // liquid: the picture flows out of the page and wobbles into place like a drop
      if (moves) big.decode().catch(function () {}).then(function () {
        big.animate([{ transform: over(), borderRadius: '40px' }, { transform: 'scale(1.045,.965)', offset: .5 }, { transform: 'scale(.978,1.02)', offset: .68 }, { transform: 'scale(1.012,.99)', offset: .83 }, { transform: 'scale(.997,1.002)', offset: .93 }, { transform: 'none' }], { duration: 750, easing: 'ease-out' });
      });
    }
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-haspopup', 'dialog');
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
})();

// Small extras for the blog: glass refraction, post tools and topic filters.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function add(tag, cls, parent, text) {
    var el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  // one glass indicator that follows the pointer and settles back on the chosen item
  var glide = function (box, items, rest, back) {
    var pill = add('span', 'glide', box);
    pill.setAttribute('aria-hidden', 'true');
    var lit = null;
    var go = function (el) {
      if (lit) lit.classList.remove('lit');
      lit = el;
      if (!el) { pill.style.opacity = 0; return; }
      var hidden = !(+pill.style.opacity);
      if (hidden) pill.style.transition = 'none';
      el.classList.add('lit');
      // liquid: the drop stretches while it travels, then wobbles back
      var far = pill.offsetWidth && Math.abs(el.offsetLeft - (parseFloat(pill.style.translate) || 0)) > 4;
      if (far && pill.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        pill.animate([{ scale: '1 1' }, { scale: '1.3 .82', offset: .3 }, { scale: '.94 1.08', offset: .65 }, { scale: '1.02 .98', offset: .84 }, { scale: '1 1' }], { duration: 600, easing: 'ease-out' });
      }
      pill.style.width = el.offsetWidth + 'px';
      pill.style.height = el.offsetHeight + 'px';
      pill.style.translate = el.offsetLeft + 'px ' + el.offsetTop + 'px';
      if (hidden) { void pill.offsetWidth; pill.style.transition = ''; pill.style.opacity = 1; }
    };
    var home = function () { go(rest()); };
    box.classList.add('slide');
    home();
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('ready'); }); });
    box.addEventListener('pointerover', function (e) { var el = e.target.closest(items); if (el) go(el); else if (back && e.target.closest(back)) home(); });
    // a finger "leaves" as soon as it lifts, which would pull the drop back before it is seen
    box.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') home(); });
    box.addEventListener('pointercancel', home);
    box.addEventListener('focusin', function (e) { var el = e.target.closest(items); if (el) go(el); });
    box.addEventListener('focusout', home);
    box.addEventListener('click', function (e) {
      var el = e.target.closest(items);
      if (el && el.tagName === 'A') go(el); else setTimeout(home);
    });
    addEventListener('pageshow', home); // coming back with the Back button
    addEventListener('resize', home);
    addEventListener('load', home);
    document.fonts.ready.then(home);
  };
  // top bar: never under the logo; on a page that is not in the bar, the indicator goes away
  var bar = document.querySelector('.nav');
  if (bar) glide(bar, '.nav-links a, .lang, .theme', function () { return bar.querySelector('.nav-links [aria-current="page"]'); }, '.nav-logo');

  // posts: reading progress, back to top, copy buttons
  if (document.querySelector('.article .post-header .byline')) {
    var bar = add('div', 'progress', document.body);
    var up = add('button', 'to-top', document.body, '↑');
    up.type = 'button';
    up.setAttribute('aria-label', say('Back to top', 'Torna su'));
    up.onclick = function () { scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); };
    var scrolled = function () {
      var room = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (room > 0 ? Math.min(scrollY / room, 1) : 0) + ')';
      up.classList.toggle('show', scrollY > 600);
    };
    addEventListener('scroll', scrolled, { passive: true });
    scrolled();

    document.querySelectorAll('.article-content pre.r, .article-content pre.python, .cite pre').forEach(function (pre) {
      var box = document.createElement('div');
      box.className = 'code';
      pre.parentNode.insertBefore(box, pre);
      box.appendChild(pre);
      var copy = add('button', 'copy', box, say('Copy', 'Copia'));
      copy.type = 'button';
      copy.onclick = function () {
        navigator.clipboard.writeText(pre.innerText).then(
          function () { copy.textContent = say('Copied', 'Copiato'); },
          function () { copy.textContent = say('Press Cmd+C', 'Premi Cmd+C'); });
        setTimeout(function () { copy.textContent = say('Copy', 'Copia'); }, 1600);
      };
    });
  }

  // home: topic filters and search, which narrow the same grid
  var filters = document.querySelector('.filters');
  var search = document.querySelector('.search');
  if (filters && search) {
    var topic = '', words = [], full = {}, asked = false;
    var plain = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var show = function () {
      var shown = 0;
      document.querySelectorAll('.grid.posts .card').forEach(function (card) {
        var text = plain(card.textContent + ' ' + (full[card.getAttribute('href')] || ''));
        card.hidden = (!!topic && card.dataset.topics.split(' ').indexOf(topic) < 0) ||
          !words.every(function (w) { return text.indexOf(w) > -1; });
        if (!card.hidden) shown++;
      });
      document.querySelector('.none').hidden = shown > 0;
      // while narrowing, only the matching posts stay on the page
      document.querySelector('main').classList.toggle('searching', !!topic || words.length > 0);
      // the row is pinned, so the reader may be far down: go back up to the first result
      var head = document.querySelector('.intro');
      if (topic || words.length) scrollTo(0, Math.min(scrollY, head.offsetTop + head.offsetHeight - 84));
    };
    filters.hidden = search.hidden = false;
    // the same indicator, as in a segmented control
    glide(filters, 'button', function () { return filters.querySelector('[aria-pressed="true"]'); });
    // wide screens: room for "All" and two topics, with the edge of the next one peeking in
    var wide = matchMedia('(min-width: 600px)');
    var narrow = function () {
      var last = filters.querySelectorAll('button')[2];
      filters.style.maxWidth = wide.matches ? last.offsetLeft + last.offsetWidth + 34 + 'px' : '';
    };
    narrow();
    wide.addEventListener('change', narrow);
    document.fonts.ready.then(narrow);
    // a plain mouse wheel scrolls the row sideways too
    filters.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var from = filters.scrollLeft;
      filters.scrollLeft += e.deltaY;
      if (filters.scrollLeft !== from) e.preventDefault();
    }, { passive: false });
    filters.onclick = function (e) {
      var chip = e.target.closest('button');
      if (!chip) return;
      topic = chip.dataset.topic;
      filters.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === chip); });
      show();
    };
    // the posts' full text is fetched only once somebody wants to search
    var load = function () {
      if (asked) return;
      asked = true;
      fetch(search.dataset.index).then(function (r) { return r.json(); }).then(function (posts) {
        posts.forEach(function (p) { full[p.u] = p.x; });
        show();
      }, function () { asked = false; }); // until then, titles and descriptions still match
    };
    search.addEventListener('focus', load);
    search.addEventListener('input', function () {
      load();
      words = plain(search.value).split(/\s+/).filter(Boolean);
      show();
    });
    // a search sent from the "page not found" page
    var asked_for = new URLSearchParams(location.search).get('q');
    if (asked_for) {
      search.value = asked_for;
      search.dispatchEvent(new Event('input'));
      search.scrollIntoView({ block: 'center' });
    }
  }

  // Liquid glass: bend what is behind the rim of each glass surface.
  // Only Chromium can use an SVG filter as a backdrop; other browsers keep the blur from the CSS.
  if (!navigator.userAgentData || matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)').matches) return;
  var NS = 'http://www.w3.org/2000/svg';
  var defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('aria-hidden', 'true');
  defs.style.cssText = 'position:absolute;width:0;height:0';
  document.body.appendChild(defs);

  // a picture that says, pixel by pixel, how far to shift the backdrop (red = x, green = y)
  function lens(w, h, radius, bezel) {
    var canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    var ctx = canvas.getContext('2d'), img = ctx.createImageData(w, h);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var dx = x + 0.5 - w / 2, dy = y + 0.5 - h / 2;
      var qx = Math.abs(dx) - (w / 2 - radius), qy = Math.abs(dy) - (h / 2 - radius);
      var out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      var depth = radius - out - Math.min(Math.max(qx, qy), 0); // distance in from the edge
      var push = Math.pow(Math.max(0, 1 - depth / bezel), 4);
      var nx = qx > 0 && qy > 0 ? qx / out : (qx > qy ? 1 : 0);
      var ny = qx > 0 && qy > 0 ? qy / out : (qx > qy ? 0 : 1);
      var i = 4 * (y * w + x);
      img.data[i] = 128 - 127 * push * nx * Math.sign(dx);
      img.data[i + 1] = 128 - 127 * push * ny * Math.sign(dy);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL();
  }

  document.querySelectorAll('.nav, .start, .filters, .search, .to-top, .toc-inline, .toc-side, .btn-ghost, .copy, dialog.zoom button').forEach(function (el, n) {
    var filter = document.createElementNS(NS, 'filter');
    filter.id = 'glass-' + n;
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    var map = filter.appendChild(document.createElementNS(NS, 'feImage'));
    map.setAttribute('result', 'lens');
    // bend red, green and blue by slightly different amounts, so the rim splits light like real glass
    [['1 0 0 0 0  0 0 0 0 0  0 0 0 0 0', 53.75], ['0 0 0 0 0  0 1 0 0 0  0 0 0 0 0', 50], ['0 0 0 0 0  0 0 0 0 0  0 0 1 0 0', 46.25]].forEach(function (c, k) {
      var bend = filter.appendChild(document.createElementNS(NS, 'feDisplacementMap'));
      bend.setAttribute('in', 'SourceGraphic');
      bend.setAttribute('in2', 'lens');
      bend.setAttribute('scale', c[1]);
      bend.setAttribute('xChannelSelector', 'R');
      bend.setAttribute('yChannelSelector', 'G');
      var only = filter.appendChild(document.createElementNS(NS, 'feColorMatrix'));
      only.setAttribute('values', c[0] + '  0 0 0 1 0');
      only.setAttribute('result', 'colour' + k);
    });
    [['colour0', 'colour1', 'mixed'], ['mixed', 'colour2', '']].forEach(function (c) {
      var blend = filter.appendChild(document.createElementNS(NS, 'feBlend'));
      blend.setAttribute('mode', 'screen');
      blend.setAttribute('in', c[0]);
      blend.setAttribute('in2', c[1]);
      if (c[2]) blend.setAttribute('result', c[2]);
    });
    defs.appendChild(filter);
    new ResizeObserver(function () {
      var w = el.offsetWidth, h = el.offsetHeight;
      if (!w || !h) return;
      var radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      map.setAttribute('href', lens(w, h, radius, 0.6 * Math.min(w, h) / 2));
      map.setAttribute('width', w);
      map.setAttribute('height', h);
      // small surfaces (the round button) get a gentler bend, or everything behind them swirls
      var size = Math.min(1, h / 80);
      filter.querySelectorAll('feDisplacementMap').forEach(function (bend, k) {
        bend.setAttribute('scale', (53.75 - 3.75 * k) * size);
      });
      el.style.backdropFilter = 'url(#glass-' + n + ')';
    }).observe(el);
  });
})();

// Touch screens have no hover: a tap plays the movement, and a link waits just long enough to show it.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var touch = false;
  addEventListener('pointerdown', function (e) { touch = e.pointerType === 'touch'; }, true);
  document.addEventListener('click', function (e) {
    var el = touch && e.target.closest('.intro-author, .start, .pager a, .btn, .nav-links a, .lang, .theme, .search, .guess button, .article-content button, .to-top');
    if (!el) return;
    el.classList.remove('pressed');
    void el.offsetWidth; // so a second tap starts the movement again
    el.classList.add('pressed');
    setTimeout(function () { el.classList.remove('pressed'); }, 600);
    var a = el.closest('a[href]');
    if (!a || e.defaultPrevented || a.target || a.origin !== location.origin || (a.hash && a.pathname === location.pathname)) return;
    e.preventDefault();
    setTimeout(function () { location.href = a.href; }, 280);
  });
})();

// Home page only: faint numbers, equations, genes and ideas drifting up behind everything. Skipped for readers who ask for less motion.
(function () {
  if (!document.querySelector('.filters') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var layer = document.createElement('div');
  layer.className = 'numbers';
  layer.setAttribute('aria-hidden', 'true');
  var words = [
    '3.14', '2.718', '42', '0.05', '1.618', '2024',
    'P(A|B)', 'y = Xβ + ε', 'μ ± 2σ', 'H₀ : μ = 0', 'p < 0.05', 'Σxᵢ / n', 'χ²', 'log₂FC', 'e^(iπ) + 1 = 0', 'R² = 0.9',
    'TP53', 'BRCA1', 'APOE', 'EGFR', 'MYC', 'CFTR', 'FOXP2', 'ATG', 'GATTACA',
    'DNA', 'RNA-seq', 'CRISPR', 'PCR', 'GWAS', 'single cell', 'mitosis',
    'Bayes', 'PCA', 'UMAP', 'bootstrap', 'entropy', 'regression', 'Markov chain'
  ];
  words.sort(function () { return Math.random() - 0.5; }); // a different mix on every visit
  var count = innerWidth < 600 ? 6 : 12; // few, so the page stays calm
  // Spread over the whole screen: every word gets its own column AND its own height, and words
  // that sit side by side are far apart in height, so they never gather in one place.
  var slots = [];
  for (var j = 0; j < count; j++) slots.push(j);
  slots.sort(function () { return Math.random() - 0.5; });
  for (var i = 0; i < count; i++) {
    var n = layer.appendChild(document.createElement('span'));
    var seconds = 30 + Math.random() * 6;
    n.textContent = words[i % words.length];
    n.style.left = ((i + 0.15 + Math.random() * 0.4) * 100 / count) + '%';
    n.style.fontSize = (13 + Math.random() * 11) + 'px';
    n.style.animationDuration = seconds + 's';
    n.style.animationDelay = -(slots[i] + Math.random() * 0.5) / count * seconds + 's';
  }
  document.body.appendChild(layer);
})();

// Touch screens have no hover, so a picture plays when it scrolls into view, and again next time.
// A page that has just opened stays still until the reader scrolls it.
(function () {
  if (!matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('playing', e.intersectionRatio >= 0.6); });
  }, { threshold: [0, 0.6] });
  var start = function () {
    removeEventListener('touchmove', start);
    removeEventListener('wheel', start);
    document.querySelectorAll('.card, .series-card, .intro-author, .start, .nav-logo').forEach(function (el) { seen.observe(el); });
  };
  addEventListener('touchmove', start, { passive: true }); // the reader's own finger, not a restored scroll position
  addEventListener('wheel', start, { passive: true });
})();

// The series row: with a mouse, drag it sideways like a finger would (touch and trackpads already scroll it)
(function () {
  var row = document.querySelector('.series-cards');
  if (!row) return;
  var x0, left0, moved;
  row.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    x0 = e.clientX; left0 = row.scrollLeft; moved = false;
    var move = function (m) {
      if (Math.abs(m.clientX - x0) > 5) { moved = true; row.classList.add('dragging'); }
      if (moved) row.scrollLeft = left0 - (m.clientX - x0);
    };
    var up = function () {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      row.classList.remove('dragging');
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  });
  // a drag must not open the tile it ended on
  row.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  row.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();

// Charts drawn by R have a fixed width. On a narrow screen, redraw them to fit, legend on top.
(function () {
  var fit = function () {
    if (!window.Plotly) return;
    document.querySelectorAll('.article-content .plotly.html-widget').forEach(function (el) {
      var width = el.parentElement.clientWidth;
      // every chart on a phone, and on a wider screen only one drawn wider than its column.
      // Once per width: an iPhone sends "resize" whenever its toolbar slides away
      if (!el._fullLayout || !width || el.dataset.fitted === String(width) || (innerWidth >= 600 && el._fullLayout.width <= width)) return;
      el.dataset.fitted = width;
      el.style.width = '100%';
      el.style.height = Math.round(Math.max(380, width * 1.25)) + 'px';
      Plotly.relayout(el, {
        width: width, height: parseInt(el.style.height, 10),
        'margin.l': 36, 'margin.r': 8,
        'legend.orientation': 'h', 'legend.x': 0, 'legend.xanchor': 'left', 'legend.y': 1.02, 'legend.yanchor': 'bottom',
        'legend.title.text': ''
      });
      Plotly.restyle(el, { 'marker.size': 7 }); // dots sized for a wide chart would pile up here
    });
  };
  addEventListener('load', function () { setTimeout(fit, 50); });
  addEventListener('resize', fit);
  document.addEventListener('toggle', fit, true); // a chart inside a box that has just been opened
})();

// "Guess first" boxes: pick an answer, then see the real one.
document.querySelectorAll('.guess').forEach(function (box) {
  var it = document.documentElement.lang.indexOf('it') === 0, why = box.querySelector('.guess-a');
  box.hidden = false;
  box.addEventListener('click', function (e) {
    var pick = e.target.closest('button');
    if (!pick || !why.hidden) return;
    var ok = pick.hasAttribute('data-ok'), right = box.querySelector('[data-ok]');
    pick.setAttribute('aria-pressed', 'true');
    if (!ok) pick.textContent = '✗ ' + pick.textContent;
    right.textContent = '✓ ' + right.textContent;
    right.classList.add('right');
    why.textContent = (ok ? (it ? 'Esatto. ' : 'Correct. ') : (it ? 'Non proprio. ' : 'Not quite. ')) + why.textContent;
    why.hidden = false;
  });
});
