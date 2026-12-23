# Ocean Tycoon – Đế chế đại dương

Game câu cá và kinh doanh thủy sản chạy trên trình duyệt. Từ chiếc thuyền gỗ của ông, đi qua 8 vùng biển, ghi nhận 70 loài, hạ 4 boss và dựng nên đế chế của mình.

HTML, CSS và JavaScript thuần: không thư viện, không cần build.

## Chơi
Tải repo về rồi mở `index.html`. Chơi được trên máy tính và điện thoại.

| Thao tác | Phím / chạm |
|---|---|
| Lái thuyền, đưa mồi | Giữ chuột hoặc ngón tay, WASD |
| Hành động, giật cần, kéo dây | Space, hoặc giữ màn hình khi kéo |
| Nghiêng cần | A / D, hoặc nửa trái / phải màn hình |
| Radar, bắn lao | R, F |
| Hải đồ, khoang, sách cá, nhiệm vụ | M, I, B, J |

Tiến trình lưu trong trình duyệt. Muốn chuyển máy, dùng mã lưu trong Menu.

## Cấu trúc
- `js/data.js`: toàn bộ nội dung (cá, vùng biển, trang bị, nhiệm vụ). Thêm nội dung mới tại đây.
- `js/core.js`, `economy.js`, `world.js`, `fishing.js`, `boss.js`, `ui.js`, `art.js`, `main.js`: các hệ thống của game.
- `tests/`: kiểm thử tự động.

## Kiểm thử
```
pip install playwright && playwright install chromium
python tests/ev.py tests/sys.js   # các hệ thống
python tests/live.py              # chơi thật bằng cảm ứng (cần Pillow)
python tests/bot.py 6             # bot chơi 6 giờ mô phỏng
```

## Tài liệu
[Thiết kế](GAME_DESIGN_DOCUMENT.md) · [Lộ trình](ROADMAP.md) · [Nhật ký](DEVELOPMENT_LOG.md) · [Báo cáo kiểm thử](TEST_REPORT.md)
