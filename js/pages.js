(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const fb = document.querySelectorAll('.nw-filter button');
  fb.forEach(b => b.addEventListener('click', () => {
    fb.forEach(x => x.classList.remove('on')); b.classList.add('on');
    document.querySelectorAll('.nw-post').forEach(p => p.hidden = !(b.dataset.f === 'all' || p.dataset.c === b.dataset.f));
  }));
  document.querySelectorAll('[data-role]').forEach(a => a.addEventListener('click', () => { const s = $('#role'); if (s) s.value = a.dataset.role; }));
  document.querySelectorAll('form[data-ajax]').forEach(f => {
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if ($('[name=_honey]', f).value) return;
      const note = $('.nw-note', f), btn = $('button[type=submit]', f), old = btn.innerHTML;
      const d = Object.fromEntries(new FormData(f).entries()); delete d._honey;
      d._subject = f.dataset.subject + ' — ' + (d.name || ''); d._template = 'table'; d._captcha = 'false';
      btn.disabled = true; btn.textContent = 'Sending…';
      const ok = () => { note.className = 'nw-note ok show'; note.textContent = f.dataset.ok; f.reset(); btn.innerHTML = old; btn.disabled = false; };
      const mail = () => {
        const body = Object.entries(d).filter(([k]) => k[0] !== '_').map(([k, v]) => k + ': ' + v).join('\n');
        location.href = 'mailto:rjdnextgen@gmail.com?subject=' + encodeURIComponent(d._subject) + '&body=' + encodeURIComponent(body); ok();
      };
      try {
        const r = await fetch('https://formsubmit.co/ajax/rjdnextgen@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        const j = await r.json(); (j.success === true || j.success === 'true') ? ok() : mail();
      } catch (_) { mail(); }
    });
  });
})();
