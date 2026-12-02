# Hướng dẫn đặt ảnh

Mọi ảnh của trang nằm trong thư mục `assets/`. Trang không tự tìm ảnh: bạn đặt file vào đây rồi ghi **đường dẫn** vào `data/profile.json`.

## Thư mục nào dùng cho phần nào

| Thư mục | Dùng cho | Trường trong `profile.json` |
|---|---|---|
| `assets/swot/` | Ảnh minh chứng cho điểm mạnh (giấy khen, chứng chỉ, ảnh hoạt động), hoặc ảnh cho thấy bạn đang cải thiện điểm yếu | `swot.strengths[].anh`, `swot.weaknesses[].anh` (tùy chọn) |
| `assets/ve-toi/` | Ảnh cá nhân cho phần "Về tôi", đặt vào 3 khung KUNST bên trái (dùng 3 ảnh đầu; ô khung gần vuông nên ảnh được cắt quanh phần trên-giữa). `mo_ta` được ghi lên lề giấy dưới khung | `anh_ve_toi[]` với `{ "anh", "mo_ta" }` |
| `assets/trang-tri/` | Ảnh trang trí của giao diện (khung KUNST đã tách nền). Không ghi vào `profile.json` | — |
| `assets/trang-tri/sticker/` | 19 sticker scrapbook phong cách vintage tách từ tấm sticker (WebP nền trong suốt, cạnh dài 260px). Vị trí dán khai trong `js/stickers.js`, không ghi vào `profile.json` | — |
| `assets/du-an/` | Ảnh đại diện dự án và thành tích. Muốn một dự án có nhiều ảnh thì thêm `bo_anh` | `du_an[].anh`, `du_an[].bo_anh[]` với `{ "anh", "mo_ta" }` |
| `assets/thiet-ke/` | Ảnh và video thiết kế xuất từ Canva, dùng trong bài dự án "Thiết kế Canva". Mục có video (MP4) thì thêm `video`, khi đó `anh` là ảnh bìa | `du_an[].anh`, `du_an[].bo_anh[]` với `{ "anh", "video", "mo_ta" }` (`video` tùy chọn) |

## Ví dụ

Đặt file `assets/du-an/website-clb.jpg`, rồi trong `profile.json`:

```json
"du_an": [
  {
    "ten": "Website câu lạc bộ",
    "mo_ta": "Trang giới thiệu hoạt động của CLB.",
    "link": "https://example.com",
    "anh": "assets/du-an/website-clb.jpg",
    "tags": ["Web", "Nhóm"]
  }
]
```

Đường dẫn viết **tương đối**, không có dấu `/` ở đầu (viết `assets/...`, không viết `/assets/...`), để chạy được cả trên máy lẫn GitHub Pages.

## Quy tắc đặt tên file

- Chữ thường, không dấu, không khoảng trắng, nối bằng gạch ngang: `giay-khen-2025.jpg`.
- GitHub Pages phân biệt hoa thường: `Anh.JPG` và `anh.jpg` là hai file khác nhau.

## Kích thước gợi ý

| Loại ảnh | Kích thước | Tỉ lệ |
|---|---|---|
| Ảnh dự án | 1200 × 750 px | 16:10 |
| Ảnh minh chứng SWOT | 1200 × 800 px | 3:2 |
| Thiết kế Canva | Giữ nguyên tỉ lệ khi xuất, cạnh dài khoảng 1600 px | Tùy thiết kế |

- Định dạng: `.jpg` cho ảnh chụp, `.png` cho thiết kế có chữ, `.webp` nếu muốn nhẹ hơn.
- Mỗi ảnh nên dưới 500 KB. Có thể nén bằng https://squoosh.app.
- Xuất từ Canva: **Chia sẻ → Tải xuống → PNG hoặc JPG**.

## Ảnh trống

Trường `anh` để trống (`""`) thì trang không hiện khung ảnh. Không cần xóa trường đó.
