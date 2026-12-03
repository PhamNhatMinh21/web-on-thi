# Ôn thi LTM

Mở `dist/index.html` trong trình duyệt để luyện tập. Trang dùng HTML, CSS và JavaScript thuần. Tiến độ và bài đang làm được lưu trong trình duyệt.

## Thêm câu hỏi

Sửa `dist/questions.js`. Giữ nguyên ID của các bộ và câu cũ để tiến độ vẫn khớp với câu hỏi. Mỗi bộ có `id`, `title`, `subtitle`, `topics` và mảng `questions`. Mỗi câu có bốn lựa chọn theo thứ tự A–D. Mảng `answer` dùng chỉ số 0–3.

```js
{
  id: "day-3-1",
  prompt: "Giao thức nào cung cấp luồng byte tin cậy?",
  choices: ["UDP", "TCP", "IP", "ARP"],
  answer: [1]
}
```

Với câu chọn nhiều đáp án, ghi tất cả chỉ số đúng, ví dụ `answer: [0, 2]`. Có thể thêm `title` để đặt tiêu đề tình huống và `explanation` để giải thích sau khi chấm. Nếu thêm bộ mới, hãy thêm một đối tượng bộ đầy đủ vào mảng. Tải lại trang để thấy dữ liệu mới. Bản đã xuất bản cần triển khai lại để nhận câu hỏi mới.

## Nguồn

30 câu từ bộ PDF ban đầu. Đáp án theo các lựa chọn in đậm trong tài liệu. Một câu về ByteBuffer xuất hiện ở hai bộ và được giữ theo tài liệu.
