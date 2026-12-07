// Bài C2 - tự kiểm.  Chạy trong thư mục C2:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/script.js
'use strict';
const path = require('path');
let K;
try { K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js')); } catch (e) {
  console.log('Không thấy cong_cu/kiem.js. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'script.js'));
const nguon = K.docTep(tep);
const k = K.taoBaiKiem('C2', 'Mở lại việc đã xong - kiểm ' + path.relative(process.cwd(), tep));
K.kiemMaNen(k, nguon);
const { mod, loi } = K.napModule(tep);
if (!k.muc('Tệp chạy được và xuất hàm reopen', mod && typeof mod.reopen === 'function',
  loi ? K.tenLoi(loi) : 'module.exports chưa có reopen.')) { k.ketLuan(); return; }

const goc = require(path.join(__dirname, '..', 'cong_cu', 'du_lieu.js')).tasks;
const tom = ds => (Array.isArray(ds) ? ds.map(t => `${t.id}:${t.done}`).join(',') : String(ds));

// Ca 1: mở lại T3 (đang xong)
let list = K.sao(goc);
let truoc = JSON.stringify(list);
let r = K.goi(mod.reopen, list, 'T3');
const t3 = !r.loi && Array.isArray(r.kq) ? r.kq.find(t => t.id === 'T3') : null;
k.muc("reopen(tasks, 'T3'): bản trả về có T3 chưa xong", t3 && t3.done === false,
  r.loi ? K.tenLoi(r.loi) : 'Bản trả về: ' + tom(r.kq));
k.muc("reopen(tasks, 'T3'): danh sách gốc vẫn có T3 đã xong", JSON.stringify(list) === truoc,
  'Danh sách gốc sau khi gọi: ' + tom(list));
k.muc("reopen(tasks, 'T3'): trả về mảng mới, không phải chính danh sách gốc", Array.isArray(r.kq) && r.kq !== list,
  'Hàm trả lại đúng mảng đã nhận.');
const mong = goc.map(t => `${t.id}:${t.id === 'T3' ? false : t.done}`).join(',');
k.muc("reopen(tasks, 'T3'): đủ 8 việc, đúng thứ tự, các việc khác giữ nguyên", tom(r.kq) === mong &&
  r.kq.every(t => { const g = goc.find(x => x.id === t.id); return g && t.title === g.title && t.due === g.due; }),
  'Bản trả về: ' + tom(r.kq));

// Ca 2: mã không có
list = K.sao(goc); truoc = JSON.stringify(list);
r = K.goi(mod.reopen, list, 'T9');
k.muc("reopen(tasks, 'T9'): không báo lỗi, trả mảng mới giống gốc",
  !r.loi && Array.isArray(r.kq) && r.kq !== list && JSON.stringify(r.kq) === truoc,
  r.loi ? K.tenLoi(r.loi) : 'Bản trả về: ' + tom(r.kq));
k.muc("reopen(tasks, 'T9'): danh sách gốc không đổi", JSON.stringify(list) === truoc, 'Danh sách gốc: ' + tom(list));

// Ca 3: mở lại việc chưa xong, và danh sách rỗng
list = K.sao(goc); truoc = JSON.stringify(list);
r = K.goi(mod.reopen, list, 'T1');
k.muc("reopen(tasks, 'T1'): T1 vốn chưa xong, kết quả giống gốc", !r.loi && JSON.stringify(r.kq) === truoc && JSON.stringify(list) === truoc,
  r.loi ? K.tenLoi(r.loi) : 'Bản trả về: ' + tom(r.kq));
r = K.goi(mod.reopen, [], 'T3');
k.muc("reopen([], 'T3'): trả mảng rỗng, không lỗi", !r.loi && Array.isArray(r.kq) && r.kq.length === 0,
  r.loi ? K.tenLoi(r.loi) : 'Bản trả về: ' + tom(r.kq));
k.ketLuan();
