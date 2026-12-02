// main.js: điểm vào. Chọn ngôn ngữ, tải dữ liệu, dựng nội dung, rồi gắn tương tác.
import { render, renderLoadError } from './render.js';
import { initTheme, initInteractions } from './interactions.js';
import { detectLang, setLang, getLang, applyStatic, mergeProfile, takeLangSwitch, restoreReading, t } from './i18n.js';
import { initLoader } from './loader.js';
import { initStickers } from './stickers.js';
import { initMusic } from './music.js';

// Ngôn ngữ phải có trước mọi thứ khác: nhãn nút sáng/tối cũng cần dịch.
setLang(detectLang());
applyStatic();
initTheme();
// Màn mở đầu (nếu phiên này chưa xem): bộ đếm chờ thêm việc tải dữ liệu
const loader = initLoader(['data']);
// Nhạc nền: chuẩn bị sẵn, phát khi màn mở đầu đủ 100%
const music = initMusic();

const file = 'data/profile.json';
// Bản dịch: chỉ chứa chữ, ghép lên bản tiếng Việt.
const translationFile = 'data/profile.en.json';

async function loadJson(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(t('error.notFound', { file: path, status: res.status }));
  try {
    return await res.json();
  } catch {
    throw new Error(t('error.badJson', { file: path }));
  }
}

async function loadProfile() {
  const base = await loadJson(file);
  if (getLang() === 'vi') return base;
  try {
    return mergeProfile(base, await loadJson(translationFile));
  } catch (err) {
    // Bản dịch lỗi: vẫn hiện trang bằng tiếng Việt thay vì trang trắng
    console.warn(err);
    return base;
  }
}

async function start() {
  // Vừa đổi ngôn ngữ: không chạy lại hiệu ứng mở đầu, quay về đúng chỗ đang đọc
  const switched = takeLangSwitch();
  try {
    const profile = await loadProfile();
    loader.setName(profile?.ten);
    render(profile);
    // Sau render: cần các khung (khung ảnh, bài đăng...) đã có trên trang. Lỗi trang trí không được làm hỏng trang.
    try { initStickers(); } catch (err) { console.warn(err); }
  } catch (err) {
    console.warn(err);
    renderLoadError(err.message, location.protocol === 'file:');
  }
  loader.done('data');
  // Hiệu ứng hero (tên bay vào, câu định vị) chạy khi rèm bắt đầu vén, không chạy ngầm sau rèm
  await loader.revealed;
  music.start();
  initInteractions({ quiet: Boolean(switched) });
  restoreReading(switched);
}

start();
