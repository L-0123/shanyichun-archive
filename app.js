// 站点交互脚本：倒计时 / 时间线筛选 / 滚动入场
(function () {
  // 倒计时：2026-12-31 19:30 (UTC+8)
  var target = new Date('2026-12-31T19:30:00+08:00').getTime();
  var box = document.getElementById('clock');
  if (box) {
    var map = {};
    box.querySelectorAll('b').forEach(function (b) { map[b.dataset.u] = b; });
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var tick = function () {
      var s = Math.floor(Math.max(target - Date.now(), 0) / 1000);
      map.d.textContent = pad(Math.floor(s / 86400));
      map.h.textContent = pad(Math.floor((s % 86400) / 3600));
      map.m.textContent = pad(Math.floor((s % 3600) / 60));
      map.s.textContent = pad(s % 60);
    };
    tick();
    setInterval(tick, 1000);
  }

  // 时间线筛选
  var chips = document.querySelectorAll('.chip');
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
      var f = chip.getAttribute('data-filter');
      Array.prototype.forEach.call(document.querySelectorAll('.tl li'), function (li) {
        li.classList.toggle('hide', f !== 'all' && li.getAttribute('data-type') !== f);
      });
    });
  });

  // 滚动入场
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  Array.prototype.forEach.call(items, function (el, i) {
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el);
  });
})();
