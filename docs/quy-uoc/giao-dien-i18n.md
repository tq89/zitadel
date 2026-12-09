# Frontend, thương hiệu và ngôn ngữ

## Rút gọn
<!-- SUMMARY START -->
- **C.16** — Thương hiệu có một nguồn cấu hình.
- **C.20** — Bố cục dễ thao tác.
- **C.31** — Chuẩn frontend và bàn giao.
- **C.32** — i18n xuyên bề mặt.
<!-- SUMMARY END -->

## Toàn văn áp dụng

### C.16 — Thương hiệu có một nguồn cấu hình (2026-12-09)

Dùng cơ chế Branding hiện có của ZITADEL làm nguồn. Tên thương hiệu theo ngôn ngữ nội dung. Giữ định danh kỹ thuật, API, khóa lưu trữ và mã sao lưu ổn định. Đổi tên công bố cần chủ dự án duyệt, gồm kiểm nhãn hiệu khi phù hợp.

### C.20 — Bố cục dễ thao tác (2026-12-09)

Giữ khung cuộn duy nhất cho bảng và tránh cuộn lồng, thẻ trong thẻ, điều khiển không hỗ trợ bàn phím, hộp thoại chồng và tràn ngang. Nhãn gắn với điều khiển, giữ vùng bấm và focus. Ưu tiên token và thành phần nền đang có khi sửa nhiều trang. Thay đổi primitive dùng chung xét toàn bộ điểm dùng.

### C.31 — Chuẩn frontend và bàn giao (2026-12-09)

Dùng agent frontend khi có cấu hình và được phép, hoặc AI chính áp cùng chuẩn. Kiểm kê component, hook và tiện ích trước. Phân lớp thành phần nền, khối nghiệp vụ, khối trang và trang định tuyến. Tách lấy dữ liệu và trình bày. Kiểu props rõ, union phân biệt khi có trạng thái độc quyền, ghép component thay vì thêm nhiều cờ. Tái dùng khi là primitive hoặc có nhiều nơi dùng thật.

Mỗi khối dữ liệu xử lý tải, rỗng, lọc không khớp, lỗi, thử lại, không quyền, mất mạng khi có hỗ trợ và dữ liệu biên. Hộp sửa đọc dữ liệu hiện hành và chỉ gộp trường thay đổi, báo khi rời trang còn dữ liệu chưa lưu. Kiểm chiều rộng 360/390/1280 px, tràn và cắt mép, vùng bấm tối thiểu 32 px. Kiểm bàn phím, focus, nhãn, liên kết lỗi, `aria-live`, độ tương phản sáng/tối và giảm chuyển động. Nạp trễ thư viện nặng khi cần, đo trước memo hóa, phân trang phía máy chủ, giữ token và dữ liệu nhạy cảm ngoài URL/cache.

Bàn giao kiến trúc, props/API, mã và SHA, ví dụ, bằng chứng kiểm và phạm vi/chỗ chưa kiểm. Cấu hình agent frontend riêng chưa được chỉ định tại fork.

### C.32 — i18n xuyên bề mặt (2026-12-09)

Mọi chuỗi người dùng thấy đi qua i18n. Giữ các locale upstream hiện có. Ở Login V2, kiểm đủ khóa và tham số ở en/vi/zh/zh-TW. Đồng bộ bản hệ thống của Core và bundle Login V2 đối với vi/zh-TW. Ở Core, Console, Login V1 và email, đối chiếu en/vi/zh-TW. Chọn đúng mã BCP 47, giữ giới hạn ngôn ngữ phía máy chủ, kiểm đổi ngôn ngữ, cookie và refresh trên trình duyệt. Dùng font phủ ký tự cần hiển thị.

Thuật ngữ do chủ dự án chốt và giữ nhất quán giữa UI, tài liệu và thư. Giữ zh và zh-TW là các catalog riêng hiện có. Nếu sau này có biến thể sinh tự động, dùng công cụ sinh và phép kiểm biến thể. Dịch lỗi theo mã tại điểm dùng chung, mã lạ dùng câu chung. Xem [các bất biến](../he-thong/xac-thuc-va-i18n.md).
