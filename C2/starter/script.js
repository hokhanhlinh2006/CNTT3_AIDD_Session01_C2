// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Danh sách việc của nhóm chị Linh, dùng chung cho các bài tập Session 01.
const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
  { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
  { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
  { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
  { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

// Ngày hôm nay theo giờ của máy, dạng 'YYYY-MM-DD' (bản đúng chốt ở Lesson 01).
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Việc quá hạn: chưa xong và có hạn trước hôm nay.
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: C2. Mở lại việc đã xong =====
// Bản agent đề xuất, đã áp dụng vào tệp. Sửa hàm để đúng hai yêu cầu của chị Linh.
//
// reopen(list, id)
//   Đầu vào: list - mảng việc; id - mã việc cần mở lại (chuỗi, ví dụ 'T3').
//   Đầu ra:  mảng việc mới, trong đó việc có mã id có done là false, các việc khác giữ nguyên.
//            list và các việc trong list không bị đổi. Mã không có trong list: trả mảng mới
//            giống list, không báo lỗi.
function reopen(list, id) {
  return list.map(task => (task.id === id ? { ...task, done: false } : { ...task }));
}

module.exports = { tasks, todayLocal, overdue, reopen };

if (require.main === module) {
  const after = reopen(tasks, 'T3');
  console.log('Bản mới, T3 đã xong:', after.find(t => t.id === 'T3').done);
  console.log('Danh sách gốc, T3 đã xong:', tasks.find(t => t.id === 'T3').done);
}
