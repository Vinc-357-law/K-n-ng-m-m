// music.js: nhạc nền "Sad Girl" (Lana Del Rey), nút bật/tắt nổi ở góc dưới trái.
// - Phát khi màn mở đầu chạy đủ 100% và bắt đầu vén rèm (main.js gọi start()).
//   Không có màn mở đầu (đã xem trong phiên, vừa đổi ngôn ngữ) thì phát ngay khi trang sẵn sàng.
// - Trình duyệt chặn tự phát nhạc có tiếng khi người xem chưa chạm vào trang:
//   bị chặn thì chờ lần bấm, chạm hay gõ phím đầu tiên rồi phát.
// - Người xem tắt nhạc thì nhớ lựa chọn (localStorage), lần sau không tự phát nữa.
// - Có video (có tiếng) đang phát thì tạm dừng nhạc, video dừng thì phát tiếp.
// - Thiếu file nhạc (assets/nhac/sad-girl.mp3) thì ẩn nút và dòng ghi nguồn, trang vẫn chạy bình thường.

import { t } from './i18n.js';

const PREF_KEY = 'music';       // 'off' khi người xem đã tắt nhạc
const TIME_KEY = 'music-time';  // chỗ đang nghe, giữ qua lần tải lại khi đổi ngôn ngữ
const VOLUME = 0.45;
const FADE_MS = 1800;
const GESTURES = ['pointerdown', 'touchend', 'keydown'];

const readPref = () => { try { return localStorage.getItem(PREF_KEY); } catch { return null; } };
const savePref = (v) => { try { localStorage.setItem(PREF_KEY, v); } catch { /* bỏ qua */ } };

export function initMusic() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  const credit = document.getElementById('music-credit');
  if (!audio || !btn) return { start() {} };

  let broken = false;
  let fadeId = 0;
  let pausedForVideo = false;

  const setUi = () => {
    const playing = !audio.paused;
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', t(playing ? 'music.pause' : 'music.play'));
  };

  // Vào nhạc nhỏ dần lên, không bật cái "đùng"
  const fadeIn = () => {
    cancelAnimationFrame(fadeId);
    const from = performance.now();
    audio.volume = 0;
    const step = (now) => {
      const p = Math.min(1, (now - from) / FADE_MS);
      audio.volume = VOLUME * p;
      if (p < 1) fadeId = requestAnimationFrame(step);
    };
    fadeId = requestAnimationFrame(step);
  };

  const play = () => audio.play().then(fadeIn);

  // Bị chặn tự phát: lần tương tác đầu tiên với trang sẽ mở nhạc (trừ khi bấm chính nút nhạc)
  const onGesture = (e) => {
    if (btn.contains(e.target)) return;
    play().then(stopWaiting, () => { /* chưa tính là tương tác (vd. phím Esc): chờ lần sau */ });
  };
  const waitGesture = () => GESTURES.forEach((ev) => window.addEventListener(ev, onGesture, true));
  const stopWaiting = () => GESTURES.forEach((ev) => window.removeEventListener(ev, onGesture, true));

  const disable = () => {
    broken = true;
    stopWaiting();
    btn.hidden = true;
    if (credit) credit.hidden = true;
  };
  audio.addEventListener('error', disable);
  if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) disable();

  audio.addEventListener('play', setUi);
  audio.addEventListener('pause', setUi);
  setUi();

  btn.addEventListener('click', () => {
    stopWaiting();
    pausedForVideo = false;
    if (audio.paused) {
      savePref('on');
      play().catch(() => {});
    } else {
      savePref('off');
      audio.pause();
    }
  });

  // Video có tiếng phát thì nhường, video dừng hoặc hết thì nhạc phát tiếp
  document.addEventListener('play', (e) => {
    if (e.target instanceof HTMLVideoElement && !e.target.muted && !audio.paused) {
      pausedForVideo = true;
      audio.pause();
    }
  }, true);
  const resume = (e) => {
    if (e.target instanceof HTMLVideoElement && pausedForVideo) {
      pausedForVideo = false;
      play().catch(() => {});
    }
  };
  document.addEventListener('pause', resume, true);
  document.addEventListener('ended', resume, true);

  // Đổi ngôn ngữ là tải lại trang: nhớ chỗ đang nghe để nghe tiếp, không phát lại từ đầu
  window.addEventListener('pagehide', () => {
    try {
      if (!audio.paused) sessionStorage.setItem(TIME_KEY, String(audio.currentTime));
    } catch { /* bỏ qua */ }
  });
  let resumeAt = 0;
  try {
    resumeAt = Number(sessionStorage.getItem(TIME_KEY)) || 0;
    sessionStorage.removeItem(TIME_KEY);
  } catch { /* bỏ qua */ }
  if (resumeAt > 0) {
    const seek = () => { audio.currentTime = resumeAt; };
    if (audio.readyState >= 1) seek();
    else audio.addEventListener('loadedmetadata', seek, { once: true });
  }

  return {
    /** Gọi khi màn mở đầu đã đủ 100%. */
    start() {
      if (broken || readPref() === 'off' || !audio.paused) return;
      play().catch(() => { if (!broken) waitGesture(); });
    },
  };
}
