## C2. Mở lại việc đã xong

- Mức AI: AI-0 (tự đọc mã, tự sửa; không nhờ AI)
- Mức: Cơ bản (bắt buộc khi được giao)
- Kiến thức: đọc diff tới mức giải thích từng dòng, danh sách mới và danh sách gốc (Lesson 01, 03)

**Bối cảnh.** Đôi khi một việc bị đánh dấu xong nhầm. Chị Linh cần nút "Mở lại", kèm hai yêu cầu: **giữ nguyên danh sách gốc** cho màn hình lịch sử, và **bấm vào mã không còn trong danh sách thì không được làm hỏng trang**. Agent viết hàm `reopen` trong `starter/script.js`; Nam chạy thử, thấy T3 đã thành chưa xong nên định đồng ý.

**Yêu cầu.** Đọc hàm `reopen`, sửa để đúng cả hai yêu cầu. Trong `tra_loi.md`, với mỗi dòng của bản agent, ghi một câu: dòng đó làm gì, đúng hay sai yêu cầu nào.

**Đầu vào.** `starter/script.js` (mã nền có danh sách T1-T8; T3 đang đã xong).

**Đầu ra.** `script.js` đã sửa, `tra_loi.md`. Ví dụ:

| Lời gọi | Bản trả về | Danh sách gốc sau lời gọi |
|---|---|---|
| `reopen(tasks, 'T3')` | 8 việc, T3 chưa xong | T3 vẫn đã xong |
| `reopen(tasks, 'T9')` | 8 việc như cũ, không báo lỗi | không đổi |

**Tự kiểm.** Trong thư mục `C2`, chạy `node kiem_tra.js`.
