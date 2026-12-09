# Git, PR, phát hành và vận hành

## Rút gọn
<!-- SUMMARY START -->
- **A** — Kiểm soát ảnh triển khai.
- **B** — Đánh giá góp ý của reviewer.
- **Git** — Nhánh chính qua PR và commit rõ nghĩa.
- **C.5** — Nhánh theo loại.
- **C.9** — Soát việc dở cuối phiên.
- **C.11** — Kết thúc một đợt.
- **C.37** — Xem PR của AI thứ hai.
- **C.38** — Bảng phối hợp.
- **C.39** — Rà soát và phê duyệt theo SHA.
- **C.41** — Phiên bản và revision.
<!-- SUMMARY END -->

## Toàn văn áp dụng

### A — Kiểm soát ảnh triển khai (2026-12-09)

> Không tự dựng / phát hành <ẢNH TRIỂN KHAI>, không gắn việc dựng vào mỗi lần đẩy mã (chỉ chạy tay hoặc theo tag phát hành — hành động có chủ ý).

Ảnh của fork là cặp Core và Login V2 trên GHCR, cùng revision được duyệt và có digest xác minh. Chủ dự án chốt từng lần dựng ảnh, xuất bản và triển khai. Workflow gộp mã và kiểm CI thông thường tách khỏi workflow tạo ảnh phát hành. Dùng workflow phát hành khi có yêu cầu tường minh. Tạo tag, cập nhật `latest` hoặc đổi môi trường thật cần quyền cho đúng hành động đó. Báo tình trạng ảnh trong bàn giao.

### B — Đánh giá góp ý của reviewer (2026-12-09)

Với mỗi góp ý, đánh giá ảnh hưởng đến hệ thật, dữ liệu, phạm vi các bản và lợi ích nếu sửa. Báo điều nên làm, điều cần làm rõ và điều không phù hợp, kèm bằng chứng. Chờ đồng ý trước khi mở rộng hoặc đổi phạm vi. Vá ngay CI đỏ do chính thay đổi và phát hiện bảo mật đã thống nhất trong phạm vi. Góp ý sau merge là đợt mới.

### Git — Nhánh chính qua PR và commit rõ nghĩa (2026-12-09)

> Nhánh mặc định là nhánh chỉ vào qua PR được xác nhận.

Dùng `main` qua PR và merge commit. Đọc trạng thái Git và mã thoát, kiểm `git branch --show-current` trước commit. Commit tiếng Anh, tiêu đề rõ và có dòng ghi công nếu môi trường chỉ định. Refactor cơ học ở commit riêng sau sửa ngữ nghĩa. Giữ bí mật, cấu hình cục bộ và đầu ra dựng ngoài commit.

### C.5 — Nhánh theo loại (2026-12-09)

Dùng `feature/vnpccc` cho tính năng, giao diện, tài liệu và quy ước. Dùng `security/vnpccc` cho vá quyền, bảo mật, audit và phụ thuộc có lỗ hổng. Dùng `fix/vnpccc` cho hồi quy, crash và lỗi dữ liệu. Chọn loại phù hợp nhất cho việc khó tách. Dùng `wip/<viec>` và worktree riêng cho đợt. Đẩy nhánh mới với upstream của nhánh đó. AI rà soát dùng nhánh riêng khi được cấu hình. `vnpccc-i18n` là nhánh phát hành hiện có, xem các điểm chuyển tiếp trong tài liệu quy trình phát triển.

### C.9 — Soát việc dở cuối phiên (2026-12-09)

Soát PR mở trước khi bắt đầu và trước mỗi đợt gộp. Cuối phiên, mở PR cho đợt đủ điều kiện trên nhánh dài hạn có thay đổi chưa gộp thuộc phạm vi được giao. Ghi đường dẫn và trạng thái, giữ công việc dở, rồi dọn tiến trình và worktree của chính đợt khi an toàn. Việc không có chênh lệch không cần PR.

### C.11 — Kết thúc một đợt (2026-12-09)

Kiểm và đọc kết quả → đồng bộ chỉ mục nếu có → đẩy nhánh, mở PR → rà độc lập nếu đã cấu hình → báo HEAD/base, giới hạn và phiên bản đề xuất → nhận xác nhận của chủ dự án → gộp bằng merge commit tuần tự → ghi commit gộp, cập nhật yêu cầu, đóng issue phối hợp và báo tình trạng ảnh. Giữ chuỗi commit cho khả năng lùi riêng. Sau merge đồng bộ nhánh chính cục bộ bằng fetch khi worktree cho phép.

Ngay trước merge, xác minh HEAD hiện tại khớp SHA đã duyệt và `git merge-base --is-ancestor origin/main <HEAD>` thành công. Nếu base tiến hoặc HEAD đổi, cập nhật từ main, rà phần chênh, xác nhận lại HEAD/base. Yêu cầu chỉ mở PR dừng ở PR.

### C.37 — Xem PR của AI thứ hai (2026-12-09)

Khi có AI thứ hai, rà từng PR riêng theo phạm vi, quy ước, rủi ro, xung đột và phép kiểm mục tiêu. Báo khuyến nghị và chỉ gộp PR mà chủ dự án xác nhận cụ thể.

### C.38 — Bảng phối hợp (2026-12-09)

Khi chủ dự án chỉ định AI thứ hai, dùng issue luật và mỗi việc một issue có nguồn, nhãn người nhận và trạng thái chờ/đang làm/chờ duyệt. Soát danh sách việc và vùng tệp đang sửa, cập nhật tiến độ và liên kết PR `Closes #`. Báo cáo rà và mã nguồn dùng nhánh riêng. Chưa có bảng phối hợp được chỉ định tại fork.

### C.39 — Rà soát và phê duyệt theo SHA (2026-12-09)

Rà soát và xác nhận của chủ dự án gắn đúng PR, SHA HEAD và SHA base. Nếu có reviewer độc lập, đề nghị rà với phạm vi và các điểm nhạy cảm, trả lời từng phát hiện trên PR, tối đa năm vòng trao đổi. Reviewer không có phản hồi thì báo chủ dự án và chờ. Khi chưa cấu hình reviewer, vẫn chờ chủ dự án duyệt. Áp C.11 trước khi gộp và rà lại khi HEAD/base đổi.

### C.41 — Phiên bản và revision (2026-12-09)

Đề xuất PATCH cho sửa lỗi, MINOR cho chức năng và MAJOR cho thay đổi phá tương thích. Chủ dự án chốt phiên bản, tag và release. Dùng nguồn phiên bản được khai trong quy trình dựng. Giữ cùng revision và phiên bản cho cặp image. PR quy ước và CI thuần túy ghi việc có hay không có thay đổi cần nâng phiên bản sản phẩm.

## Vận hành phiên (§12)

Theo dõi dung lượng và giữ đầu ra dựng, cơ sở dữ liệu thử và tiến trình riêng khi chạy song song. Dừng đúng PID sau khi kiểm lệnh, worktree và healthcheck. Xóa đúng đường dẫn tuyệt đối đã đối chiếu và trong phạm vi cho phép. Xác minh checkout trước thao tác hủy. Dùng thư mục riêng cho nguồn giải nén không tin cậy và chạy công cụ từ thư mục tin cậy. Tái dùng cache phụ thuộc an toàn khi phù hợp, giữ lockfile và quyền kiểm chứng. Tôn trọng proxy, hook và quyền đã từ chối. Dữ liệu đo, log và ảnh chụp chỉ dùng dữ liệu mẫu.

## Thân PR

Gồm tóm tắt và mã YC, kế hoạch, HEAD/base, đề xuất phiên bản, luồng và dữ liệu bị ảnh hưởng, điểm bảo mật và quyền, trải nghiệm và kiểm soát quản trị, bất biến, phần ngoài phạm vi, kiểm thật và số lượng, đối chứng/đột biến, cổng chưa chạy, phần chưa kiểm được, ảnh tài liệu và nợ port nếu có. Thêm đường dẫn bằng chứng thay cho nhật ký dài.
