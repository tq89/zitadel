# Bảo mật, phạm vi và audit

## Rút gọn
<!-- SUMMARY START -->
- **C.14** — Quét phụ thuộc và nền tảng định kỳ.
- **C.19** — Danh tính bất biến.
- **C.23** — Kiểm quyền tại mọi cửa vào.
- **Audit** — Runtime-first và giới hạn bằng chứng.
- **C.40** — Audit độc lập theo lô.
<!-- SUMMARY END -->

## Toàn văn áp dụng

### C.14 — Quét phụ thuộc và nền tảng định kỳ (2026-12-09)

Chủ dự án chốt lịch và phạm vi quét. Theo lịch đã chốt, kiểm audit/outdated mọi cây liên quan, cảnh báo đúng phiên bản framework, runtime, PostgreSQL, proxy và image nền, gồm advisory và KEV nếu có. Ghi báo cáo có ngày ở `docs/security-scans/` cùng môi trường và kết quả. Chưa có lịch quét riêng của fork được xác nhận trong đợt áp dụng quy ước này.

Đề xuất hoặc vá trong cùng major theo phạm vi đã cho phép và quy trình PR. Nâng major, thêm phụ thuộc và thay đổi hành vi có rủi ro cần duyệt. Đọc các ghi chú nâng cấp bị bỏ qua, đo mặc định trước/sau và soát danh sách miễn trừ mỗi lượt. Giữ độ chặt của cổng và bỏ miễn trừ đã hết lý do.

### C.19 — Danh tính bất biến (2026-12-09)

Gắn vai trò và danh tính với ID bất biến lấy từ quản trị viên hoặc nguồn đã xác thực. Xác minh ai có quyền đặt thuộc tính SSO trước khi dùng nó để liên kết. Tên hiển thị và email tự khai chưa xác nhận chỉ là dữ liệu. Định danh đăng nhập duy nhất theo quy tắc chuẩn hóa đã duyệt, sửa qua quyền cho phép. Tham chiếu theo ID.

### C.23 — Kiểm quyền tại mọi cửa vào (2026-12-09)

Máy chủ gác quyền và phạm vi instance/tổ chức trước khi đọc hoặc ghi. Gói trả về, nhãn trợ năng, tìm kiếm, tùy chọn và bản xuất đều loại dữ liệu ngoài phạm vi. Gác mọi đường ghi dùng chung, gồm SSO, nhập tệp và phục hồi. Chỉ cho phép trường định trước và giữ trường máy chủ quản khi ghi.

Bí mật và dữ liệu cá nhân nằm ngoài log, git, issue, báo cáo, request công khai và mẫu kiểm. Dùng dấu `[đã lược]` và kênh riêng khi cần. Thiếu bí mật bắt buộc thì máy chủ từ chối khởi động. Băm mật khẩu ở máy chủ. Bí mật chỉ ghi được che ở mọi đường đọc, lược khỏi bản sao lưu cho phép tải xuống, giữ khi lưu rỗng và giữ bí mật đang sống khi phục hồi.

Khi chạm xác thực, rà mọi cửa cấp token và dùng cơ chế chung, gác hạn mức trước băm tốn CPU, cân hạn mức IP dùng chung và theo tài khoản. Kiểm thông điệp/thời gian để tránh lộ tồn tại tài khoản, nguồn header, link đặt lại, đích SSRF kể cả discovery, phân tách đầu vào băm, loại tệp cùng origin, TLS và mọi đích vết kiểm. Thử quyền tối thiểu và phạm vi bằng dữ liệu mẫu. Giữ bất biến tại [tài liệu xác thực](../he-thong/xac-thuc-va-i18n.md).

### Audit — Runtime-first và giới hạn bằng chứng (2026-12-09)

Chốt trước loại hệ, bề mặt, ranh giới tin cậy, dữ liệu, môi trường, đối tượng và phần ngoài phạm vi. Audit chính thức cần skill audit và script soát báo cáo do chủ dự án chọn. Hai công cụ này chưa được cấu hình tại fork. Trong khi chờ, có thể rà phòng thủ trong phạm vi được giao và báo như một lượt rà kỹ thuật.

Kết luận có môi trường, thời điểm, HEAD/base, phép kiểm phòng thủ được phép, ca đối chứng và mức `[High]`/`[Med]`/`[Low]`. Đọc mã chỉ là bằng chứng phụ mức Low, bằng chứng của đội được rà tối đa Med. Kết luận phủ định thử ít nhất mười biến thể an toàn khi phù hợp, cùng ca hợp lệ. Thiếu phép đo ghi `NOT VERIFIED` và lý do. Một P0 mở hoặc sao lưu chưa phục hồi thử cho verdict `NOT READY`. Hơn một phần ba lớp Low cho verdict `INCONCLUSIVE`. Điểm số chỉ ghi sau verdict. Kiểm khuôn báo cáo tối đa năm vòng. Giữ các phát hiện trong báo cáo.

### C.40 — Audit độc lập theo lô (2026-12-09)

Khi đã cấu hình AI rà soát độc lập, sau bộ cổng lượt 1 ghi issue gồm lô, nhánh, SHA, base, bất biến, môi trường và trọng tâm. Reviewer audit bằng worktree riêng, gửi PR riêng cho báo cáo và đăng bảng phát hiện. Vá phát hiện đã thống nhất trong phạm vi theo C.27, kiểm lại bộ cổng và nhờ reviewer đo lại phần chênh. HEAD đổi thì rà phần chênh. Việc thay reviewer hoặc tự audit cần báo chủ dự án theo phạm vi được duyệt.
