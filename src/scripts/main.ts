/**
 * Interações globais: header dinâmico, menu mobile acessível, submenu,
 * revelação ao rolar (IntersectionObserver), voltar ao topo e acordeões.
 * Sem dependências externas.
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header dinâmico ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const backToTop = document.querySelector<HTMLElement>('[data-back-to-top]');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  backToTop?.classList.toggle('is-visible', y > window.innerHeight * 0.9);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

backToTop?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  document.getElementById('conteudo')?.focus({ preventScroll: true });
});

/* ---------- Menu mobile (diálogo com foco preso) ---------- */
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');

function focusables(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
}
function openMenu() {
  if (!menu) return;
  menu.removeAttribute('inert');
  menu.classList.add('is-open');
  document.body.classList.add('menu-open');
  openBtn?.setAttribute('aria-expanded', 'true');
  setTimeout(() => closeBtn?.focus(), 50);
}
function closeMenu(returnFocus = true) {
  if (!menu || !menu.classList.contains('is-open')) return;
  menu.classList.remove('is-open');
  menu.setAttribute('inert', '');
  document.body.classList.remove('menu-open');
  openBtn?.setAttribute('aria-expanded', 'false');
  if (returnFocus) openBtn?.focus();
}
openBtn?.addEventListener('click', openMenu);
closeBtn?.addEventListener('click', () => closeMenu());
menu?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
  if (e.key !== 'Tab') return;
  const items = focusables(menu);
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => closeMenu(false)));
window.matchMedia('(min-width: 1100px)').addEventListener('change', (m) => { if (m.matches) closeMenu(false); });

/* ---------- Submenu desktop (teclado) ---------- */
document.querySelectorAll<HTMLElement>('[data-submenu]').forEach((wrap) => {
  const btn = wrap.querySelector<HTMLButtonElement>('[data-submenu-toggle]');
  const set = (open: boolean) => { wrap.classList.toggle('is-open', open); btn?.setAttribute('aria-expanded', String(open)); };
  btn?.addEventListener('click', () => set(!wrap.classList.contains('is-open')));
  wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn?.focus(); } });
  wrap.addEventListener('focusout', (e) => { if (!wrap.contains(e.relatedTarget as Node)) set(false); });
  wrap.addEventListener('mouseleave', () => set(false));
});

/* ---------- Revelação ao rolar ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Acordeões (diferenciais) ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-accordion-btn]').forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls') || '');
  if (!panel) return;
  panel.removeAttribute('hidden');
  const sync = () => panel.dataset.open = btn.getAttribute('aria-expanded') === 'true' ? 'true' : 'false';
  sync();
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    sync();
  });
});

/* ---------- Mapa sob demanda (LGPD: só carrega o Google após clique) ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-map-load]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const wrap = btn.closest<HTMLElement>('[data-map]');
    if (!wrap) return;
    const iframe = document.createElement('iframe');
    iframe.src = wrap.dataset.src || '';
    iframe.title = wrap.dataset.title || 'Mapa de localização';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');
    wrap.querySelector('.map__placeholder')?.remove();
    wrap.appendChild(iframe);
  });
});
