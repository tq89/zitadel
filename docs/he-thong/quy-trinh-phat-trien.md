# Quy trình phát triển fork VNPCCC

## Bất biến

- `main` nhận thay đổi bằng merge commit từ PR đã được chủ dự án xác nhận với đúng SHA HEAD và SHA base. Rà lại phần chênh khi SHA đổi.
- Kiểm mã và CI thông thường tách khỏi dựng ảnh triển khai. Dựng, xuất bản hoặc triển khai là từng quyết định tường minh. Cặp Core và Login V2 dùng cùng revision đã duyệt.
- Giữ bí mật, quyền và dữ liệu thật ngoài kho mã, log và mẫu kiểm. Phép kiểm gặp giới hạn được báo cụ thể.

## Hiện trạng và chuyển tiếp

Đối chiếu ngày 2026-12-09 trên `main` tại `ee631278d1ef220f57424fc752cd2e1a6d437c71`. GitHub trả `protected: false` cho `main`. Quy trình trong repo có hiệu lực sau khi được duyệt và gộp. Áp cưỡng chế bằng GitHub Ruleset hoặc branch protection là thay đổi quyền cần xác nhận riêng.

PR quy ước chuyển các workflow đóng gói và xuất bản VNPCCC trên `main` sang thao tác chủ động và bỏ đường tự gọi build từ sync. Bản YAML hiện có ở `vnpccc-i18n` vẫn có trigger push. Đưa thay đổi trigger sang nhánh đó bằng PR riêng sau khi đợt này được gộp, theo C.11 và §1.6. Trong giai đoạn chuyển tiếp, mọi lần đẩy hoặc chạy workflow từ nhánh phát hành cần được duyệt vì cấu hình của chính ref quyết định trigger.

## Phép kiểm

Tra lệnh thật từ [AGENTS.md](../../AGENTS.md), các `project.json` và hướng dẫn từng vùng. Cổng đầy đủ theo C.12 gồm cổng tĩnh phù hợp, lint và build của các thành phần bị ảnh hưởng, unit, tích hợp với PostgreSQL khi chạm Core, chức năng qua trình duyệt khi chạm luồng UI, kiểm i18n qua hai script ở CLAUDE.md và kiểm tài liệu khi sửa quy ước. Xác minh Nx target trước khi gọi và chạy sinh mã khi target không tự làm. Console có Karma/Cypress, kiểm theo cấu hình của repo. Workflow CI upstream từng thiếu nhóm runner `32-arm-linux` trên fork. Ghi trạng thái lượt mới thay vì suy từ lượt trước.

Hai cổng tĩnh đang có cho i18n kiểm kỳ vọng khóa và tham số. Cổng quy ước kiểm đúng mã, các chỉ mục, link và ID kế tiếp. Phát hành tại `vnpccc-main-images.yml` cần yêu cầu riêng theo A.
