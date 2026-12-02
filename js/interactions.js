// interactions.js: các tương tác của trang.
// Tab SWOT, bài đăng dự án, chữ bay và câu hiện dần ở hero, hiện dần khi cuộn,
// menu theo vị trí cuộn, đổi sáng/tối, xem ảnh lớn, gửi form.

import { t, getLang, switchLang } from './i18n.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReduced = () => reduceMotion.matches;
/** true khi trang vừa tải lại do đổi ngôn ngữ: bỏ qua hiệu ứng mở đầu ở hero. */
let quietIntro = false;
/** Đường cong chuyển động chung của trang (giống --ease trong CSS). */
const EASE = 'cubic-bezier(.2, .8, .2, 1)';

/** Tách chuỗi thành từng ký tự hiển thị (giữ nguyên chữ có dấu tiếng Việt). */
function graphemes(text) {
  const s = text.normalize('NFC');
  if ('Segmenter' in Intl) {
    return [...new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);
  }
  return [...s];
}

/**
 * Khối nền trượt theo phần tử đang chọn (menu, tab SWOT, chip lọc).
 * Trả về hàm place() để gọi lại mỗi khi phần tử chọn thay đổi.
 */
function createIndicator(container, className, getActive) {
  const isList = container.tagName === 'UL' || container.tagName === 'OL';
  const ind = document.createElement(isList ? 'li' : 'span');
  ind.className = `indicator ${className}`;
  ind.setAttribute('aria-hidden', 'true');
  container.append(ind);

  let visible = false;
  const place = (instant = false) => {
    const a = getActive();
    if (!a || !a.offsetParent) {
      ind.style.opacity = '0';
      visible = false;
      return;
    }
    // Lần đầu hiện hoặc đổi kích thước: đặt ngay, không trượt từ góc
    const jump = instant || !visible || prefersReduced();
    if (jump) ind.style.transition = 'none';
    ind.style.width = `${a.offsetWidth}px`;
    ind.style.height = `${a.offsetHeight}px`;
    ind.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
    if (jump) {
      void ind.offsetWidth;
      ind.style.transition = '';
    }
    ind.style.opacity = '1';
    visible = true;
  };

  if ('ResizeObserver' in window) new ResizeObserver(() => place(true)).observe(container);
  document.fonts?.ready.then(() => place(true));
  place(true);
  return place;
}

/** Nút nam châm: nhích nhẹ theo con trỏ (chỉ trên máy có chuột). */
function initMagnetic() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.btn--magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      if (prefersReduced()) return;
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      btn.style.translate = `${(x * 14).toFixed(1)}px ${(y * 10).toFixed(1)}px`;
      btn.style.setProperty('--mx', `${(x * 6).toFixed(1)}px`);
      btn.style.setProperty('--my', `${(y * 6).toFixed(1)}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.translate = '';
      btn.style.removeProperty('--mx');
      btn.style.removeProperty('--my');
    });
  });
}

/* =========================================================
   1. Theme sáng/tối, lưu vào localStorage
   ========================================================= */
const THEME_COLOR = { dark: '#1A0B0E', light: '#FBF6F0' };

function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? t('theme.toLight') : t('theme.toDark'));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
}

export function initTheme() {
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* chế độ ẩn danh có thể chặn */ }
  });
}

/* =========================================================
   2. Hero: tên bay tán loạn rồi ghép lại
   Trả về thời gian (ms) hiệu ứng kết thúc.
   ========================================================= */
function scatterName() {
  const h1 = document.getElementById('hero-name');
  const text = h1?.textContent.trim();
  if (!h1 || h1.hidden || !text) return 0;

  // Bản đầy đủ cho trình đọc màn hình, bản tách ký tự chỉ để nhìn.
  const sr = document.createElement('span');
  sr.className = 'visually-hidden';
  sr.textContent = text;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');

  const chars = [];
  text.split(/\s+/).forEach((word, wi, arr) => {
    const w = document.createElement('span');
    w.className = 'word';
    graphemes(word).forEach((g) => {
      const c = document.createElement('span');
      c.className = 'char';
      c.textContent = g;
      w.append(c);
      chars.push(c);
    });
    visual.append(w);
    if (wi < arr.length - 1) visual.append(' ');
  });
  h1.replaceChildren(sr, visual);

  if (quietIntro || prefersReduced() || !Element.prototype.animate) return 0;

  const spreadX = Math.min(window.innerWidth * 0.45, 460);
  const spreadY = Math.min(window.innerHeight * 0.35, 280);
  const rand = (n) => (Math.random() * 2 - 1) * n;
  const duration = 1100;
  const step = Math.min(55, 900 / chars.length);

  chars.forEach((c, i) => {
    c.animate(
      [
        { transform: `translate(${rand(spreadX)}px, ${rand(spreadY)}px) rotate(${rand(120)}deg) scale(1.5)`, opacity: 0, filter: 'blur(6px)' },
        { transform: 'none', opacity: 1, filter: 'blur(0)' },
      ],
      { duration, delay: 150 + i * step, easing: EASE, fill: 'backwards' },
    );
  });
  return 150 + chars.length * step + duration * 0.6;
}

/* =========================================================
   3. Câu định vị hiện mờ dần theo từng chữ (thay cho kiểu gõ phím)
   Cả câu xong trong khoảng 1 giây. Trả về thời điểm (ms) hiệu ứng kết thúc.
   ========================================================= */
function revealTagline(startDelay) {
  const el = document.getElementById('hero-tagline');
  const text = el?.dataset.text;
  if (!el || el.hidden || !text) return startDelay;

  el.textContent = text;
  if (quietIntro || prefersReduced() || !Element.prototype.animate) return startDelay;

  // Bản đầy đủ cho trình đọc màn hình, bản tách chữ chỉ để nhìn.
  const sr = document.createElement('span');
  sr.className = 'visually-hidden';
  sr.textContent = text;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  const words = text.split(/\s+/).filter(Boolean).map((w, i, arr) => {
    const s = document.createElement('span');
    s.className = 'w';
    s.textContent = w;
    visual.append(s);
    if (i < arr.length - 1) visual.append(' ');
    return s;
  });
  el.replaceChildren(sr, visual);

  const step = Math.min(30, 400 / words.length);
  const duration = 700; // --dur-slow
  words.forEach((w, i) => {
    w.animate(
      [
        { opacity: 0, transform: 'translateY(.35em)', filter: 'blur(4px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ],
      { duration, delay: startDelay + i * step, easing: EASE, fill: 'backwards' },
    );
  });
  return startDelay + words.length * step + duration;
}

/* =========================================================
   3b. Viền sáng nút "Chi tiết": chạy đúng 1 vòng, rê chuột thì chạy lại
   Dùng Web Animations trên thuộc tính --angle (đăng ký bằng @property trong CSS).
   ========================================================= */
function spinGlow(btn) {
  if (!btn || prefersReduced() || !btn.animate) return;
  if (btn.glowAnim?.playState === 'running') return;
  try {
    btn.glowAnim = btn.animate([{ '--angle': '0deg' }, { '--angle': '360deg' }], { duration: 1600, easing: EASE });
  } catch { /* trình duyệt không animate được biến CSS: giữ viền tĩnh */ }
}

function initGlow(startDelay) {
  const btn = document.querySelector('.btn--glow');
  if (!btn || btn.hidden) return;
  if (!quietIntro) setTimeout(() => spinGlow(btn), startDelay);
  btn.addEventListener('pointerenter', () => spinGlow(btn));
  btn.addEventListener('focus', () => spinGlow(btn));
}

/* =========================================================
   4. Tab SWOT (ARIA tablist, điều khiển được bằng phím)
   ========================================================= */
function initSwotTabs() {
  const tablist = document.getElementById('swot-tabs');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const placeIndicator = createIndicator(tablist, 'swot__indicator',
    () => tablist.querySelector('[aria-selected="true"]'));

  const activate = (tab, focus) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      if (selected && panel.hidden) {
        panel.hidden = false;
        panel.classList.remove('is-entering');
        void panel.offsetWidth; // khởi động lại animation
        panel.classList.add('is-entering');
      } else if (!selected) {
        panel.hidden = true;
      }
    });
    placeIndicator();
    if (focus) tab.focus();
  };

  tablist.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) activate(tab, false);
  });

  tablist.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const keys = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowDown: (i + 1) % tabs.length,
      ArrowLeft: (i - 1 + tabs.length) % tabs.length,
      ArrowUp: (i - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      activate(tabs[keys[e.key]], true);
    }
  });
}

/* =========================================================
   5. Dự án dạng bài đăng Instagram
   Mũi tên ‹ › (hoặc phím ← → khi đang ở trong khung, vạch tiến độ dưới ô chữ) chuyển dự án:
   ảnh trượt ngang, ô chữ bên phải mờ ra rồi hiện lại. Chấm giữa hàng biểu tượng chuyển ảnh
   trong cùng dự án. Trên điện thoại vuốt ảnh: hết ảnh trong bài thì sang dự án kế.
   ========================================================= */
function initProjectPosts() {
  const root = document.getElementById('project-ig');
  if (!root || root.hidden) return;
  const slides = [...root.querySelectorAll('.ig__slide')];
  const panels = [...root.querySelectorAll('.ig__panel')];
  const steps = [...root.querySelectorAll('.ig__step')];
  const media = root.querySelector('.ig__media');
  const dotsBox = root.querySelector('.ig__dots');
  const caption = root.querySelector('.ig__caption');
  // Nút Thích/Lưu có ở hai chỗ (dưới ảnh và trong ô chữ): luôn đặt trạng thái cho tất cả
  const likes = [...root.querySelectorAll('.ig__like')];
  const saves = [...root.querySelectorAll('.ig__save')];
  const like = likes[0];
  const press = (btns, v) => btns.forEach((b) => b.setAttribute('aria-pressed', String(v)));
  const comment = root.querySelector('.ig__comment');
  const burst = root.querySelector('.ig__burst');
  const toast = root.querySelector('.ig__toast');
  const status = document.getElementById('project-status');
  const n = slides.length;
  if (!n) return;

  let current = 0;
  const photoIdx = new Array(n).fill(0); // ảnh đang xem của từng dự án, quay lại bài vẫn đúng ảnh đó

  // Thích / Lưu: trình duyệt của người xem tự nhớ theo từng dự án. Không có số đếm chung
  // vì trang tĩnh không có máy chủ lưu dữ liệu, và không hiện số giả.
  const store = (name) => {
    let set;
    try { set = new Set(JSON.parse(localStorage.getItem(name) || '[]')); } catch { set = new Set(); }
    return {
      has: (k) => set.has(k),
      toggle(k, on = !set.has(k)) {
        if (on) set.add(k); else set.delete(k);
        try { localStorage.setItem(name, JSON.stringify([...set])); } catch { /* chế độ ẩn danh */ }
        return on;
      },
    };
  };
  const liked = store('ig-liked');
  const saved = store('ig-saved');
  const keyOf = (i) => slides[i].dataset.key || String(i);
  const syncButtons = () => {
    press(likes, liked.has(keyOf(current)));
    press(saves, saved.has(keyOf(current)));
  };
  const pop = (btn) => {
    if (!prefersReduced()) btn.animate([{ scale: 1 }, { scale: 1.35 }, { scale: 0.92 }, { scale: 1 }], { duration: 450, easing: 'ease-out' });
  };
  const showBurst = () => {
    if (prefersReduced()) return;
    burst.getAnimations().forEach((a) => a.cancel());
    burst.animate([
      { opacity: 0, transform: 'translate(-50%, -50%) scale(.3)' },
      { opacity: 1, transform: 'translate(-50%, -50%) scale(1.12)', offset: 0.25 },
      { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.65 },
      { opacity: 0, transform: 'translate(-50%, -50%) scale(1.2)' },
    ], { duration: 900, easing: 'ease-out' });
  };
  /** on: true/false để đặt hẳn, bỏ trống để bật/tắt. withBurst: tim lớn giữa ảnh (nhấp đúp). */
  function setLike(on, withBurst = false, btn = like) {
    const v = liked.toggle(keyOf(current), on);
    press(likes, v);
    if (v) { pop(btn); if (withBurst) showBurst(); }
  }

  let toastTimer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };

  // Chia sẻ: link mở thẳng đúng dự án (#du-an-2…). Điện thoại dùng bảng chia sẻ của máy, máy tính sao chép link.
  async function shareCurrent() {
    const url = new URL(location.href);
    url.hash = `du-an-${current + 1}`;
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ title: titleOf(current) || document.title, url: url.href }); } catch { /* người xem huỷ */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url.href);
      say(t('projects.copied'));
    } catch {
      say(t('projects.copyFail'));
    }
  }

  // Bình luận: trang tĩnh không có khung bình luận, nên dẫn tới phần Liên hệ
  const contact = document.getElementById('lien-he');
  if (!contact || contact.hidden) comment.hidden = true;
  function goComment() {
    contact.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
    const heading = contact.querySelector('h2');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  const photosOf = (i) => [...slides[i].querySelectorAll(':scope > .ig__photo')];

  slides[0].classList.add('is-current');
  slides.forEach((_, i) => photosOf(i)[0]?.classList.add('is-current'));

  /**
   * Trượt ngang: `out` ra một phía, `inn` vào từ phía kia (dir 1: sang phải/tới, -1: lui).
   * `out` chỉ bị ẩn nếu lúc trượt xong nó không được chọn lại (bấm nhanh qua lại).
   */
  function swap(out, inn, dir) {
    [out, inn].forEach((x) => x.getAnimations().forEach((a) => a.finish()));
    inn.hidden = false;
    if (prefersReduced()) { out.hidden = true; return; }
    const opts = { duration: 520, easing: EASE };
    inn.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: 'none' }], opts);
    const anim = out.animate([{ transform: 'none' }, { transform: `translateX(${-dir * 100}%)` }], { ...opts, fill: 'forwards' });
    anim.finished.then(() => {
      if (!out.classList.contains('is-current')) out.hidden = true;
      anim.cancel();
    }).catch(() => { /* bị huỷ giữa chừng: không cần làm gì */ });
  }

  const titleOf = (i) => panels[i]?.querySelector('.ig__title')?.textContent || '';

  /** Chú thích ảnh đang xem; bỏ qua nếu chỉ lặp lại tên dự án. */
  function syncCaption() {
    const btn = photosOf(current)[photoIdx[current]]?.querySelector('.media-btn');
    const text = btn?.dataset.caption || '';
    caption.textContent = text && text !== titleOf(current) ? text : '';
  }

  function syncDots() {
    dotsBox.querySelectorAll('.ig__dot').forEach((b, j) => {
      if (j === photoIdx[current]) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    syncNav();
  }

  // Mũi tên nhỏ trong ảnh + số "1/4": chỉ hiện khi bài có từ 2 ảnh; ảnh đầu ẩn ‹, ảnh cuối ẩn ›
  const navPrev = root.querySelector('.ig__nav--prev');
  const navNext = root.querySelector('.ig__nav--next');
  const counter = root.querySelector('.ig__count');
  function syncNav() {
    const count = photosOf(current).length;
    const k = photoIdx[current];
    navPrev.hidden = count < 2 || k === 0;
    navNext.hidden = count < 2 || k === count - 1;
    counter.hidden = count < 2;
    counter.textContent = `${k + 1}/${count}`;
  }

  function buildDots() {
    const count = photosOf(current).length;
    dotsBox.replaceChildren(...(count > 1 ? Array.from({ length: count }, (_, j) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ig__dot';
      b.dataset.photo = String(j);
      b.setAttribute('aria-label', t('projects.photo', { i: j + 1, n: count }));
      return b;
    }) : []));
    dotsBox.hidden = count < 2;
    syncDots();
  }

  function showPhoto(j, dir) {
    const photos = photosOf(current);
    const k = photoIdx[current];
    if (photos.length < 2 || j === k || j < 0 || j >= photos.length) return;
    photoIdx[current] = j;
    photos[k].classList.remove('is-current');
    photos[j].classList.add('is-current');
    swap(photos[k], photos[j], dir ?? (j > k ? 1 : -1));
    syncDots();
    syncCaption();
  }

  function goTo(target, dir) {
    const next = ((target % n) + n) % n;
    if (next === current) return;
    const prev = current;
    // Đang đứng trên phần sắp ẩn (nút ảnh, link): chuyển focus sang bài mới để không rơi về đầu trang
    const focusWasInside = slides[prev].contains(document.activeElement) || panels[prev].contains(document.activeElement);
    current = next;

    slides[prev].classList.remove('is-current');
    slides[next].classList.add('is-current');
    swap(slides[prev], slides[next], dir);

    panels[prev].classList.remove('is-active');
    panels[prev].inert = true;
    const panel = panels[next];
    panel.classList.add('is-active');
    panel.inert = false;
    if (!prefersReduced()) {
      panel.getAnimations().forEach((a) => a.cancel());
      panel.animate(
        [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }],
        { duration: 460, delay: 90, easing: EASE, fill: 'backwards' },
      );
    }

    steps.forEach((s, i) => {
      if (i === next) s.setAttribute('aria-current', 'true');
      else s.removeAttribute('aria-current');
    });
    syncButtons();
    buildDots();
    syncCaption();
    status.textContent = t('projects.status', { i: next + 1, n, name: titleOf(next) });

    if (focusWasInside) {
      (slides[next].querySelector('.ig__photo.is-current .media-btn') || root.querySelector('.ig__arrow--next'))?.focus({ preventScroll: true });
    }
  }

  root.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-photo-nav]');
    if (nav) {
      const dir = nav.dataset.photoNav === 'next' ? 1 : -1;
      showPhoto(photoIdx[current] + dir, dir);
      // Tới ảnh đầu/cuối thì nút vừa bấm ẩn đi: chuyển focus sang nút còn lại để bàn phím không lạc
      if (nav.hidden) (dir > 0 ? navPrev : navNext).focus({ preventScroll: true });
      return;
    }
    const arrow = e.target.closest('[data-ig]');
    if (arrow) { goTo(current + (arrow.dataset.ig === 'next' ? 1 : -1), arrow.dataset.ig === 'next' ? 1 : -1); return; }
    const step = e.target.closest('.ig__step');
    if (step) { const i = steps.indexOf(step); goTo(i, i > current ? 1 : -1); return; }
    const dot = e.target.closest('.ig__dot');
    if (dot) { showPhoto(Number(dot.dataset.photo)); return; }
    const likeBtn = e.target.closest('.ig__like');
    if (likeBtn) { setLike(undefined, false, likeBtn); return; }
    const saveBtn = e.target.closest('.ig__save');
    if (saveBtn) {
      const v = saved.toggle(keyOf(current));
      press(saves, v);
      if (v) pop(saveBtn);
      return;
    }
    if (e.target.closest('.ig__comment')) { goComment(); return; }
    if (e.target.closest('.ig__share')) shareCurrent();
  });

  // Nhấp đúp vào ảnh: thả tim như Instagram. Bấm một lần vẫn mở ảnh lớn, chỉ chờ 0,25 giây
  // xem có cú bấm thứ hai không. Bàn phím (Enter) mở ngay, không chờ.
  let tapTimer = null;
  let passThrough = false;
  media.addEventListener('click', (e) => {
    if (passThrough) { passThrough = false; return; }
    const btn = e.target.closest('.media-btn');
    if (!btn || e.detail === 0) return;
    e.preventDefault();
    e.stopPropagation();
    if (tapTimer) {
      clearTimeout(tapTimer);
      tapTimer = null;
      setLike(true, true);
      return;
    }
    tapTimer = setTimeout(() => {
      tapTimer = null;
      passThrough = true;
      btn.click();
    }, 250);
  });

  root.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.target.matches('input, textarea, video')) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    goTo(current + dir, dir);
  });

  // Vuốt trên màn hình cảm ứng: lật ảnh trong bài trước, hết ảnh thì sang dự án kế bên
  let sx = null;
  let sy = 0;
  let swiped = false;
  media.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    sx = e.clientX;
    sy = e.clientY;
    swiped = false;
  });
  media.addEventListener('pointercancel', () => { sx = null; });
  media.addEventListener('pointerup', (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    swiped = true;
    const dir = dx < 0 ? 1 : -1;
    const k = photoIdx[current] + dir;
    if (k >= 0 && k < photosOf(current).length) showPhoto(k, dir);
    else if (n > 1) goTo(current + dir, dir);
  });
  // Vừa vuốt xong thì đừng mở ảnh lớn
  media.addEventListener('click', (e) => {
    if (!swiped) return;
    swiped = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  buildDots();
  syncCaption();
  syncButtons();

  // Mở từ link chia sẻ (#du-an-3): hiện đúng dự án đó và cuộn tới phần Dự án
  const shared = /^#du-an-(\d+)$/.exec(location.hash);
  if (shared) {
    const i = Number(shared[1]) - 1;
    if (i > 0 && i < n) goTo(i, 1);
    requestAnimationFrame(() => document.getElementById('du-an')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
  }
}

/* =========================================================
   6. Hiện dần khi cuộn (IntersectionObserver)
   ========================================================= */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
}

/* =========================================================
   7. Menu sáng theo section đang xem, thanh tiến độ cuộn
   ========================================================= */
function initScrollSpy() {
  const navList = document.querySelector('.nav__list');
  const links = [...document.querySelectorAll('.nav__list a')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const placeIndicator = createIndicator(navList, 'nav__indicator',
    () => navList.querySelector('a[aria-current="true"]'));

  const setActive = (id) => {
    links.forEach((a) => a.removeAttribute('aria-current'));
    const a = byId.get(id);
    if (a) a.setAttribute('aria-current', 'true');
    placeIndicator(); // không có mục nào (đang ở hero) thì khối nền ẩn đi
    if (!a) return;
    // Trên điện thoại menu cuộn ngang: đưa mục đang chọn vào giữa
    if (navList.scrollWidth > navList.clientWidth) {
      navList.scrollTo({
        left: a.offsetLeft - (navList.clientWidth - a.offsetWidth) / 2,
        behavior: prefersReduced() ? 'auto' : 'smooth',
      });
    }
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section:not([hidden])').forEach((s) => io.observe(s));
  }

  // Trình duyệt có scroll-driven animation: CSS (mục 20) tự vẽ thanh tiến độ, không cần nghe sự kiện cuộn
  if (window.CSS?.supports?.('animation-timeline: scroll()')) return;
  const bar = document.querySelector('.scroll-progress span');
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* =========================================================
   7b. Khung ảnh KUNST + đĩa than ở "Về tôi"
   - Cuộn tới: các khung rơi vào chỗ, đĩa trượt sang trái và lăn ra (CSS theo .is-in).
   - Lăn xong: đĩa tự quay chậm như đang phát nhạc.
   - Cuộn: đĩa quay nhanh thêm theo thanh cuộn (xuống quay tới, lên quay lui) rồi chậm về tốc độ phát.
   - Ra khỏi màn hình: dừng vòng requestAnimationFrame, không tốn máy.
   Vị trí khung, góc nghiêng, hover trái/phải nằm hết trong CSS.
   ========================================================= */
const VINYL_PLAY_DEG_PER_S = 60; // tự quay: 6 giây một vòng
const VINYL_DEG_PER_PX = 0.45;   // cuộn 800px ≈ thêm 1 vòng
const VINYL_EASE = 0.12;         // mỗi khung hình nhả 12% phần quay thêm còn lại → chậm dần êm
const VINYL_ROLL_MS = 1450;      // khớp CSS: trễ .35s + lăn 1.1s

function initKunst() {
  const box = document.getElementById('about-photos');
  if (!box || box.hidden) return;
  const show = () => box.classList.add('is-in');

  // Giảm chuyển động hoặc trình duyệt cũ: hiện luôn trạng thái cuối, đĩa không quay
  if (prefersReduced() || !('IntersectionObserver' in window)) { show(); return; }

  // Quan sát chính khối ảnh (không phải cả section): section trên điện thoại cao hơn
  // 3 lần màn hình nên ngưỡng 0.3 của section sẽ không bao giờ đạt.
  const disc = document.querySelector('#gioi-thieu .vinyl__disc');
  let angle = 0;      // góc JS (cộng dồn với góc lăn của CSS)
  let extra = 0;      // phần quay thêm do cuộn, chưa nhả hết
  let playing = false;
  let visible = false;
  let lastY = window.scrollY;
  let lastT = 0;
  let raf = 0;

  const frame = (now) => {
    const dt = Math.min((now - lastT) / 1000, 0.05); // tab ẩn lâu rồi quay lại: không nhảy góc
    lastT = now;
    const kick = extra * VINYL_EASE;
    extra -= kick;
    if (Math.abs(extra) < 0.05) extra = 0;
    angle = (angle + (playing ? VINYL_PLAY_DEG_PER_S * dt : 0) + kick) % 360;
    disc.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    raf = visible && (playing || extra) ? requestAnimationFrame(frame) : 0;
  };
  const run = () => {
    if (raf || !disc || !visible) return;
    lastT = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      show();
      io.disconnect();
      // lăn ra xong mới bắt đầu tự quay
      setTimeout(() => { playing = true; run(); }, VINYL_ROLL_MS);
    }
  }, { threshold: 0.3 });
  io.observe(box);

  if (!disc) return;

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    lastY = window.scrollY;
    run();
  }).observe(box);

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (visible) {
      extra += (y - lastY) * VINYL_DEG_PER_PX;
      run();
    }
    lastY = y;
  }, { passive: true });
}

/* =========================================================
   8. Xem ảnh lớn (dùng <dialog>)
   ========================================================= */
function initLightbox() {
  const dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const count = document.getElementById('lightbox-count');
  const prev = dialog.querySelector('[data-lb="prev"]');
  const next = dialog.querySelector('[data-lb="next"]');

  let items = [];
  let index = 0;
  let opener = null;

  const video = document.getElementById('lightbox-video');

  /** Dừng video và gỡ nguồn, để chuyển mục hay đóng hộp xong không còn tiếng chạy ngầm. */
  const stopVideo = () => {
    if (!video || video.hidden) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.hidden = true;
  };

  // items: [{ src, caption, video? }]. Có video thì src là ảnh bìa (poster).
  const show = (i) => {
    index = (i + items.length) % items.length;
    const item = items[index];
    stopVideo();
    let shown = img;
    if (item.video && video) {
      img.hidden = true;
      img.removeAttribute('src');
      video.poster = item.src;
      video.src = item.video;
      video.setAttribute('aria-label', item.caption || '');
      video.hidden = false;
      shown = video;
      // Người xem vừa bấm nên được phép phát có tiếng. Giảm chuyển động thì không tự phát.
      if (!prefersReduced()) video.play().catch(() => { /* trình duyệt chặn tự phát: người xem bấm ▶ */ });
    } else {
      img.hidden = false;
      img.src = item.src;
      img.alt = item.caption || '';
    }
    caption.textContent = item.caption || '';
    count.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
    shown.classList.remove('is-entering');
    void shown.offsetWidth;
    shown.classList.add('is-entering');
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.media-btn[data-lightbox]');
    if (!btn) return;
    let start = 0;
    if (btn.dataset.set) {
      // Nút có bộ ảnh riêng (thẻ dự án nhiều ảnh): lật trong bộ đó
      try { items = JSON.parse(btn.dataset.set); } catch { items = []; }
      // Bài dự án nhiều ảnh: mở đúng ảnh đang xem trong khung (data-start)
      start = Math.min(Math.max(0, Number(btn.dataset.start) || 0), Math.max(0, items.length - 1));
    } else {
      // Chỉ lấy ảnh đang hiển thị trong cùng nhóm (bỏ thẻ bị lọc, tab đang ẩn)
      const group = btn.dataset.lightbox;
      const btns = [...document.querySelectorAll(`.media-btn[data-lightbox="${group}"]`)]
        .filter((b) => !b.closest('[hidden]'));
      start = Math.max(0, btns.indexOf(btn));
      items = btns.map((b) => ({ src: b.dataset.src, caption: b.dataset.caption || '', ...(b.dataset.video ? { video: b.dataset.video } : {}) }));
    }
    if (!items.length) return;
    opener = btn;
    const multi = items.length > 1;
    prev.hidden = !multi;
    next.hidden = !multi;
    show(start);
    dialog.showModal();
    // Chrome có thể đặt focus mặc định vào thẻ video dù đang ẩn: chuyển về nút Đóng
    if (document.activeElement === video && video.hidden) dialog.querySelector('[data-lb="close"]')?.focus();
    document.documentElement.style.overflow = 'hidden';
  });

  dialog.addEventListener('click', (e) => {
    const action = e.target.closest('[data-lb]')?.dataset.lb;
    if (action === 'close') dialog.close();
    else if (action === 'prev') show(index - 1);
    else if (action === 'next') show(index + 1);
    else if (e.target === dialog) dialog.close(); // bấm vào vùng tối bên ngoài ảnh
  });

  dialog.addEventListener('keydown', (e) => {
    if (items.length < 2) return;
    if (e.target === video && !video.hidden) return; // phím ← → trên video đang phát dùng để tua
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    stopVideo();
    img.hidden = false;
    img.removeAttribute('src');
    opener?.focus();
  });
}

/* =========================================================
   9. Form liên hệ qua Formspree
   ========================================================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form || form.hidden || !form.action) return;
  const status = document.getElementById('form-status');
  const submit = form.querySelector('[type="submit"]');

  const setStatus = (msg, kind) => {
    status.textContent = msg;
    status.className = `form-status${kind ? ` is-${kind}` : ''}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fields = [...form.querySelectorAll('input[required], textarea[required]')];
    let firstBad = null;
    fields.forEach((f) => {
      const bad = !f.value.trim() || !f.checkValidity();
      f.setAttribute('aria-invalid', String(bad));
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) {
      setStatus(firstBad.type === 'email' && firstBad.value.trim()
        ? t('contact.badEmail')
        : t('contact.missing'), 'error');
      firstBad.focus();
      return;
    }

    // Ô bẫy spam có chữ: coi như đã gửi, không gửi thật
    if (form.elements._gotcha.value) {
      form.reset();
      setStatus(t('contact.thanks'), 'ok');
      return;
    }

    const label = submit.querySelector('.btn__label');
    const defaultLabel = label?.textContent || t('contact.send');
    submit.disabled = true;
    submit.classList.remove('is-done');
    submit.classList.add('is-loading');
    submit.setAttribute('aria-busy', 'true');
    setStatus(t('contact.sending'));
    let sent = false;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        sent = true;
        form.reset();
        fields.forEach((f) => f.removeAttribute('aria-invalid'));
        setStatus(t('contact.thanks'), 'ok');
      } else {
        const data = await res.json().catch(() => ({}));
        const detail = Array.isArray(data.errors) ? data.errors.map((x) => x.message).join(' ') : '';
        setStatus(t('contact.failed', { detail: detail || t('contact.failedHint') }), 'error');
      }
    } catch {
      setStatus(t('contact.offline'), 'error');
    } finally {
      submit.disabled = false;
      submit.classList.remove('is-loading');
      submit.removeAttribute('aria-busy');
      if (sent && label) {
        label.textContent = t('contact.sent');
        submit.classList.add('is-done');
        setTimeout(() => {
          label.textContent = defaultLabel;
          submit.classList.remove('is-done');
        }, 3000);
      }
    }
  });
}

/* =========================================================
   10. Nút chọn ngôn ngữ EN / VI
   Khối màu trượt sang ngôn ngữ vừa chọn rồi trang tải lại bằng ngôn ngữ đó.
   ========================================================= */
function initLangSwitch() {
  const group = document.getElementById('lang-switch');
  if (!group) return;
  const btns = [...group.querySelectorAll('[data-lang]')];
  btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
  const place = createIndicator(group, 'lang__indicator', () => group.querySelector('[aria-pressed="true"]'));

  group.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn || btn.dataset.lang === getLang()) return;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    place();
    setTimeout(() => switchLang(btn.dataset.lang), prefersReduced() ? 0 : 280);
  });
}

/* =========================================================
   Điểm vào
   ========================================================= */
export function initInteractions({ quiet = false } = {}) {
  quietIntro = quiet;
  initLangSwitch();
  // Nhịp hero: tên ghép lại → câu định vị hiện dần → viền nút "Chi tiết" chạy 1 vòng
  const nameDone = scatterName();
  const taglineDone = revealTagline(Math.max(200, nameDone - 200));
  initGlow(taglineDone);
  initSwotTabs();
  initProjectPosts();
  initReveal();
  initScrollSpy();
  initKunst();
  initLightbox();
  initContactForm();
  initMagnetic();
}
