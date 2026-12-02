// stickers.js: sticker kiểu sổ scrapbook dán đè lên VIỀN các khung nội dung và khung ảnh
// (nửa trong khung, nửa ngoài khung, như dán chồng lên mép). Chỉ để trang trí:
// alt rỗng + aria-hidden, không nhận chuột (CSS: pointer-events: none).
//
// Mỗi mục:
//   to   khung để dán (selector). Không có khung (chưa có ảnh, section bị ẩn...) thì bỏ qua.
//        Khung trong tab SWOT đang ẩn vẫn dán, mở tab là thấy.
//   img  tên file trong assets/trang-tri/sticker/
//   w    bề ngang ở máy tính (px). Ảnh gốc cạnh dài 260px (WebP), đủ nét cho màn hình 2x.
//   lg   vị trí từ 1024px, sm vị trí dưới 1024px (bỏ trống = ẩn trên màn hình nhỏ; sticker tự nhỏ lại).
//        Dùng các hàm neo bên dưới: corner('tr') = góc trên phải, edge('top', '50%') = giữa cạnh trên...
//   depth chỉ ở hero: cuộn khỏi hero thì sticker trôi lên nhanh hơn trang theo hệ số này.
//
// Muốn đổi chỗ, thêm hay bớt sticker: chỉ sửa danh sách STICKERS.

const DIR = 'assets/trang-tri/sticker/';

/* Neo vào góc khung: đặt sticker đúng góc rồi lệch ra ngoài 38–42% cỡ của chính nó → vắt ngang viền.
   k < 1: lệch ít hơn (điện thoại, khung sát mép màn hình). */
function corner(which, rot = 0, k = 1) {
  const [v, h] = which;
  return {
    [v]: '0', [h]: '0', rot,
    ax: `${(h === 'l' ? -38 : 38) * k}%`,
    ay: `${(v === 't' ? -42 : 42) * k}%`,
  };
}
/* Neo vào giữa một cạnh, tại vị trí at (tính dọc theo cạnh): nửa sticker nằm ngoài viền */
function edge(side, at, rot = 0) {
  if (side === 'top') return { t: '0', l: at, ax: '-50%', ay: '-55%', rot };
  if (side === 'bottom') return { b: '0', l: at, ax: '-50%', ay: '50%', rot };
  if (side === 'left') return { t: at, l: '0', ax: '-50%', ay: '-50%', rot };
  return { t: at, r: '0', ax: '50%', ay: '-50%', rot };
}

const GOAL = (col, item) => `#goals .goals__col:nth-child(${col}) .timeline li:nth-child(${item}) .timeline__text`;

export const STICKERS = [
  // Hero: không có khung, rải quanh tên; mỗi cái trôi một tốc độ khi cuộn đi
  { to: '#hero', img: 'note-collect.webp', w: 115, depth: 0.9, lg: { t: '19%', l: 'max(2%, calc(50% - 530px))', rot: -12 }, sm: { t: '13%', l: '3%', rot: -12 } },
  { to: '#hero', img: 'bouquet.webp', w: 120, depth: 0.6, lg: { t: '13%', r: 'max(3%, calc(50% - 500px))', rot: 10 }, sm: { t: '12%', r: '3%', rot: 10 } },
  { to: '#hero', img: 'stamp.webp', w: 54, depth: 1.2, lg: { t: '29%', l: 'calc(50% + 235px)', rot: 8 }, sm: { t: '27%', r: '12%', rot: 8 } },
  { to: '#hero', img: 'camera.webp', w: 170, depth: 0.4, lg: { b: '9%', r: 'max(3%, calc(50% - 545px))', rot: 7 }, sm: { b: '3%', r: '4%', rot: 7 } },
  { to: '#hero', img: 'made-with-love.webp', w: 105, depth: 0.7, lg: { b: '12%', l: 'max(3%, calc(50% - 500px))', rot: -10 } },

  // Về tôi: nơ thắt mép trên khung 1, bướm và hoa hồng đè góc khung 2, 3 (đi theo khung khi rê chuột),
  // nhãn "Memories" đè góc khung Sứ mệnh
  { to: '#about-photos .kunst__item:nth-child(1)', img: 'bow.webp', w: 90, lg: edge('top', '50%', 4), sm: edge('top', '50%', 4) },
  { to: '#about-photos .kunst__item:nth-child(2)', img: 'butterfly.webp', w: 72, lg: corner('tr', -8), sm: corner('tr', -8) },
  { to: '#about-photos .kunst__item:nth-child(3)', img: 'rose.webp', w: 72, lg: corner('br', -24), sm: corner('br', -24, 0.3) },
  { to: '#gioi-thieu .mission', img: 'memories.webp', w: 130, lg: corner('tr', 8), sm: corner('tr', 8, 0.5) },

  // SWOT: dán lên viền từng thẻ và ô trong các tab, và góc phải hàng tab
  { to: '#swot .swot__tabs', img: 'ticket.webp', w: 110, lg: corner('tr', 9) }, // điện thoại: tab xếp 2×2, góc phải đè chữ tab nên ẩn
  { to: '#panel-strengths .card:nth-child(1)', img: 'stamp.webp', w: 64, lg: corner('tr', 14), sm: corner('tr', 14, 0.4) },
  { to: '#panel-strengths .card:nth-child(2)', img: 'note-simplicity.webp', w: 88, lg: corner('br', -10), sm: corner('br', -10, 0.4) },
  { to: '#panel-strengths .card:nth-child(3)', img: 'doily.webp', w: 80, lg: corner('br', -20), sm: corner('br', -20, 0.4) },
  { to: '#panel-weaknesses .card:nth-child(1)', img: 'teacup.webp', w: 92, lg: corner('tr', 10), sm: corner('tr', 10, 0.4) },
  { to: '#panel-opportunities .swot-list li:nth-child(1)', img: 'butterfly-pink.webp', w: 58, lg: corner('tr', 8), sm: corner('tr', 8, 0.4) },
  { to: '#panel-threats .swot-list li:nth-child(1)', img: 'babys-breath.webp', w: 44, lg: corner('tl', -10), sm: corner('tl', -10, 0.3) },

  // Mục tiêu: dán lên viền các ô mốc
  { to: GOAL(1, 1), img: 'note-collect.webp', w: 86, lg: corner('tr', 8), sm: corner('tr', 8, 0.4) },
  { to: GOAL(1, 2), img: 'lace.webp', w: 140, lg: edge('bottom', '78%', -4), sm: edge('bottom', '70%', -4) },
  { to: GOAL(2, 1), img: 'postcard.webp', w: 110, lg: corner('br', -8), sm: edge('bottom', '84%', -8) },

  // Dự án: nơ thắt mép trên khung bài, bó hoa đè góc dưới trái;
  // mẩu giấy "Cherish" đè góc trên phải ô chữ, tem tròn góc dưới phải
  { to: '#du-an .ig__post', img: 'bow.webp', w: 80, lg: edge('top', '50%', 3), sm: edge('top', '50%', 3) },
  { to: '#du-an .ig__post', img: 'bouquet.webp', w: 84, lg: corner('bl', -12), sm: corner('bl', -12, 0.3) },
  { to: '#du-an .ig__info', img: 'note-cherish.webp', w: 130, lg: corner('tr', 10), sm: edge('top', '84%', 10) },
  { to: '#du-an .ig__info', img: 'made-with-love.webp', w: 72, lg: corner('br', 14) },

  // Liên hệ: máy ảnh và thẻ "Life is a collection…" kẹp hai bên nút liên hệ, đè lên viền nút
  { to: '#contact-links', img: 'camera.webp', w: 120, lg: { t: '50%', r: 'calc(50% + 54px)', ay: '-50%', rot: -10 }, sm: { t: '50%', r: 'calc(50% + 50px)', ay: '-50%', rot: -10 } },
  { to: '#contact-links', img: 'tag-life.webp', w: 150, lg: { t: '50%', l: 'calc(50% + 54px)', ay: '-50%', rot: 6 }, sm: { t: '50%', l: 'calc(50% + 50px)', ay: '-50%', rot: 6 } },
];

const SIDES = { t: 'top', r: 'right', b: 'bottom', l: 'left' };

function vars(pos, suffix) {
  const out = [];
  for (const [k, name] of Object.entries(SIDES)) if (pos[k] != null) out.push(`--${name}${suffix}:${pos[k]}`);
  if (pos.ax != null) out.push(`--ax${suffix}:${pos.ax}`);
  if (pos.ay != null) out.push(`--ay${suffix}:${pos.ay}`);
  if (pos.rot != null) out.push(`--rot${suffix}:${pos.rot}deg`);
  return out;
}

export function initStickers() {
  let hero = 0;
  for (const s of STICKERS) {
    const host = document.querySelector(s.to);
    if (!host || host.closest('main > section[hidden]')) continue;
    // stk-host: khung có sticker (CSS mở overflow để sticker ló ra ngoài viền, rê chuột thì sticker nhích).
    // Khung đang static thì cho làm mốc định vị; khung absolute (khung KUNST) giữ nguyên.
    host.classList.add('stk-host');
    if (getComputedStyle(host).position === 'static') host.classList.add('stk-rel');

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
