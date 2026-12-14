# So sánh lượt A và lượt B

Hai repo dùng cùng bản gốc `52ff841` của app mẫu. Lượt A bắt đầu với mã nguồn gốc và được lưu ở `df69a30`. Lượt B bắt đầu ở `3c3f6d4`, sau khi commit quy ước và hai ảnh thiết kế, rồi được lưu ở `bf6e0f0` trước khi chỉnh sửa. Ghi chú nhóm nằm ngoài hai repo.

Hai lượt dùng cùng model `gpt-6-sol` trong hai phiên Codex CLI mới. Cả hai nhận nguyên văn nội dung `prompt-rooms.txt`.

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

Do sandbox của CLI chỉ đọc được dự án, mỗi agent trả về nội dung các tệp cần sửa. Nội dung được áp dụng ở workspace, sau đó mới build, kiểm thử trên Chrome và commit. Ảnh A/B chụp ở cùng chiều rộng 1100 px từ dữ liệu mẫu ban đầu, trước khi sửa lượt B.

- [Ảnh Phòng họp, A bên trái và B bên phải](evidence/phong-hop-a-b.png)
- [Ảnh Lịch của tôi, A bên trái và B bên phải](evidence/lich-cua-toi-a-b.png)
- [Lịch đã hủy của B sau khi tải lại](evidence/b-cancelled.png)

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B ban đầu | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Nút hành động chính và mục điều hướng đang chọn dùng màu đỏ `#b3121b`. | Đo màu CSS của nút đặt và mục đang chọn. | **Chưa đạt.** Nút đặt `#167780`, mục đang chọn `#155b65`. | **Đạt.** Nút đặt và cả hai mục điều hướng khi chọn có màu `#b3121b`. | Hai ảnh A/B và màu CSS đo trên Chrome. |
| 2 | Ngày hiển thị cho người dùng theo dạng `dd/mm/yyyy`, ví dụ `14/12/2026`, kể cả ô chọn ngày khi trình duyệt dùng định dạng khác. Dữ liệu gửi và lưu dùng `yyyy-mm-dd`. Xóa ngày ở màn Phòng họp thì trở về hôm nay và danh sách phòng vẫn dùng được. | So ngày trên thẻ, ô chọn, dữ liệu gửi và bản ghi trong SQLite. Hai ý về ô chọn và xóa ngày được cụ thể hóa sau lượt B. | **Chưa đạt.** Thẻ hiện `2026-12-14`. Form gửi giá trị ISO đúng. | **Chưa đạt.** Thẻ và chú thích hiện `14/12/2026` nhưng ô chọn hiện `12/14/2026`. Xóa ngày làm danh sách phòng biến mất. Form gửi và SQLite lưu `2026-12-19` đúng. | Ảnh Phòng họp A/B và [ô chọn ngày của B sau khi sửa](evidence/b-ngay-sau-sua.png). |
| 3 | Danh sách phòng và lịch đặt hiển thị bằng thẻ. Trên điện thoại, thẻ đọc và thao tác được mà không cần cuộn ngang. | Mở cả hai màn ở chiều rộng 390 px, kiểm thẻ và chiều rộng tài liệu. | **Đạt.** Danh sách dùng thẻ, tài liệu rộng 390 px. | **Đạt.** Danh sách dùng thẻ, tài liệu rộng 390 px. | Hai ảnh A/B và số đo ở 390 px trong Chrome. |
| 4 | Màn “Phòng họp” cho chọn ngày, xem sức chứa và giờ đã đặt của từng phòng trong ngày đó. Đổi ngày cập nhật các khung giờ. Nút đặt trên thẻ mở form với đúng phòng và ngày đang chọn. | Đổi từ 14/12 sang 15/12, so các khung giờ và bấm nút trên từng thẻ. | **Chưa đạt.** Chọn được phòng trên cả ba thẻ và thấy sức chứa. Danh sách phòng thiếu bộ lọc ngày và giờ đã đặt. | **Đạt.** Ngày 14/12 thấy Sen 09:00–10:00 và Trúc 13:30–14:30. Ngày 15/12 thấy Mai 14:00–15:30. Cả ba nút truyền đúng phòng và ngày. | Ảnh Phòng họp và kiểm giá trị đã điền trong form. |
| 5 | Màn “Lịch của tôi” chỉ hiển thị lịch của người dùng thử Nam, gồm cả lịch đã hủy. Mỗi thẻ có tên cuộc họp, phòng, ngày, giờ và trạng thái. Lịch đã hủy không còn nút hủy. | Đối chiếu lịch của Nam và Hà, hủy một lịch mới và tải lại. | **Chưa đạt.** Hiện lịch Nam, nhưng không có nhãn trạng thái và lịch đã hủy biến mất. | **Đạt.** Có phòng, ngày, giờ và nhãn trạng thái. “Phỏng vấn” của Hà vắng mặt. Thẻ đã hủy vẫn còn, nút hủy biến mất. | Ảnh Lịch của tôi và ảnh B sau khi tải lại. |
| 6 | Hủy lịch chuyển trạng thái thành “Đã hủy” và giữ bản ghi sau khi tải lại trang. Lịch đã hủy không chặn lượt đặt mới cùng phòng, ngày và khung giờ. | Hủy, tải lại, kiểm bản ghi, rồi thử đặt lại cùng khung giờ. | **Chưa đạt.** Bản ghi bị xóa và thẻ biến mất sau khi tải lại. | **Đạt.** Đặt lại Phòng Sen ngày 19/12 lúc 09:00–10:00 thành công. SQLite có hai bản ghi cùng khung giờ, một `cancelled` và một `booked`. | Ảnh B sau khi tải lại và truy vấn trực tiếp hai bản ghi SQLite. |
| 7 | Trước khi hủy, web hỏi xác nhận. Từ chối giữ nguyên lịch. Xác nhận mới đổi trạng thái. | Bấm Hủy, từ chối, rồi bấm lại để xác nhận. | **Đạt về xác nhận.** Từ chối giữ nguyên lịch. Đồng ý thực hiện thao tác hủy mô tả ở dòng 6. | **Đạt.** Hộp hỏi có tên cuộc họp. Từ chối giữ “Đã đặt”, đồng ý chuyển “Đã hủy”. | Trên cả hai bản, kiểm trạng thái trước và sau từng lựa chọn. |
| 8 | Mọi thông báo dành cho người dùng, kể cả xác nhận, thành công và lỗi, đều bằng tiếng Việt. | Thử lưu hợp lệ, giờ không hợp lệ, hủy và mô phỏng mất kết nối khi gửi form. | **Chưa đạt.** Lỗi giờ và xác nhận bằng tiếng Việt. Khi mất kết nối, form hiện `Failed to fetch`. | **Đạt.** Lỗi giờ, trùng khung giờ, đặt thành công và hủy đều bằng tiếng Việt. Khi mất kết nối, form hiện “Không thể kết nối đến máy chủ. Vui lòng thử lại.” | Gửi form với giờ kết thúc trước giờ bắt đầu, đặt trùng và ngắt yêu cầu POST trong Chrome. |
| 9 | Danh mục phòng chỉ để xem và chọn đặt. Giao diện không có chức năng thêm, sửa hoặc xóa phòng và không yêu cầu đăng nhập. | Mở các màn và kiểm các hành động trên thẻ. | **Đạt.** Có thể xem và chọn đặt, không có thao tác quản lý phòng hay đăng nhập. | **Đạt.** Ba nút trên thẻ đều đi đến form đặt. Vào được cả ba màn trực tiếp. | Ảnh Phòng họp và kiểm các nút điều hướng. |
| 10 | Các thẻ lấy nội dung từ dữ liệu ứng dụng. Không đưa tên người, ảnh hay bản ghi minh họa chỉ có trong mockup vào giao diện hoặc dữ liệu mẫu. | So thẻ với dữ liệu mẫu và đặt một lịch mới rồi mở danh sách. | **Đạt.** Hiện ba phòng và lịch mới. “Ôn tập sprint”, bản ghi chỉ có trong mockup, không xuất hiện. | **Đạt.** Cùng ba phòng và hai lịch đầu của Nam từ DB. Lịch mới xuất hiện sau khi đặt, “Ôn tập sprint” vắng mặt. | Hai ảnh A/B và kiểm luồng đặt phòng. |

## Ghi nhanh cả hai lượt

- Form cũ vẫn dùng được ở cả hai bản. A ghép form vào màn Phòng họp và chuyển sang Lịch của tôi sau khi đặt. B có mục “Đặt phòng” riêng và hiện thông báo thành công tại form. Cả hai chặn giờ kết thúc sớm hơn giờ bắt đầu.
- Đã bấm các nút chọn phòng, đặt, điều hướng, từ chối và đồng ý hủy. A còn có nút “Làm mới” và “Xem phòng họp” khi hết lịch. Tải lại trang rồi mở lại Lịch của tôi để kiểm dữ liệu ở cả hai bản.
- Build thành công ở cả hai repo với Node 22.18.0. B cũng đã chạy trên cơ sở dữ liệu tạo bằng app gốc và giữ nguyên ba bản ghi mẫu khi bổ sung cột trạng thái.

## Sửa và kiểm lại B

Chrome vẫn hiện `12/14/2026` trong ô ngày của cả Phòng họp và form đặt, dù văn bản bên cạnh hiện theo quy ước. Xóa ngày trên màn Phòng họp gây lỗi “Ngày không hợp lệ.” và làm biến mất các thẻ. Đã tái hiện lỗi khi xóa sau cả ngày 14/12 và 15/12.

B sau sửa hiển thị ngày theo `dd/mm/yyyy` trong chính ô chọn và vẫn gửi ISO. Xóa ngày ở màn Phòng họp trở về ngày hiện tại, danh sách thẻ tiếp tục hiển thị. Hai trường hợp được bổ sung vào dòng 2 của `AGENTS.md`. Đã build và kiểm lại luồng đổi ngày, điền sẵn form, đặt, hủy, tải lại và đặt lại cùng khung giờ.

## Kết luận

- A đạt **4/10**, B ban đầu đạt **9/10** và B sau sửa đạt **10/10** theo các phép kiểm trên.
- A tự chọn bố cục thẻ và hỏi trước khi hủy. Màu thương hiệu, cách hiển thị ngày, lịch phòng theo ngày và việc giữ lịch hủy là những khác biệt quan sát được khi B có quy ước.
- Điểm còn lệch ở B là định dạng trong ô chọn ngày và cách xử lý khi xóa ngày. Bản sửa đã làm rõ cả hai tình huống trong quy ước và vượt qua kiểm thử lại.
