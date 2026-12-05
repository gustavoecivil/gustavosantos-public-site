(() => {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!nav || !toggle || !links) return;
  const mq = matchMedia('(max-width:1150px)');
  const set = (open) => { links.hidden = mq.matches && !open; toggle.setAttribute('aria-expanded', String(mq.matches && open)); };
  nav.classList.add('nav-enhanced');
  set(false);
  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', e => { if (e.target.closest('a') && mq.matches) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { set(false); toggle.focus(); } });
  document.addEventListener('pointerdown', e => { if (!nav.contains(e.target) && mq.matches) set(false); });
  mq.addEventListener('change', () => set(false));
})();