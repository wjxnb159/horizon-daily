(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function addStatsBanner(main) {
    if (main.querySelector('.hz-stats')) return;
    var quote = main.querySelector('blockquote');
    var m = quote && quote.textContent.match(/从\s*(\d+)\s*条内容中筛选出\s*(\d+)\s*条/);
    if (!m) return;
    var dateMatch = (document.title || '').match(/(\d{4}-\d{2}-\d{2})/);
    var banner = document.createElement('div');
    banner.className = 'hz-stats';
    banner.innerHTML =
      '<span class="hz-stat hz-stat-total">📡 抓取 ' + (m ? m[1] : '—') + ' 条</span>' +
      '<span class="hz-stat hz-stat-picked">✨ 精选 ' + (m ? m[2] : '—') + ' 条</span>' +
      '<span class="hz-stat hz-stat-date">📅 ' + (dateMatch ? dateMatch[1] : new Date().toISOString().slice(0, 10)) + '</span>' +
      '<span class="hz-stat-note">AI 自动打分 · 中英双语</span>';
    main.insertBefore(banner, main.firstChild);
    if (quote) quote.remove();
    var firstHr = main.querySelector('hr');
    if (firstHr && firstHr.nextElementSibling && firstHr.previousElementSibling === banner) firstHr.remove();
  }

  function wrapToc(main) {
    if (main.querySelector('.hz-toc')) return;
    var nodes = Array.from(main.children);
    var stop = nodes.findIndex(function (el) { return el.tagName === 'H2'; });
    if (stop < 0) stop = nodes.length;
    var picked = nodes.slice(0, stop).filter(function (el) {
      return el.tagName === 'OL' || el.tagName === 'UL' ||
             (el.tagName === 'P' && el.querySelector('strong') && !el.querySelector('a[href^="http"]') && !el.querySelector('a[id^="item-"]'));
    });
    if (!picked.length) return;
    var box = document.createElement('div');
    box.className = 'hz-toc';
    main.insertBefore(box, picked[0]);
    picked.forEach(function (el) {
      if (el.tagName === 'P') el.classList.add('section-label');
      box.appendChild(el);
    });
    box.querySelectorAll('hr').forEach(function (hr) { hr.remove(); });
  }

  function tierOf(card) {
    var badge = card.querySelector('.score-badge');
    if (badge) return badge.getAttribute('data-tier') || 'mid';
    var m = card.textContent.match(/(\d+(?:\.\d+)?)\s*\/\s*10/);
    if (!m) return 'mid';
    var s = parseFloat(m[1]);
    return s >= 9 ? 'high' : s >= 7 ? 'good' : s >= 5 ? 'mid' : 'low';
  }

  function wrapCards(main) {
    if (main.querySelector('.hz-card')) return;
    var kids = Array.from(main.children);
    var anchors = [];
    kids.forEach(function (el, idx) {
      var a = el.querySelector && el.querySelector('a[id^="item-"]');
      if (a && el.tagName === 'P' && el.textContent.trim() === '') anchors.push(idx);
    });
    if (!anchors.length) return;

    var groups = [];
    for (var i = 0; i < anchors.length; i++) {
      var from = anchors[i];
      var to = i + 1 < anchors.length ? anchors[i + 1] : kids.length;
      groups.push(kids.slice(from, to));
    }
    groups.forEach(function (group) {
      var card = document.createElement('article');
      card.className = 'hz-card';
      group[0].parentNode.insertBefore(card, group[0]);
      group.forEach(function (el) { card.appendChild(el); });
      var hr = card.querySelector(':scope > hr');
      if (hr) hr.remove();
      card.classList.add('tier-' + tierOf(card));
    });
  }

  function styleTags(root) {
    root.querySelectorAll('.tag-line code').forEach(function (code) {
      code.classList.add('hz-tag', 'hz-tag-' + (hash(code.textContent.trim()) % 6));
    });
  }

  function styleRefs(root) {
    root.querySelectorAll('p').forEach(function (p) {
      var t = p.textContent.trim();
      if (t === '参考链接' || t === 'References' || t === '参考链接:') {
        p.classList.add('hz-ref-title');
        var next = p.nextElementSibling;
        if (next && next.tagName === 'UL') next.classList.add('hz-refs');
      }
    });
  }

  function addBackToTop() {
    if (document.querySelector('.hz-top-btn')) return;
    var btn = document.createElement('button');
    btn.className = 'hz-top-btn';
    btn.type = 'button';
    btn.title = '回到顶部';
    btn.textContent = '↑';
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(btn);
    window.addEventListener('scroll', function () {
      btn.classList.toggle('show', window.scrollY > 320);
    }, { passive: true });
  }

  ready(function () {
    var main = document.querySelector('.main-content');
    if (!main) return;
    addStatsBanner(main);
    wrapToc(main);
    wrapCards(main);
    styleTags(main);
    styleRefs(main);
    addBackToTop();
  });
})();
