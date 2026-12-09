# Áp dụng quy ước ZITADEL VNPCCC (YC-001)

## 0. Tóm tắt

Ghi quy trình làm việc của fork, định tuyến cho Codex và Claude, thêm cổng soát chỉ mục. Điều chỉnh workflow phát hành đang lưu trên main để việc hợp nhất mã không tự tạo hay xuất bản ảnh.

## 1. Yêu cầu

> Kiểm tra nguyên tắc làm việc hiện tai, điều chỉnh và áp dụng nguyên tắc làm việc sau
>
> Áp dụng cho zitadel

Giữ mã gốc, ghi ngày chủ dự án chốt và dùng đúng các điều kiện có ở fork.

## 2. Hiện trạng

Base `ee631278d1ef220f57424fc752cd2e1a6d437c71`. Tra `AGENTS.md`, `.github/workflows/vnpccc-*.yml` và các nhánh trên GitHub. Main chưa có dấu bảo vệ trên GitHub. Workflow main, Core và Login có trigger push. Sync gọi phát hành Login. Ref `vnpccc-i18n` chứa bản riêng của hai workflow phát hành.

## 3. Thiết kế và hợp đồng

Một đầu mối CLAUDE, AGENTS chỉ dẫn, toàn văn áp dụng theo nhóm. Gate cục bộ trả mã 0 khi mục lục và liên kết nguồn đầy đủ, khác 0 khi lỗi. Workflow phát hành dùng `workflow_dispatch`, giữ giao diện đích GHCR, revision và tên image. Sync ngừng gọi build. Luồng upstream CI chạy kiểm mã theo cấu hình hiện có.

## 4. Ảnh hưởng và bất biến

PR qua xác nhận HEAD/base và merge commit tuần tự. Các ảnh đã phát hành có tag riêng. Thay đổi giới hạn ở tác vụ CI và tài liệu. Runtime, API, dữ liệu và bản dịch của người dùng nằm ngoài đợt này. Quyền cấu hình Ruleset, lịch audit riêng, công cụ audit và thay đổi độc lập trên nhánh phát hành cần quyết định nếu muốn thực hiện.

## 5. Chia lô và kiểm

Đối chiếu luồng CI qua agent chỉ đọc, sau đó ghi quy ước, chỉnh trigger và kiểm cấu trúc. Gieo lỗi chỉ mục và trigger trong mẫu để xác nhận gate đỏ, đối chứng bản sạch xanh. Đưa lên PR và báo SHA. Đợt này dùng phép kiểm mục tiêu cho tài liệu/CI.

## 6. Nguồn và quyết định

Nguồn là bộ nguyên tắc tổng quát do chủ dự án gửi và lời xác nhận áp dụng cho ZITADEL, cùng các tệp đã nêu ở phần hiện trạng. Ngày 2026-12-09 chọn tiếng Việt, commit tiếng Anh, UTC+7 và tra mã trên checkout với `rg`/`git grep`, theo công cụ đã xác minh. Đợt này chờ duyệt PR theo A, C.11 và C.39.
