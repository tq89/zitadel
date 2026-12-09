# Xác thực và i18n

## L1 — Đổi ngôn ngữ qua Core và Login V2 (2026-12-09)

Cookie đã nhận vi hoặc zh-TW nhưng API Core từng trả fallback tiếng Anh và ghi đè bundle đúng. Bản vá bổ sung hai catalog và ưu tiên mã được chọn. [Commit đã kiểm](https://github.com/tq89/zitadel/commit/ee631278d1ef)

**Bài học.** Kiểm chính phản hồi API, rồi đổi ngôn ngữ trên UI và refresh. Đối chiếu catalog Core với bundle. Tách kết luận màn hình đã đo khỏi trạng thái môi trường thật.
