(function () {
  const bar = document.getElementById('progress-bar');
  const txt = document.getElementById('topbar-progress');
  const title = document.getElementById('topbar-title');
  const sections = [...document.querySelectorAll('h2[id]')];

  function update() {
    const max = document.body.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 100;
    bar.style.width = pct.toFixed(0) + '%';
    txt.textContent = pct.toFixed(0) + '%';

    let current = sections[0]?.id || '';
    for (const h of sections) {
      if (h.getBoundingClientRect().top - 120 <= 0) current = h.id;
    }
    if (current) {
      const link = document.querySelector('#floating-toc a[href="#' + current + '"]');
      if (link) title.textContent = link.textContent + ' · 恩施旅行研究';
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
