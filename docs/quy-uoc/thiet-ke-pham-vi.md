# Thiết kế, dữ liệu và điều phối

## Rút gọn
<!-- SUMMARY START -->
- **NT 1** — Lập kế hoạch trước khi viết mã.
- **NT 2** — Giao việc nặng.
- **NT 6** — YAGNI.
- **NT 7** — Sao lưu và phục hồi.
- **NT 8** — Tuần tự giữa các bản sản phẩm.
- **C.6** — Hạn dùng dữ liệu offline.
- **C.7** — Nguồn gốc bản ghi.
- **C.8** — Giữ đường quản trị cuối.
- **C.10** — Nâng cấp dữ liệu do admin chủ động.
- **C.13** — Rà ảnh hưởng toàn hệ thống.
- **C.15** — Mỗi bản sản phẩm có cây riêng.
- **C.17** — Trải nghiệm và kiểm soát quản trị.
- **C.18** — Làm trọn phương án đã chọn.
- **C.21** — Một luật, một cơ chế dùng chung.
- **C.22** — Giữ dữ liệu gốc.
- **C.24** — Ghi phần ngoài phạm vi.
- **C.28** — Định danh và đường dẫn hợp lệ.
- **C.29** — Tối ưu theo bằng chứng.
- **C.30** — Một bản, một PR.
- **C.36** — Gói ngữ cảnh và kiểm theo lô.
<!-- SUMMARY END -->

## Toàn văn áp dụng

### NT 1 — Lập kế hoạch trước khi viết mã (2026-12-09)

Tra hiện trạng theo C.25 và ghi SHA đã đo trước khi viết mã. Vá một chỗ dùng kế hoạch ngắn trong phiên. Tính năng mới, đổi luật nghiệp vụ hoặc dữ liệu, việc chạm quyền, bảo mật hoặc nhiều tầng cần kế hoạch `docs/plans/YYYY-MM-DD-<viec>.md` để chủ dự án duyệt trước khi dựng.

Kế hoạch gồm tóm tắt, nguyên văn yêu cầu, ràng buộc, hiện trạng theo symbol và SHA, thiết kế luồng/dữ liệu/quyền/UI/lỗi, hợp đồng API, ảnh hưởng toàn hệ thống, trải nghiệm người dùng và quản trị, các bất biến có từ trước, thứ tự lô, kiểm đối chứng, phần ngoài phạm vi, câu hỏi kèm mặc định, nguồn đã đọc và bảng quyết định có ngày. Khóa trước trường JSON, thân yêu cầu/phản hồi, mã lỗi, mã HTTP và nguồn số liệu. Khi hợp đồng phải đổi, cập nhật kế hoạch và báo các lô liên quan.

### NT 2 — Giao việc nặng (2026-12-09)

Khi chủ dự án hoặc quy ước có hiệu lực cho phép và công cụ hỗ trợ, giao phần nghiên cứu rộng, migration, đo trình duyệt hay rà độc lập cho một agent theo C.36. Agent dùng đúng worktree và phạm vi brief. Trường hợp không có agent phù hợp, AI chính làm theo cùng chuẩn kiểm và báo giới hạn.

### NT 6 — YAGNI (2026-12-09)

Chọn thiết kế đơn giản đủ cho nhu cầu hiện tại. Dữ liệu, tùy chọn, tham số, cấu hình, trừu tượng và tối ưu phải có trường hợp cần thật. Ghi phần ngoài phạm vi trong kế hoạch và PR. Giữ mọi kiểm soát bảo mật, phạm vi, dữ liệu, sao lưu và phép kiểm của phần đã làm.

### NT 7 — Sao lưu và phục hồi (2026-12-09)

Tính năng mới xét sản phẩm phải phục hồi đúng dữ liệu lúc sao lưu. Đăng ký loại dữ liệu mới vào luồng sao lưu, đi qua lớp lưu tệp chung, hỗ trợ liệt kê và thay toàn bộ nơi giao diện kho của dự án yêu cầu. Giữ các phương thức kiểm tính toàn vẹn của hợp đồng kho. Chạy khứ hồi sao lưu → phục hồi → đối chiếu khi đổi dữ liệu. Sao lưu chỉ được xác nhận khi đã phục hồi thử. Áp quy tắc bí mật ở phần bảo mật.

### NT 8 — Tuần tự giữa các bản sản phẩm (2026-12-09)

Khi có nhiều bản sản phẩm độc lập, áp C.15 và C.30. Core và Login V2 hiện là hai thành phần ghép cặp của ZITADEL, cùng một sản phẩm.

### C.6 — Hạn dùng dữ liệu offline (2026-12-09)

Chỉ áp dụng khi có luồng offline-first. Danh mục và hàng đợi cục bộ có hạn dùng do quản trị viên kiểm soát. Dữ liệu quá hạn được đánh dấu và chặn, giữ bằng chứng.

### C.7 — Nguồn gốc bản ghi (2026-12-09)

Thiết kế bản ghi có dấu nguồn, người thực hiện và thời điểm phù hợp. Quy định riêng cho nghiệp vụ nhận kết quả tại chỗ chỉ áp dụng khi fork có nghiệp vụ đó. Dữ liệu nhập hộ hoặc nhập tệp phải nhận diện được.

### C.8 — Giữ đường quản trị cuối (2026-12-09)

Khi sửa chức năng vai trò, kiểm quyền xóa, hạ quyền và các luồng tương đương để hệ thống còn người quản trị được trao quyền.

### C.10 — Nâng cấp dữ liệu do admin chủ động (2026-12-09)

Migration dữ liệu mới của fork có phiên bản, đường đếm chỉ đọc, xem trước, đường chạy lặp an toàn và vết kiểm. Hiện số còn lại đến khi bằng 0, kể cả nếu một lượt chạy hỏng giữa chừng. Liệt kê dữ liệu cũ cần xử lý và có đường thoát cho chế độ tương thích. Giữ bản sao phần sẽ xóa trước thao tác khó lùi. Chủ dự án duyệt ngoại lệ theo từng việc. Việc chuyển cơ chế migration upstream hiện có cần kế hoạch và quyết định riêng.

### C.13 — Rà ảnh hưởng toàn hệ thống (2026-12-09)

Ghi vào PR và báo cáo các luồng bị ảnh hưởng, kể cả gọi hàng loạt, API, danh tính máy, bản ghi cũ và ứng dụng khách. Rà quyền, phạm vi từng instance/tổ chức, bí mật, hạn mức, sao lưu và từng bản liên quan. Test cũ đỏ là tín hiệu cần đọc từng ca, phân biệt tiền đề đã đổi với bất biến bị phá.

### C.15 — Mỗi bản sản phẩm có cây riêng (2026-12-09)

Áp dụng khi có nhiều bản độc lập. Mỗi cây có đủ máy chủ, UI, cấu hình triển khai và ngữ cảnh dựng độc lập. Chỉ đặt phần dùng chung ở gốc khi phục vụ nhiều bản. Ngoại lệ đọc ngoài cây cần ghi rõ. Soát phần dùng chung, khác biệt chủ đích và khoản nợ port có lý do. Kiểm từng bản và đóng nợ khi hoàn tất.

### C.17 — Trải nghiệm và kiểm soát quản trị (2026-12-09)

Thiết kế theo người dùng, thiết bị, bước thao tác, ngôn ngữ, thông báo và trạng thái khi lỗi. Xác định người được đổi cài đặt, mặc định, vết kiểm và số liệu. Với nâng cấp, giữ hành vi mặc định hiện hữu trừ khi chủ dự án duyệt thay đổi.

### C.18 — Làm trọn phương án đã chọn (2026-12-09)

Chọn phương án tốt cho người dùng và hệ thống đang chạy, cân cả chi phí và rủi ro. Theo dõi đủ các mặt và cửa vào thuộc phạm vi. Nêu giới hạn có căn cứ vận hành hoặc bảo mật và đưa quyết định thu hẹp đáng kể về chủ dự án.

### C.21 — Một luật, một cơ chế dùng chung (2026-12-09)

Mỗi luật nghiệp vụ hoặc bảo mật có một đường thi hành chung cho các cửa vào. Kiểm kê phần có sẵn bằng công cụ tra mã trước khi tạo mới. Đo lại phạm vi gọi và dữ liệu đang chạy trước khi dùng chung.

### C.22 — Giữ dữ liệu gốc (2026-12-09)

Dữ liệu của luồng mới có nguồn và số liệu riêng. Giữ dữ liệu gốc của luồng đã có. Việc huỷ, thay hay xử lý nhập nhầm cần lý do và vết kiểm phù hợp.

### C.24 — Ghi phần ngoài phạm vi (2026-12-09)

Mỗi kế hoạch và PR ghi phần chủ động để ngoài phạm vi cùng lý do. Ghi ý tưởng tùy chọn thành việc sau thay vì dựng trước. Biện pháp bảo mật, phân vùng, sao lưu và phép kiểm của phần đã làm vẫn bắt buộc.

### C.28 — Định danh và đường dẫn hợp lệ (2026-12-09)

Máy chủ từ chối ký tự điều khiển hoặc ký tự phân cách không hợp lệ tại API ghi, theo hợp đồng mã lỗi/HTTP đã duyệt. Biểu mẫu phản hồi sớm. Liệt kê dữ liệu cũ vi phạm cho quản trị viên xử lý và giữ nguyên giá trị đã lưu cho đến khi có quyết định.

### C.29 — Tối ưu theo bằng chứng (2026-12-09)

Mặc định đo tải và nguyên nhân trước tối ưu. Nếu dự án đã duyệt ngoại lệ thiết kế cho bảng lớn hoặc tính sẵn tổng hợp, vẫn lập kế hoạch trước khi dựng. Với luồng đọc mới, đo ít nhất hai hình dạng dữ liệu và ghi thời gian, số lượng và điều kiện từng ca.

### C.30 — Một bản, một PR (2026-12-09)

Khi có nhiều bản sản phẩm độc lập, làm trọn bản đang chạy trước, kiểm dựng, test, i18n, trình duyệt, quyền thấp nhất, phạm vi, bí mật và phục hồi. Commit, PR và gộp riêng từng bản, rồi mới port bản tiếp theo. Chạy soát lệch và đóng khoản nợ port sau khi kiểm.

### C.36 — Gói ngữ cảnh và kiểm theo lô (2026-12-09)

Mỗi lô nặng có mục tiêu, nhánh/worktree, yêu cầu trích nguyên văn, symbol và phạm vi, phần kế hoạch cần đọc, bất biến đã có, bài học theo mã, hợp đồng dây và phép kiểm. Audit độc lập được đọc rộng. Backend và web chỉ song song khi cùng hợp đồng đã khóa và chủ dự án cho phép nhiều việc độc lập. Nếu có chỉ mục, mỗi worktree đồng bộ riêng. Với `rg` và `git grep`, tra trực tiếp trên cây đang sửa.

Mỗi agent làm một lô, có worktree riêng nếu sửa song song, chạy phép kiểm mục tiêu, báo SHA, tệp, lệnh/số đạt, đối chứng/đột biến, hợp đồng thay đổi, tệp đọc thêm, giới hạn, phạm vi, bài học và số liệu sẵn có. Agent dừng khi cần đổi hợp đồng, gặp từ chối quyền, cần mở/gộp PR về main hoặc cần ảnh triển khai. Trình tự lô lớn là kế hoạch đã duyệt → dựng → bộ cổng lượt 1 → rà độc lập → tối đa ba vòng vá → bộ cổng trên HEAD cuối → PR và xác nhận. Trong lô đã giao, bộ cổng chạy sau khi tích hợp và trước PR. Dùng lại kết quả khi cây mã đồng nhất. Sau mỗi lần gộp song song, chạy lại kiểm đã định. Ghi số liệu thật của lô.
