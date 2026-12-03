// Parallax, reveal-on-scroll, header state and mobile menu.
// Parallax uses transform only and runs on rAF for visible elements; it is switched off
// entirely for prefers-reduced-motion, and damped on small screens.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- header ---------- */
const head = document.querySelector<HTMLElement>('[data-head]');
let lastY = window.scrollY;
function onHead() {
  if (!head) return;
  const y = window.scrollY;
  head.classList.toggle('scrolled', y > 40);
  const open = head.classList.contains('open');
  head.classList.toggle('hide', !open && y > 400 && y > lastY + 2);
  if (y < lastY - 2) head.classList.remove('hide');
  lastY = y;
}

/* ---------- menu ---------- */
const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const menu = document.getElementById('mobile-menu');
btn?.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(open));
  if (menu) menu.hidden = !open;
  head?.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

/* ---------- reveal ---------- */
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

/* ---------- parallax ---------- */
type P = { el: HTMLElement; speed: number; axis: 'y' | 'x'; visible: boolean; ref: HTMLElement };
const items: P[] = [];
document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
  items.push({
    el,
    speed: parseFloat(el.dataset.speed || '0'),
    axis: (el.dataset.axis as 'x' | 'y') || 'y',
    visible: false,
    ref: (el.closest('[data-plx-ref]') as HTMLElement) || el.parentElement || el,
  });
});
const vis = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      for (const it of items) if (it.ref === e.target) it.visible = e.isIntersecting;
    }
  },
  { rootMargin: '20% 0px 20% 0px' },
);
new Set(items.map((i) => i.ref)).forEach((r) => vis.observe(r));

let ticking = false;
function frame() {
  ticking = false;
  onHead();
  if (reduce.matches) return;
  const vh = window.innerHeight;
  const damp = window.innerWidth < 700 ? 0.55 : 1;
  for (const it of items) {
    if (!it.visible) continue;
    const r = it.ref.getBoundingClientRect();
    const center = r.top + r.height / 2 - vh / 2; // px from viewport centre
    const d = -center * it.speed * damp;
    it.el.style.transform = it.axis === 'x' ? `translate3d(${d.toFixed(1)}px,0,0)` : `translate3d(0,${d.toFixed(1)}px,0)`;
  }
}
function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
}
window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', request);
reduce.addEventListener?.('change', () => {
  if (reduce.matches) items.forEach((i) => (i.el.style.transform = ''));
  request();
});
request();
