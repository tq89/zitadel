# CLAUDE.md — ZITADEL của VNPCCC

## 1. Tổng quan

Fork [tq89/zitadel](https://github.com/tq89/zitadel) phục vụ VNPCCC. Core viết bằng Go, Console bằng Angular và Login V2 bằng Next.js. Core, Console, Login V1/V2 và email là các thành phần của cùng sản phẩm. Core và Login V2 được phát hành thành hai image tương thích.

Làm việc, lập tài liệu của fork và viết chú thích mã mới bằng tiếng Việt. Commit và tiêu đề PR bằng tiếng Anh. Ghi ngày theo giờ Việt Nam, `Asia/Ho_Chi_Minh` (UTC+7). Tiếng Anh (`en`), tiếng Việt (`vi`), Trung giản thể (`zh`) và Trung phồn thể Đài Loan (`zh-TW`) là các ngôn ngữ cam kết của Login V2. Các catalog mới của Core, Console, Login V1 và email phải khớp tiếng Anh ở `vi` và `zh-TW`. Giữ các ngôn ngữ upstream hiện có.

Nhánh mặc định là `main`. Các nhánh theo loại là `feature/vnpccc`, `security/vnpccc`, `fix/vnpccc`. Tạo khi có việc cần dùng. Nhánh tạm dùng `wip/<viec>`. `vnpccc-i18n` là nhánh bám tag upstream hiện có. Dùng `rg`, `git grep` và `git show` trong checkout đang sửa. Fork chưa cấu hình công cụ chỉ mục, AI rà soát độc lập, bảng phối hợp, skill audit hay script soát báo cáo audit.

## 2. Đọc khi cần

Bắt đầu bằng [mục lục bài học](docs/lessons.md). Chỉ mở bài liên quan và `AGENTS.md` gần nhất của vùng sửa. Đọc `## Bất biến` ở đầu tài liệu chủ đề trước khi thiết kế.

| Khi chạm | Đọc |
|---|---|
| Vai trò, hỏi chủ dự án, thứ tự công việc | [Cách làm việc](docs/quy-uoc/cach-lam-viec.md) |
| Thiết kế, dữ liệu, giao agent, nhiều bản | [Thiết kế và phạm vi](docs/quy-uoc/thiet-ke-pham-vi.md) |
| Kiểm thử, cổng kiểm, audit | [Chất lượng](docs/quy-uoc/chat-luong-kiem-chung.md) |
| Đăng nhập, phiên, quyền, bí mật, sao lưu | [Bất biến xác thực](docs/he-thong/xac-thuc-va-i18n.md) · [Bảo mật](docs/quy-uoc/bao-mat.md) |
| Git, PR, phát hành, vận hành | [Git và phát hành](docs/quy-uoc/quy-trinh-git-pr.md) · [Bất biến phát triển](docs/he-thong/quy-trinh-phat-trien.md) |
| Console, Login, email, bản dịch | [Giao diện](docs/quy-uoc/giao-dien-i18n.md) · [Bất biến xác thực](docs/he-thong/xac-thuc-va-i18n.md) |
| Quy ước mới, kế hoạch, lịch sử yêu cầu | [Ghi chép](docs/quy-uoc/ghi-chep-tai-lieu.md) · [Lịch sử yêu cầu](docs/lich-su-yeu-cau.md) |

## 3. Lệnh

- Xem lệnh Nx và hướng dẫn theo vùng trong [AGENTS.md](AGENTS.md). Kiểm đúng phần sửa và đọc đầu ra cùng mã thoát.
- Core, ví dụ `go test ./internal/i18n ./internal/webauthn`. Chuẩn bị mã sinh theo hướng dẫn Core khi cần.
- Login V2, ví dụ `pnpm --dir apps/login exec vitest run src/lib/i18n.test.ts`. Console dùng Karma với `--include` cho phép kiểm mục tiêu hoặc Cypress theo vùng.
- Tĩnh i18n, `python .github/scripts/vnpccc-check-core-locales.py` và `node .github/scripts/vnpccc-check-locales.mjs`. Bộ quy ước, `python .github/scripts/vnpccc-check-work-rules.py`.
- Bộ cổng đầy đủ ở [quy trình phát triển](docs/he-thong/quy-trinh-phat-trien.md), chỉ chạy khi chủ dự án yêu cầu hoặc đã giao trong lô (C.12).

## 4. Luật luôn áp dụng

- Chủ dự án quyết phạm vi, ưu tiên, quy ước, từng lần gộp và từng lần phát hành. Làm từng việc một. Xin xác nhận trước các hành động khó lùi (C.1, C.3, §1.6).
- Tra mã trong đúng checkout, lập kế hoạch trước khi viết. Giao việc nặng bằng gói ngữ cảnh và bất biến phù hợp khi có quyền điều phối (NT 1, NT 2, C.25, C.36).
- Chú thích ngắn bằng tiếng Việt. Chuỗi hiển thị qua i18n. Tái dùng luật chung và làm trọn phạm vi đã giao (NT 0, NT 6, C.18, C.21, C.24, C.35).
- Kiểm đúng phần sửa, đọc kết quả, báo số thật và phần chưa xác minh. Kết luận gắn SHA HEAD và base. Sau ba vòng xử lý chưa giải quyết, dừng cách làm đó và chờ quyết định (NT 4, NT 5, C.2, C.12, C.27).
- Bảo mật và quyền gác ở máy chủ. Tính năng mới phải xét phạm vi, tương thích dữ liệu, trải nghiệm, quản trị, sao lưu và phục hồi (NT 7, C.13, C.17, C.19, C.23).
- Mọi thay đổi vào `main` qua PR. Chủ dự án xác nhận đúng PR và cặp SHA. Gộp tuần tự bằng merge commit. Chỉ dựng, xuất bản hoặc triển khai image theo yêu cầu tường minh của từng bước (A, Git, C.5, C.11, C.39).
- Ghi ngay quy ước và yêu cầu đã chốt kèm ngày. Đọc lại bài học liên quan và kiểm chỉ mục sau khi cập nhật (NT 3, C.1, C.26, C.33).
- Tôn trọng từ chối của chủ dự án, cơ chế phê duyệt, proxy, hook và kiểm chứng TLS. Giữ bí mật và dữ liệu thật ngoài log, git và mẫu kiểm (C.28, §12).

## 5. Cạm bẫy

1. Login V2 dùng catalog của Core và catalog trong app. Kiểm chuyển ngôn ngữ qua cả API lẫn trình duyệt, kể cả sau refresh.
2. Kết quả static, build, test tích hợp và kiểm trên thiết bị có phạm vi khác nhau. Ghi rõ môi trường, phiên bản và đường đi.
3. Image Core và Login V2 phải cùng revision phát hành. Phép kiểm trên một image hoặc kiến trúc chỉ chứng minh image hoặc kiến trúc đó.
4. Đọc trạng thái thật của lệnh Git, test và build. Pipeline có `tail` cần giữ mã thoát của lệnh gốc.

## 6. Chỉ mục quy ước

Xem [định tuyến theo mã và tên đầy đủ](docs/quy-uoc-chu-du-an.md).

<!-- RULE INDEX START -->
- [cach-lam-viec](docs/quy-uoc/cach-lam-viec.md) · **C.1** · **C.3** · **NT 0** · **NT 3** · **NT 5** · **C.35** · **§1.6**
- [thiet-ke-pham-vi](docs/quy-uoc/thiet-ke-pham-vi.md) · **NT 1** · **NT 2** · **NT 6** · **NT 7** · **NT 8** · **C.6** · **C.7** · **C.8** · **C.10** · **C.13** · **C.15** · **C.17** · **C.18** · **C.21** · **C.22** · **C.24** · **C.28** · **C.29** · **C.30** · **C.36**
- [chat-luong-kiem-chung](docs/quy-uoc/chat-luong-kiem-chung.md) · **NT 4** · **C.2** · **C.12** · **C.27**
- [bao-mat](docs/quy-uoc/bao-mat.md) · **C.14** · **C.19** · **C.23** · **Audit** · **C.40**
- [quy-trinh-git-pr](docs/quy-uoc/quy-trinh-git-pr.md) · **A** · **B** · **Git** · **C.5** · **C.9** · **C.11** · **C.37** · **C.38** · **C.39** · **C.41**
- [ghi-chep-tai-lieu](docs/quy-uoc/ghi-chep-tai-lieu.md) · **C.4** · **C.25** · **C.26** · **C.33** · **C.34**
- [giao-dien-i18n](docs/quy-uoc/giao-dien-i18n.md) · **C.16** · **C.20** · **C.31** · **C.32**
<!-- RULE INDEX END -->
