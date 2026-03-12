function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export function smoothScrollTo(target: string | HTMLElement, duration = 900) {
  const el = typeof target === 'string'
    ? document.getElementById(target.replace('#', ''))
    : target;
  if (!el) return;

  const headerHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('scroll-padding-top')
  ) || 64;

  const startY = window.scrollY;
  const endY = el.getBoundingClientRect().top + startY - headerHeight;
  const distance = endY - startY;
  let startTime: number | null = null;

  function step(timestamp: number) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}
