# Fork vnpccc — màn đăng nhập Zitadel 4 ngôn ngữ

Fork này bổ sung **Tiếng Việt** và **繁體中文** cho ZITADEL.
Tài liệu này mô tả Login V2. Xem [bản dịch Core và Console](VNPCCC-CORE-I18N.md)
để biết phạm vi bản dịch đầy đủ trên `main`.

Dùng cho [vnpccc.com](https://vnpccc.com) — nền tảng pháp luật PCCC song ngữ
Việt–Trung phục vụ khối FDI Đài Loan.

## Vì sao phải fork (đã kiểm, không phải suy đoán)

API `SetHostedLoginTranslation` của Zitadel cho phép nạp bản dịch tuỳ ý, nhưng
**chỉ ghi đè nội dung cho ngôn ngữ đã có sẵn**. Danh sách ngôn ngữ chọn được là
hằng số `LANGS` trong chính app login (`apps/login/src/lib/i18n.ts`), và cài
đặt *allowed languages* của instance chỉ **lọc bớt** trong danh sách đó chứ
không thêm được. Nạp 329 chuỗi tiếng Việt qua API vẫn không bao giờ hiện, vì
`vi` không nằm trong `LANGS`.

Thêm nữa, upstream cắt `Accept-Language` tại dấu `-` đầu tiên (`zh-TW` → `zh`),
nên người dùng Đài Loan luôn nhận **giản thể**.

## 4 ngôn ngữ cam kết

| Mã | Tên | Nguồn |
|---|---|---|
| `en` | English | upstream (bản tham chiếu) |
| `zh` | 简体中文 | upstream |
| `zh-TW` | 繁體中文 | **vnpccc dịch**, dụng ngữ Đài Loan |
| `vi` | Tiếng Việt | **vnpccc dịch** |

11 ngôn ngữ còn lại của upstream vẫn giữ nguyên nhưng **không được bảo trì** —
một số bản đang thiếu chuỗi hoặc lệch placeholder từ trước.

## Bản dịch Login V2

| File | Sửa |
|---|---|
| `apps/login/src/lib/i18n.ts` | Thêm `zh-TW` + `vi` vào `LANGS`; thêm `matchLanguage()` và `resolveLocaleFromHeader()` để khớp biến thể vùng/chữ viết |
| `apps/login/src/i18n/request.ts` | Chọn locale qua `resolveLocaleFromHeader` / `matchLanguage` thay vì cắt chuỗi tại `-` |
| `apps/login/src/lib/server/auth-utils.ts` | `ui_locales` dùng chung `matchLanguage` |
| `apps/login/src/app/(login)/layout.tsx` | Khớp *allowed languages* không phân biệt hoa thường |
| `apps/login/locales/vi.json` | 341 chuỗi |
| `apps/login/locales/zh-TW.json` | 341 chuỗi |
| `apps/login/locales/zh.json` | Vá 1 lỗi upstream: `device.request.disclaimer` mất `{appName}` |

Quy tắc khớp ngôn ngữ sau khi sửa:

```
zh-TW, zh-Hant, zh-HK, zh-MO  → zh-TW  (繁體)
zh-CN, zh-Hans, zh-SG, zh     → zh     (简体)
vi-VN, vi                     → vi
de-CH → de, en-US → en …             (như cũ)
```

## Ô chọn ngôn ngữ: 17 mục, 2 mục của ta lên đầu

Ô chọn hiện **Tiếng Việt · 繁體中文** trước, rồi tới 15 ngôn ngữ của upstream.

Bản Core của fork nhúng các catalog `vi` và `zh-TW`. Quản trị viên có thể
chọn bốn mã `en`, `zh`, `zh-TW` và `vi` trong *allowed languages*. Login V2
chỉ hiển thị các ngôn ngữ Core cho phép và có catalog tương ứng.

## Bảo trì

### Hai nhánh, mỗi nhánh một việc

| Nhánh | Là gì | Dùng để |
|---|---|---|
| **`main`** (mặc định) | upstream `main` + bản dịch + bản vá của fork | Dựng cặp image theo SHA và chạy workflow theo lịch |
| **`vnpccc-i18n`** | **tag phát hành** của upstream + commit i18n | **Dựng image** |

Vì sao phải tách:

- Workflow `schedule` của GitHub **chỉ chạy từ nhánh mặc định** → file
  `vnpccc-sync-upstream.yml` bắt buộc có mặt trên `main`, nếu không lịch
  không bao giờ nổ.
- Nhánh `vnpccc-i18n` dựng image theo tag phát hành upstream. Workflow
  `vnpccc-main-images.yml` dựng cả Core và Login V2 từ cùng một commit trên
  `main` và dùng tag `main-<SHA>` cho cả hai image.

**KHÔNG bao giờ đẩy ngược lên `zitadel/zitadel`.** Workflow chỉ `fetch` từ
upstream để lấy tag, không có bước push/PR nào về repo gốc.

Đổi logic workflow thì sửa trên `main` rồi áp sang `vnpccc-i18n` (hoặc ngược
lại) để hai bản không lệch nhau.

### Tắt bớt CI của upstream trên fork (làm 1 lần)

Đẩy lên `main` sẽ kích hoạt luôn workflow gốc của Zitadel. `CI` tự bỏ qua
trên fork, nhưng **`Code Scanning` (CodeQL) thì chạy thật** — quét cả kho Go
lẫn TypeScript, tốn hàng chục phút Actions mà chẳng để làm gì.

Tắt: repo → **Actions** → chọn **Code Scanning** ở cột trái → nút `⋯` →
**Disable workflow**. (Tắt luôn `CI` cho gọn cũng được — nó vốn đã tự bỏ qua.)
KHÔNG tắt 2 workflow `vnpccc — …`.

### Tự bám bản mới
`.github/workflows/vnpccc-sync-upstream.yml` chạy 09:00 giờ VN mỗi ngày:

1. Tìm tag `vX.Y.Z` ổn định mới nhất của `zitadel/zitadel`.
2. Rebase `vnpccc-i18n` lên tag đó.
3. Chạy cổng kiểm bản dịch + test i18n.
4. Push → kích hoạt build image.

Đụng độ rebase, hoặc bản mới có chuỗi chưa dịch → **mở issue** (nhãn
`vnpccc-sync`), không tự đoán. Ép chạy tay: Actions → *vnpccc — bám bản
Zitadel mới* → Run workflow (điền `target_tag` nếu muốn tag cụ thể).

Hai cái bẫy của GitHub Actions đã tính tới:

- **Push bằng `GITHUB_TOKEN` không kích hoạt workflow khác** (chặn đệ quy) →
  workflow sync gọi thẳng build qua `createWorkflowDispatch`, vì
  `workflow_dispatch` là ngoại lệ duy nhất vẫn chạy được với token đó.
- **Workflow theo lịch bị tắt sau 60 ngày không có commit** (repo công khai).
  Zitadel ra bản mới đều đặn nên hiếm khi chạm ngưỡng, nhưng nếu tab Actions
  báo *"This scheduled workflow is disabled"* thì bấm **Enable workflow**.

### Image

Cặp image có đủ bản dịch từ `main` hiện dùng `linux/amd64`. Chọn cùng một SHA
cho cả Core và Login V2.

```yaml
zitadel:       image: ghcr.io/tq89/zitadel:main-<SHA>
zitadel-login: image: ghcr.io/tq89/zitadel-login:main-<SHA>
```

Các workflow trên `vnpccc-i18n` dựng image theo tag phát hành upstream cho
`linux/amd64` và `linux/arm64`. Với bản bám tag phát hành, dùng Core và
Login V2 của fork với cùng tag phiên bản.

### Kiểm tại chỗ

```bash
pnpm install --frozen-lockfile
node .github/scripts/vnpccc-check-locales.mjs          # đủ khoá + đúng placeholder
cd apps/login && npx vitest --run src/lib/i18n.test.ts src/lib/server/auth-utils.test.ts
```

Build image cần `buf generate` tải plugin từ buf.build — chạy trong GitHub
Actions, không chạy được sau proxy chặn egress.

### Khi upstream thêm chuỗi mới
`next-intl` gộp `en.json` → `{locale}.json` → bản dịch từ API, nên chuỗi thiếu
tự rơi về tiếng Anh (không vỡ trang). Cổng kiểm sẽ chặn build và mở issue liệt
kê khoá còn thiếu để bổ sung vào `vi.json` / `zh-TW.json`.
