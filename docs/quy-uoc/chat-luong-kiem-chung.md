# Kiểm chứng và chất lượng

## Rút gọn
<!-- SUMMARY START -->
- **NT 4** — Chứng minh bằng kiểm đúng đường đi.
- **C.2** — Đối chứng, đột biến và hồi quy.
- **C.12** — Phép kiểm mục tiêu và bộ cổng đầy đủ.
- **C.27** — Tối đa ba vòng xử lý.
<!-- SUMMARY END -->

## Toàn văn áp dụng

### NT 4 — Chứng minh bằng kiểm đúng đường đi (2026-12-09)

Đọc đầu ra, log và mã thoát thực tế. Khi có thay đổi luồng người dùng, dựng hệ thử và mở trình duyệt thật. Mọi truy vấn mới chạy với PostgreSQL thử nghiệm. Kiểm bằng tài khoản ít quyền nhất và với dữ liệu rỗng, dùng phiên chưa đăng nhập cho trang công khai. Mô phỏng origin, proxy, múi giờ và thời gian theo triển khai. Ghi phạm vi môi trường, phép đo và tình huống chưa thể xác minh.

### C.2 — Đối chứng, đột biến và hồi quy (2026-12-09)

- Mỗi kết luận phủ định cần ca bị chặn và ca hợp lệ đi qua trên cùng đường, dữ liệu và lượt. Kiểm trạng thái không ghi bằng ảnh chụp cả bảng gồm trường thời gian trước/sau. Thiếu đối chứng ghi `NOT VERIFIED`.
- Viết hồi quy đỏ trên mã cũ rồi xanh trên mã mới, dùng cùng giàn và API đã có. Mỗi gác mới kiểm đột biến bỏ hoặc đảo điều kiện. Đọc tên ca đỏ vì đúng bất biến. Lỗi biên dịch, panic, ca chập chờn và ca không liên quan không chứng minh đột biến bị bắt. Đo lớp gác trên đường nó là lớp duy nhất, hoặc kiểm thêm đột biến kết hợp khi các lớp che nhau. Kiểm cả ca đối chứng phải im.
- Refactor và tối ưu so phản hồi từng byte trên cùng dữ liệu, khai khác biệt chủ đích và đo độ dao động của bản cũ với chính nó trước.
- Cổng mới phải có ca sai bị chặn và ca sạch đạt. Xác minh mã thoát, dùng `pipefail` khi có pipeline. Kiểm lại phạm vi khi sửa cấu hình công cụ quét.
- Đọc từng test cũ đỏ và giữ độ chặt của phép đo. Nợ nền đã được duyệt phải có số mốc, lý do và ngày soát lại, mã mới giữ hoặc giảm số nợ.
- Báo số test đạt/tổng hoặc số cổng xanh/đỏ/bỏ qua có bằng chứng. Gắn kết luận với SHA HEAD và base đã kiểm. HEAD đổi thì kiểm phần chênh. Kết luận backend, trình duyệt hay image chỉ có giá trị trong phạm vi đã đo.

### C.12 — Phép kiểm mục tiêu và bộ cổng đầy đủ (2026-12-09)

Sau mỗi sửa chạy phép kiểm nhỏ đúng phần đó. Bộ cổng đầy đủ chỉ chạy khi chủ dự án yêu cầu hoặc đã giao trong lô lớn. Báo lệnh, số ca và giới hạn nếu thiếu SDK, mạng, dữ liệu mẫu hoặc thiết bị. CI upstream và cổng của fork phải có trạng thái riêng. Bộ cổng đỏ hoặc thiếu bằng chứng bắt buộc thì đợt chờ xử lý.

### C.27 — Tối đa ba vòng xử lý (2026-12-09)

Một vòng là kiểm/rà → sửa → kiểm lại. Sau ba vòng cho cùng một lỗi hoặc cổng đỏ, dừng cách làm đó, báo triệu chứng còn lại, các lần thử, bằng chứng và hướng mới rồi chờ xác nhận. Giới hạn kiểm khuôn báo cáo audit là năm vòng. Quy trình đối thoại PR với AI rà soát theo C.39.
