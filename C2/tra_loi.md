# Giải thích hàm `reopen` (phiên bản ban đầu của agent)

Mã nguồn ban đầu trong `starter/script.js`:

```javascript
function reopen(list, id) {
  const task = list.find(t => t.id === id);
  task.done = false;
  return list;
}
```

## Phân tích từng dòng

1. **Dòng 1: `function reopen(list, id) {`**
   - **Chức năng:** Khai báo hàm `reopen` nhận vào danh sách công việc `list` và mã công việc cần mở lại `id`.
   - **Đúng/sai với yêu cầu:** Đúng với giao diện đầu vào của đề bài, không vi phạm hai yêu cầu của chị Linh.

2. **Dòng 2: `  const task = list.find(t => t.id === id);`**
   - **Chức năng:** Tìm phần tử đầu tiên trong mảng `list` có `id` khớp với `id` truyền vào và lưu tham chiếu (hoặc `undefined` nếu không tìm thấy) vào biến `task`.
   - **Đúng/sai với yêu cầu:** Chưa đáp ứng cả hai yêu cầu: `find` lấy trực tiếp tham chiếu tới phần tử trong mảng gốc `list` (dẫn đến sửa đổi dữ liệu gốc ở dòng sau), đồng thời có thể trả về `undefined` khi `id` không tồn tại nhưng không có xử lý bảo vệ.

3. **Dòng 3: `  task.done = false;`**
   - **Chức năng:** Gán trực tiếp giá trị `false` cho thuộc tính `done` của đối tượng `task` vừa tìm được.
   - **Đúng/sai với yêu cầu:** **Sai cả hai yêu cầu**:
     - Sai yêu cầu **giữ nguyên danh sách gốc**: vì `task` trỏ trực tiếp tới phần tử bên trong `list`, phép gán này làm thay đổi trạng thái `done` ngay trên danh sách gốc (làm hỏng dữ liệu của màn hình lịch sử).
     - Sai yêu cầu **mã không có trong danh sách không được làm hỏng trang**: nếu `id` không tồn tại (ví dụ `'T9'`), `task` có giá trị `undefined`, nên lệnh `task.done = false` sẽ ném ra `TypeError` (`Cannot set properties of undefined`) khiến chương trình bị lỗi.

4. **Dòng 4: `  return list;`**
   - **Chức năng:** Trả về chính tham chiếu mảng `list` ban đầu.
   - **Đúng/sai với yêu cầu:** **Sai yêu cầu giữ nguyên danh sách gốc** (và yêu cầu trả về danh sách mới): hàm trả lại chính mảng gốc thay vì tạo một mảng mới tách biệt với `list`.

5. **Dòng 5: `}`**
   - **Chức năng:** Kết thúc khối lệnh của hàm `reopen`.
   - **Đúng/sai với yêu cầu:** Đúng cú pháp, không vi phạm yêu cầu nào.

## Lý do cần sửa và cách sửa

- **Lý do cần sửa:** Phiên bản ban đầu vừa làm biến đổi trực tiếp mảng và phần tử gốc trong `list` (không đáp ứng yêu cầu giữ nguyên danh sách gốc cho màn hình lịch sử), vừa gây lỗi `TypeError` làm sập trang khi gọi với mã công việc không tồn tại trong `list` (như `'T9'`).
- **Cách sửa:** Thay toàn bộ thân hàm bằng `list.map(task => (task.id === id ? { ...task, done: false } : { ...task }))`:
  - `map` luôn tạo và trả về một mảng mới (`!== list`), không chỉnh sửa mảng gốc.
  - Mỗi phần tử được sao chép sang đối tượng mới (`{ ...task }` hoặc `{ ...task, done: false }`), đảm bảo các phần tử trong danh sách gốc không bị thay đổi.
  - Khi `id` không có trong `list`, điều kiện `task.id === id` đều cho `false`, hàm trả về mảng mới chứa bản sao của tất cả công việc như cũ và không phát sinh lỗi.
