/* Sweet Home Tolmezzo · comportamento del sito (nessuna libreria) */
(() => {
  document.documentElement.classList.remove('no-js');

  // Header pieno dopo lo scroll (o sempre, se la pagina lo chiede)
  const hdr = document.querySelector('[data-hdr]');
  const mbar = document.querySelector('[data-mbar]');
  const onScroll = () => {
    const y = window.scrollY;
    if (hdr && !hdr.hasAttribute('data-solid')) hdr.classList.toggle('solid', y > 20);
    if (mbar) mbar.classList.toggle('show', y > 520);
  };
  if (hdr && hdr.hasAttribute('data-solid')) hdr.classList.add('solid');
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-open]');
  const setDrawer = open => {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    openBtn && openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) drawer.querySelector('[data-close]').focus(); else openBtn && openBtn.focus();
  };
  openBtn && openBtn.addEventListener('click', () => setDrawer(true));
  drawer && drawer.querySelector('[data-close]').addEventListener('click', () => setDrawer(false));
  drawer && drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) setDrawer(false); });

  // Comparsa morbida delle sezioni
  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // Galleria a schermo intero
  const lb = document.querySelector('[data-lb]');
  const shots = Array.from(document.querySelectorAll('[data-shot]'));
  if (lb && shots.length) {
    const img = lb.querySelector('[data-lb-img]');
    const cap = lb.querySelector('[data-lb-cap]');
    const count = lb.querySelector('[data-lb-count]');
    let i = 0;
    const show = n => {
      i = (n + shots.length) % shots.length;
      const s = shots[i];
      img.src = s.dataset.shot;
      img.alt = s.dataset.cap || '';
      cap.textContent = s.dataset.cap || '';
      count.textContent = `${i + 1} / ${shots.length}`;
    };
    shots.forEach((s, n) => s.addEventListener('click', () => { show(n); lb.showModal(); }));
    lb.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => show(i + Number(b.dataset.step))));
    lb.querySelector('[data-lb-close]').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Mappa Google caricata solo dopo il clic (nessun cookie di terzi prima)
  document.querySelectorAll('[data-map]').forEach(btn => btn.addEventListener('click', () => {
    const box = btn.closest('.map');
    const f = document.createElement('iframe');
    f.src = box.dataset.src;
    f.title = 'Mappa: Sweet Home, Via Roma 25/A, Tolmezzo';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    box.replaceChildren(f);
  }));

  // Anno nel footer
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
