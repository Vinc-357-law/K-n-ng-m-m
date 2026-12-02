// loader.js: màn mở đầu "lên khuôn số báo".
// Bộ đếm 00 → 100% đi theo việc tải thật (dữ liệu, font, trang), có thời gian tối thiểu
// để không lướt qua quá nhanh. Đủ 100% thì thanh sáng lên, rồi cả màn kéo lên như vén rèm.
// Script đầu trang (index.html) quyết định có hiện hay không: chỉ lần đầu trong phiên,
// không hiện khi đổi ngôn ngữ, khi mở file:// hay khi tắt JavaScript.

import { t, getLang } from './i18n.js';

const MIN_MS = 1600;      // ngắn nhất
const MAX_MS = 7000;      // lâu nhất: quá thì mở trang luôn
const FLASH_MS = 280;     // thanh sáng lên trước khi vén rèm
const CURTAIN_MS = 900;   // thời gian vén rèm
const HERO_AT = 0.35;     // hero bắt đầu hiệu ứng khi rèm đã vén được chừng này
const CURTAIN_EASE = 'cubic-bezier(.76, 0, .24, 1)';
const SEEN_KEY = 'intro-seen';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Dòng số báo giống hero: "Số 01 · Tháng 12/2026" / "No. 01 · December 2026". */
function kicker() {
  const now = new Date();
  const date = getLang() === 'en'
    ? now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    : `Tháng ${now.getMonth() + 1}/${now.getFullYear()}`;
  return t('hero.kicker', { date });
}

/**
 * Bật màn mở đầu nếu script đầu trang đã gắn class has-loader.
 * tasks: tên các việc main.js sẽ báo xong bằng done(name), ngoài font và trang.
 * Trả về { done, setName, revealed }. revealed resolve lúc hero nên bắt đầu hiệu ứng
 * (ngay lập tức nếu màn mở đầu không hiện).
 */
export function initLoader(tasks = []) {
  const root = document.documentElement;
  const box = document.getElementById('loader');
  const idle = { done() {}, setName() {}, revealed: Promise.resolve() };
  if (!box || !root.classList.contains('has-loader')) {
    box?.remove();
    return idle;
  }

  const num = document.getElementById('loader-num');
  const bar = document.getElementById('loader-bar');
  const nameEl = document.getElementById('loader-name');
  document.getElementById('loader-kicker').textContent = kicker();
  box.classList.add('is-ready');

  const pending = new Set([...tasks, 'fonts', 'page']);
  const total = pending.size;
  const done = (name) => pending.delete(name);
  document.fonts ? document.fonts.ready.then(() => done('fonts')) : done('fonts');
  if (document.readyState === 'complete') done('page');
  else window.addEventListener('load', () => done('page'), { once: true });

  let resolveReveal;
  const revealed = new Promise((r) => { resolveReveal = r; });

  let skipped = false;
  const skip = () => { skipped = true; };
  box.addEventListener('click', skip);
  const onKey = (e) => { if (['Enter', ' ', 'Escape'].includes(e.key)) skip(); };
  window.addEventListener('keydown', onKey);

  const paint = (p) => {
    num.textContent = String(Math.round(p * 100)).padStart(2, '0');
    bar.style.transform = `scaleX(${p})`;
  };

  const cleanup = () => {
    window.removeEventListener('keydown', onKey);
    root.classList.remove('has-loader');
    box.remove();
    resolveReveal(); // phòng khi rèm không chạy được
  };

  const lift = () => {
    if (reduced() || !box.animate) {
      resolveReveal();
      const fade = box.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
      fade ? fade.finished.then(cleanup, cleanup) : cleanup();
      return;
    }
    // Chữ bên trong trôi nhanh hơn rèm một chút cho có chiều sâu
    box.querySelector('.loader__inner').animate(
      [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-30vh)', opacity: 0 }],
      { duration: CURTAIN_MS * 0.8, easing: CURTAIN_EASE, fill: 'forwards' },
    );
    const curtain = box.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }],
      { duration: CURTAIN_MS, easing: CURTAIN_EASE, fill: 'forwards' },
    );
    setTimeout(resolveReveal, CURTAIN_MS * HERO_AT);
    curtain.finished.then(cleanup, cleanup);
  };

  const finish = () => {
    paint(1);
    box.classList.add('is-done');
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* bị chặn: lần sau hiện lại, không sao */ }
    setTimeout(lift, reduced() ? 0 : FLASH_MS);
  };

  const start = performance.now();
  let shown = 0;
  const frame = (now) => {
    const elapsed = now - start;
    if (skipped || elapsed > MAX_MS) pending.clear();
    const real = 1 - pending.size / total;
    // Chưa tải xong thì không vượt quá ~90%; số chỉ tăng, không bao giờ lùi
    const ceiling = pending.size ? Math.min(0.9, 0.45 + 0.45 * real + 0.2 * (elapsed / MAX_MS)) : 1;
    const timeCap = skipped || reduced() ? 1 : Math.min(1, elapsed / MIN_MS);
    const target = Math.max(shown, Math.min(timeCap, ceiling));
    shown = skipped || reduced() ? target : shown + (target - shown) * 0.14;
    if (target === 1 && 1 - shown < 0.005) shown = 1;
    paint(shown);
    if (shown >= 1) finish();
    else requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  return {
    done,
    /** Tên chủ trang "lên khuôn" ở góc dưới khi dữ liệu tải xong. */
    setName(name) {
      if (typeof name !== 'string' || !name.trim()) return;
      nameEl.textContent = name.trim();
      nameEl.classList.add('is-set');
    },
    revealed,
  };
}
