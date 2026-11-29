// AWS Digital — minimal interactions
(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('x', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }
  // reveal on scroll
  var els = document.querySelectorAll('.rev');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
  // year
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
  // contact form -> whatsapp
  document.querySelectorAll('.waform').forEach(function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var n = f.elements.n.value.trim();
      var t = f.elements.t.value;
      var m = f.elements.m.value.trim();
      var txt = f.getAttribute('data-pre') + '\n' + n + ' — ' + t + '\n' + m;
      window.open(f.getAttribute('data-wa') + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    });
  });
})();
