/* Urban Hippie — specialty edition. Small vanilla behaviours, no libraries. */
(function(){
  'use strict';

  /* WhatsApp: one number, per-button message via data-wa-msg */
  var WHATSAPP_NUMBER = '919895474842';
  var DEFAULT_MSG = "Hi, I'd like to order coffee.";
  document.querySelectorAll('.js-wa').forEach(function(a){
    var msg = a.getAttribute('data-wa-msg') || DEFAULT_MSG;
    a.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* exact fixed-header height */
  var header = document.getElementById('siteHeader');
  if(header){
    var setH = function(){ document.documentElement.style.setProperty('--nav-h', header.offsetHeight + 'px'); };
    setH();
    if('ResizeObserver' in window) new ResizeObserver(setH).observe(header);
    window.addEventListener('resize', setH);
  }

  /* live IST clock */
  document.querySelectorAll('.js-clock').forEach(function(el){
    /* IST is a fixed UTC+5:30, so compute it directly: some viewers can't format time zones */
    function pad(x){ return (x < 10 ? '0' : '') + x; }
    function tick(){
      var d = new Date(Date.now() + 330 * 60000);
      el.textContent = pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds());
    }
    tick(); setInterval(tick, 1000);
  });

  /* current-page highlight */
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.links a[href], .mobile-menu a[href]').forEach(function(a){
    if(a.getAttribute('href') === here) a.classList.add('current');
  });

  /* mobile menu */
  var btn = document.getElementById('menuToggle'), menu = document.getElementById('mobileMenu');
  if(btn && menu){
    var root = document.documentElement;
    var close = function(){ root.classList.remove('menu-open'); btn.setAttribute('aria-expanded','false'); };
    btn.addEventListener('click', function(){
      var open = !root.classList.contains('menu-open');
      root.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', close); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });
    window.addEventListener('resize', function(){ if(window.innerWidth > 900) close(); });
  }

  /* reveals: content is visible by default; animate only when it's safe */
  (function(){
    var all = document.querySelectorAll('.rv, .rv-hero');
    function showAll(){ all.forEach(function(n){ n.classList.add('in'); }); }
    if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches){ showAll(); return; }
    setTimeout(function(){
      document.querySelectorAll('.rv-hero').forEach(function(n){ n.classList.add('in'); });
    }, 60);
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.rv').forEach(function(n){ io.observe(n); });
  })();

  /* footer year */
  document.querySelectorAll('.js-year').forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
