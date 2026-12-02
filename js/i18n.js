// i18n.js: hai ngôn ngữ Tiếng Việt (vi) và English (en).
// - Chữ giao diện (nhãn nút, tiêu đề section, thông báo) nằm trong DICT bên dưới.
// - Nội dung cá nhân nằm trong data/profile.json (vi) và data/profile.en.json (en).
//   Bản en chỉ cần chứa chữ; ảnh, link lấy từ bản vi (xem mergeProfile).

export const LANGS = ['vi', 'en'];
const DEFAULT_LANG = 'vi';
const STORAGE_KEY = 'lang';

const DICT = {
  vi: {
    'meta.title': 'Giới thiệu bản thân · Phân tích SWOT',
    'meta.titleWithName': '{name} · Giới thiệu bản thân',
    'meta.description': 'Trang giới thiệu bản thân: phân tích SWOT (điểm mạnh, điểm yếu, cơ hội, thách thức), mục tiêu, dự án, thiết kế và thông tin liên hệ.',
    'meta.descriptionWithName': 'Trang giới thiệu bản thân của {name}: phân tích SWOT, mục tiêu, dự án và thiết kế.',

    'skip': 'Bỏ qua, tới nội dung chính',
    'nav.label': 'Điều hướng chính',
    'nav.about': 'Giới thiệu',
    'nav.swot': 'Chi tiết',
    'nav.goals': 'Mục tiêu',
    'nav.projects': 'Dự án',
    'nav.contact': 'Liên hệ',
    'theme.toLight': 'Chuyển sang giao diện sáng',
    'theme.toDark': 'Chuyển sang giao diện tối',
    'lang.label': 'Chọn ngôn ngữ',

    'hero.kicker': 'Số 01 · {date}',
    'hero.detail': 'Chi tiết',
    'hero.contact': 'Liên hệ',
    'loader.status': 'Đang lên khuôn…',

    'kicker.about': 'Về tôi',
    'kicker.swot': 'SWOT',
    'kicker.goals': 'Mục tiêu',
    'kicker.projects': 'Dự án',
    'kicker.contact': 'Liên hệ',

    'about.title': 'Về tôi',
    'about.photos': 'Ảnh về tôi',
    'about.mission': 'Sứ mệnh',
    'about.hobbies': 'Sở thích',

    'swot.title': 'Phân tích SWOT',
    'swot.lead': 'Chọn từng mục để xem chi tiết.',
    'swot.tabs': 'Các mục SWOT',
    'swot.strengths': 'Điểm mạnh',
    'swot.weaknesses': 'Điểm yếu',
    'swot.opportunities': 'Cơ hội',
    'swot.threats': 'Thách thức',
    'swot.improve': 'Tôi đang làm gì để cải thiện',
    'swot.sourceHint': 'Bấm để đọc nguồn',
    'swot.sourceLabel': '{text} (mở nguồn trong tab mới)',

    'goals.title': 'Mục tiêu',
    'goals.short': 'Ngắn hạn',
    'goals.shortNote': '6 đến 12 tháng',
    'goals.long': 'Dài hạn',
    'goals.longNote': 'khoảng 5 năm',
    'goals.step': 'Mốc {n}',

    'projects.title': 'Dự án & thành tích',
    'projects.tags': 'Thẻ',
    'projects.view': 'Xem dự án',
    'projects.viewNamed': 'Xem dự án {name} (mở tab mới)',
    'projects.viewPlain': 'Xem dự án (mở tab mới)',
    'projects.openNamed': 'Mở {name} (tab mới)',
    'projects.carousel': 'băng chuyền',
    'projects.slide': 'dự án',
    'projects.kicker': 'Dự án',
    'projects.counter': 'Dự án {i}/{n}',
    'projects.status': 'Dự án {i}/{n}: {name}',
    'projects.goto': 'Tới dự án {i}: {name}',
    'projects.prev': 'Dự án trước',
    'projects.next': 'Dự án sau',
    'projects.photos': 'Ảnh trong dự án',
    'projects.photo': 'Ảnh {i}/{n}',
    'projects.like': 'Thích',
    'projects.comment': 'Bình luận: nhắn cho tôi ở phần Liên hệ',
    'projects.share': 'Chia sẻ dự án này',
    'projects.save': 'Lưu',
    'projects.copied': 'Đã sao chép link',
    'projects.copyFail': 'Không sao chép được, bạn chép link trên thanh địa chỉ nhé',


    'contact.title': 'Cùng trò chuyện nhé',
    'contact.name': 'Họ và tên',
    'contact.email': 'Email',
    'contact.message': 'Lời nhắn',
    'contact.send': 'Gửi lời nhắn',
    'contact.sent': 'Đã gửi ✓',
    'contact.sending': 'Đang gửi…',
    'contact.thanks': 'Cảm ơn bạn nhé! Tôi nhận được lời nhắn rồi.',
    'contact.badEmail': 'Email chưa đúng định dạng.',
    'contact.missing': 'Vui lòng điền đủ họ tên, email và lời nhắn.',
    'contact.failed': 'Chưa gửi được. {detail}',
    'contact.failedHint': 'Bạn thử lại sau hoặc gửi email trực tiếp nhé.',
    'contact.offline': 'Không kết nối được. Kiểm tra mạng hoặc gửi email trực tiếp nhé.',

    'media.zoom': 'Phóng to ảnh',
    'media.zoomNamed': 'Phóng to ảnh: {caption}',
    'media.set': 'Xem bộ {n} ảnh',
    'media.setNamed': 'Xem bộ {n} ảnh: {caption}',
    'media.count': '{n} ảnh',
    'media.play': 'Xem video',
    'media.playNamed': 'Xem video: {caption}',
    'lightbox.label': 'Xem ảnh lớn',
    'lightbox.close': 'Đóng',
    'lightbox.prev': 'Ảnh trước',
    'lightbox.next': 'Ảnh sau',

    'footer.made': 'Làm bằng HTML, CSS và JavaScript',
    'footer.github': 'GitHub (mở tab mới)',
    'footer.music': 'Nhạc nền: “Sad Girl”, Lana Del Rey (album Ultraviolence, 2014). Bản quyền bài hát thuộc về tác giả và hãng đĩa.',
    'footer.purpose': 'Trang web này chỉ phục vụ mục đích bài tập môn học, không dùng cho mục đích thương mại.',
    'music.play': 'Bật nhạc nền: Sad Girl, Lana Del Rey',
    'music.pause': 'Tắt nhạc nền',

    'empty.title': 'Trang chưa có nội dung.',
    'empty.fill1': 'Hãy điền thông tin vào ',
    'empty.fill2': ' và đặt ảnh vào thư mục ',
    'error.title': 'Không tải được dữ liệu trang.',
    'error.file1': 'Bạn đang mở file trực tiếp (file://), trình duyệt chặn đọc file JSON theo cách này.',
    'error.file2': 'Hãy mở terminal trong thư mục dự án, chạy ',
    'error.file3': ' rồi vào ',
    'error.notFound': 'Không tìm thấy {file} (mã lỗi {status}).',
    'error.badJson': 'File {file} sai cú pháp JSON. Hãy kiểm tra dấu phẩy, dấu ngoặc kép và dấu ngoặc nhọn.',
    'noscript': 'Trang này cần JavaScript để hiển thị nội dung. Hãy bật JavaScript trong trình duyệt.',
  },

  en: {
    'meta.title': 'About me · SWOT',
    'meta.titleWithName': '{name} · About me',
    'meta.description': 'About me: my strengths, weaknesses, opportunities and threats, my goals, and the things I have made.',
    'meta.descriptionWithName': "Hi, I'm {name}. My SWOT, my goals, and the things I've made.",

    'skip': 'Skip to main content',
    'nav.label': 'Main navigation',
    'nav.about': 'About',
    'nav.swot': 'Details',
    'nav.goals': 'Goals',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'theme.toLight': 'Switch to light theme',
    'theme.toDark': 'Switch to dark theme',
    'lang.label': 'Choose language',

    'hero.kicker': 'No. 01 · {date}',
    'hero.detail': 'Details',
    'hero.contact': 'Contact',
    'loader.status': 'Going to press…',

    'kicker.about': 'About',
    'kicker.swot': 'SWOT',
    'kicker.goals': 'Goals',
    'kicker.projects': 'Projects',
    'kicker.contact': 'Contact',

    'about.title': 'About me',
    'about.photos': 'Photos of me',
    'about.mission': 'Mission',
    'about.hobbies': 'Hobbies',

    'swot.title': 'My SWOT',
    'swot.lead': 'Click a tab to see more.',
    'swot.tabs': 'SWOT categories',
    'swot.strengths': 'Strengths',
    'swot.weaknesses': 'Weaknesses',
    'swot.opportunities': 'Opportunities',
    'swot.threats': 'Threats',
    'swot.improve': "What I'm doing about it",
    'swot.sourceHint': 'Click to read the source',
    'swot.sourceLabel': '{text} (opens the source in a new tab)',

    'goals.title': 'Where I want to go',
    'goals.short': 'Soon',
    'goals.shortNote': 'the next 6 to 12 months',
    'goals.long': 'Later',
    'goals.longNote': 'in about 5 years',
    'goals.step': 'Step {n}',

    'projects.title': "Things I've done",
    'projects.tags': 'Tags',
    'projects.view': 'View project',
    'projects.viewNamed': 'View project {name} (opens in a new tab)',
    'projects.viewPlain': 'View project (opens in a new tab)',
    'projects.openNamed': 'Open {name} (new tab)',
    'projects.carousel': 'carousel',
    'projects.slide': 'project',
    'projects.kicker': 'Project',
    'projects.counter': 'Project {i} of {n}',
    'projects.status': 'Project {i} of {n}: {name}',
    'projects.goto': 'Go to project {i}: {name}',
    'projects.prev': 'Previous project',
    'projects.next': 'Next project',
    'projects.photos': 'Photos in this project',
    'projects.photo': 'Photo {i} of {n}',
    'projects.like': 'Like',
    'projects.comment': 'Comment: send me a message in the Contact section',
    'projects.share': 'Share this project',
    'projects.save': 'Save',
    'projects.copied': 'Link copied',
    'projects.copyFail': "Couldn't copy. Please copy the link from the address bar",


    'contact.title': 'Say hi',
    'contact.name': 'Full name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sent': 'Sent ✓',
    'contact.sending': 'Sending…',
    'contact.thanks': 'Thanks! Got your message.',
    'contact.badEmail': "That email doesn't look quite right.",
    'contact.missing': 'Please add your name, email and a message.',
    'contact.failed': "That didn't go through. {detail}",
    'contact.failedHint': 'Try again in a bit, or just email me.',
    'contact.offline': "Can't connect right now. Check your internet, or just email me.",

    'media.zoom': 'See this photo bigger',
    'media.zoomNamed': 'See bigger: {caption}',
    'media.set': 'View {n} photos',
    'media.setNamed': 'View {n} photos: {caption}',
    'media.count': '{n} photos',
    'media.play': 'Watch the video',
    'media.playNamed': 'Watch the video: {caption}',
    'lightbox.label': 'Image viewer',
    'lightbox.close': 'Close',
    'lightbox.prev': 'Previous image',
    'lightbox.next': 'Next image',

    'footer.made': 'Made with HTML, CSS and JavaScript',
    'footer.github': 'GitHub (opens in a new tab)',
    'footer.music': 'Background music: “Sad Girl” by Lana Del Rey (from Ultraviolence, 2014). All rights belong to the songwriters and the record label.',
    'footer.purpose': 'This site was made for a class assignment only. It is not used for any commercial purpose.',
    'music.play': 'Play background music: Sad Girl by Lana Del Rey',
    'music.pause': 'Pause background music',

    'empty.title': "There's nothing here yet.",
    'empty.fill1': 'Fill in your details in ',
    'empty.fill2': ' and put your images in the ',
    'error.title': "Couldn't load the page data.",
    'error.file1': 'You opened the file directly (file://), and the browser blocks reading JSON this way.',
    'error.file2': 'Open a terminal in the project folder, run ',
    'error.file3': ' and then visit ',
    'error.notFound': "Couldn't find {file} (error {status}).",
    'error.badJson': '{file} has invalid JSON. Check the commas, quotes and braces.',
    'noscript': 'This page needs JavaScript to show its content. Please enable JavaScript in your browser.',
  },
};

let current = DEFAULT_LANG;

/** Ngôn ngữ ban đầu: ?lang= trên URL, rồi lựa chọn đã lưu, rồi mặc định tiếng Việt. */
export function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* localStorage bị chặn */ }
  return DEFAULT_LANG;
}

export function setLang(lang) {
  current = LANGS.includes(lang) ? lang : DEFAULT_LANG;
  document.documentElement.lang = current;
}

export const getLang = () => current;

/** Lấy chữ theo khóa, thay {biến}. Khóa thiếu ở en thì dùng vi. */
export function t(key, vars = {}) {
  const s = DICT[current]?.[key] ?? DICT[DEFAULT_LANG][key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/**
 * Gán chữ cho phần tử tĩnh trong index.html:
 * data-i18n (chữ), data-i18n-aria (aria-label), data-i18n-kicker (nhãn "01 — Về tôi" của section).
 */
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  root.querySelectorAll('[data-i18n-kicker]').forEach((el) => { el.dataset.kicker = t(el.dataset.i18nKicker); });
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
}

/**
 * Ghép bản dịch lên bản gốc: chuỗi dịch có chữ thì dùng, trống thì giữ bản gốc;
 * mảng ghép theo thứ tự phần tử; đối tượng ghép từng khóa.
 * Nhờ vậy profile.en.json chỉ cần chứa chữ, ảnh và link lấy từ profile.json.
 */
export function mergeProfile(base, over) {
  if (over == null) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    const n = Math.max(base.length, over.length);
    return Array.from({ length: n }, (_, i) => mergeProfile(base[i], over[i]));
  }
  if (base && typeof base === 'object' && !Array.isArray(base) && typeof over === 'object' && !Array.isArray(over)) {
    const out = { ...base };
    for (const [k, v] of Object.entries(over)) out[k] = mergeProfile(base[k], v);
    return out;
  }
  if (typeof over === 'string' && over.trim() === '') return base;
  return over;
}

/**
 * Section đang đọc: section cuối cùng có mép trên đã qua 1/3 màn hình.
 * Lưu id và khoảng cách tới mép trên của nó, vì chữ hai thứ tiếng dài ngắn khác nhau
 * nên nhớ số pixel tuyệt đối sẽ bị lệch.
 */
function readingAnchor() {
  const line = window.innerHeight / 3;
  let anchor = null;
  document.querySelectorAll('main > section:not([hidden])').forEach((s) => {
    if (s.getBoundingClientRect().top <= line) anchor = s;
  });
  return anchor ? { id: anchor.id, offset: anchor.getBoundingClientRect().top } : { y: window.scrollY };
}

/** Đổi ngôn ngữ: lưu lựa chọn, nhớ chỗ đang đọc, tải lại trang với ?lang=. */
export function switchLang(lang) {
  if (!LANGS.includes(lang) || lang === current) return;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* bỏ qua */ }
  try {
    sessionStorage.setItem('lang-switch', JSON.stringify(readingAnchor()));
  } catch { /* bỏ qua */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  location.replace(url);
}

/** Đưa trang về chỗ đang đọc trước khi đổi ngôn ngữ. */
export function restoreReading(saved) {
  if (!saved) return;
  const el = saved.id && document.getElementById(saved.id);
  const top = el
    ? el.getBoundingClientRect().top + window.scrollY - saved.offset
    : saved.y;
  if (Number.isFinite(top) && top > 0) window.scrollTo({ top, behavior: 'instant' });
}

/** Vừa đổi ngôn ngữ: trả về chỗ đang đọc (và xóa dấu), để bỏ qua hiệu ứng mở đầu. */
export function takeLangSwitch() {
  try {
    const raw = sessionStorage.getItem('lang-switch');
    sessionStorage.removeItem('lang-switch');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
