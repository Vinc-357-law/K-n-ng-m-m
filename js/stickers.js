// stickers.js: sticker kiểu sổ scrapbook dán đè lên mép và góc các khung. Chỉ để trang trí:
// alt rỗng + aria-hidden, không nhận chuột (CSS: pointer-events: none), không che chữ.
//
// Mỗi mục:
//   to   khung để dán (selector). Không có khung (section bị ẩn, chưa có ảnh...) thì bỏ qua.
//   img  tên file trong assets/trang-tri/sticker/
//   w    bề ngang ở máy tính (px). Không vượt cỡ gốc của ảnh để khỏi nhoè.
//   lg   vị trí từ 1024px: t / r / b / l (giá trị CSS, tính từ mép khung) và rot (độ nghiêng, độ).
//   sm   vị trí dưới 1024px, sticker tự nhỏ lại (62% ở điện thoại, 80% ở máy tính bảng). Bỏ trống = ẩn trên màn hình nhỏ.
//   depth chỉ ở hero: cuộn khỏi hero thì sticker trôi lên nhanh hơn trang theo hệ số này (gần mắt hơn).
//
// Muốn đổi chỗ, thêm hay bớt sticker: chỉ sửa danh sách dưới đây.

const DIR = 'assets/trang-tri/sticker/';

// Lề hai bên khung: dùng để sticker ló ra ngoài khung nhưng không vượt mép màn hình
const outside = (px) => `calc(-1 * min(${px}px, (100vw - 100%) / 2 - 16px))`;

export const STICKERS = [
  // Hero: rải quanh tên, mỗi cái trôi một tốc độ khi cuộn đi
  { to: '#hero', img: 'portra.png', w: 120, depth: 0.9, lg: { t: '19%', l: 'max(2%, calc(50% - 530px))', rot: -14 }, sm: { t: '13%', l: '3%', rot: -14 } },
  { to: '#hero', img: 'flower.png', w: 105, depth: 0.6, lg: { t: '13%', r: 'max(3%, calc(50% - 500px))', rot: 14 }, sm: { t: '12%', r: '3%', rot: 14 } },
  { to: '#hero', img: 'sparkle.png', w: 36, depth: 1.2, lg: { t: '31%', l: 'calc(50% + 235px)', rot: 0 }, sm: { t: '27%', r: '14%', rot: 0 } },
  { to: '#hero', img: 'collect-moments.png', w: 170, depth: 0.4, lg: { b: '9%', r: 'max(3%, calc(50% - 545px))', rot: 7 }, sm: { b: '3%', r: '4%', rot: 7 } },
  { to: '#hero', img: 'film-200.png', w: 115, depth: 0.7, lg: { b: '12%', l: 'max(3%, calc(50% - 500px))', rot: 12 } },

  // Về tôi: kẹp, tim, hoa dán lên chính các khung KUNST (đi theo khung khi rê chuột)
  { to: '#about-photos .kunst__item:nth-child(1)', img: 'binder.png', w: 64, lg: { t: '-9%', l: '38%', rot: 6 }, sm: { t: '-12%', l: '36%', rot: 6 } },
  { to: '#about-photos .kunst__item:nth-child(2)', img: 'heart.png', w: 52, lg: { t: '-5%', r: '-8%', rot: -8 }, sm: { t: '-8%', r: '-10%', rot: -8 } },
  { to: '#about-photos .kunst__item:nth-child(3)', img: 'flower-2.png', w: 80, lg: { b: '-6%', r: '-14%', rot: -24 }, sm: { b: '-12%', r: '0', rot: -24 } }, // điện thoại: khung 3 sát mép phải màn hình, không cho ló ra ngoài
  { to: '#gioi-thieu .about', img: 'polaroid-beach.png', w: 120, lg: { b: '-70px', r: '2%', rot: 8 } },
  { to: '#gioi-thieu .about-layout__head', img: 'every-picture.png', w: 150, lg: { t: '-24px', r: '0', rot: 7 } },

  // SWOT: mẩu giấy ló trên góc phải hàng tab, sticker tròn và polaroid đè hai góc dưới
  { to: '#swot .swot', img: 'focus-good.png', w: 150, lg: { t: '-150px', r: '-10px', rot: 9 } },
  { to: '#swot .swot', img: 'shoot-repeat.png', w: 96, lg: { b: '-78px', l: outside(60), rot: -10 }, sm: { b: '-62px', l: '-6px', rot: -10 } },
  { to: '#swot .swot', img: 'polaroid-shadow.png', w: 130, lg: { b: '-56px', r: outside(40), rot: 8 } },

  // Mục tiêu
  { to: '#muc-tieu .goals', img: 'rose.png', w: 80, lg: { t: '-96px', l: outside(80), rot: -18 } },
  { to: '#muc-tieu .goals', img: 'camera-icon.png', w: 64, lg: { t: '-70px', r: '2%', rot: 8 }, sm: { t: '-58px', r: '0', rot: 8 } },
  { to: '#muc-tieu .goals', img: 'good-days.png', w: 140, lg: { b: '-40px', r: '6%', rot: -7 } },

  // Dự án (bài đăng Instagram): polaroid đè góc trên ô chữ, dải phim và ống kính dưới chân
  { to: '#du-an .ig', img: 'polaroid-city.png', w: 140, lg: { t: '-104px', r: '-6px', rot: 10 }, sm: { t: '-52px', r: '-8px', rot: 10 } },
  { to: '#du-an .ig', img: 'filmstrip.png', w: 95, lg: { b: '-60px', l: '-24px', rot: -12 } },
  { to: '#du-an .ig', img: 'lens.png', w: 100, lg: { b: '-36px', r: '70px', rot: 14 } },

  // Liên hệ: hai bên tiêu đề, mẩu giấy dưới chân
  { to: '#lien-he .container', img: 'olympus.png', w: 180, lg: { t: '-10px', l: outside(230), rot: -10 }, sm: { t: '-64px', l: '-6px', rot: -10 } },
  { to: '#lien-he .container', img: 'take-more.png', w: 190, lg: { t: '40px', r: outside(250), rot: 6 } },
  { to: '#lien-he .container', img: 'memories.png', w: 200, lg: { b: '-70px', r: outside(120), rot: -3 }, sm: { b: '-56px', l: 'calc(50% - 62px)', rot: -3 } },
];

const SIDES = { t: 'top', r: 'right', b: 'bottom', l: 'left' };

function vars(pos, suffix) {
  const out = [];
  for (const [k, name] of Object.entries(SIDES)) if (pos[k] != null) out.push(`--${name}${suffix}:${pos[k]}`);
  if (pos.rot != null) out.push(`--rot${suffix}:${pos.rot}deg`);
  return out;
}

export function initStickers() {
  let hero = 0;
  for (const s of STICKERS) {
    const host = document.querySelector(s.to);
    if (!host || host.closest('[hidden]')) continue;
    // Khung đang static thì cho làm mốc định vị; khung absolute (khung KUNST) giữ nguyên
    if (getComputedStyle(host).position === 'static') host.classList.add('has-stickers');

    const style = [`--w:${s.w}px`, ...vars(s.lg, ''), ...(s.sm ? vars(s.sm, '-sm') : [])];
    if (s.depth != null) style.push(`--depth:${s.depth}`, `--i:${hero++}`);
    const img = document.createElement('img');
    img.className = 'sticker' + (s.sm ? '' : ' sticker--lg') + (s.depth != null ? ' sticker--hero' : '');
    img.src = DIR + s.img;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.decoding = 'async';
    img.loading = s.depth != null ? 'eager' : 'lazy';
    img.draggable = false;
    img.style.cssText = style.join(';');
    host.append(img);
  }
}
