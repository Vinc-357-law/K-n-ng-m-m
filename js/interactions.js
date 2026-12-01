// interactions.js: các tương tác của trang.
// Tab SWOT, lọc dự án, chữ gõ, chữ bay ở hero, hiện dần khi cuộn,
// menu theo vị trí cuộn, đổi sáng/tối, xem ảnh lớn, gửi form.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReduced = () => reduceMotion.matches;

/** Tách chuỗi thành từng ký tự hiển thị (giữ nguyên chữ có dấu tiếng Việt). */
function graphemes(text) {
  const s = text.normalize('NFC');
  if ('Segmenter' in Intl) {
    return [...new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);
  }
  return [...s];
}

/* =========================================================
   1. Theme sáng/tối, lưu vào localStorage
   ========================================================= */
const THEME_COLOR = { dark: '#1A0B0E', light: '#FBF6F0' };

function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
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

  if (prefersReduced() || !Element.prototype.animate) return 0;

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
      { duration, delay: 150 + i * step, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'backwards' },
    );
  });
  return 150 + chars.length * step + duration * 0.6;
}

/* =========================================================
   3. Câu định vị hiện từng ký tự
   ========================================================= */
function typeTagline(startDelay) {
  const el = document.getElementById('hero-tagline');
  const text = el?.dataset.text;
  if (!el || el.hidden || !text) return;

  const sr = document.createElement('span');
  sr.className = 'visually-hidden';
  sr.textContent = text;
  const typed = document.createElement('span');
  typed.className = 'typed';
  typed.setAttribute('aria-hidden', 'true');
  el.replaceChildren(sr, typed);

  if (prefersReduced()) {
    typed.textContent = text;
    el.classList.add('is-done');
    return;
  }

  const parts = graphemes(text);
  let i = 0;
  const tick = () => {
    typed.textContent += parts[i];
    i += 1;
    if (i >= parts.length) { el.classList.add('is-done'); return; }
    const pause = /[.,!?;:…]/.test(parts[i - 1]) ? 260 : 38 + Math.random() * 30;
    setTimeout(tick, pause);
  };
  setTimeout(tick, startDelay);
}

/* =========================================================
   4. Tab SWOT (ARIA tablist, điều khiển được bằng phím)
   ========================================================= */
function initSwotTabs() {
  const tablist = document.getElementById('swot-tabs');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;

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
   5. Lọc dự án theo thẻ
   ========================================================= */
function initProjectFilters() {
  const bar = document.getElementById('project-filters');
  const items = [...document.querySelectorAll('#project-list > li')];
  const status = document.getElementById('project-status');
  if (!bar || bar.hidden || !items.length) return;

  bar.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    const filter = chip.dataset.filter;

    bar.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));

    let shown = 0;
    items.forEach((li) => {
      const tags = JSON.parse(li.dataset.tags || '[]');
      const match = filter === '*' || tags.includes(filter);
      if (match) {
        shown += 1;
        if (li.hidden) {
          li.hidden = false;
          li.classList.remove('is-entering');
          void li.offsetWidth;
          li.classList.add('is-entering');
        }
      } else {
        li.hidden = true;
      }
    });

    status.textContent = filter === '*'
      ? `Đang hiện tất cả ${shown} dự án.`
      : `Đang hiện ${shown} dự án có thẻ ${filter}.`;
  });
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

  const setActive = (id) => {
    links.forEach((a) => a.removeAttribute('aria-current'));
    const a = byId.get(id);
    if (!a) return;
    a.setAttribute('aria-current', 'true');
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
   7b. Card stack ảnh "Về tôi": xòe ra khi cuộn tới
   Vị trí chồng và xòe nằm hết trong CSS (.card-stack, .is-fanned).
   JS chỉ quyết định lúc nào xòe.
   ========================================================= */
function initCardStack() {
  const stack = document.getElementById('about-photos');
  if (!stack || stack.hidden) return;
  const fan = () => stack.classList.add('is-fanned');

  // Giảm chuyển động hoặc trình duyệt cũ: hiện luôn trạng thái đã xòe, không animation
  if (prefersReduced() || !('IntersectionObserver' in window)) { fan(); return; }

  // Quan sát chính card stack (không phải cả section): section "Về tôi" trên điện thoại
  // cao hơn 3 lần màn hình nên ngưỡng 0.3 của section sẽ không bao giờ đạt.
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      fan();
      io.disconnect();
    }
  }, { threshold: 0.3 });
  io.observe(stack);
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

  // items: [{ src, caption }]
  const show = (i) => {
    index = (i + items.length) % items.length;
    const item = items[index];
    img.src = item.src;
    img.alt = item.caption || '';
    caption.textContent = item.caption || '';
    count.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
    img.classList.remove('is-entering');
    void img.offsetWidth;
    img.classList.add('is-entering');
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.media-btn[data-lightbox]');
    if (!btn) return;
    let start = 0;
    if (btn.dataset.set) {
      // Nút có bộ ảnh riêng (thẻ dự án nhiều ảnh): lật trong bộ đó
      try { items = JSON.parse(btn.dataset.set); } catch { items = []; }
    } else {
      // Chỉ lấy ảnh đang hiển thị trong cùng nhóm (bỏ thẻ bị lọc, tab đang ẩn)
      const group = btn.dataset.lightbox;
      const btns = [...document.querySelectorAll(`.media-btn[data-lightbox="${group}"]`)]
        .filter((b) => !b.closest('[hidden]'));
      start = Math.max(0, btns.indexOf(btn));
      items = btns.map((b) => ({ src: b.dataset.src, caption: b.dataset.caption || '' }));
    }
    if (!items.length) return;
    opener = btn;
    const multi = items.length > 1;
    prev.hidden = !multi;
    next.hidden = !multi;
    show(start);
    dialog.showModal();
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
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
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
        ? 'Email chưa đúng định dạng.'
        : 'Vui lòng điền đủ họ tên, email và lời nhắn.', 'error');
      firstBad.focus();
      return;
    }

    // Ô bẫy spam có chữ: coi như đã gửi, không gửi thật
    if (form.elements._gotcha.value) {
      form.reset();
      setStatus('Cảm ơn bạn! Lời nhắn đã được gửi.', 'ok');
      return;
    }

    submit.disabled = true;
    setStatus('Đang gửi…');
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        fields.forEach((f) => f.removeAttribute('aria-invalid'));
        setStatus('Cảm ơn bạn! Lời nhắn đã được gửi.', 'ok');
      } else {
        const data = await res.json().catch(() => ({}));
        const detail = Array.isArray(data.errors) ? data.errors.map((x) => x.message).join(' ') : '';
        setStatus(`Chưa gửi được. ${detail || 'Bạn thử lại sau hoặc gửi email trực tiếp nhé.'}`, 'error');
      }
    } catch {
      setStatus('Không kết nối được. Kiểm tra mạng hoặc gửi email trực tiếp nhé.', 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

/* =========================================================
   Điểm vào
   ========================================================= */
export function initInteractions() {
  const nameDone = scatterName();
  typeTagline(Math.max(400, nameDone));
  initSwotTabs();
  initProjectFilters();
  initReveal();
  initScrollSpy();
  initCardStack();
  initLightbox();
  initContactForm();
}
