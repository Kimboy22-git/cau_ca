# BÁO CÁO KIỂM THỬ – v1.0 (23/12/2026)

Môi trường: Chromium không giao diện, 1280×760 và 390×844 cảm ứng.

## Kết quả
| Bộ kiểm thử | Kết quả |
|---|---|
| Hệ thống (`tests/sys.js`) | 39/39 đạt |
| Chơi thật bằng cảm ứng, đồng hồ thật (`tests/live.py`) | 16/16 đạt |
| Bot chơi hết cốt truyện (`tests/bot.py`) | Tới nhiệm vụ 19/19, 0 lỗi |
| Boss (`tests/boss.js`), 12 trận mỗi con | Vua Hàm 12, Kraken 12, Hải Long 12, Leviathan 9 |

Bộ hệ thống phủ: mọi nút trong mọi bảng có hàm xử lý, 70 loài đều có thể xuất hiện, bán, kho, 5 loại khách, nâng cấp, tàu, thuyền viên, thủy cung, đội tàu, 8 vùng, 10 sự kiện, cướp biển, trục vớt, chìm tàu, tàu kéo, chống bế tắc, 19 nhiệm vụ, tệp lưu hỏng, 100 ngày chợ.

## Tiến trình của bot (6 giờ mô phỏng)
| Phút | Cấp | Tổng thu | Loài | Vùng |
|---|---|---|---|---|
| 30 | 9 | 21.001 | 15 | 4 |
| 90 | 17 | 132.388 | 35 | 5 |
| 180 | 25 | 1.284.211 | 48 | 7 |
| 270 | 32 | 3.438.277 | 54 | 8 |
| 360 | 39 | 8.392.153 | 57 | 8 |

Boss: Vua Hàm phút 119, Kraken 129, Hải Long 252, Leviathan 273.

## Giới hạn, chưa kiểm chứng
- **Chưa có người thật chơi thử.** Bot phản xạ đều tay và né cá quá sức nên gần như không sổng cá; người chơi sẽ sổng nhiều hơn và đi chậm hơn.
- Trong lượt bot, trận boss được tính thắng tự động; khả năng thắng boss kiểm tra riêng bằng `tests/boss.js`.
- Nhiệm vụ cuối cần 60 loài; bot dừng ở 57–58 vì không săn cá theo giờ và thời tiết. Logic hoàn thành đã được kiểm bằng `tests/sys.js`.
- Chưa thử trên Safari, Firefox và điện thoại thật. Âm thanh chỉ kiểm tra không gây lỗi, chưa nghe đánh giá.
