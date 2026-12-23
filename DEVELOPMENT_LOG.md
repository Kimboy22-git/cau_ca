# NHẬT KÝ PHÁT TRIỂN

## Kiến trúc
HTML, CSS, JavaScript thuần, không thư viện, không bước build. Mở `index.html` là chạy.

| Tệp | Vai trò |
|---|---|
| js/data.js | Toàn bộ nội dung |
| js/core.js | Trạng thái, lưu, chỉ số, thời gian, âm thanh |
| js/art.js | Vẽ cá, tàu, nhân vật, biểu tượng |
| js/economy.js | Chợ, đơn hàng, đội tàu, nhiệm vụ, sinh cá |
| js/world.js | Biển, sự kiện, radar, cướp biển |
| js/fishing.js | Câu cá, trục vớt |
| js/boss.js | 4 trận boss |
| js/ui.js | HUD, bảng, thoại |
| js/main.js | Vòng lặp, cảng, nhập liệu |

## Lỗi đã tìm thấy khi kiểm thử và đã sửa
| Lỗi | Cách phát hiện |
|---|---|
| Từ boss thứ hai trở đi không bắn được lao (hồi chiêu không đặt lại) | Mô phỏng boss |
| Hạch của Leviathan nằm sau lưng, không thể bắn trúng | Mô phỏng boss |
| Nền nước thiếu nửa màn hình khi lặn sâu | Ảnh chụp |
| Màn hình dọc: phần lớn cá bơi ngoài khung nhìn | Chơi bằng cảm ứng |
| Sự kiện biển gần như không xuất hiện khi câu liên tục | Thống kê bot |
| Bộ đếm "vùng biển đã mở" luôn bằng 0 | Bot |
| Xác tàu chắn nút thả câu khi chưa có móc | Chơi bằng cảm ứng |
| Nút "Thả câu" bị cắt chữ trên điện thoại | Ảnh chụp |

## Cân bằng
- Ban đầu cá hiếm quá dễ: người chơi trung bình bắt 98% cá Buồm khi thiếu cần. Đã thêm hệ số theo độ hiếm và phạt mạnh khi cần yếu; còn 23%.
- Boss đầu tiên bị hạ sau 15 giây; đã giảm sát thương lao và tăng máu xúc tu, hạch.
- Đang ở: v1.0. Việc tiếp theo xem ROADMAP.md.
