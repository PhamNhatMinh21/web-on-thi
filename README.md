# Ôn thi Lập trình mạng (LTM)

Ứng dụng web ôn tập trắc nghiệm môn **Lập trình mạng (LTM)**, được xây dựng hoàn toàn bằng HTML, CSS và JavaScript thuần. Ứng dụng hoạt động trực tiếp trên trình duyệt, không yêu cầu đăng nhập hay cài đặt; toàn bộ tiến độ học tập, lịch sử làm bài và tùy chỉnh giao diện được lưu cục bộ thông qua `localStorage`.

🔗 **Truy cập trực tiếp:** https://on-thi-ltm.vercel.app

![Giao diện trang chủ Ôn thi LTM](docs/images/home.png)

---

## Ngân hàng câu hỏi

Hệ thống tổng hợp **742 câu hỏi nguyên văn** từ tài liệu môn học (còn **608 câu hỏi duy nhất** sau khi lọc trùng), được tổ chức thành 4 chế độ ôn tập:

- **Bộ Chuẩn (204 câu):** Bao gồm toàn bộ câu hỏi Ngày 1–18, 10 câu giữa Ngày 1–2 và 14 câu cập nhật mới (giữ nguyên câu trùng), phân loại theo **16 chuyên đề**. Hỗ trợ làm bài theo từng chuyên đề hoặc toàn bộ.
- **Bộ Bổ sung (538 câu):** Bao gồm 486 câu Bổ sung, 40 câu mở rộng và 12 câu từ Ngân hàng LTM đầy đủ (giữ nguyên câu trùng), phân loại theo **16 chuyên đề**.
- **Bộ Tổng hợp (608 câu):** Hợp nhất toàn bộ 742 câu hỏi và loại bỏ các câu trùng lặp, ưu tiên giữ lại phiên bản có đáp án đầy đủ nhất.
- **Danh sách tra cứu (608 câu):** Hỗ trợ tìm kiếm nhanh theo từ khóa, lọc theo chuyên đề và tùy chọn bật/tắt phần giải thích ngắn.

---

## Tính năng chính

- **Thi thử thích ứng (30 câu):** Phân tích lịch sử làm bài bằng sự kết hợp giữa Q-Learning, UCB1 và đường cong quên (Forgetting Curve) để ưu tiên các câu hay sai, mới làm sai hoặc dễ nhầm lẫn. Chế độ này cung cấp **giải thích chi tiết cho cả 4 đáp án** (lý do đúng/sai) kèm **ghi chú ghi nhớ nhanh**.
- **Tùy chỉnh chế độ làm bài:** Mặc định xáo trộn thứ tự câu hỏi và đáp án A/B/C/D, đồng thời có tùy chọn chuyển về thứ tự **Mặc định**. Câu hỏi đơn lựa chọn được chấm ngay khi chọn; câu hỏi đa lựa chọn chấm khi nhấn **Kiểm tra** và đánh dấu viền nét đứt màu xanh kèm dấu tích cho các đáp án đúng bị bỏ sót.
- **Lưu tiến độ độc lập:** Tự động lưu trạng thái làm bài riêng cho từng bộ câu hỏi và từng chuyên đề. Khi thoát giữa chừng, nút tương ứng sẽ chuyển thành **Tiếp tục (X/N)**. Tùy chọn **Hủy** cho phép xóa phiên đang làm mà vẫn bảo toàn tiến độ hoàn thành trước đó. Tích hợp đồng hồ bấm giờ cho từng bài làm.
- **Đánh dấu câu hỏi và bài làm:** Hỗ trợ gắn sao các câu hỏi cần lưu ý trong lúc làm bài để xem lại riêng sau khi nộp. Tại trang **Lịch sử**, mỗi thẻ bài làm có biểu tượng ngôi sao ở góc trên bên phải để đánh dấu lưu trữ.
- **Lịch sử và Thống kê:** Xem lại toàn bộ kết quả kèm giải thích ngắn, lọc theo câu sai / bỏ qua / đã đánh dấu, hỗ trợ **Làm lại câu sai** hoặc **Làm lại bộ**. Mục **Thống kê** trực quan hóa quá trình ôn tập qua 4 biểu đồ: xu hướng điểm số, tỷ lệ đúng/sai/bỏ qua, số câu làm theo ngày và mức độ nắm vững từng chuyên đề.
- **Giao diện và Chủ đề:** Hỗ trợ chuyển đổi **Chế độ tối (Dark Mode)**, kèm tùy chọn bật/tắt hiệu ứng tuyết rơi và đèn trang trí Giáng sinh.

---

## Ảnh chụp giao diện

### Phân chia 16 chuyên đề kèm thanh tiến độ
![Danh sách 16 chủ đề Bộ Chuẩn](docs/images/topics.png)

### Chế độ Thi thử thích ứng (chấm màu trực quan, giải thích 4 đáp án và ghi chú)
![Giao diện làm bài Thi thử AI học tăng cường](docs/images/quiz-ai.png)

### Trang Thống kê và biểu đồ xu hướng điểm
![Trang thống kê học tập](docs/images/stats.png)

### Chế độ tối (Dark Mode) và trang Lịch sử làm bài
![Giao diện Dark Mode ở trang Lịch sử làm bài](docs/images/dark-mode.png)

---

## Cấu trúc dự án

```text
on-thi-ltm/
├── dist/
│   ├── index.html          # Cấu trúc giao diện chính và hiệu ứng nền
│   ├── style.css           # Giao diện (Light/Dark mode, responsive, theme Giáng sinh)
│   ├── app.js              # Logic làm bài, lưu tiến độ, thuật toán thích ứng, thống kê, lịch sử
│   ├── questions.js        # Dữ liệu 742 câu gốc / 608 câu duy nhất, 16 chuyên đề và giải thích ngắn
│   └── ai-explanations.js  # Giải thích chi tiết 4 đáp án và ghi chú ghi nhớ cho 608 câu
├── docs/images/            # Ảnh chụp giao diện cho tài liệu README
├── vercel.json             # Cấu hình triển khai tĩnh trên Vercel
└── README.md
