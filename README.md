# Ôn thi LTM

Web ôn tập trắc nghiệm môn **Lập trình mạng (LTM)** làm từ HTML, CSS, JavaScript thuần để anh em cùng lớp cày đề trước kỳ thi cho đỡ ngán. Mở lên là làm bài luôn, không cần đăng nhập hay cài cắm gì — toàn bộ tiến độ, lịch sử với cài đặt đều lưu thẳng trong trình duyệt (`localStorage`).

🔗 **Dùng thử trực tiếp:** https://on-thi-ltm.vercel.app

![Giao diện trang chủ Ôn thi LTM](docs/images/home.png)

---

## Bộ câu hỏi có gì?

Tổng cộng có **742 câu nguyên văn** tổng hợp từ tài liệu PDF trên lớp (gộp lọc trùng còn **608 câu riêng biệt**), chia gọn thành mấy phần cho dễ ôn:

- **Bộ Chuẩn (204 câu):** Gồm toàn bộ câu hỏi Ngày 1–18, 10 câu giữa Ngày 1–2 và 14 câu cập nhật mới (giữ nguyên câu trùng), chia sẵn theo **16 chuyên đề**. Có thể cày từng chủ đề hoặc bấm làm hết cả bộ.
- **Bộ Bổ sung (538 câu):** Gồm 486 câu Bổ sung, 40 câu mở rộng phía dưới và 12 câu lấy thêm từ Ngân hàng LTM đầy đủ (giữ nguyên câu trùng), cũng chia theo **16 chuyên đề**.
- **Bộ Tổng hợp (608 câu):** Gộp hết 742 câu rồi **lọc sạch câu trùng**, ưu tiên giữ bản có đáp án đầy đủ nhất để cày một mạch không bị lặp.
- **Danh sách tra cứu (608 câu):** Tra nhanh theo từ khóa, lọc theo chủ đề và có nút bật/tắt giải thích ngắn để đọc nhẩm trước giờ vào phòng thi.

---

## Mấy tính năng hay ho để ôn đỡ nản

- **Thi thử AI học tăng cường (30 câu):** Phân tích lịch sử làm bài thật (kết hợp Q-Learning, UCB1 và đường cong quên) để ưu tiên "đè" đúng mấy câu bạn hay sai, mới làm sai hoặc dễ nhầm. Riêng chế độ này có **giải thích cả 4 đáp án** (vì sao đúng / vì sao sai) kèm **mẹo nhớ ngắn gọn** nằm ngay dưới nút chuyển câu.
- **Làm bài linh hoạt:** Mặc định trộn câu hỏi & đảo đáp án A/B/C/D cho khỏi học vẹt vị trí (có nút chuyển nhanh về **Mặc định** nếu muốn giữ thứ tự gốc). Câu chọn 1 đáp án bấm là chấm ngay, câu nhiều đáp án chọn xong bấm **Kiểm tra** — đáp án đúng bị bỏ sót sẽ viền nét đứt xanh kèm dấu tích cho dễ nhận ra.
- **Lưu tiến độ riêng từng bộ / từng chủ đề:** Đang làm dở mà thoát ra ngoài thì nút chương đó tự đổi thành **Tiếp tục (X/N)** để vào làm nốt. Không muốn làm tiếp thì bấm **Hủy**, tiến độ hoàn thành trước đó vẫn giữ nguyên. Có kèm đồng hồ bấm giờ từng bài.
- **Đánh dấu câu khó & bài quan trọng:** Lúc làm bài có nút gắn sao từng câu khó để xem lại riêng sau khi nộp. Ở trang **Lịch sử**, mỗi thẻ có icon ngôi sao ở góc trên bên phải để đánh dấu bài nào muốn xem lại sau.
- **Lịch sử & Thống kê tiến độ:** Nộp bài xong xem lại toàn bộ kết quả (mở sẵn giải thích ngắn, dân dã dễ hiểu), lọc câu sai / bỏ qua / đã đánh dấu, bấm **Làm lại câu sai** hoặc **Làm lại bộ**. Tab **Thống kê** có 4 biểu đồ dễ nhìn: xu hướng điểm, tỷ lệ đúng/sai/bỏ qua, số câu làm theo ngày và độ vững từng chủ đề.
- **Dark Mode & không khí Noel:** Có nút bật/tắt **Chế độ tối** cày đêm đỡ mỏi mắt, kèm hiệu ứng **tuyết rơi** và **đèn Giáng sinh** bật/tắt tự do.

---

## Một vài ảnh chụp giao diện

### Chia 16 chuyên đề kèm thanh tiến độ từng phần
![Danh sách 16 chủ đề Bộ Chuẩn](docs/images/topics.png)

### Thi thử AI học tăng cường (chấm màu rõ ràng + giải thích 4 đáp án & mẹo nhớ)
![Giao diện làm bài Thi thử AI học tăng cường](docs/images/quiz-ai.png)

### Trang thống kê & biểu đồ xu hướng điểm
![Trang thống kê học tập](docs/images/stats.png)

### Chế độ nền tối (Dark Mode) & Lịch sử làm bài có nút đánh dấu ở góc
![Giao diện Dark Mode ở trang Lịch sử làm bài](docs/images/dark-mode.png)

---

## Cấu trúc thư mục

```text
on-thi-ltm/
├── dist/
│   ├── index.html          # Khung giao diện chính & hiệu ứng Noel
│   ├── style.css           # Style (Light/Dark mode, responsive, theme Giáng sinh)
│   ├── app.js              # Logic làm bài, lưu tiến độ, AI học tăng cường, thống kê, lịch sử
│   ├── questions.js        # 742 câu hỏi gốc / 608 câu chuẩn + 16 chủ đề + giải thích ngắn
│   └── ai-explanations.js  # Giải thích chi tiết cả 4 đáp án + mẹo nhớ cho 608 câu
├── docs/images/            # Ảnh chụp giao diện dùng trong README
├── vercel.json             # Cấu hình deploy static trên Vercel
└── README.md
```

**Công nghệ dùng:** 100% HTML5, CSS3, Vanilla JavaScript (không framework, không bước build, không cần backend).

---

## Chạy thử trên máy & Deploy

Mở trực tiếp file `dist/index.html` bằng trình duyệt là dùng được luôn, hoặc chạy local server cho gọn:

```bash
npx serve dist
```

Nếu muốn tự deploy lên Vercel từ thư mục chứa `vercel.json`:

```bash
npx vercel --prod
```

---

## Ghi chú cuối

Web làm ra chủ yếu để ôn thi Lập trình mạng cho tiện, ai thấy câu nào đáp án chưa ổn hoặc giải thích khó hiểu cứ tạo Issue / nhắn mình sửa nhé.

Chúc anh em ôn thi nhẹ nhàng, vào phòng thi gặp đúng câu tủ và **qua môn điểm cao**!
