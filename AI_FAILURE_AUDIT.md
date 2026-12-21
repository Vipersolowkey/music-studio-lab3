# AI Failure Audit — HW3

Các lỗi dưới đây được phát hiện trong quá trình triển khai Arena bằng cách viết kiểm thử tái hiện; mỗi kiểm thử đã thất bại trước khi sửa và thành công trong lần chạy cuối. Không coi dữ liệu mô phỏng là dữ liệu giải đấu thật.

## 1. Server chấp nhận nhận vật phẩm đã hết hạn
- **Biểu hiện:** Kiểm thử `server rejects a claim after the drop expires` nhận kết quả `{ stock: 1 }` thay vì lỗi 409.
- **Nguyên nhân:** Mock API ban đầu chỉ kiểm tra lượng hàng và trạng thái đã nhận, không kiểm tra thời gian mở/hết hạn tại thời điểm server xử lý.
- **Cách sửa:** Lưu định nghĩa drop trong mock API và kiểm tra trạng thái dựa trên đồng hồ khi thực hiện claim; trả 409 nếu chưa mở hoặc đã hết hạn.
- **Xác minh:** Chạy `npm test`; kiểm thử nêu trên xác nhận request sau hạn bị từ chối.

## 2. Cho phép nhận khi tải tồn kho thất bại
- **Biểu hiện:** Kiểm thử `does not permit a claim when inventory loading fails` phát hiện nút Nhận ngay vẫn hoạt động sau lỗi tải.
- **Nguyên nhân:** Giao diện xóa trạng thái loading khi request thất bại nhưng không phân biệt dữ liệu đã tải thành công với dữ liệu khởi tạo cũ.
- **Cách sửa:** Thêm trạng thái sẵn sàng cho dữ liệu tồn kho; chỉ cho claim sau khi tải thành công và khóa cả ở handler lẫn nút.
- **Xác minh:** Kiểm thử nêu trên kiểm tra thông báo lỗi và nút nhận bị vô hiệu hóa.

## 3. Chấp nhận phản hồi tồn kho thiếu dữ liệu
- **Biểu hiện:** Kiểm thử `rejects an incomplete inventory response rather than using stale stock` không thấy thông báo lỗi khi API trả `{}`; giao diện tiếp tục dùng tồn kho cũ.
- **Nguyên nhân:** Logic dự phòng giá trị cũ coi dữ liệu thiếu là hợp lệ và đánh dấu việc tải thành công.
- **Cách sửa:** Kiểm tra response phải chứa số nguyên hợp lệ trong khoảng tồn kho cho tất cả drop trước khi bật thao tác nhận.
- **Xác minh:** Kiểm thử nêu trên yêu cầu thông báo lỗi và nút nhận bị vô hiệu hóa.
