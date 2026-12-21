# Studio 07 — HW1, HW2 & HW3

Ứng dụng React gồm Drum Kit và piano 88 phím. Không tìm thấy mã nguồn Slide 26 hoặc Lab 2 trong thư mục làm việc; âm thanh được tổng hợp bằng Web Audio API, không phải sample gốc.

## Chạy

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. `npm run build` tạo bản production; `npm test` chạy kiểm thử. Trình duyệt cần hỗ trợ Web Audio và chỉ cho phép khởi tạo âm thanh sau thao tác người dùng.

Drum Kit dùng W A S D J K L, không lặp khi giữ phím; phím tắt tạm ngưng trong ô nhập liệu. Đồng hồ là chỉ báo trực quan dựa trên lần đánh, không phải phép đo dB âm thanh. Piano có thể chơi bằng chuột, cảm ứng hoặc Tab rồi Space/Enter. Bấm Ghi, chơi nhạc, Dừng ghi, chọn tốc độ và Phát. Stop ngắt phát lại và tắt voice. Voice thứ chín sẽ thay voice cũ nhất.

Các phép kiểm thử tự động không chứng minh đầy đủ WCAG. React DevTools Profiler và các thiết bị cảm ứng thực tế cần được kiểm tra riêng.

## HW3 — PUBG Vietnam Airdrop Arena (mô phỏng)

Chọn **Arena** trên thanh điều hướng hoặc cuộn đến cuối trang. Dữ liệu đội, điểm, kill-feed, giá, vé và G-Coin đều là dữ liệu giả lập; sản phẩm không kết nối với KRAFTON/PUBG hay cổng thanh toán. Không tìm thấy mã nguồn Lab 2 HW3 hoặc Virtual Scroller Slide 22 trong thư mục làm việc; hook và danh sách ảo được tạo mới.

- Đồng hồ dựa trên thời điểm đích và `Date.now()` cộng độ lệch server; đồng bộ lại khi tab hiển thị. Độ lệch trong demo là 0, không có đồng bộ giờ server thực.
- Trước giờ mở: WARMUP. Sau giờ mở và trước hạn nếu còn hàng: AIRDROP_LIVE. Trong khoảng mở mà tồn kho bằng 0: LOOTED_OUT. Từ thời điểm hết hạn: EXPIRED (ưu tiên cao hơn hết hàng).
- API và kho lưu trong bộ nhớ của tab; tải lại trang tạo phiên mới. Không có tài khoản, tính bền vững, nhiều người dùng hay bảo đảm đồng thời giữa các tab. Có thể bấm **Mô phỏng hết hàng trên server**, sau đó **Nhận ngay** để xem lỗi 409 và rollback; bấm **Đồng bộ tồn kho** để cập nhật số lượng thực trong mô phỏng.
- Bảng xếp hạng lọc theo tên, sắp xếp WWCD/placement/kills; kill-feed lọc theo đội và chỉ render cửa sổ hàng gần vùng nhìn thấy.
- `npm test` kiểm tra mô hình, timer, mock API, UI và virtualization. Kiểm tra Chrome desktop/màn hình hẹp: chạy `npm run build`, chạy `npm run preview -- --host 127.0.0.1` trong một terminal, sau đó chạy `node scripts/arena-browser.mjs` trong terminal khác. Script mặc định dùng Chrome tại `C:/Program Files/Google/Chrome/Application/chrome.exe`; đặt biến `CHROME_PATH` nếu cần.

Chi tiết ba lỗi thực sự đã phát hiện và sửa: `AI_FAILURE_AUDIT.md`.
