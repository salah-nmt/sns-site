// Dutch homepage: the checkout demo in the hero and the quote-visit calculator.
(() => {
  const euro = n => '€' + Math.round(n).toLocaleString('nl-BE');
  const WA = 'https://wa.me/32488708899?text=';

  /* ---------- demo ---------- */
  const demo = document.getElementById('demo');
  if (demo) {
    const state = { room: 'Woonkamer', price: 1599, date: '' };
    const deposit = () => Math.round(state.price * 0.3);
    const steps = [...demo.querySelectorAll('[data-step]')];
    const dots = [...demo.querySelectorAll('.demo__dots i')];

    const show = (n, focus) => {
      steps.forEach(s => { s.hidden = +s.dataset.step !== n; });
      dots.forEach((d, i) => d.classList.toggle('on', i < n));
      if (focus) {
        const h = demo.querySelector('[data-step="' + n + '"] h2');
        if (h) h.focus({ preventScroll: true });
      }
    };

    const paint = () => {
      demo.querySelectorAll('[data-out]').forEach(el => {
        const k = el.dataset.out;
        el.textContent = k === 'price' ? euro(state.price)
          : k === 'deposit' ? euro(deposit())
          : k === 'rest' ? euro(state.price - deposit())
          : k === 'room' ? state.room.toLowerCase()
          : state.date;
      });
    };

    // Three workdays, starting two weeks from today.
    const box = demo.querySelector('.demo__dates');
    const d = new Date();
    d.setDate(d.getDate() + 14);
    while (box.children.length < 3) {
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = d.toLocaleDateString('nl-BE', { weekday: 'short', day: 'numeric', month: 'short' });
        b.dataset.date = d.toLocaleDateString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long' });
        box.appendChild(b);
      }
      d.setDate(d.getDate() + 2);
    }

    demo.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.room) { state.room = b.dataset.room; state.price = +b.dataset.price; paint(); show(2, true); }
      else if (b.dataset.date) { state.date = b.dataset.date; paint(); show(3, true); }
      else if (b.dataset.go) show(+b.dataset.go, true);
    });
    paint();
    show(1);
  }

  /* ---------- calculator ---------- */
  const calc = document.getElementById('calc');
  if (calc) {
    const f = n => calc.querySelector('[name="' + n + '"]');
    const out = n => calc.querySelector('[data-calc="' + n + '"]');
    const nl = n => n.toLocaleString('nl-BE', { maximumFractionDigits: 1 });
    const run = () => {
      const visits = +f('visits').value, hours = +f('hours').value, yes = +f('yes').value, rate = +f('rate').value;
      out('visits').textContent = visits;
      out('hours').textContent = nl(hours);
      out('yes').textContent = yes + ' op 10';
      const lost = Math.round(visits * 52 / 12 * (1 - yes / 10) * hours);
      const days = Math.round(lost / 8);
      out('lost').textContent = lost + ' uur';
      out('rate').textContent = euro(rate);
      out('cost').textContent = euro(lost * rate);
      out('year').textContent = euro(lost * rate * 12);
      out('days').textContent = days === 1 ? '1 werkdag' : days + ' werkdagen';
      out('wa').href = WA + encodeURIComponent(
        'Hallo Salah, ik vulde de rekentool in: ' + visits + ' offertebezoeken per week, ' + nl(hours) +
        ' uur per bezoek, ' + yes + ' op 10 zegt ja. Dat is ' + lost + ' uur per maand, of ' + euro(lost * rate) + '. Mijn website is: ');
    };
    calc.addEventListener('input', run);
    run();
  }

  /* ---------- mobile action bar: after the hero, not on top of the last call to action ---------- */
  const balk = document.getElementById('balk');
  const hero = document.querySelector('.hero'), slot = document.querySelector('.final');
  if (balk && hero && slot) {
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target, e.isIntersecting));
      balk.classList.toggle('is-on', !seen.get(hero) && !seen.get(slot));
    });
    io.observe(hero); io.observe(slot);
  }
})();
