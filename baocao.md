# Báo cáo dự án: Trang giới thiệu bản thân (SWOT)

## 1. Thông tin chung

| Mục | Nội dung |
|---|---|
| Tên dự án | Trang giới thiệu bản thân động, dựa trên phân tích SWOT |
| Môn học | Kỹ năng mềm |
| Công nghệ | HTML, CSS, JavaScript thuần (ES module), không framework, không build step |
| Nơi chạy | GitHub Pages, nhánh `main` |
| Repo | https://github.com/Vinc-357-law/K-n-ng-m-m |
| Trang web | https://vinc-357-law.github.io/K-n-ng-m-m/ |
| Ngày bắt đầu | 01/12/2026 |

## 2. Mục tiêu

- Giới thiệu bản thân qua phân tích SWOT (điểm mạnh, điểm yếu, cơ hội, thách thức), mục tiêu ngắn hạn và dài hạn, dự án và sản phẩm thiết kế.
- Tách nội dung khỏi giao diện: mọi thông tin cá nhân nằm trong `data/profile.json`. Sửa nội dung không cần sửa code.
- Trang có tương tác (tab, bộ lọc, hiệu ứng cuộn, phóng to ảnh, đổi sáng/tối) nhưng vẫn nhẹ, dễ đọc, dùng được trên điện thoại và bằng bàn phím.

## 3. Các bước đã làm

| Ngày | Bước | Kết quả |
|---|---|---|
| 01/12/2026 | Phân tích 2 video portfolio tham khảo | Video 1 là trang Behance, video 2 làm bằng Readymag. Không có code gốc. Rút ra các hiệu ứng: chữ bay rồi ghép lại, menu dạng viên thuốc, dải chữ chạy, thẻ hiện dần, vật thể lơ lửng |
| 01/12/2026 | Đề xuất cấu trúc, section, màu, font, responsive | Được duyệt |
| 01/12/2026 | Chọn lại bảng màu và font | Đỏ rượu vang, Playfair Display + Be Vietnam Pro |
| 01/12/2026 | Khởi tạo git, `.gitignore`, skeleton `profile.json`, hướng dẫn ảnh | Hoàn thành |

## 4. Quyết định thiết kế

- **Màu (đổi so với đề bài):** đề bài ban đầu là navy và cyan. Sau khi xem lại, chủ trang chọn bảng màu **đỏ rượu vang** theo không khí video 2.

  | Token | Tối (mặc định) | Sáng |
  |---|---|---|
  | Nền | `#1A0B0E` đỏ rượu tối | `#FBF6F0` kem |
  | Bề mặt thẻ | `#2A1216` | `#FFFFFF` |
  | Viền | `#43212A` | `#EADBCF` |
  | Chữ chính | `#F5EBDD` kem | `#2A1216` |
  | Chữ phụ | `#C9B3A8` | `#6B4E4A` |
  | Nhấn | `#F0A6A0` hồng đào | `#9F1D35` đỏ rượu |

  Mọi cặp chữ và nền đạt tương phản tối thiểu 4.5:1 (nhấn trên nền tối khoảng 9.7:1, nhấn trên nền sáng khoảng 7.3:1).
- **Một màu nhấn duy nhất:** video tham khảo 1 dùng mỗi nhóm một màu. Ở đây chỉ dùng một màu nhấn, 4 tab SWOT phân biệt bằng chữ cái lớn S, W, O, T.
- **Font:** tiêu đề dùng **Playfair Display** in nghiêng (serif cổ điển, giống tiêu đề "About Me" trong video 2). Nội dung dùng **Be Vietnam Pro**, dễ đọc trên điện thoại. Cả hai hỗ trợ đầy đủ dấu tiếng Việt.
- **Mobile-first:** viết CSS cho màn hình nhỏ trước, mở rộng ở 640px và 1024px.
- **Dữ liệu mẫu tách riêng:** `profile.json` giữ khung trống để chủ trang điền. Bản mẫu `profile.mau.json` xem được qua `?data=mau`.

## 5. Tính năng động

_(Cập nhật khi hoàn thành.)_

## 6. Việc còn lại

- Viết giao diện, render dữ liệu và tương tác.
- Kiểm tra ở 375px và 1280px.
- Đưa lên GitHub và bật GitHub Pages.

## 7. Vấn đề gặp phải

| Vấn đề | Cách xử lý |
|---|---|
| Hai video là trang Behance và Readymag, không xem được code | Dựng lại hiệu ứng bằng HTML, CSS, JS thuần dựa trên quan sát khung hình |
| Máy chưa có `git` và `gh` trong PATH | Dùng git đi kèm GitHub Desktop. Tài khoản GitHub đã đăng nhập sẵn |
