export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const lerp = (a, b, t) => a + (b - a) * t;

export const range = (value, start, end) => clamp((value - start) / (end - start));

export const easeOutCubic = (t) => 1 - (1 - t) ** 3;

export function pinProgress(el) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  const span = Math.max(1, rect.height - vh);
  return {
    p: clamp(-rect.top / span),
    rect,
    vh,
  };
}

const subscribers = new Set();
let rafId = 0;

export function onFrame(fn) {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

export function startScrollLoop() {
  if (rafId) return () => {};
  const tick = (time) => {
    rafId = window.requestAnimationFrame(tick);
    subscribers.forEach((fn) => {
      try {
        fn(time);
      } catch (err) {
        console.error('Scroll subscriber error:', err);
      }
    });
  };
  rafId = window.requestAnimationFrame(tick);

  return () => {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  };
}

export function drive(section, render) {
  let last = -1;
  const reset = () => {
    last = -1;
  };
  window.addEventListener('resize', reset, { passive: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(reset);
  }

  const unsub = onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return;
    if (Math.abs(p - last) < 0.0001) return;
    last = p;
    render(p, rect, vh);
  });

  return () => {
    window.removeEventListener('resize', reset);
    unsub();
  };
}
