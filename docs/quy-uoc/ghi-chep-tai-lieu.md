# Tài liệu, bài học và lịch sử quyết định

## Rút gọn
<!-- SUMMARY START -->
- **C.4** — Tra mã theo checkout.
- **C.25** — Tệp đầu phiên ngắn và tài liệu chủ đề.
- **C.26** — Mục lục, bài học và quy ước.
- **C.33** — Lịch sử yêu cầu theo chủ đề.
- **C.34** — Ảnh hướng dẫn cập nhật theo UI.
<!-- SUMMARY END -->

## Toàn văn áp dụng

### C.4 — Tra mã theo checkout (2026-12-09)

Fork dùng `rg`, `git grep` và `git show` trên đúng cây đang sửa. Ghi SHA khi tra hiện trạng. Chưa có CodeGraph hay lệnh index dành riêng. Nếu sau này chủ dự án chọn công cụ chỉ mục, cấu hình trong git, dùng chỉ mục đúng worktree, đồng bộ trước khi giao việc và sau mỗi đợt. Lưu tệp chỉ mục lớn ngoài git, hoặc bản nén tối đa một lần/ngày nếu chủ dự án chọn.

### C.25 — Tệp đầu phiên ngắn và tài liệu chủ đề (2026-12-09)

`CLAUDE.md` tối đa 150 dòng, chứa tổng quan, định tuyến, lệnh, luật luôn áp dụng, cạm bẫy và chỉ mục. `AGENTS.md` dẫn Codex tới cùng quy ước, đồng thời giữ hướng dẫn upstream và hướng dẫn theo vùng. Tài liệu chi tiết nằm ở `docs/he-thong/`, đặt `## Bất biến` đầu tệp; chủ đề mới thêm vào mục lục. Dùng tra mã để xác minh symbol hoặc vị trí khi tài liệu cũ.

### C.26 — Mục lục, bài học và quy ước (2026-12-09)

Một bài học ở cuối đúng một tệp trong `docs/kinh-nghiem/` và một dòng mục lục ở `docs/lessons.md`. Ghi mã tăng dần, ngày, vấn đề và bằng chứng, rồi nêu nguyên tắc. Mỗi quy ước có một mã bền trong rút gọn, toàn văn, mục lục và CLAUDE. Khi ghi thêm, trích lời chốt liên quan và lưu lý do, ngày, phần thay thế. Chạy `python .github/scripts/vnpccc-check-work-rules.py` sau thay đổi chỉ mục. Script kiểm cấu trúc và liên kết nguồn, nội dung vẫn cần đọc lại.

### C.33 — Lịch sử yêu cầu theo chủ đề (2026-12-09)

Ghi ngay yêu cầu đã rõ ở `docs/lich-su-yeu-cau.md`. Bỏ lời nhắc tiến độ, hỏi thông tin, hook và phát hiện chưa được chủ dự án quyết. Gộp yêu cầu trùng, giữ ngày nhắc lại. Dùng một mã YC tăng dần, ngày theo giờ Việt Nam, nội dung sát lời chốt, phạm vi, trạng thái và nguồn. Tách yêu cầu độc lập. `[ ]` cho việc dở, `[x]` cho việc xong kèm PR/commit hoặc luật đứng đã áp dụng, gạch dòng bị thay hoặc huỷ và ghi lý do. Kế hoạch giữ bảng quyết định chi tiết. Giữ bí mật ngoài lịch sử.

### C.34 — Ảnh hướng dẫn cập nhật theo UI (2026-12-09)

Áp dụng khi đã có bộ ảnh và kịch bản thuộc màn hình thay đổi. Dùng dữ liệu mẫu, ghim múi giờ và thời điểm, chụp mọi ngôn ngữ của bộ và thêm mọi ảnh có thành phần dùng chung vừa đổi. So điểm ảnh sau giải mã gồm kênh màu và che phần biến động. Ghi đè đúng tệp khi có khác biệt. Ghi trong PR bộ/id ảnh và bộ chưa chạy được kèm lý do. Thay đổi thuần backend/tài liệu không cần chụp lại.
