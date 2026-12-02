// main.js: điểm vào. Chọn ngôn ngữ, tải dữ liệu, dựng nội dung, rồi gắn tương tác.
import { render, renderLoadError } from './render.js';
import { initTheme, initInteractions } from './interactions.js';
import { detectLang, setLang, getLang, applyStatic, mergeProfile, takeLangSwitch, restoreReading, t } from './i18n.js';

// Ngôn ngữ phải có trước mọi thứ khác: nhãn nút sáng/tối cũng cần dịch.
setLang(detectLang());
applyStatic();
initTheme();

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
    render(await loadProfile());
  } catch (err) {
    console.warn(err);
    renderLoadError(err.message, location.protocol === 'file:');
  }
  initInteractions({ quiet: Boolean(switched) });
  restoreReading(switched);
}

start();
