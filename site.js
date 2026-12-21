(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Thermal progress line in the nav: cold at the top, hot at the bottom.
  const fill = document.querySelector('.thermo__fill');
  const onScroll = () => {
    const max = doc.scrollHeight - innerHeight;
    if (fill) fill.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal sections and draw the flow line once they enter the screen.
  const targets = document.querySelectorAll('.head, .card, .svc, .fit__col, .steps li, .faq details, .pains, .stat');
  targets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach(el => io.observe(el));

  const flow = document.querySelector('.flow');
  if (flow) new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { flow.classList.add('is-on'); o.disconnect(); }
  }, { threshold: .35 }).observe(flow);

  // Chapters for the unedited recording.
  const v = document.getElementById('proofVideo');
  const chapterBtns = [...document.querySelectorAll('.chapters button')];
  chapterBtns.forEach(b => b.addEventListener('click', () => {
    if (!v) return;
    const go = () => { v.currentTime = +b.dataset.t; v.play().catch(() => {}); };
    if (v.readyState < 1) { v.preload = 'auto'; v.addEventListener('loadedmetadata', go, { once: true }); v.load(); }
    else go();
  }));
  if (v) v.addEventListener('timeupdate', () => {
    let cur = 0;
    chapterBtns.forEach((b, i) => { if (v.currentTime >= +b.dataset.t) cur = i; });
    chapterBtns.forEach((b, i) => b.setAttribute('aria-current', i === cur ? 'true' : 'false'));
  });

  // The checkout recording plays by itself, muted, only while it is on screen.
  document.querySelectorAll('video[data-autoplay]').forEach(vid => {
    if (reduce) { vid.controls = true; return; }
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { vid.preload = 'auto'; vid.play().catch(() => { vid.controls = true; }); }
      else vid.pause();
    }), { threshold: .4 }).observe(vid);
  });

  // Lightbox for the still exhibits.
  const box = document.getElementById('lightbox');
  if (box && box.showModal) {
    const img = box.querySelector('img'), cap = box.querySelector('.lightbox__cap');
    document.querySelectorAll('[data-zoom]').forEach(btn => btn.addEventListener('click', () => {
      img.src = btn.dataset.zoom;
      img.alt = btn.querySelector('img')?.alt || '';
      cap.textContent = btn.dataset.caption || '';
      box.showModal();
    }));
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
  }
})();
