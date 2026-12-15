(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => root.dataset.theme || (root.dataset.sunset === 'night' || systemTheme.matches ? 'dark' : 'light');
  const updateLabel = () => {
    if (!toggle) return;
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    toggle.textContent = next === 'dark' ? '☾ Dark mode' : '☀ Light mode';
    toggle.setAttribute('aria-label', `Switch to ${next} mode`);
  };
  updateLabel();
  toggle?.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('p1-theme', next); } catch (_) { /* storage can be unavailable */ }
    updateLabel();
  });
  systemTheme.addEventListener?.('change', updateLabel);

  document.querySelector('[data-password-toggle]')?.addEventListener('click', event => {
    const input = document.querySelector('input[name="password"]');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    event.currentTarget.textContent = input.type === 'password' ? 'Show password' : 'Hide password';
    event.currentTarget.setAttribute('aria-pressed', String(input.type === 'text'));
  });

  const scene = document.querySelector('[data-sunset-scene]');
  if (!scene) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const saveData = navigator.connection?.saveData === true;
  const lowPower = Number.isFinite(navigator.hardwareConcurrency) && navigator.hardwareConcurrency <= 4;
  if (reducedMotion || coarsePointer || saveData || lowPower) return;

  const sun = scene.querySelector('.sunset-sun');
  const dusk = scene.querySelector('.sunset-dusk');
  if (!sun || !dusk) return;
  scene.classList.add('motion-ready');
  let frame = 0;
  let sceneDistance = 1;
  let nightThreshold = 1;
  const measure = () => {
    sceneDistance = Math.max(1, scene.offsetHeight, window.innerHeight * .75);
    nightThreshold = Math.max(1, (document.documentElement.scrollHeight - window.innerHeight) * .48);
  };
  const paint = () => {
    frame = 0;
    const scroll = Math.max(0, window.scrollY || 0);
    const progress = Math.min(1, scroll / sceneDistance);
    sun.style.transform = `translate3d(0, ${Math.round(progress * 165)}px, 0)`;
    dusk.style.opacity = (progress * .72).toFixed(2);
    const phase = scroll >= nightThreshold ? 'night' : 'day';
    if (root.dataset.sunset !== phase) { root.dataset.sunset = phase; updateLabel(); }
  };
  const schedule = () => { if (!frame) frame = window.requestAnimationFrame(paint); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => { measure(); schedule(); }, { passive: true });
  measure();
  paint();
})();
