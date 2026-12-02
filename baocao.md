# Báo cáo dự án: Trang giới thiệu bản thân (SWOT)

## 1. Thông tin chung

| Mục | Nội dung |
|---|---|
| Tên dự án | Trang giới thiệu bản thân động, dựa trên phân tích SWOT |
| Chủ trang | Hân, sinh viên năm 2 ngành Quản trị kinh doanh |
| Môn học | Kỹ năng mềm |
| Công nghệ | HTML, CSS, JavaScript thuần (ES module), không framework, không build step |
| Nơi chạy | GitHub Pages, nhánh `main` (GitHub tự build qua `pages-build-deployment` mỗi lần push) |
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
| 01/12/2026 | Viết `index.html` và `css/styles.css` | Khung trang không chứa thông tin cá nhân, theme tối/sáng |
| 01/12/2026 | Viết `render.js`, `interactions.js`, `main.js` | Nội dung dựng từ JSON, đủ các tương tác |
| 01/12/2026 | Tạo dữ liệu mẫu và 10 ảnh mẫu SVG | Xem qua `?data=mau` |
| 01/12/2026 | Điền nội dung của Hân vào `profile.json` | Thêm hai trường tùy chọn `su_menh`, `so_thich` |
| 02/12/2026 | Kiểm tra tự động bằng Playwright ở 375px và 1280px | 40/40 kiểm tra đạt, console không lỗi |
| 02/12/2026 | Sửa hiển thị mobile sau khi xem ảnh chụp | Tên to hơn, nhãn ngành và tab SWOT không gãy dòng |
| 02/12/2026 | Push nhánh `main` lên GitHub | Hoàn thành |
| 02/12/2026 | Bật GitHub Pages | Chủ repo bật thủ công trong Settings → Pages vì máy không có `gh` |
| 02/12/2026 | Thêm ảnh DSC UIT | Giấy chứng nhận cho điểm mạnh "Làm việc với AI", ảnh ghép cho dự án DSC UIT. Đã che mã số sinh viên |
| 02/12/2026 | Thêm ảnh Google I/O Extended × AI Riser và trại thiên văn | 2 thẻ dự án mới. Ảnh trại thiên văn làm minh chứng cho cách cải thiện điểm yếu |
| 02/12/2026 | Đổi nút "Xem SWOT" thành "Chi tiết ↓" | Bấm vào thì cuộn xuống phần nội dung đầu tiên |
| 02/12/2026 | Phân tích phong cách trang | Trang theo phong cách tạp chí (editorial), chưa phải minimalist. Chủ trang chọn hướng B: giữ chất tạp chí, sắp lại hiệu ứng theo một nhịp |
| 02/12/2026 | Bố cục mới cho "Về tôi" và card stack ảnh | Chữ bên trái, 3 ảnh bên phải. Ảnh chồng lên nhau rồi xòe ra khi cuộn tới |
| 02/12/2026 | Thêm 4 ảnh thiên văn và ảnh vòng chung kết DSC UIT | Thẻ dự án nhận bộ nhiều ảnh (`bo_anh`), lightbox lật trong bộ. Ảnh DSC đã che MSSV ở cả 3 chỗ |
| 02/12/2026 | Làm đẹp các nút thao tác, lấy ý tưởng từ bộ sưu tập UI lucianlabs.dev/uxui-prompt | Tự viết lại theo tông rượu vang, không chép code gốc. Xem mục 5 |
| 02/12/2026 | Đổi nhãn menu "SWOT" thành "Chi tiết" | Menu: Giới thiệu → Chi tiết → Mục tiêu → Dự án |
| 02/12/2026 | Gắn link GitHub https://github.com/Vinc-357-law | Nút GitHub ở chân trang và ở phần Liên hệ (sau đó bỏ nút ở chân trang, xem dòng cuối bảng) |
| 02/12/2026 | Áp dụng phong cách B: nhịp tạp chí | Chuyển động lặp liên tục giảm từ 9 xuống 1. Cả trang dùng chung một đường cong và hai mức thời lượng. Serif nghiêng chỉ còn ở 4 chỗ. Thêm dòng số báo, nhãn section, đường kẻ mảnh. Xem mục 4 và 5 |
| 02/12/2026 | Rà và sửa bố cục ở 375px và 1280px | SWOT không còn hố trống cạnh thẻ có ảnh; dự án chưa có ảnh có bìa chữ để lưới thẻ đều; câu định vị cân dòng |
| 02/12/2026 | Viết lại một số câu theo giọng tự nhiên | Mô tả thẻ Google AI Riser, Nhiếp ảnh thiên văn, bằng chứng "Xây dựng portfolio", cách cải thiện điểm yếu. Chữ gốc của chủ trang giữ nguyên |
| 02/12/2026 | Làm bản hai ngôn ngữ Tiếng Việt và English, thêm nút VI / EN | Xem mục 4 và 5 |
| 02/12/2026 | Thêm sản phẩm Canva "Bếp nhà Mr. Khánh": poster menu và video quảng cáo 25 giây | Section Thiết kế lần đầu hiện lên (bản in + bản video). Thẻ dự án "Thiết kế Canva" có ảnh bìa và bộ 2 mục (ảnh + video). Điểm mạnh Canva có ảnh minh chứng. Hai số điện thoại trên poster đã được che |
| 02/12/2026 | Đổi tên hiển thị thành "Gia Hân" | Chủ trang tự sửa trong `profile.json` |
| 02/12/2026 | Bỏ nhãn "BẰNG CHỨNG" ở thẻ Điểm mạnh, viết lại câu mô tả | Ảnh đi kèm là minh chứng; câu dưới tiêu đề kể tự nhiên. Sửa cả bản VI và EN |
| 02/12/2026 | Ảnh trong thẻ SWOT và thẻ dự án hiện trọn, không cắt | Khung cao cố định 240–320px, ảnh `object-fit: contain`, phần trống hai bên lấp bằng chính ảnh làm mờ. Xem mục 4 |
| 02/12/2026 | "Về tôi" kiểu khung ảnh KUNST + đĩa than | Ảnh sang trái, chữ sang phải. Tách nền ảnh khung chủ trang gửi, ghép 3 ảnh vào 3 khung. Đĩa than vẽ bằng CSS trượt ra khi cuộn tới và quay theo thanh cuộn; khung dạt trái/phải khi rê chuột. Thay cho card stack cũ. Xem mục 4 và 5 |
| 02/12/2026 | Đĩa than to hơn, lộ nửa bên trái, lăn ra rồi tự quay | Đĩa 370px ở máy tính (trước khoảng 270px), 194px ở điện thoại. Tâm đĩa đặt ở mép trái chồng khung. Cuộn tới thì đĩa trượt sang trái và lăn ra, xong thì tự quay chậm 6 giây/vòng, cuộn thì quay nhanh thêm. Khung giữ nguyên (chủ trang chọn phương án A) |
| 02/12/2026 | Sửa deploy báo lỗi: xoá workflow trùng `pages.yml` | Chỉ còn `pages-build-deployment` của GitHub. Xem mục 7 |
| 02/12/2026 | Thêm sản phẩm Canva: bìa vở "Emil & Ada · Sleepy Cat" (khổ 20.5 × 32 cm) | Ảnh `assets/thiet-ke/bia-vo-emil-ada.jpg` 1600×1025, 239 KB. Có trong section Thiết kế và bộ ảnh thẻ dự án "Thiết kế Canva", cả VI và EN. Chú thích ghi người vẽ nhân vật @sadomunow, đúng như dòng credit trên thiết kế |
| 02/12/2026 | Gallery Thiết kế hiện trọn ảnh, thiết kế ngang chiếm 2 cột | Ô 4:5 dùng kiểu hiện trọn + nền mờ như thẻ dự án. Ảnh ngang (rộng hơn cao 1.2 lần) tự chiếm 2 cột với ô 8:5, cao bằng ô dọc: ở 1280px hàng 4 cột vừa khít (dọc, dọc, ngang) |
| 02/12/2026 | Đĩa than cỡ lớn, tâm ở mép trái màn hình | Theo ảnh chủ trang khoanh: đĩa 816px ở màn hình 1700px (560px ở 1024px, 240px ở điện thoại), tâm đặt đúng mép trái màn hình nên chỉ lộ nửa phải ở lề trái trang. Lăn từ ngoài màn hình vào, rồi tự quay. Xem mục 4 |
| 02/12/2026 | Khung ảnh đè lên đĩa, cột chữ dịch theo | Ở màn hình rộng, đĩa bám mép màn hình còn khung bám cột giữa trang nên có khe trống khoảng 100px. Giờ từ 1024px khung cũng bám theo đĩa (mép khung ở khoảng 0.6 bán kính đĩa, chừa nhãn), cột chữ dịch sang trái theo, rộng tối đa 640px. Xem mục 4 |
| 02/12/2026 | Đặt khung ảnh hẳn lên đĩa, ngay cạnh nhãn (phương án B) | Mép chồng khung từ 0.6 xuống khoảng 0.4 bán kính đĩa, nhãn "Gia Hân" vẫn lộ. Điện thoại cũng đổi theo cùng tỉ lệ. Cột chữ canh trái, lùi vào tối đa 40px: khoảng cách ảnh → chữ 51–91px ở mọi màn hình. Mã QR trên bìa vở giữ nguyên theo ý chủ trang |
| 02/12/2026 | Đổi dòng chân trang thành "© 2026 · Le DG Han mèo méo meo mèo meo" | Thêm trường tùy chọn `chan_trang` trong `profile.json`. Có thì thay phần sau "© năm", trống thì quay về mặc định (tên · Làm bằng HTML…). Giống nhau ở bản VI và EN |
| 02/12/2026 | Thêm sản phẩm Canva: banner "Happy International Men's Day" cho lớp 12A1 | Ảnh `assets/thiet-ke/banner-mens-day-12a1.jpg` 1600×960, 210 KB. Đứng đầu section Thiết kế (ảnh ngang nên chiếm 2 cột) và vào bộ ảnh thẻ "Thiết kế Canva", giờ là 4 ảnh. Lấp ô "banner cho lớp cấp 3" mà mô tả đã nhắc từ trước nhưng chưa có ảnh. Cả VI và EN |
| 02/12/2026 | Thay banner Men's Day bằng bản đã sửa chính tả | Bản đầu ghi nhầm "Internaltional". Chủ trang sửa trong Canva và gửi lại, ảnh được thay ở cùng đường dẫn (1600×960, 194 KB) nên dữ liệu không đổi |
| 02/12/2026 | Thêm 4 cơ hội và 4 thách thức về AI và kinh tế, lấy từ nguồn trên mạng | Cơ hội: kinh tế số Việt Nam 2025 (e-Conomy SEA), khoảng trống giữa "dùng AI" và "nhân rộng AI" (McKinsey 2025), thiếu nhân lực AI và dữ liệu, Luật Trí tuệ nhân tạo. Thách thức: người mới vào nghề bị ảnh hưởng trước (Stanford 2026), 40% việc làm chịu tác động của AI (IMF), kỹ năng con người lên giá (WEF 2025), Luật Bảo vệ dữ liệu cá nhân. Không ghi tên nguồn ra chữ: bấm vào ô là mở trang nguồn trong tab mới. Rê chuột thì ô sáng viền và hiện ↗. Bản EN ưu tiên nguồn tiếng Anh |
| 02/12/2026 | Dọn file thừa: gỡ bản mẫu `?data=mau` | Xoá `data/profile.mau.json`, 10 ảnh SVG trong `assets/mau/`, 3 file `.gitkeep` ở thư mục đã có ảnh. Gỡ code đi kèm: logic chọn bản mẫu và nhãn "Đang xem dữ liệu mẫu" (`main.js`), link "Mở bản mẫu" khi hồ sơ trống (`render.js`), 3 chuỗi dịch × 2 ngôn ngữ (`i18n.js`), khối `.demo-badge` (`styles.css`), dòng `assets/mau/` trong `assets/README.md`. Ảnh/video gốc ở máy (đã nằm trong `.gitignore`) giữ nguyên theo ý chủ trang |
| 02/12/2026 | Chuyển hiệu ứng cuộn sang Scroll-driven Animation (phương án B) | CSS `animation-timeline: scroll()` / `view()`: chuyển động chạy theo thanh cuộn, cuộn ngược thì lùi. Gồm thanh tiến độ, hero parallax, gạch tiêu đề, khối nội dung, timeline Mục tiêu, thẻ dự án và ô Thiết kế so le, nền ảnh trôi. Đĩa than giữ nguyên. Xem mục 4 và 5 |
| 02/12/2026 | Bổ sung thách thức cá nhân của chủ trang, xếp đúng ô SWOT (phương án A) | Chủ trang nêu 4 điều: cạnh tranh khi đi làm, giao tiếp, chuyên môn, ngoại ngữ. "Cạnh tranh" là yếu tố bên ngoài nên vào Thách thức, gộp với ý cũ "nhiều người cũng biết dùng AI" và đặt đầu danh sách. Ba ý còn lại là kỹ năng của bản thân (yếu tố bên trong) nên vào Điểm yếu: giao tiếp đã có sẵn, thêm "Kỹ năng chuyên môn cho công việc BA còn mỏng" và "Ngoại ngữ chưa đủ để dùng khi đi làm", kèm cách cải thiện. Cả VI và EN |
| 02/12/2026 | "Dự án & thành tích" thành bài đăng kiểu Instagram | Thay lưới thẻ và bộ lọc. Khung bài trắng bên trái (avatar, ảnh vuông, ♡ 💬 ➤ ⊡, chấm chỉ số ảnh), ô nội dung trắng bên phải (số dự án, tên, mô tả, hashtag, link, vạch tiến độ). Mũi tên ‹ › chuyển dự án. Khung vẽ bằng CSS, không dùng ảnh khung mẫu (ảnh mẫu có nền ô caro in sẵn). Xem mục 4 và 5 |
| 02/12/2026 | Thêm 2 web vào bài "Web và app" (trước là "Portfolio web và app", chưa có ảnh) | TìmTrọ Sinh Viên (vinc-357-law.github.io/UEH_Groupproject, đồ án nhóm tìm phòng trọ gần UEH) và portfolio điện ảnh Le Dang Dai Trang (xuongphimmuahe.com). Bài có 4 ảnh chụp màn hình 1600×1200 (88–175 KB): trang chủ và phòng nổi bật của TìmTrọ (ẩn hộp đăng nhập demo để thấy trang chủ), trang mở đầu và kho phim của portfolio. Ô chữ có 2 link mở tab mới. Thêm trường tùy chọn `lien_ket` cho bài gom nhiều sản phẩm. Cả VI và EN |
| 02/12/2026 | Cho các nút ♡ 💬 ➤ 🔖 của bài đăng Instagram hoạt động thật | ♡ và 🔖: bấm để bật/tắt, trình duyệt người xem tự nhớ theo từng dự án (khóa là ảnh bìa nên đổi VI/EN vẫn giữ). Nhấp đúp vào ảnh thả tim với trái tim lớn bung giữa ảnh; bấm một lần vẫn mở ảnh lớn (chờ 0,25 giây), Enter mở ngay. 💬 dẫn tới phần Liên hệ vì trang tĩnh không có khung bình luận. ➤ trên điện thoại mở bảng chia sẻ của máy, trên máy tính sao chép link và báo "Đã sao chép link". Link chia sẻ có dạng `#du-an-3`, mở ra đúng dự án đó. Không hiện số lượt thích vì trang tĩnh không có máy chủ đếm chung, và không dùng số giả |
| 02/12/2026 | Mũi tên nhỏ trong ảnh để lật nhiều ảnh trong một bài, như Instagram | Hai mũi tên tròn trắng 28px ở mép ảnh và số "1/4" ở góc trên phải, chỉ hiện khi bài có từ 2 ảnh; ảnh đầu ẩn ‹, ảnh cuối ẩn › (focus tự chuyển sang nút còn lại). Trên điện thoại, mũi tên chuyển dự án dời từ giữa ảnh xuống chân bài, hai bên vạch tiến độ (‹ ▬▬▬ ›), để hai bộ mũi tên không chồng nhau. Máy tính giữ mũi tên chuyển dự án ở ngoài khung. Nhãn "Ảnh trước / Ảnh sau" cả VI và EN |
| 02/12/2026 | Màn mở đầu "lên khuôn số báo": bộ đếm 00 → 100%, đủ thì vén rèm vào trang | Số Playfair nghiêng cỡ lớn ở góc phải, thanh mảnh màu nhấn, dòng số báo ở trên, tên chủ trang hiện ở góc dưới khi dữ liệu tải xong, chữ "Đang lên khuôn… / Going to press…". Chỉ hiện lần đầu trong phiên (chủ trang duyệt theo đề xuất). Code tách riêng: `js/loader.js`, `css/loader.css`. Đã kiểm tra bằng Chrome DevTools Protocol theo thời gian thực ở 1280px và 390px, bản VI và EN, giảm chuyển động, tải lại trong phiên: console không lỗi. Xem mục 5 |
| 02/12/2026 | Gắn ảnh minh chứng cho điểm mạnh "Xây dựng portfolio web và app" | Dùng ảnh trang chủ TìmTrọ Sinh Viên (`assets/du-an/web-timtro-1.jpg`), cùng file với bài dự án "Web và app" nên không tải thêm |
| 02/12/2026 | Hàng ♡ 💬 ➤ ⊡ trong ô nội dung bài dự án | Theo ảnh chủ trang gửi: đặt ngay dưới hashtag, bookmark canh phải, như Instagram bản máy tính. Hàng dưới ảnh vẫn giữ. Hai hàng chung trạng thái: thả tim hay lưu ở hàng nào thì hàng kia đổi theo, chuyển dự án thì cả hai theo đúng dự án đang xem. Đã kiểm tra ở 375 và 1280px, console không lỗi |
| 02/12/2026 | Bỏ section Thiết kế | Cả 4 sản phẩm (poster menu, video quảng cáo, bìa vở Emil & Ada, banner Men's Day) đã nằm trong bài "Thiết kế Canva" ở Dự án & thành tích, credit @sadomunow vẫn giữ ở đó. Gỡ section, mục menu, `renderDesigns`, CSS gallery và hiệu ứng cuộn của nó, khóa dịch `designs.*`, dữ liệu `thiet_ke`. Ảnh và video trong `assets/thiet-ke/` giữ nguyên. Menu còn 5 mục, số section tự đánh lại 01 → 05 |
| 02/12/2026 | Dọn file thừa đợt 2: rà toàn bộ repo | Rà 23 ảnh/video trong `assets/` (đều đang dùng), 101 khoá dịch (đều dùng, 6 khoá qua ghép động), mọi class/id/biến CSS, 14 `@keyframes`, hàm JS. Chỉ còn sót sau khi bỏ section Thiết kế: class `.empty-state` không dùng (`styles.css`), chú thích lightbox còn nhắc "Thiết kế" (`index.html`), dòng `assets/thiet-ke/` trong `assets/README.md` còn trỏ tới trường `thiet_ke` đã gỡ, dòng "Ô Thiết kế so le" ở mục 5. Đã gỡ hoặc sửa cả bốn |
| 02/12/2026 | Nhạc nền "Sad Girl" (Lana Del Rey) | Chủ trang chọn dùng file nhạc gốc, kèm ghi nguồn và ghi rõ trang chỉ phục vụ bài tập (đã được nói trước là ghi nguồn không thay cho xin phép bản quyền). Nhạc phát khi màn mở đầu đủ 100% và bắt đầu vén rèm; trình duyệt chặn tự phát có tiếng thì phát ở lần bấm, chạm hay gõ phím đầu tiên. Nút nổi góc dưới trái: bốn vạch nhảy theo nhạc kèm chữ "Sad Girl · Lana Del Rey" (điện thoại chỉ còn vòng tròn), bấm để bật/tắt, tắt rồi thì lần sau không tự phát. Nhạc vào nhỏ dần trong 1.8 giây, âm lượng 45%. Video có tiếng phát thì nhạc tạm dừng. Đổi ngôn ngữ thì nghe tiếp đúng chỗ. Chân trang thêm hai dòng: ghi nguồn bài hát và "chỉ phục vụ mục đích bài tập", cả VI và EN. Code ở `js/music.js`. Thiếu file `assets/nhac/sad-girl.mp3` thì nút và dòng ghi nguồn tự ẩn |
| 02/12/2026 | Thêm file nhạc `assets/nhac/sad-girl.mp3` | Chủ trang gửi file (7.2 MB), đổi tên cho khớp đường dẫn trang đang gọi. Nhạc nền bắt đầu chạy trên trang thật |
| 02/12/2026 | Sticker scrapbook dán đè lên các khung (phương án B) | Tách 22 sticker từ tấm sticker chủ trang gửi (máy ảnh Olympus, cuộn phim, dải phim, ống kính, 3 polaroid, 6 mẩu giấy ghi chú, hoa, kẹp, tim, ngôi sao...). Dán đè mép và góc: hero 5, Về tôi 5 (kẹp bướm, tim, hoa dán lên chính khung KUNST), SWOT 3, Mục tiêu 3, Dự án 3, Liên hệ 3 (bản đầu, xem dòng dưới). Hero: sticker "đập" xuống sau khi rèm vén, cuộn đi thì trôi lên mỗi cái một tốc độ. Chỗ khác: dán xuống theo độ cuộn (scroll-driven). Điện thoại nhỏ lại 62%. Code tách riêng: `js/stickers.js` (danh sách vị trí), `css/stickers.css`. Xem mục 4 và 5 |
| 02/12/2026 | Dán sticker đè lên viền khung (theo góp ý chủ trang) | Bản đầu nhiều sticker nằm ở khoảng trống và lề trang. Giờ mỗi sticker neo vào góc hoặc cạnh của một khung, vắt ngang viền nửa trong nửa ngoài: 3 khung KUNST, khung Sứ mệnh, hàng tab và các thẻ/ô trong 4 tab SWOT, 3 ô mốc Mục tiêu, khung bài đăng và ô chữ Dự án, hai bên nút liên hệ. 25 sticker ở máy tính, 22 ở điện thoại (tính cả sticker trong tab SWOT đang ẩn). Hero giữ nguyên. Xem mục 4 |
| 02/12/2026 | Bỏ nút GitHub thừa ở chân trang | Trang có hai nút cùng mở GitHub. Giữ nút ở phần Liên hệ, gỡ nút ở chân trang (`index.html`, `renderFooter` trong `render.js`, CSS `.footer-links`, khoá dịch `footer.github`). Chân trang còn dòng chữ và credit |
| 02/12/2026 | Thay bộ sticker mới (vintage: nơ, bướm, hoa ép, tem, bưu thiếp, tách trà, ren, các mẩu giấy ghi chú) | 19 sticker WebP thay 22 PNG cũ, giữ nguyên 25 chỗ dán trên viền khung. Hero: mẩu giấy "Collect beautiful moments", bó hoa, tem, máy ảnh, tem tròn "Made with love". Về tôi: nơ thắt khung ảnh 1, bướm, hoa hồng, nhãn "Memories". Liên hệ: máy ảnh và thẻ "Life is a collection of little moments". Tổng 247 KB. Đã soi ở 375, 768, 1024, 1280px: không đè chữ, không tràn ngang, đủ 25 ảnh. Xem mục 4 |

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
- **Font:** tiêu đề dùng **Playfair Display** in nghiêng (serif cổ điển, giống tiêu đề "About Me" trong video 2). Nội dung dùng **Be Vietnam Pro**, dễ đọc trên điện thoại. Cả hai hỗ trợ đầy đủ dấu tiếng Việt. Từ phong cách B, serif nghiêng chỉ dùng ở 4 chỗ: tên, tiêu đề section, câu sứ mệnh, chữ cái đầu đoạn. Các nhãn nhỏ (dòng số báo, dải chữ chạy, chữ S/W/O/T, "Ngắn hạn/Dài hạn") dùng Be Vietnam Pro, nhiều chỗ viết hoa giãn chữ kiểu tạp chí.
- **Phong cách B, nhịp tạp chí:** phân tích ban đầu cho thấy trang theo phong cách tạp chí nhưng có tới 9 animation chạy liên tục ở màn hình đầu, nên mắt không biết nhìn vào đâu. Nguyên tắc mới: hiệu ứng nào chạy khi người xem làm gì đó (bấm, rê chuột, cuộn tới) thì giữ; hiệu ứng tự chạy mãi thì bỏ. Mỗi section chỉ có một khoảnh khắc chuyển động chính. Cả trang dùng một đường cong `cubic-bezier(.2, .8, .2, 1)` và hai mức thời lượng: `--dur-fast` 0.3s cho phản hồi khi rê chuột/bấm, `--dur-slow` 0.7s cho phần tử xuất hiện.
- **Chi tiết tạp chí:** dòng mở đầu hero kiểu số báo "SỐ 01 · THÁNG 12/2026" (tháng năm tự cập nhật); nhãn section "01 — VỀ TÔI"; đường kẻ mảnh dưới mỗi tiêu đề vẽ dài ra theo độ cuộn; dự án chưa có ảnh có bìa chữ (chữ cái đầu lớn và tên thẻ).
- **Mobile-first:** viết CSS cho màn hình nhỏ trước, mở rộng ở 640px và 1024px. Trên điện thoại menu cuộn ngang và tự đưa mục đang xem vào giữa.
- **Không dùng thư viện:** hiệu ứng chữ bay dùng Web Animations API có sẵn trong trình duyệt, không cần GSAP. Hộp xem ảnh dùng thẻ `<dialog>` có sẵn.
- **An toàn nội dung:** mọi chữ từ JSON đưa vào trang qua `textContent`, không qua `innerHTML`. Link chỉ nhận `http`, `https` hoặc đường dẫn tương đối, chặn `javascript:`.
- **Trường bổ sung:** nội dung của Hân có "Sứ mệnh" và "Sở thích" mà skeleton gốc không có, nên thêm hai trường tùy chọn `su_menh` (chuỗi) và `so_thich` (mảng). Thẻ Điểm yếu nhận thêm `anh` tùy chọn, làm minh chứng cho việc đang cải thiện. Trường `chan_trang` (chuỗi) đặt dòng chữ ở chân trang. Dự án nhận thêm `lien_ket` (mảng `{ "ten", "link" }`) khi một bài gom nhiều sản phẩm: mỗi link một dòng, chữ hiện là `ten`. Mỗi ý trong Cơ hội và Thách thức nhận chuỗi hoặc `{ "y", "link" }`: có `link` thì cả ô bấm được, mở nguồn trong tab mới. Hồ sơ không có các trường này vẫn chạy bình thường.
- **Bảo vệ thông tin cá nhân:** trang công khai nên mã số sinh viên trên giấy chứng nhận và số điện thoại trên poster menu được pixel hóa và làm mờ trước khi đưa lên. Ảnh gốc của chủ trang giữ nguyên ở máy; `.gitignore` chặn mọi ảnh gốc thả ở thư mục gốc để bản chưa che không lên repo.
- **Video sản phẩm:** đặt trong `assets/thiet-ke/`, MP4 H.264 (trình duyệt nào cũng phát được), khoảng 1.9 MB. Trong JSON, mục nào có `video` thì `anh` là ảnh bìa. Trang chỉ tải video khi người xem bấm (`preload="none"`), không tự phát lặp để giữ nhịp tĩnh của phong cách B.
- **Ảnh hiện trọn trong thẻ:** trước đây mọi ảnh bị ép về khung 16:10 và cắt cho vừa (`object-fit: cover`), nên poster menu dọc chỉ còn một dải giữa, giấy chứng nhận mất mép. Thẻ SWOT và thẻ dự án giờ dùng kiểu `media-btn--fit`: khung cao `clamp(240px, 42vw, 320px)`, ảnh `contain` để thấy toàn bộ sản phẩm. Phía sau là bản sao của chính ảnh, làm mờ 22px và tối đi một chút, để ảnh dọc không bị hai dải trống (cùng file nên không tải thêm). Rê chuột không phóng ảnh chính nữa (sẽ cắt mép), chỉ nền mờ nhích nhẹ. Bìa chữ của dự án chưa có ảnh cao bằng khung này để lưới thẻ đều. Gallery Thiết kế và card stack "Về tôi" giữ nguyên.
- **Khung ảnh KUNST:** ảnh mẫu chủ trang gửi có 3 khung giấy "KUNST 55/1 1979" chồng nhau trên nền xám. Khung dưới đè lên khung trên nên chỉ khung thứ 3 còn nguyên. Vì 3 khung là cùng một mẫu bìa, chỉ tách khung 3: tìm ô đen bằng hình chữ nhật xoay nhỏ nhất (nghiêng 13.2°), xoay thẳng, bỏ nền xám và viền trắng kiểu sticker, cắt mép trên theo từng cột để bỏ phần khung 2 lấn vào, khoét ô đen thành trong suốt, vá góc dưới bị cụt bằng phần giấy đối xứng. Kết quả `assets/trang-tri/khung-kunst.png` 515×678, 249 KB, dùng lại cho cả 3 ảnh với góc nghiêng giống ảnh mẫu (12°, −6°, 9°). Xử lý bằng C# (System.Drawing) chạy qua PowerShell, không cần cài thư viện. Ảnh gốc ở `Ảnh/` không lên repo.
- **Đĩa than vẽ bằng CSS:** ảnh đĩa gửi kèm là ảnh trắng 300×150 (canvas trống) nên vẽ bằng CSS: rãnh đĩa bằng `repeating-radial-gradient`, nhãn giữa màu rượu vang ghi tên chủ trang và "Side A · 33⅓". Vệt sáng nằm trên lớp ngoài nên đứng yên khi đĩa quay, giống ánh đèn phản chiếu. Chữ trên nhãn quay theo đĩa nên nhìn rõ đĩa đang quay. Ban đầu đĩa chỉ quay khi cuộn; theo yêu cầu chủ trang, đĩa giờ tự quay chậm như đang phát nhạc. Đây là chuyển động lặp thứ hai trên trang (sau dải chữ chạy), nên chỉ chạy khi khối ảnh đang hiện trong màn hình và tắt hẳn khi bật giảm chuyển động.
- **Nửa đĩa ở lề trái màn hình:** bản đầu đặt tâm đĩa ở mép trái chồng khung (đĩa 370px). Chủ trang khoanh lại kích thước mong muốn trên ảnh chụp: đĩa gấp đôi, tâm ở mép trái **màn hình**. Đĩa giờ là một ô lưới riêng nằm chung vùng "photos" với khối ảnh, canh giữa theo chiều dọc khối ảnh; `margin-left` kéo nó từ mép nội dung ra mép màn hình: `-((100vw - min(100vw, 1120px)) / 2 + lề trong) - đường kính / 2`. Lề trên/dưới âm để đĩa to hơn khối ảnh mà không làm section cao thêm. Đường kính `clamp(560px, 48vw, 820px)` ở máy tính, `min(64vw, 300px)` ở điện thoại. Phần thò ra ngoài màn hình bị `body { overflow-x: hidden }` cắt, không sinh thanh cuộn ngang. Đo ở 375, 1024, 1280, 1700px: tâm đĩa đúng x = 0 và trùng tâm khối ảnh.
- **Khung ảnh nằm trên đĩa (từ 1024px):** nếu khung bám cột giữa trang thì màn hình càng rộng càng xa đĩa (1700px: khe 100px, chủ trang thấy giãn cách kỳ). Khối ảnh lùi sang trái một đoạn `--about-shift = khoảng cách mép nội dung → mép màn hình + 42% bề ngang khối ảnh − 0.46 × bán kính đĩa`, nên mép trái chồng khung luôn ở khoảng 0.4 bán kính đĩa, ngay cạnh nhãn (nhãn = 0.36 bán kính); hệ số 0.46 vì khung nghiêng nên mép thật lệch trái thêm khoảng 0.06. Bản đầu dùng 0.66 (khung chỉ đè rìa đĩa); chủ trang chọn đặt khung hẳn lên đĩa nhưng chừa nhãn. Cột ảnh hẹp lại đúng đoạn đó nên cột chữ dịch sang trái theo; tiêu đề và đoạn chữ rộng tối đa 640px, canh trái, lùi vào tối đa 40px (`margin-left: clamp(0px, (100% − 640px) / 2, 40px)`). Đo được: mép khung / bán kính đĩa = 0.37–0.40 ở 375–1700px; khoảng cách ảnh → chữ 51px (1024), 84px (1280), 91px (1440 và 1700). Điện thoại: 3 khung dịch trái, rộng 33%, khung đầu bắt đầu ngay cạnh nhãn. Lăn ra dùng thuộc tính `rotate` của CSS (200° → 0°, ngược chiều kim đồng hồ khi trượt sang trái), còn tự quay và quay theo cuộn dùng `transform` do JS đặt; hai thuộc tính cộng dồn nên không giật khi chuyển từ lăn sang quay.
- **Bố cục "Về tôi":** điện thoại xếp tiêu đề → ảnh → chữ, 3 khung nằm ngang chồng mép, đĩa ló lên phía sau khung giữa. Từ 1024px: cột ảnh bên trái, 3 khung xếp chéo dọc như ảnh mẫu, đĩa trượt sang trái; tiêu đề và chữ bên phải. Chú thích ảnh (`mo_ta`) viết lên lề giấy dưới khung bằng serif nghiêng như chữ ghi tay; khung nhỏ hơn 180px (điện thoại) thì ẩn chú thích, mô tả vẫn có trong lightbox và nhãn đọc màn hình. Bố cục có chỗ cho 3 ảnh đầu của `anh_ve_toi`.
- **Sticker scrapbook:**
  - **Tách nền (bộ hiện tại):** chủ trang thay bằng bộ sticker vintage 19 cái (1024×1536, nền đã trong suốt, mỗi sticker có viền trắng die-cut). Tách theo vùng liền nhau của kênh alpha. Ba cặp dính nhau ở viền mờ: tách trà + thẻ "Life is…" và ren tròn + mẩu "Cherish" tách được khi chỉ tính điểm alpha > 240 (rồi nới lại 2px để giữ mép mềm); cành hoa nhỏ + hoa hồng chồng hẳn viền trắng nên cắt theo đường gấp khúc ngay dưới đuôi cành. Bộ đầu (tấm 736×1104 nền giấy be, 22 sticker) phải loang nền và khép khe hở thủ công, nay đã gỡ.
  - **Cỡ hiển thị và dung lượng:** ảnh thu về cạnh dài 260px (đủ nét cho màn hình 2x ở cỡ hiển thị 44–170px). PNG cả bộ nặng 1,8 MB nên mã hoá WebP chất lượng 0.82 giữ alpha (bằng canvas của Edge, máy không có công cụ nén): 19 file, tổng 247 KB, nhẹ hơn bộ PNG cũ (712 KB). Tải lazy, trừ 5 cái ở hero.
  - **Dán đè lên viền khung:** bản đầu nhiều sticker nằm ở khoảng trống cạnh tiêu đề và lề trang; chủ trang muốn dán ngay lên viền các khung nội dung và khung ảnh. Giờ mỗi sticker neo vào một góc hoặc một điểm trên cạnh khung (`corner('tr')`, `edge('top', '50%')` trong `stickers.js`), rồi `translate` lệch ra 38–55% cỡ của chính nó, nên luôn vắt ngang viền, nửa trong nửa ngoài, dù khung to nhỏ thế nào. Khung được dán: 3 khung KUNST, khung Sứ mệnh, hàng tab SWOT, 3 thẻ Điểm mạnh, thẻ Điểm yếu, ô Cơ hội và ô Thách thức đầu, 3 ô mốc Mục tiêu, khung bài đăng và ô chữ Dự án, nút liên hệ GitHub. Thẻ SWOT và khung bài đăng vốn `overflow: hidden` (cắt theo góc bo) nên khi có sticker thì mở ra, ảnh đầu thẻ tự bo góc trên.
  - **Không che chữ:** sticker đặt ở góc hoặc phần cạnh không có chữ. Trên điện thoại lệch ít hơn (khung sát mép màn hình) và đổi sang cạnh trên/dưới ở chỗ góc phải đụng chữ; sticker góc hàng tab SWOT ẩn vì tab xếp 2×2. `pointer-events: none` nên không chặn nút, ảnh hay mũi tên bên dưới. Đã soi ở 375, 768, 1024, 1280px và cả 4 tab SWOT: không sticker nào đè chữ, không tràn ngang.
  - **Tách file:** nhiều phiên cùng sửa `styles.css`, `index.html`, `render.js`, nên sticker nằm ở `js/stickers.js` + `css/stickers.css`, chỉ thêm 1 dòng `<link>` và 2 dòng trong `main.js`. Muốn đổi chỗ, thêm, bớt sticker: chỉ sửa danh sách trong `stickers.js`. Khung không có (chưa có ảnh "Về tôi"...) thì sticker của khung đó bỏ qua.
- **Scroll-driven Animation (CSS, mục 20 trong `styles.css`):** hiệu ứng cuộn trước đây bật một lần bằng IntersectionObserver; giờ gắn thẳng vào thanh cuộn, cuộn tới đâu chạy tới đó, chạy trên luồng compositor nên mượt hơn và không cần JS.
  - **Mốc chạy:** đo bằng vh từ lúc mép trên phần tử chạm đáy màn hình (`animation-range: cover 0% cover 30vh`), không đo bằng % chiều cao phần tử. Nhờ vậy khối cao như SWOT cũng rõ hẳn khi mép trên còn ở 2/3 dưới màn hình, chứ không mờ suốt lúc đang đọc. Khối cuối trang (Liên hệ) vẫn chạy hết khi cuộn chạm đáy, đã đo ở 375, 1280, 1700px.
  - **Timeline Mục tiêu:** thu "màn hình" của timeline về một dải mỏng ở 58–60% chiều cao (`view-timeline-inset: 58% 40%`), nên đường màu luôn đổ tới ngang tầm mắt, chấm mốc sáng đúng lúc đường màu chạm tới.
  - **Ảnh trong thẻ:** `.card` và nút ảnh có `overflow: hidden`, tức là "khung cuộn" riêng, nên `view()` ẩn danh sẽ bám nhầm vào khung đó. Ảnh nền mờ dùng timeline có tên `--media` khai báo trên chính thẻ. Chỉ nền mờ trôi ±4% (nền phóng 1.2 lần nên dư 10%, không lộ mép nhòe); ảnh chính đứng yên nên sản phẩm vẫn hiện trọn.
  - **Tương thích:** bọc trong `@supports (animation-timeline: view())`. Chrome/Edge 115+, Safari 26+ chạy bản mới; Firefox giữ nguyên hiệu ứng IntersectionObserver cũ.
- **Dự án dạng bài đăng Instagram:** chủ trang gửi khung bài Instagram và ảnh chụp màn hình bài Instagram trên máy tính (ảnh trái, ô chữ trắng phải). Khung vẽ lại bằng CSS vì ảnh mẫu là JPG có nền ô caro in sẵn, đặt lên trang sẽ lộ ô caro. Khung bài và ô chữ luôn **trắng** ở cả giao diện sáng lẫn tối, dùng bộ màu riêng `--ig-*` (chữ `#262626`, chữ phụ `#737373`, nhấn đỏ rượu `#9F1D35`). Avatar là ảnh đầu tiên của `anh_ve_toi`, viền gradient như vòng tin Instagram nhưng theo màu trang. Ảnh vuông có lề trắng hai bên như khung mẫu, hiện trọn (nền mờ lấp chỗ trống). Bỏ bộ lọc theo thẻ vì xem từng bài một thì lọc không cần nữa; thẻ thành hashtag (`Sự kiện` → `#SựKiện`). Dự án chưa có ảnh dùng bìa chữ cũ. Ô chữ của mọi dự án chồng cùng một ô lưới nên khung cao bằng ô dài nhất, không nhảy khi chuyển. Điện thoại: khung trên, ô chữ dưới, mũi tên đè hai bên mép ảnh (đặt giữa ảnh bằng đơn vị `cqi`). Từ 900px: hai cột 420px + phần còn lại, mũi tên ra ngoài.
- **Ảnh nhẹ:** ảnh chuyển sang JPG, cạnh dài tối đa 1600px, mỗi ảnh dưới 350 KB.
- **Hai ngôn ngữ:** chữ giao diện (menu, tiêu đề, nút, thông báo) nằm trong `js/i18n.js`. Nội dung cá nhân tiếng Anh nằm trong `data/profile.en.json`. File này chỉ chứa chữ: trang ghép nó lên `profile.json`, nên ảnh và link chỉ cần khai một lần. Mục nào chưa dịch thì hiện tiếng Việt. Bản tiếng Anh viết theo giọng tự nhiên, như chủ trang tự kể, không dùng cụm từ sáo.
- **Chọn ngôn ngữ:** thứ tự ưu tiên là `?lang=` trên URL, rồi lựa chọn đã lưu, rồi mặc định tiếng Việt. Đổi ngôn ngữ thì trang tải lại, giữ đúng section đang đọc, bỏ qua hiệu ứng mở đầu. Thẻ `<html lang>` đổi theo để trình đọc màn hình đọc đúng giọng. Link `?lang=en` mở thẳng bản tiếng Anh.
- **Một nguồn dữ liệu:** trang chỉ đọc `profile.json` (và `profile.en.json` cho bản tiếng Anh). Bản mẫu `profile.mau.json` + `?data=mau` dùng lúc dựng khung đã gỡ bỏ ngày 02/12/2026 vì hồ sơ thật đã đủ. Hồ sơ trống vẫn hiện hướng dẫn điền `profile.json`.

## 5. Tính năng động

| Tính năng | Cách làm |
|---|---|
| Màn mở đầu (bộ đếm %) | Bộ đếm đi theo việc tải thật: dữ liệu JSON, font, sự kiện `load` của trang. Ngắn nhất 1,6 giây; việc nào chưa xong thì số dừng dưới 90%, chỉ tăng không lùi; quá 7 giây thì mở trang luôn. Đủ 100%: thanh sáng lên 0,28 giây, rồi cả màn kéo lên như vén rèm (0,9 giây, chữ bên trong trôi nhanh hơn rèm), mép dưới rèm có đường màu nhấn. Hiệu ứng hero bắt đầu khi rèm vén được 35%, không chạy ngầm sau rèm. Bấm, chạm, Enter, Space hoặc Esc để vào ngay. Không hiện khi: đã xem trong phiên này (`sessionStorage`), vừa đổi VI/EN, mở `file://`, tắt JavaScript (CSS chỉ hiện màn này khi script đầu trang gắn class `has-loader`). Quá 10 giây mà JS chưa gỡ thì script đầu trang tự gỡ. Giảm chuyển động: không đếm từ từ, chỉ mờ đi 0,25 giây |
| Tên bay tán loạn rồi ghép lại | Tách tên thành từng ký tự (giữ nguyên dấu tiếng Việt bằng `Intl.Segmenter`), mỗi ký tự bay từ vị trí ngẫu nhiên về chỗ |
| Nút "Chi tiết ↓" | Cuộn xuống phần nội dung đầu tiên đang hiện. Vệt sáng chạy quanh viền (`conic-gradient` theo `@property --angle`) chạy đúng 1 vòng khi phần mở đầu hero xong, rê chuột hoặc focus thì chạy lại (Web Animations API). Trên máy có chuột, nút nhích theo con trỏ tối đa 7px |
| Nhịp mở đầu hero | Tên ghép lại → câu định vị hiện dần → viền nút "Chi tiết" chạy một vòng. Ba bước nối tiếp, không chồng lên nhau |
| Khối trượt | Menu, tab SWOT và nút VI / EN dùng chung một hàm `createIndicator()`: khối màu trượt từ mục cũ sang mục mới trong 0.3s. Tự đặt lại khi đổi kích thước màn hình |
| Đường kẻ dưới tiêu đề | Kẻ mảnh màu nhấn nhạt dần, vẽ dài ra theo độ cuộn: bắt đầu khi tiêu đề vào gần đáy màn hình, vẽ xong khi tiêu đề lên tới khoảng giữa (scroll-driven) |
| Hero lùi xa khi cuộn | Cuộn khỏi hero thì tên, câu định vị và nút trôi lên chậm hơn trang (parallax, tụt lại 26vh), thu nhỏ còn 90% và mờ hẳn khi hero đi qua 85% (scroll-driven) |
| Khối nội dung hiện theo cuộn | Mọi khối `.reveal` trượt lên 32px và rõ dần đúng theo độ cuộn, xong trong 30vh đầu tiên kể từ lúc chạm đáy màn hình. Cuộn ngược thì lùi lại (scroll-driven) |
| Ảnh nền mờ trôi | Ảnh nền mờ trong khung bài dự án trôi ngược chiều cuộn, tạo chiều sâu; ảnh chính đứng yên (scroll-driven) |
| Nút viền, nút liên hệ | Màu nhấn dâng từ dưới lên khi rê chuột |
| "Xem dự án ↗" | Gạch chân chạy dần ra, mũi tên nhích chéo lên |
| Nút gửi form | Vòng xoay khi đang gửi, gửi xong hiện "Đã gửi ✓" trong 3 giây |
| Nhấn nút | Mọi nút lún nhẹ (thu nhỏ 3–5%) khi bấm |
| Ô Cơ hội / Thách thức có nguồn | Cả ô là link mở trang nguồn trong tab mới. Không hiện tên nguồn. Rê chuột hoặc focus bằng bàn phím thì ô sáng viền, nhích lên và hiện ↗. Trình đọc màn hình đọc kèm "(mở nguồn trong tab mới)" |
| Nút VI / EN | Ở thanh trên cùng, cạnh nút sáng/tối. Khối màu trượt sang ngôn ngữ vừa chọn rồi trang tải lại bằng ngôn ngữ đó, đúng chỗ đang đọc |
| Câu định vị hiện dần | Từng chữ hiện mờ dần, nổi nhẹ lên, cả câu xong trong khoảng 1 giây (trước đây là gõ từng ký tự, mất khoảng 7 giây). Trình đọc màn hình đọc cả câu một lần |
| Tab SWOT | 4 tab có ARIA `tablist`. Bấm hoặc dùng phím ←, →, Home, End. Nội dung đổi có hiệu ứng mờ và trượt. Mục nào trống thì không có tab |
| Dải chữ chạy | Lấy các điểm mạnh chạy ngang liên tục (48 giây một vòng), rê chuột vào thì dừng. Đây là animation lặp duy nhất còn lại trên trang |
| Mục tiêu dạng timeline | Hai cột ngắn hạn và dài hạn. Đường dọc đổ màu từ trên xuống theo độ cuộn, tới mốc nào thì chấm mốc đó sáng lên và nảy nhẹ; cuộn ngược thì rút lại (scroll-driven) |
| Dự án dạng bài Instagram | Mũi tên ‹ › (hoặc phím ← → khi đang ở trong khung, hoặc bấm vạch tiến độ) chuyển dự án, quay vòng từ cuối về đầu. Ảnh cũ trượt ra, ảnh mới trượt vào (0.52s); ô chữ cũ mờ đi, ô mới trượt nhẹ 28px và hiện dần. Chấm giữa hàng biểu tượng lật ảnh trong cùng dự án, chú thích ảnh hiện dưới hàng biểu tượng; quay lại dự án vẫn đúng ảnh đang xem. Điện thoại vuốt ảnh: lật hết ảnh trong bài rồi sang dự án kế, vừa vuốt thì không mở ảnh lớn. ♡ bấm thì đỏ và nảy (chỉ trang trí, không lưu). Bấm nhanh liên tục không kẹt bài. Trình đọc màn hình nghe "Dự án 2/5: tên". Giảm chuyển động: đổi bài ngay, không trượt |
| Xem ảnh lớn | Bấm ảnh để phóng to, chuyển ảnh bằng ← →, Esc hoặc bấm nền để đóng, trả focus về ảnh vừa bấm |
| Menu theo vị trí cuộn | Mục đang xem được tô màu. Thanh tiến độ cuộn ở trên cùng chạy bằng CSS `scroll(root)`, không cần JS nghe sự kiện cuộn (trình duyệt cũ vẫn dùng JS) |
| Sáng/tối | Nút chuyển, lưu vào `localStorage`, đặt theme trước khi trang hiện nên không chớp màu. Mặt trời xoay lặn xuống, mặt trăng mọc lên |
| Form liên hệ | Gửi qua Formspree bằng `fetch`, báo lỗi bằng tiếng Việt, có ô bẫy spam. Không có endpoint thì ẩn form |
| Ẩn phần trống | Trường trống thì ẩn phần đó và mục menu tương ứng, đánh số lại các section |
| Sticker dán lên khung | Hero: 5 sticker ẩn sau rèm mở đầu, rèm vén xong thì lần lượt "đập" xuống (phóng 150% → 95% → 100%, cách nhau 0.14 giây). Cuộn khỏi hero thì sticker trôi lên nhanh hơn trang, mỗi cái một độ sâu (tới 45vh), như ở gần mắt hơn. Sticker ở các khung khác: neo vào góc hoặc cạnh khung, vắt ngang viền; hạ từ trên xuống, phóng 145% rồi ép xuống 95% và nảy về 100% theo độ cuộn, cuộn ngược thì nhấc lên (scroll-driven; Firefox thì nằm sẵn tại chỗ). Rê chuột vào khung: sticker trên khung đó nhích lên 4px, nghiêng thêm 4°. Sticker trên khung KUNST đi theo khung khi khung dạt trái/phải. Giảm chuyển động: nằm sẵn, không hiệu ứng |
| Giảm chuyển động | Người dùng bật `prefers-reduced-motion` thì tắt chữ bay, câu hiện dần, dải chữ chạy, viền sáng và nút nhích theo chuột. Khối trượt đặt thẳng vào chỗ, đường kẻ dưới tiêu đề hiện sẵn. Toàn bộ hiệu ứng scroll-driven cũng tắt (nội dung hiện sẵn, timeline tô sẵn), chỉ giữ thanh tiến độ vì nó chỉ báo vị trí |
| Đã bỏ theo phong cách B | 3 quả cầu trôi và vòng tròn xoay ở hero, con trỏ nhấp nháy, mũi tên nhún ở nút "Chi tiết", nút liên hệ lơ lửng |
| Khung KUNST + đĩa than "Về tôi" (thay card stack từ 02/12) | Khi khối ảnh hiện 30% trong màn hình: 3 khung rơi vào chỗ (mờ → rõ, trồi lên 28px, mỗi khung trễ 80ms), đồng thời đĩa lăn từ ngoài mép trái màn hình vào (1.1s, quay theo chiều kim đồng hồ) cho tới khi tâm đĩa nằm đúng mép màn hình. Lăn xong thì đĩa tự quay 60°/s (6 giây một vòng). Khi cuộn: đĩa quay thêm 0.45°/px (xuống quay tới, lên quay lui), phần quay thêm nhả dần 12% mỗi khung hình nên chậm êm về tốc độ phát. Ra khỏi màn hình thì dừng vòng `requestAnimationFrame`. Rê chuột hoặc focus vào khung: khung lẻ dạt trái, khung chẵn dạt phải 18px, nhấc 6px, nghiêng còn 40%, phóng 4%, bóng đậm hơn và nổi lên trên. Rê vào khung giữa thì đĩa trượt ra thêm. Bấm khung mở ảnh lớn. Bật giảm chuyển động: hiện sẵn trạng thái cuối, đĩa không quay |
| Card stack ảnh "Về tôi" (đã thay) | 3 thẻ ảnh chồng ở giữa, thẻ đầu nằm trên cùng, bóng đổ rõ hơn. Mỗi thẻ sâu hơn lệch lên 8px, nghiêng thêm 2°, nhỏ đi 3% và mờ dần. Khi card stack hiện 30% trong màn hình (IntersectionObserver), các thẻ xòe ra thành hàng ngang cách đều, nghiêng về 0, mỗi thẻ trễ 80ms, chạy 0.7s với `cubic-bezier(0.2, 0.8, 0.2, 1)`. Rê chuột vào thẻ trên cùng (hoặc thẻ bất kỳ khi đã xòe) thì thẻ nhấc lên 6px và bóng đổ đậm hơn. Dưới 768px xòe thành cột dọc so le trái phải. Bật giảm chuyển động thì hiện luôn trạng thái đã xòe, không animation. Alt của ảnh lấy từ `mo_ta`, bấm ảnh để phóng to |
| Bộ ảnh trong bài dự án | Dự án có `bo_anh` hiện chấm chỉ số dưới ảnh. Bấm ảnh thì lightbox mở đúng ảnh đang xem và lật trong bộ ảnh đó |
| Video trong lightbox | Ảnh bìa có nút ▶. Bấm thì lightbox phát video có tiếng và thanh điều khiển (bật giảm chuyển động thì không tự phát, người xem tự bấm ▶). Lật sang mục khác hoặc đóng hộp thì video dừng và gỡ nguồn, không còn tiếng chạy ngầm. Phím ← → trên video dùng để tua |

**Kiểm tra (02/12/2026):** chạy `python -m http.server` và dùng Playwright mở trang ở 375px và 1280px với hồ sơ của Hân, hồ sơ mẫu, hồ sơ trống và JSON sai cú pháp. Kết quả 40/40 đạt:

- console không có lỗi hay cảnh báo, không có request lỗi
- không có chữ `undefined`, `null`, `false`, và trang không tràn ngang
- 4 tab SWOT bấm chuột và bàn phím đều đổi nội dung đúng
- mọi chip lọc hiện đúng số dự án
- lightbox mở, chuyển ảnh, đóng và trả focus đúng
- theme được nhớ sau khi tải lại trang
- chế độ giảm chuyển động hiện ngay toàn bộ nội dung

**Kiểm tra scroll-driven (02/12/2026):** Edge headless qua DevTools Protocol, cuộn tới từng mốc rồi đọc giá trị đã tính, ở 375, 1280 và 1700px:

- cả 24 khối: chưa chạy khi mép trên ở 92% màn hình, rõ hẳn khi ở 55%
- hero ở 25%, 50%, 85% chiều cao: độ rõ 0.68, 0.35, 0; tụt lại 76, 151, 234px (1280px)
- gạch tiêu đề vẽ được 25%, 67%, 100% khi tiêu đề ở 85%, 70%, 45% màn hình
- timeline đổ 32%, 68%, 100% đúng vị trí dải 59%; chấm mốc sáng đúng lượt
- cuộn chạm đáy: thanh tiến độ đầy, tiêu đề và link Liên hệ rõ hẳn
- đổi bộ lọc dự án rồi về "Tất cả": thẻ không bị kẹt mờ
- không tràn ngang; console không lỗi
- giảm chuyển động: mọi khối rõ sẵn, hero đứng yên, timeline tô sẵn

**Kiểm tra sticker (02/12/2026):** Edge headless qua DevTools Protocol ở 375, 1024 và 1280px:

- bản dán lên viền: 25 sticker ở máy tính, 22 ở điện thoại; đủ ảnh, không lỗi tải (kiểm lại sau khi thay bộ WebP: vẫn đủ 25, không tràn ngang ở 375/768/1024/1280px); sticker trong tab SWOT đang ẩn hiện đúng khi mở tab
- hero: rèm vén xong cả 5 sticker rõ hẳn, cỡ 100%; cuộn nửa màn hình thì trôi lên 89–267px theo độ sâu
- sticker thường: rõ hẳn và đúng cỡ khi mép trên ở 55% màn hình; cuộn chạm đáy không còn sticker mờ
- không tràn ngang ở 375, 414, 768, 1024, 1280px (bản đầu cành hoa trên khung 3 làm tràn 1px ở điện thoại, đã kéo vào)
- console không lỗi do sticker

**Kiểm tra bài đăng Instagram (02/12/2026):** Playwright + Edge ở 375 và 1280px, giao diện tối, sáng và bản tiếng Anh:

- mũi tên tới, lui và quay vòng (1 → 5) đổi đúng ảnh và chữ; luôn chỉ còn 1 bài và 1 ô chữ hiện sau khi chuyển, kể cả bấm liền 5 lần
- chấm thứ 3 ở dự án Nhiếp ảnh: hiện đúng ảnh và chú thích, bấm ảnh thì lightbox mở ở "3 / 5"
- phím → khi đang ở trong khung, ♡ bật/tắt, vuốt trái/phải (lật ảnh trong bài rồi mới sang dự án, quay lại vẫn đúng ảnh), vuốt xong không mở lightbox
- giảm chuyển động: đổi bài ngay; không tràn ngang; không có chữ `undefined`/`null`; console không lỗi

## 6. Việc còn lại

- Bổ sung liên hệ còn thiếu: email, LinkedIn. GitHub đã có.
- Nếu muốn có form: tạo form trên https://formspree.io, dán endpoint vào `formspree_endpoint`.

## 7. Vấn đề gặp phải

| Vấn đề | Cách xử lý |
|---|---|
| Hai video là trang Behance và Readymag, không xem được code | Dựng lại hiệu ứng bằng HTML, CSS, JS thuần dựa trên quan sát khung hình |
| Máy chưa có `git` và `gh` trong PATH | Dùng git đi kèm GitHub Desktop. Tài khoản GitHub đã đăng nhập sẵn |
| Chrome chặn ES module khi mở file trực tiếp (`file://`), trang trắng | Thêm một đoạn script thường hiện hướng dẫn chạy `python -m http.server` |
| `append()` của DOM in giá trị `false` thành chữ "false" khi thiếu sở thích | Lọc bỏ phần trống trước khi `append`. Thêm "false" vào danh sách chữ cần dò khi kiểm tra |
| Trên màn hình 375px, tab "Điểm mạnh" và "Thách thức" gãy hai dòng, nhãn ngành gãy dòng | Thu nhỏ vòng chữ cái và khoảng đệm trên mobile, không cho nhãn tab xuống dòng |
| Không có `gh` để bật GitHub Pages bằng lệnh | Chủ repo bật thủ công trong Settings → Pages |
| Đã bật Pages nhưng trang vẫn 404, không có lần build nào | Nguồn Pages đang là "GitHub Actions" nên cần workflow. Thêm `.github/workflows/pages.yml` theo mẫu Static HTML của GitHub. Mỗi lần push lên `main` tự deploy, khoảng 1 phút. Đã kiểm tra lại trang thật: 40/40 đạt (về sau nguồn Pages được đổi sang nhánh, xem dòng dưới) |
| Deploy báo ✗ "Deployment failed, try again later." ở lần push đĩa than | Repo đang có hai cơ chế deploy chạy song song: `pages.yml` của mình và `pages-build-deployment` của GitHub (chạy vì nguồn Pages lúc này là nhánh `main`). Hai bên đẩy cùng lúc thì đụng nhau. Trang thật vẫn có bản mới nhờ `pages-build-deployment`. Chủ trang chọn xoá `pages.yml`, chỉ giữ một cơ chế, hết luôn cảnh báo Node.js 20. File `.nojekyll` giữ nguyên để GitHub phục vụ thẳng HTML, không qua Jekyll |
| Ảnh chưa có nhưng nếu ghi sẵn đường dẫn sẽ gây lỗi 404 trong console | Để trống trường `anh` cho đến khi có file. Nếu ghi sai tên file, trang tự bỏ khung ảnh |
| Card stack: nếu quan sát cả section với ngưỡng 0.3 thì trên điện thoại không bao giờ xòe, vì section "Về tôi" cao hơn 3 lần màn hình | Quan sát chính khối card stack thay vì cả section |
| Card stack: chú thích ảnh ở 1280px bị cắt "…" vì thẻ chỉ rộng khoảng 150px | Cho chú thích xuống tối đa 2 dòng, chừa thêm khoảng trống dưới hàng thẻ |
| Ảnh mới ở định dạng `.jfif`, 1–2 MB mỗi ảnh | Chuyển sang `.jpg`, cạnh dài tối đa 1600px, mỗi ảnh 68–303 KB. Thêm `*.jfif` vào `.gitignore` để ảnh gốc không lên repo |
| SWOT ở 1280px: thẻ có ảnh cao gấp đôi thẻ chữ, cột bên cạnh trống một khoảng lớn | Thẻ có ảnh chiếm 2 hàng lưới, phần cao thừa dồn xuống hàng 2 để hai thẻ chữ xếp sát nhau |
| Dự án: thẻ chưa có ảnh thấp lùn, lưới thẻ lởm chởm | Thêm bìa chữ cùng tỉ lệ 16:10 với ảnh, các thẻ trong một hàng cao bằng nhau (sau này đổi sang cùng chiều cao với khung ảnh hiện trọn) |
| Ảnh khung KUNST: 3 khung chồng nhau, khung 3 bị cụt góc dưới ở mép ảnh, ảnh đĩa gửi kèm là ảnh trắng | Chỉ tách khung 3 rồi dùng lại 3 lần; vá góc cụt bằng phần giấy đối xứng; đĩa vẽ bằng CSS |
| Edge headless chụp trang ra khung ảnh trống (ảnh lazy chưa kịp vẽ) | Viết script điều khiển Edge qua DevTools Protocol bằng node: chờ mọi ảnh tải và decode xong rồi mới chụp, đọc console, giả lập rê chuột và giảm chuyển động |
| Ảnh poster dọc và giấy chứng nhận bị phóng to, không thấy toàn sản phẩm | Khung 16:10 + `cover` cắt ảnh. Đổi sang khung cao cố định + `contain` + nền mờ từ chính ảnh. Đã chụp kiểm tra bằng Edge: poster menu hiện đủ từ tiêu đề tới chân, nhãn "N ảnh" vẫn nằm trên |
| Sau khi đồng bộ thời lượng, khối trượt của menu chậm hơn (0.7s) và lệch 2.7px khi test đo | Khối trượt là phản hồi khi bấm nên dùng mức nhanh 0.3s |
| Poster menu có 2 số điện thoại | Pixel hóa ô số điện thoại, giữ dòng "Liên hệ thông qua". Kiểm tra 12 khung hình video: video không hiện số điện thoại |
| Mở lightbox thì Chrome đặt focus vào thẻ video dù đang ẩn, phím ← → không lật ảnh | Chỉ nhường phím ← → cho video khi video đang hiện; nếu focus rơi vào video ẩn thì chuyển về nút Đóng |
| Chromium của Playwright không phát được H.264, server thử `python -m http.server` không hỗ trợ tua (HTTP Range) | Kiểm tra video bằng Edge; khi trích khung hình thì tải video thành blob trước. GitHub Pages hỗ trợ tua bình thường |
| Hai phiên Claude cùng sửa một thư mục, dễ ghi đè lên nhau | Hai phiên nhắn nhau chia rõ file và hàm của mỗi bên. Mỗi bên chỉ commit phần của mình, kiểm tra chung trước khi commit |
| Đổi ngôn ngữ xong trang nhảy lệch 130–400px so với chỗ đang đọc, vì chữ tiếng Anh dài ngắn khác tiếng Việt | Nhớ section đang đọc và khoảng cách tới mép trên của nó, thay vì nhớ số pixel. Sau khi sửa: lệch 0px |
| Bản mẫu chưa có bản dịch, gọi file dịch sẽ báo lỗi 404 trong console | Bản mẫu không gọi file dịch: giao diện tiếng Anh, nội dung mẫu giữ tiếng Việt |

**Kiểm tra khung KUNST + đĩa than (02/12/2026):** Edge qua DevTools Protocol ở 375px và 1280px, giao diện tối và sáng, bản VI và EN. Đạt: 3 khung hiện đúng 3 ảnh, nhãn đĩa đúng tên; cuộn xuống 300px thì đĩa quay tới (271° → 443°), cuộn lên 150px thì quay lui (→ 377°); rê chuột khung giữa thì khung dạt phải 18px, nghiêng −6° → −2.4°, đĩa trượt từ −52% ra −60%; rê khung đầu thì dạt trái 18px; chú thích hiện trên lề giấy ở 1280px, ẩn ở 375px; giảm chuyển động thì hiện ngay, đĩa không quay; không tràn ngang; console không lỗi.

**Kiểm tra đĩa to + tự quay (02/12/2026):** Edge ở 375px, 1024px và 1280px. Đạt: đĩa 370px ở 1280px, 367px ở 1024px, 194px ở 375px, tâm đĩa nằm ở mép trái chồng khung; tự quay khoảng 61° mỗi giây; cuộn 200px thì quay nhanh thêm; cuộn ra khỏi phần "Về tôi" thì góc đứng yên, quay lại thì quay tiếp; không tràn ngang ở cả 3 cỡ; console không lỗi.

**Kiểm tra hai ngôn ngữ (02/12/2026):** Playwright ở 375px và 1280px. Kết quả 34/34 đạt: mặc định tiếng Việt; bấm EN thì URL có `?lang=en`, `<html lang="en">`, menu, tiêu đề, tab SWOT, chip lọc và dòng số báo đều tiếng Anh; quét toàn trang tiếng Anh không sót chữ Việt (trừ tên riêng); lọc theo thẻ đã dịch vẫn đúng; ảnh vẫn hiện; giữ đúng chỗ đang đọc; vào lại trang vẫn nhớ EN; bấm VI về tiếng Việt; bản mẫu tiếng Anh và chế độ giảm chuyển động chạy đúng; console sạch. Bộ kiểm tra chung 44/44 và bộ kiểm tra nút 14/14 vẫn đạt.

**Kiểm tra nút (02/12/2026):** Playwright ở 375px và 1280px. Kết quả 14/14 đạt: khối trượt khớp mục đang chọn (lệch dưới 1px) ở menu, tab SWOT và chip lọc; menu đúng thứ tự; link GitHub đúng; nút "Chi tiết" nhích theo chuột; bật giảm chuyển động thì viền không quay, nút không nhích; console không lỗi. Bộ kiểm tra chung vẫn 44/44 đạt.

**Kiểm tra video Canva (02/12/2026):** Edge ở 375px và 1280px, có và không có giảm chuyển động, cả bản VI và EN. Bộ mới 42/42 đạt: section Thiết kế hiện 2 mục; nút ▶ và nhãn đọc màn hình đúng; video không tải trước khi bấm; bấm thì phát (giảm chuyển động thì không tự phát); lật sang ảnh hoặc đóng hộp thì video dừng và gỡ nguồn; thẻ dự án lật ảnh → video; bản EN đúng chữ; console không lỗi. Chạy lại các bộ cũ: card stack 56/56, phong cách B 48/48, chung 44/44, nút 14/14, song ngữ 34/34.

**Kiểm tra phong cách B (02/12/2026):** Playwright ở 375px và 1280px, có và không có giảm chuyển động. Bộ mới 48/48 đạt: chỉ còn tối đa 1 animation lặp (dải chữ chạy); câu định vị hiện đủ; dòng số báo và nhãn section đúng; serif nghiêng đúng 4 chỗ; viền sáng chạy đúng 1 vòng (tắt khi giảm chuyển động); đường kẻ chạy ra hết; không tràn ngang; console không lỗi. Chạy lại các bộ cũ: card stack 56/56, chung 44/44, nút 14/14.

**Kiểm tra card stack (02/12/2026):** Playwright ở 375px và 1280px, có và không có giảm chuyển động. Kết quả 56/56 đạt: ban đầu đang chồng, thứ tự lớp và độ mờ đúng; sau khi cuộn tới thì xòe (hàng ngang cách đều 18px ở 1280px, cột dọc ở 375px); hover nhấc đúng 6px; alt đúng `mo_ta`; lightbox mở đúng ảnh; bộ 5 ảnh thiên văn lật được; không tràn ngang; console không lỗi.
