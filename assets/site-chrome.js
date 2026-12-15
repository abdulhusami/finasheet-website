/* Shared site header: mobile menu + Services dropdown. */
(function () {
  function init() {
    var mb = document.getElementById('sh-menu-btn');
    var mp = document.getElementById('sh-m-panel');
    var dd = document.getElementById('sh-svc-dd');

    if (mb && mp) {
      var closeM = function () {
        mp.hidden = true;
        mb.setAttribute('aria-expanded', 'false');
        mb.setAttribute('aria-label', 'Open menu');
      };
      mb.addEventListener('click', function () {
        if (mp.hidden) {
          mp.hidden = false;
          mb.setAttribute('aria-expanded', 'true');
          mb.setAttribute('aria-label', 'Close menu');
        } else closeM();
      });
      mp.addEventListener('click', function (e) { if (e.target.closest('a')) closeM(); });
      window.addEventListener('resize', function () { if (window.innerWidth > 1240 && !mp.hidden) closeM(); });
    }

    if (dd) {
      document.addEventListener('click', function (e) { if (dd.open && !dd.contains(e.target)) dd.open = false; });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && dd.open) { dd.open = false; dd.querySelector('summary').focus(); }
      });
      dd.addEventListener('click', function (e) { if (e.target.closest('a')) dd.open = false; });
    }

    /* Floating WhatsApp: reuse a page's own WhatsApp message if it has an old floating button,
       hide that old one, and sit above any sticky bottom bar on mobile. */
    /* Email: Gmail compose on desktop; phones use mailto (opens Gmail/Mail app) */
    var mail = document.querySelector('.sf-mail');
    if (mail && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
      mail.href = 'mailto:support@finasheet.com';
      mail.removeAttribute('target');
    }
    var wa = document.getElementById('sf-wa');
    if (wa) {
      var old = document.querySelector('a.fab, a.wa-float');
      if (old) { if (old.href) wa.href = old.href; old.style.display = 'none'; }
      var bars = ['.m-bar', '.mobile-cta', '.fs-mobile-cta', '.mobile-bar'];
      var place = function () {
        var h = 0;
        bars.forEach(function (sel) {
          document.querySelectorAll(sel).forEach(function (b) {
            var cs = getComputedStyle(b);
            if (cs.position === 'fixed' && cs.display !== 'none' && cs.visibility !== 'hidden') {
              var r = b.getBoundingClientRect();
              if (r.height && r.bottom >= window.innerHeight - 2) h = Math.max(h, r.height);
            }
          });
        });
        wa.style.setProperty('--sf-wa-bottom', (h ? h + 14 : 24) + 'px');
      };
      place();
      window.addEventListener('resize', place);
      window.addEventListener('scroll', place, { passive: true });
      setTimeout(place, 600);
      wa.classList.add('is-in');
      if (window.matchMedia('(min-width: 721px)').matches) {
        setTimeout(function () { wa.classList.add('is-hint'); setTimeout(function () { wa.classList.remove('is-hint'); }, 3500); }, 2500);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
