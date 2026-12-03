// The front page's behaviour: the navigation's scroll spy, and the drawer on narrow screens.
(() => {
  // ── Scroll spy ────────────────────────────────────────
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const allLinks = Array.from(document.querySelectorAll('[href^="#"]'))
    .filter(a => a.getAttribute('href').length > 1);

  function setActive(id) {
    allLinks.forEach(a => {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
    });
  }

  const observer = new IntersectionObserver(entries => {
    // pick the topmost intersecting section
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length) setActive(visible[0].target.id);
  }, {
    rootMargin: `-${getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h').trim()} 0px -60% 0px`,
    threshold: 0
  });

  sections.forEach(s => observer.observe(s));

  // ── Mobile drawer ─────────────────────────────────────
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('nav-drawer');

  toggle.addEventListener('click', () => {
    const open = toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', !open);
  });

  // close drawer on link click
  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', true);
    });
  });
})();
