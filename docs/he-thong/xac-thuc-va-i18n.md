# Xác thực, Branding và i18n

## Bất biến

- Xác thực, kiểm quyền và phân vùng instance/tổ chức thực thi ở Core. Định danh dùng nguồn đã xác minh. Mã xác nhận và Passkey gắn đúng yêu cầu, challenge, RP ID/origin và người dùng. Quy tắc xác minh người dùng và giới hạn dùng lại được giữ qua các cửa đăng nhập.
- Console phục hồi Branding đã tải sau đăng xuất và refresh trong cùng tab. Bộ dữ liệu này chỉ chứa tài nguyên hiển thị.
- Login V2 giữ lựa chọn ngôn ngữ khi refresh và tuân theo ngôn ngữ instance cho phép. Catalog hệ thống từ Core dùng locale đã chọn, ưu tiên mã chính xác trước mã cha. Catalog vi và zh-TW của Core và Login V2 có cùng nội dung, gồm tham số.
- Việc xác minh trên Core, UI và thiết bị triển khai được báo theo môi trường và revision đã đo. Ảnh chụp và báo cáo dùng dữ liệu mẫu.

## Tài liệu liên quan

- [Core và Console i18n](../../VNPCCC-CORE-I18N.md)
- [Login V2 i18n](../../VNPCCC-FORK.md)
- [Quy ước bảo mật](../quy-uoc/bao-mat.md)
