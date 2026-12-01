// main.js: điểm vào. Chọn ngôn ngữ, tải dữ liệu, dựng nội dung, rồi gắn tương tác.
import { render, renderLoadError } from './render.js';
import { initTheme, initInteractions } from './interactions.js';
import { detectLang, setLang, getLang, applyStatic, mergeProfile, takeLangSwitch, restoreReading, t } from './i18n.js';

// Ngôn ngữ phải có trước mọi thứ khác: nhãn nút sáng/tối cũng cần dịch.
setLang(detectLang());
applyStatic();
initTheme();

// ?data=mau để xem bản mẫu (data/profile.mau.json)
const isDemo = new URLSearchParams(location.search).get('data') === 'mau';
const file = isDemo ? 'data/profile.mau.json' : 'data/profile.json';
// Bản dịch: chỉ chứa chữ, ghép lên bản tiếng Việt. Bản mẫu không có bản dịch.
const translationFile = isDemo ? null : 'data/profile.en.json';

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
  if (getLang() === 'vi' || !translationFile) return base;
  try {
    return mergeProfile(base, await loadJson(translationFile));
  } catch (err) {
    // Bản dịch lỗi: vẫn hiện trang bằng tiếng Việt thay vì trang trắng
    console.warn(err);
    return base;
  }
}

function showDemoBadge() {
  const a = document.createElement('a');
  a.className = 'demo-badge';
  const url = new URL(location.href);
  url.searchParams.delete('data');
  a.href = url.pathname + url.search;
  a.textContent = t('demo.badge');
  document.body.append(a);
}

async function start() {
  // Vừa đổi ngôn ngữ: không chạy lại hiệu ứng mở đầu, quay về đúng chỗ đang đọc
  const switched = takeLangSwitch();
  try {
    render(await loadProfile());
    if (isDemo) showDemoBadge();
  } catch (err) {
    console.warn(err);
    renderLoadError(err.message, location.protocol === 'file:');
  }
  initInteractions({ quiet: Boolean(switched) });
  restoreReading(switched);
}

start();
