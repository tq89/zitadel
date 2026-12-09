# Git và phát hành

## L2 — Kiểm mọi trigger phát hành (2026-12-09)

Trước khi áp quy ước mới, push vào các đường dẫn được chọn trên main kích hoạt build/publish. Đồng bộ upstream còn gọi trực tiếp workflow Login V2. Cấu hình của nhánh bám tag có thêm trigger push.

**Bài học.** Soát cả trigger trực tiếp, workflow gọi gián tiếp và cấu hình trên từng ref trước khi xác nhận phát hành chỉ chạy theo yêu cầu. Thay đổi trên main cần được đưa riêng sang các ref đang chạy cấu hình cũ.
