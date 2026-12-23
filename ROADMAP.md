# ROADMAP

## Đã xong (v1.0)
- [x] Biển nhìn từ trên: lái thuyền, đảo, đá, băng trôi, xoáy nước, sét, ngày đêm, 5 kiểu thời tiết
- [x] Câu cá mặt cắt dưới nước, 11 kiểu vùng vẫy, 4 kỹ năng cần
- [x] 70 loài, 8 vùng, 4 boss, 10 sự kiện
- [x] Chợ, tin tức, đơn hàng, uy tín, kho lạnh, thủy cung, đội tàu, thuyền viên
- [x] Cốt truyện 19 chương, nhiệm vụ vùng, thành tựu, bách khoa, thống kê
- [x] Lưu tự động, 3 ô lưu, mã lưu chuyển máy
- [x] Máy tính và điện thoại; âm thanh, nhạc tổng hợp

## Nên làm tiếp
1. Chơi thử với người thật, chỉnh độ khó theo tỷ lệ sổng cá
2. Nhiệm vụ ngày và giải đấu câu cá theo tuần
3. Trang trí thủy cung, lai tạo cá cảnh
4. Vẽ thêm cảnh riêng cho đảo, có thể cập bến
5. New Game+ với biển biến dị

## Cách mở rộng
Mọi nội dung nằm trong `js/data.js`:
- Thêm cá: thêm một dòng vào `FISH_RAW` (dùng lại một trong 41 hình dáng, đổi màu và hoa văn).
- Thêm vùng, mồi, cần, dây, tàu, nhiệm vụ, thành tựu: thêm phần tử vào mảng tương ứng.
- Hình dáng cá mới: thêm vào `BODY` hoặc `SHAPES` trong `js/art.js`.
