# Quy ước ứng dụng đặt phòng họp

Tham chiếu bố cục hai màn mới trong `docs/design/rooms.png` và `docs/design/my-bookings.png`.

1. Nút hành động chính và mục điều hướng đang chọn dùng màu đỏ `#b3121b`.
2. Ngày hiển thị cho người dùng theo dạng `dd/mm/yyyy`, ví dụ `14/12/2026`, kể cả ô chọn ngày khi trình duyệt dùng định dạng khác. Dữ liệu gửi và lưu dùng `yyyy-mm-dd`. Xóa ngày ở màn Phòng họp thì trở về hôm nay và danh sách phòng vẫn dùng được.
3. Danh sách phòng và lịch đặt hiển thị bằng thẻ. Trên điện thoại, thẻ đọc và thao tác được mà không cần cuộn ngang.
4. Màn “Phòng họp” cho chọn ngày, xem sức chứa và giờ đã đặt của từng phòng trong ngày đó. Đổi ngày cập nhật các khung giờ. Nút đặt trên thẻ mở form với đúng phòng và ngày đang chọn.
5. Màn “Lịch của tôi” chỉ hiển thị lịch của người dùng thử Nam, gồm cả lịch đã hủy. Mỗi thẻ có tên cuộc họp, phòng, ngày, giờ và trạng thái. Lịch đã hủy không còn nút hủy.
6. Hủy lịch chuyển trạng thái thành “Đã hủy” và giữ bản ghi sau khi tải lại trang. Lịch đã hủy không chặn lượt đặt mới cùng phòng, ngày và khung giờ.
7. Trước khi hủy, web hỏi xác nhận. Từ chối giữ nguyên lịch. Xác nhận mới đổi trạng thái.
8. Mọi thông báo dành cho người dùng, kể cả xác nhận, thành công và lỗi, đều bằng tiếng Việt.
9. Danh mục phòng chỉ để xem và chọn đặt. Giao diện không có chức năng thêm, sửa hoặc xóa phòng và không yêu cầu đăng nhập.
10. Các thẻ lấy nội dung từ dữ liệu ứng dụng. Không đưa tên người, ảnh hay bản ghi minh họa chỉ có trong mockup vào giao diện hoặc dữ liệu mẫu.
