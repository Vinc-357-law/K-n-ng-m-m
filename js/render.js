// render.js: dựng nội dung trang từ dữ liệu profile.json.
// Mọi chữ đưa vào DOM qua textContent nên không chạy được mã lạ trong JSON.
// Trường trống ("", [""], {} toàn trống) thì ẩn phần tương ứng.
// Chữ giao diện lấy qua t() trong i18n.js để có cả tiếng Việt và tiếng Anh.
import { t, getLang } from './i18n.js';

/* ---------- Tiện ích ---------- */

/** Giá trị được coi là trống: null, chuỗi rỗng, mảng/đối tượng chỉ chứa giá trị trống. */
export function isBlank(v) {
  if (v == null) return true;
  if (typeof v === 'string') return v.trim() === '';
  if (Array.isArray(v)) return v.every(isBlank);
  if (typeof v === 'object') return Object.values(v).every(isBlank);
  return false;
}

/** Chuỗi đã cắt khoảng trắng, hoặc "" nếu không phải chuỗi. */
const str = (v) => (typeof v === 'string' ? v.trim() : '');

/** Mảng đã bỏ phần tử trống. */
const list = (v) => (Array.isArray(v) ? v.filter((x) => !isBlank(x)) : []);

/** Chỉ cho phép link http(s), mailto hoặc đường dẫn tương đối. Chặn javascript:, data:… */
function safeUrl(v, { allowMailto = false } = {}) {
  const s = str(v);
  if (!s) return '';
  try {
    const u = new URL(s, document.baseURI);
    const ok = ['http:', 'https:'].concat(allowMailto ? ['mailto:'] : []);
    return ok.includes(u.protocol) ? s : '';
  } catch {
    return '';
  }
}

/** Tạo phần tử: el('p', { class: 'x', text: 'Chào' }, child1, child2) */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'text') node.textContent = v;
    else if (k === 'class') node.className = v;
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

const $ = (sel) => document.querySelector(sel);

/** Ẩn cả section và mục menu trỏ tới nó. */
function hideSection(id) {
  const sec = document.getElementById(id);
  if (sec) sec.hidden = true;
  const link = document.querySelector(`.nav__list a[href="#${id}"]`);
  if (link) link.parentElement.hidden = true;
}

/**
 * Nút ảnh bấm để phóng to. group: nhóm ảnh trong lightbox.
 * set (tùy chọn): bộ ảnh [{ src, caption, video? }] riêng của nút này, lightbox sẽ lật trong bộ đó.
 * video (tùy chọn): đường dẫn video; khi đó src là ảnh bìa, bấm vào thì lightbox phát video.
 * fit: hiện trọn ảnh (không cắt) trong khung cố định, phần trống lấp bằng chính ảnh đó làm mờ.
 * Dùng cho thẻ SWOT và thẻ dự án, nơi ảnh dọc/ngang lẫn lộn và cần thấy toàn bộ sản phẩm.
 */
function mediaButton(src, caption, group, set = null, video = '', fit = false) {
  const url = safeUrl(src);
  if (!url) return null;
  const videoUrl = safeUrl(video);
  const hasSet = Array.isArray(set) && set.length > 1;
  const label = hasSet
    ? (caption ? t('media.setNamed', { n: set.length, caption }) : t('media.set', { n: set.length }))
    : videoUrl
      ? (caption ? t('media.playNamed', { caption }) : t('media.play'))
      : (caption ? t('media.zoomNamed', { caption }) : t('media.zoom'));
  const btn = el(
    'button',
    {
      type: 'button',
      class: `media-btn${videoUrl ? ' media-btn--video' : ''}${fit ? ' media-btn--fit' : ''}`,
      'aria-label': label,
      dataset: {
        lightbox: group, src: url, caption: caption || '',
        ...(videoUrl ? { video: videoUrl } : {}),
        ...(hasSet ? { set: JSON.stringify(set) } : {}),
      },
    },
    el('img', { src: url, alt: caption || '', loading: 'lazy', decoding: 'async' }),
    // Cùng file ảnh nên trình duyệt không tải thêm; chỉ để trang trí nền
    fit && el('img', { class: 'media-btn__bg', src: url, alt: '', 'aria-hidden': 'true', loading: 'lazy', decoding: 'async' }),
    videoUrl && el('span', { class: 'media-btn__play', 'aria-hidden': 'true' }),
    hasSet && el('span', { class: 'media-btn__count', 'aria-hidden': 'true', text: t('media.count', { n: set.length }) }),
  );
  // Gõ sai tên file ảnh: bỏ khung ảnh thay vì hiện ảnh vỡ
  btn.querySelector('img').addEventListener('error', () => {
    const frame = btn.closest('.kunst__item');
    if (frame) {
      const box = frame.closest('.kunst');
      frame.remove();
      indexKunst(box);
      return;
    }
    const fig = btn.closest('#design-gallery > li');
    if (fig) fig.remove(); else btn.remove();
  }, { once: true });
  return btn;
}

/** Đánh lại chỉ số --i cho khung ảnh "Về tôi" (khi dựng hoặc khi bỏ một ảnh lỗi). Vị trí từng khung nằm trong CSS theo --i. */
function indexKunst(box) {
  const items = [...box.querySelectorAll('.kunst__item')];
  items.forEach((li, i) => li.style.setProperty('--i', i));
  if (!items.length) {
    box.hidden = true;
    box.closest('.about-layout')?.classList.remove('has-photos');
  }
}

const KUNST_MAX = 3; // bố cục có chỗ cho 3 khung

/** Ảnh trong JSON: nhận cả chuỗi đường dẫn lẫn { anh, mo_ta, video? }. Có video thì anh là ảnh bìa. */
function photo(x, fallbackCaption = '') {
  const o = typeof x === 'string' ? { anh: x } : (x || {});
  const video = safeUrl(o.video);
  return { src: safeUrl(o.anh), caption: str(o.mo_ta) || fallbackCaption, ...(video ? { video } : {}) };
}

/** Đoạn văn nhiều dòng: tách theo dòng trống thành nhiều <p>. */
function paragraphs(text) {
  return str(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => el('p', { text: p }));
}

/* ---------- Từng phần ---------- */

function renderHero(d) {
  const ten = str(d.ten);
  const nganh = str(d.nganh);
  const dinhVi = str(d.cau_dinh_vi);

  const name = $('#hero-name');
  name.textContent = ten;
  if (!ten) {
    name.hidden = true;
    $('.hero__welcome').hidden = true;
  }

  // Dòng mở đầu kiểu số báo: "Số 01 · Tháng 12/2026" / "No. 01 · December 2026" (CSS viết hoa)
  const now = new Date();
  const date = getLang() === 'en'
    ? now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    : `Tháng ${now.getMonth() + 1}/${now.getFullYear()}`;
  $('#hero-kicker').textContent = t('hero.kicker', { date });

  const major = $('#hero-major');
  major.textContent = nganh;
  major.hidden = !nganh;

  const tagline = $('#hero-tagline');
  tagline.dataset.text = dinhVi;
  tagline.hidden = !dinhVi;

  if (ten) {
    document.title = t('meta.titleWithName', { name: ten });
    const desc = dinhVi || t('meta.descriptionWithName', { name: ten });
    document.querySelector('meta[name="description"]').setAttribute('content', desc);
  }
}

function renderMarquee(d) {
  const words = list(d.swot?.strengths).map((s) => str(s.y)).filter(Boolean);
  if (!words.length) return;
  // Lặp đủ dài để phủ màn hình rộng, rồi nhân đôi để chạy vòng liền mạch.
  const base = [];
  while (base.length < 8) base.push(...words);
  const group = (hidden) =>
    el('div', { class: 'marquee__group', 'aria-hidden': hidden ? 'true' : null },
      base.map((w) => el('span', { class: 'marquee__item', text: w })));
  $('#marquee-track').append(group(false), group(true));
  $('#marquee').hidden = false;
}

function renderAbout(d) {
  const ps = paragraphs(d.gioi_thieu);
  const suMenh = str(d.su_menh);
  const soThich = list(d.so_thich).map(str);
  const photos = list(d.anh_ve_toi).map((x) => photo(x)).filter((p) => p.src);
  if (!ps.length && !suMenh && !soThich.length && !photos.length) return hideSection('gioi-thieu');

  // Ảnh bên trái trong khung KUNST, chữ bên phải. Chú thích viết lên lề giấy dưới khung,
  // chỉ để nhìn: trình đọc màn hình đã đọc mô tả qua nút ảnh.
  if (photos.length) {
    const box = $('#about-photos');
    box.querySelector('.kunst__list').append(...photos.slice(0, KUNST_MAX).map((p) =>
      el('li', { class: 'kunst__item' },
        mediaButton(p.src, p.caption, 've-toi'),
        p.caption && el('p', { class: 'kunst__caption', 'aria-hidden': 'true', text: p.caption }),
      )));
    $('#gioi-thieu .vinyl__name').textContent = str(d.ten);
    indexKunst(box);
    box.hidden = false;
    $('.about-layout').classList.add('has-photos');
  }

  // append() gốc in false/'' thành chữ, nên lọc bỏ phần không có dữ liệu
  $('#about-body').append(...[
    ...ps,
    suMenh && el('blockquote', { class: 'mission' },
      el('span', { class: 'mission__label', text: t('about.mission') }),
      el('p', { text: suMenh })),
    soThich.length > 0 && el('div', { class: 'hobbies' },
      el('span', { class: 'hobbies__label', text: t('about.hobbies') }),
      el('ul', { class: 'tags' }, soThich.map((h) => el('li', { class: 'tag tag--lg', text: h })))),
  ].filter(Boolean));
}

// Bản tiếng Việt có dòng phụ tiếng Anh (Strengths…); bản tiếng Anh chỉ một dòng.
const SWOT_META = [
  { key: 'strengths', letter: 'S', en: 'Strengths' },
  { key: 'weaknesses', letter: 'W', en: 'Weaknesses' },
  { key: 'opportunities', letter: 'O', en: 'Opportunities' },
  { key: 'threats', letter: 'T', en: 'Threats' },
];

function swotStrength(item) {
  const y = str(item.y);
  const bc = str(item.bang_chung);
  return el('article', { class: 'card' },
    mediaButton(item.anh, y || bc, 'swot', null, item.video, true),
    el('div', { class: 'card__body' },
      y && el('h3', { text: y }),
      bc && el('p', { text: bc }), // ảnh đi kèm đã là minh chứng, không cần nhãn riêng
    ),
  );
}

function swotWeakness(item) {
  const y = str(item.y);
  const fix = str(item.cach_cai_thien);
  return el('article', { class: 'card' },
    mediaButton(item.anh, fix || y, 'swot', null, '', true), // ảnh tùy chọn: minh chứng cho việc đang cải thiện
    el('div', { class: 'card__body' },
      y && el('h3', { text: y }),
      fix && el('span', { class: 'swot-item__label', text: t('swot.improve') }),
      fix && el('p', { text: fix }),
    ),
  );
}

/**
 * Một ý trong Cơ hội / Thách thức. Nhận chuỗi, hoặc { y, link }:
 * có link thì cả ô bấm được, mở trang nguồn trong tab mới (không hiện tên nguồn).
 */
function swotPoint(item) {
  const text = typeof item === 'string' ? str(item) : str(item?.y);
  const link = typeof item === 'object' ? safeUrl(item?.link) : '';
  if (!link) return el('li', {}, el('span', { text }));
  return el('li', { class: 'has-link' },
    el('a', {
      class: 'swot-link',
      href: link,
      target: '_blank',
      rel: 'noopener noreferrer',
      title: t('swot.sourceHint'),
      'aria-label': t('swot.sourceLabel', { text }),
    },
    el('span', { class: 'swot-link__text', text }),
    el('span', { class: 'swot-link__arrow', 'aria-hidden': 'true', text: '↗' })));
}

function renderSwot(d) {
  const swot = d.swot || {};
  const tabs = $('#swot-tabs');
  const panels = $('#swot-panels');
  let first = true;

  for (const m of SWOT_META) {
    const items = list(swot[m.key]);
    if (!items.length) continue;

    const tabId = `tab-${m.key}`;
    const panelId = `panel-${m.key}`;

    tabs.append(el('button', {
      type: 'button',
      role: 'tab',
      class: 'swot__tab',
      id: tabId,
      'aria-selected': first ? 'true' : 'false',
      'aria-controls': panelId,
      tabindex: first ? '0' : '-1',
    },
    el('span', { class: 'swot__letter', 'aria-hidden': 'true', text: m.letter }),
    el('span', { class: 'swot__label' },
      el('strong', { text: t(`swot.${m.key}`) }),
      getLang() !== 'en' && el('small', { text: m.en })),
    ));

    let body;
    if (m.key === 'strengths') body = el('div', { class: 'swot__grid' }, items.map(swotStrength));
    else if (m.key === 'weaknesses') body = el('div', { class: 'swot__grid' }, items.map(swotWeakness));
    else body = el('ul', { class: 'swot-list' }, items.map(swotPoint));

    panels.append(el('div', {
      role: 'tabpanel',
      class: 'swot__panel',
      id: panelId,
      'aria-labelledby': tabId,
      tabindex: '0',
      hidden: !first,
    }, body));

    first = false;
  }

  if (first) hideSection('swot'); // không có mục nào
}

function renderGoals(d) {
  const cols = [
    { title: t('goals.short'), note: t('goals.shortNote'), items: list(d.muc_tieu?.ngan_han) },
    { title: t('goals.long'), note: t('goals.longNote'), items: list(d.muc_tieu?.dai_han) },
  ].filter((c) => c.items.length);

  if (!cols.length) return hideSection('muc-tieu');

  $('#goals').append(...cols.map((c) =>
    el('div', { class: 'goals__col' },
      el('h3', { class: 'reveal' }, c.title, ' ', el('small', { text: c.note })),
      el('ol', { class: 'timeline' },
        c.items.map((goal, i) => el('li', { class: 'reveal', style: `--delay:${Math.min(i, 4) * 0.08}s` },
          el('span', { class: 'timeline__step', text: t('goals.step', { n: i + 1 }) }),
          el('p', { class: 'timeline__text', text: str(goal) }),
        )),
      ),
    ),
  ));
}

/** Biểu tượng nét mảnh kiểu Instagram (SVG 24×24, màu theo chữ). Khác bộ ICONS tô đặc của phần Liên hệ. */
const IG_ICONS = {
  heart: 'M12 20.3s-7.6-4.6-9.4-9.3C1.3 7.6 3.5 4.3 7 4.3c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.5 0 5.7 3.3 4.4 6.7-1.8 4.7-9.4 9.3-9.4 9.3z',
  comment: 'M20.7 16.4a9 9 0 1 0-3.3 3.3L21.5 21z',
  send: 'M21.5 2.5 2.5 9.3l7.3 3.4 3.4 7.3zM21.5 2.5 9.8 12.7',
  bookmark: 'M19 21l-7-5.6L5 21V3h14z',
  prev: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
};
function igIcon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', IG_ICONS[name]);
  svg.append(path);
  return svg;
}

/** Số hai chữ số: 1 → "01". */
const pad2 = (n) => String(n).padStart(2, '0');

/**
 * Dự án dạng bài đăng Instagram: khung bài (avatar, ảnh, hàng biểu tượng) bên trái,
 * ô nội dung trắng bên phải, mũi tên hai bên để chuyển dự án.
 * Mỗi dự án là một .ig__slide (ảnh) và một .ig__panel (chữ) cùng chỉ số; interactions.js bật/tắt và tạo hiệu ứng.
 */
function renderProjects(d) {
  const projects = list(d.du_an);
  if (!projects.length) return hideSection('du-an');

  const root = $('#project-ig');
  const n = projects.length;
  const owner = str(d.ten);
  const avatarSrc = list(d.anh_ve_toi).map((x) => photo(x).src).find(Boolean) || '';
  const avatar = () => el('span', { class: 'ig__avatar', 'aria-hidden': 'true' },
    avatarSrc
      ? el('img', { src: avatarSrc, alt: '', loading: 'lazy', decoding: 'async' })
      : el('span', { text: owner ? [...owner][0] : '✦' }));

  const slides = [];
  const panels = [];
  const steps = [];

  projects.forEach((p, i) => {
    const ten = str(p.ten);
    const tags = list(p.tags).map(str);
    // Link chính (link) và các link thêm (lien_ket: [{ ten, link }]) khi một bài gom nhiều sản phẩm
    const links = [
      { href: safeUrl(p.link), name: '' },
      ...list(p.lien_ket).map((x) => ({ href: safeUrl(x?.link), name: str(x?.ten) })),
    ].filter((x) => x.href);
    const label = t('projects.counter', { i: i + 1, n });
    const hidden = i > 0;

    // Ảnh bìa + bộ ảnh thêm (bo_anh). Bìa trống thì lấy ảnh đầu của bộ làm bìa.
    const set = [p.anh, ...list(p.bo_anh)].map((x, j) => photo(x, j === 0 ? ten : '')).filter((x) => x.src);
    const media = set.length
      ? set.map((ph, j) => {
        const btn = mediaButton(ph.src, ph.caption, 'du-an', set, ph.video, true);
        if (btn && set.length > 1) btn.dataset.start = String(j); // lightbox mở đúng ảnh đang xem
        return el('div', { class: 'ig__photo', hidden: j > 0 }, btn);
      })
      // Chưa có ảnh: bìa chữ kiểu tạp chí
      : [el('div', { class: 'ig__photo card__cover', 'aria-hidden': 'true' },
        el('span', { class: 'card__cover-mark', text: ten ? [...ten][0] : '✦' }),
        tags[0] && el('span', { class: 'card__cover-tag', text: tags[0] }))];

    slides.push(el('div', {
      class: 'ig__slide', role: 'group', 'aria-roledescription': t('projects.slide'), 'aria-label': ten ? `${label}: ${ten}` : label, hidden,
      // Khóa nhớ thích/lưu: ảnh bìa giống nhau ở cả hai ngôn ngữ, nên đổi VI/EN vẫn giữ trạng thái
      dataset: { key: set[0]?.src || `du-an-${i + 1}` },
    }, media));

    panels.push(el('div', { class: `ig__panel${hidden ? '' : ' is-active'}`, inert: hidden },
      el('p', { class: 'ig__kicker', text: `${t('projects.kicker')} ${pad2(i + 1)} / ${pad2(n)}` }),
      ten && el('h3', { class: 'ig__title', text: ten }),
      str(p.mo_ta) && el('p', { class: 'ig__desc', text: str(p.mo_ta) }),
      tags.length > 0 && el('ul', { class: 'ig__tags', 'aria-label': t('projects.tags') },
        // Hashtag kiểu Instagram: bỏ khoảng trắng, viết hoa đầu mỗi chữ cho dễ đọc ("Sự kiện" → #SựKiện)
        tags.map((tag) => el('li', { text: `#${tag.split(/\s+/).map((w) => w.charAt(0).toLocaleUpperCase() + w.slice(1)).join('')}` }))),
      links.length > 0 && el('div', { class: 'ig__links' }, links.map((l) => el('a', {
        class: 'card__link ig__link',
        href: l.href,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': l.name
          ? t('projects.openNamed', { name: l.name })
          : (ten ? t('projects.viewNamed', { name: ten }) : t('projects.viewPlain')),
      }, l.name || t('projects.view'), el('span', { class: 'card__link-arrow', 'aria-hidden': 'true', text: '↗' })))),
    ));

    steps.push(el('button', {
      type: 'button', class: 'ig__step', 'aria-current': hidden ? null : 'true',
      'aria-label': t('projects.goto', { i: i + 1, name: ten || label }),
    }));
  });

  const many = n > 1;
  const arrow = (dir) => many && el('button', {
    type: 'button', class: `ig__arrow ig__arrow--${dir}`, dataset: { ig: dir }, 'aria-label': t(`projects.${dir}`),
  }, igIcon(dir));

  root.setAttribute('role', 'region');
  root.setAttribute('aria-roledescription', t('projects.carousel'));
  root.setAttribute('aria-label', t('projects.title'));
  root.append(
    arrow('prev'),
    el('article', { class: 'ig__post' },
      el('header', { class: 'ig__head' },
        avatar(),
        el('span', { class: 'ig__user', text: owner || t('projects.title') }),
        el('span', { class: 'ig__more', 'aria-hidden': 'true', text: '•••' })),
      el('div', { class: 'ig__media' }, slides,
        // Trái tim lớn bung ra giữa ảnh khi thả tim (nhấp đúp hoặc bấm nút)
        el('span', { class: 'ig__burst', 'aria-hidden': 'true' }, igIcon('heart')),
        // Mũi tên nhỏ trong ảnh và số ảnh "1/4": lật ảnh trong cùng một bài, như Instagram.
        // JS ẩn/hiện theo số ảnh của bài đang xem.
        el('button', { type: 'button', class: 'ig__nav ig__nav--prev', dataset: { photoNav: 'prev' }, 'aria-label': t('lightbox.prev'), hidden: true }, igIcon('prev')),
        el('button', { type: 'button', class: 'ig__nav ig__nav--next', dataset: { photoNav: 'next' }, 'aria-label': t('lightbox.next'), hidden: true }, igIcon('next')),
        el('span', { class: 'ig__count', 'aria-hidden': 'true', hidden: true })),
      el('div', { class: 'ig__actions' },
        el('button', { type: 'button', class: 'ig__icon ig__like', 'aria-pressed': 'false', 'aria-label': t('projects.like') }, igIcon('heart')),
        el('button', { type: 'button', class: 'ig__icon ig__comment', 'aria-label': t('projects.comment') }, igIcon('comment')),
        el('button', { type: 'button', class: 'ig__icon ig__share', 'aria-label': t('projects.share') }, igIcon('send')),
        el('div', { class: 'ig__dots', 'aria-label': t('projects.photos') }),
        el('button', { type: 'button', class: 'ig__icon ig__save', 'aria-pressed': 'false', 'aria-label': t('projects.save') }, igIcon('bookmark'))),
      el('p', { class: 'ig__caption' }),
      // Thông báo nhỏ kiểu Instagram ("Đã sao chép link")
      el('p', { class: 'ig__toast', role: 'status', 'aria-live': 'polite' })),
    el('div', { class: 'ig__info' },
      el('div', { class: 'ig__panels' }, panels),
      many && el('div', { class: 'ig__foot' },
        el('div', { class: 'ig__steps', role: 'group', 'aria-label': t('projects.title') }, steps))),
    arrow('next'),
  );
  root.hidden = false;
}

function renderDesigns(d) {
  const items = list(d.thiet_ke).filter((x) => safeUrl(x.anh));
  if (!items.length) return hideSection('thiet-ke');

  $('#design-gallery').append(...items.map((x, i) => {
    const btn = mediaButton(x.anh, str(x.mo_ta), 'thiet-ke', null, x.video, true);
    const li = el('li', { class: 'reveal', style: `--delay:${(i % 4) * 0.07}s` },
      el('figure', {},
        btn,
        str(x.mo_ta) && el('figcaption', { text: str(x.mo_ta) }),
      ),
    );
    // Thiết kế nằm ngang (bìa vở, banner): chiếm 2 cột để không bé tí trong ô dọc
    const img = btn?.querySelector('img');
    const markWide = () => { if (img.naturalWidth > img.naturalHeight * 1.2) li.classList.add('is-wide'); };
    if (img) { if (img.complete && img.naturalWidth) markWide(); else img.addEventListener('load', markWide, { once: true }); }
    return li;
  }));
}

const ICONS = {
  email: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.2V17h16V7.2l-8 5.3-8-5.3ZM5.2 7 12 11.5 18.8 7H5.2Z',
  linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.8-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z',
  github: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
};

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

/** Nhận cả link đầy đủ lẫn tên người dùng. */
function profileUrl(v, base) {
  const s = str(v);
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return safeUrl(s);
  return base + encodeURIComponent(s.replace(/^@/, ''));
}

function renderContact(d) {
  const c = d.lien_he || {};
  const email = str(c.email);
  const links = [
    email && { kind: 'email', href: `mailto:${email}`, label: email },
    profileUrl(c.linkedin, 'https://www.linkedin.com/in/') && { kind: 'linkedin', href: profileUrl(c.linkedin, 'https://www.linkedin.com/in/'), label: 'LinkedIn' },
    profileUrl(c.github, 'https://github.com/') && { kind: 'github', href: profileUrl(c.github, 'https://github.com/'), label: 'GitHub' },
  ].filter(Boolean);

  const ul = $('#contact-links');
  if (links.length) {
    ul.append(...links.map((l) =>
      el('li', {},
        el('a', {
          href: l.href,
          ...(l.kind === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' }),
        }, icon(l.kind), el('span', { text: l.label })),
      ),
    ));
  } else {
    ul.hidden = true;
  }

  const endpoint = safeUrl(c.formspree_endpoint);
  const form = $('#contact-form');
  if (endpoint && endpoint.startsWith('https://')) {
    form.action = endpoint;
    form.hidden = false;
  }

  if (!links.length && form.hidden) hideSection('lien-he');
}

function renderFooter(d) {
  const ten = str(d.ten);
  // chan_trang (tùy chọn) thay cả phần sau "© năm"; trống thì dùng mặc định: tên · Làm bằng HTML…
  const custom = str(d.chan_trang);
  $('#footer-text').textContent = `© ${new Date().getFullYear()} · `
    + (custom || `${ten ? `${ten} · ` : ''}${t('footer.made')}`);

  // Biểu tượng GitHub ở chân trang, lấy từ lien_he.github
  const github = profileUrl(d.lien_he?.github, 'https://github.com/');
  if (github) {
    const ul = $('#footer-links');
    ul.append(el('li', {},
      el('a', {
        href: github,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': t('footer.github'),
      }, icon('github'), el('span', { text: 'GitHub' })),
    ));
    ul.hidden = false;
  }
}

/** Đánh số 01, 02… cho các section đang hiện. */
function numberSections() {
  let n = 0;
  document.querySelectorAll('main > .section').forEach((sec) => {
    const idx = sec.querySelector('.section__index');
    if (!idx || sec.hidden) return;
    n += 1;
    // Nhãn kiểu tạp chí: "01 — Về tôi" (CSS viết hoa)
    const kicker = sec.dataset.kicker;
    idx.textContent = String(n).padStart(2, '0') + (kicker ? ` — ${kicker}` : '');
  });
}

/** Nút "Chi tiết" trỏ tới section đầu tiên đang hiện; nút ở hero trỏ tới section đã ẩn thì ẩn theo. */
function syncHeroButtons() {
  const firstSection = document.querySelector('main > .section:not([hidden])');
  const detail = $('#btn-detail');
  if (firstSection) detail.href = `#${firstSection.id}`;
  else detail.hidden = true;

  if (document.getElementById('lien-he')?.hidden) $('#btn-contact').hidden = true;
  const actions = $('#hero-actions');
  actions.hidden = [...actions.children].every((c) => c.hidden);
}

/** Hồ sơ trống hoàn toàn: hiện hướng dẫn thay vì trang trắng. */
function renderEmptyNotice() {
  const box = $('#hero-notice');
  box.replaceChildren(
    el('p', {}, el('strong', { text: t('empty.title') })),
    el('p', {}, t('empty.fill1'), el('code', { text: 'data/profile.json' }),
      t('empty.fill2'), el('code', { text: 'assets/' }), '.'),
  );
  box.hidden = false;
}

/* ---------- Điểm vào ---------- */

export function render(data) {
  const d = data && typeof data === 'object' ? data : {};

  renderHero(d);
  renderMarquee(d);
  renderAbout(d);
  renderSwot(d);
  renderGoals(d);
  renderProjects(d);
  renderDesigns(d);
  renderContact(d);
  renderFooter(d);

  if (isBlank(d)) renderEmptyNotice();

  numberSections();
  syncHeroButtons();
}

/** Thông báo lỗi tải dữ liệu, hiện ở hero. */
export function renderLoadError(message, isFileProtocol) {
  ['gioi-thieu', 'swot', 'muc-tieu', 'du-an', 'thiet-ke', 'lien-he'].forEach(hideSection);
  $('.hero__welcome').hidden = true;
  $('#hero-name').hidden = true;
  $('#hero-actions').hidden = true;

  const box = $('#hero-notice');
  const parts = [el('p', {}, el('strong', { text: t('error.title') }))];
  if (isFileProtocol) {
    parts.push(
      el('p', { text: t('error.file1') }),
      el('p', {}, t('error.file2'), el('code', { text: 'python -m http.server' }),
        t('error.file3'), el('code', { text: 'http://localhost:8000' }), '.'),
    );
  } else {
    parts.push(el('p', { text: message }));
  }
  box.replaceChildren(...parts);
  box.hidden = false;
  $('#footer-text').textContent = `© ${new Date().getFullYear()}`;
}
