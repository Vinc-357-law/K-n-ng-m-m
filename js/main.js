// main.js: điểm vào. Tải dữ liệu, dựng nội dung, rồi gắn tương tác.
import { render, renderLoadError } from './render.js';
import { initTheme, initInteractions } from './interactions.js';

initTheme();

// ?data=mau để xem bản mẫu (data/profile.mau.json)
const isDemo = new URLSearchParams(location.search).get('data') === 'mau';
const file = isDemo ? 'data/profile.mau.json' : 'data/profile.json';

async function loadProfile() {
  const res = await fetch(file, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Không tìm thấy ${file} (mã lỗi ${res.status}).`);
  try {
    return await res.json();
  } catch {
    throw new Error(`File ${file} sai cú pháp JSON. Hãy kiểm tra dấu phẩy, dấu ngoặc kép và dấu ngoặc nhọn.`);
  }
}

function showDemoBadge() {
  const a = document.createElement('a');
  a.className = 'demo-badge';
  a.href = location.pathname;
  a.textContent = 'Đang xem dữ liệu mẫu · Về trang thật';
  document.body.append(a);
}

async function start() {
  try {
    render(await loadProfile());
    if (isDemo) showDemoBadge();
  } catch (err) {
    console.warn(err);
    renderLoadError(err.message, location.protocol === 'file:');
  }
  initInteractions();
}

start();
