/**
 * Ghi dòng Tracking cho trang "Xử lý data & bill KDN HCM 2027" (bản GitHub).
 *
 * CÀI ĐẶT (làm 1 lần, bằng tài khoản Google có quyền sửa các file Tracking):
 *  1. Mở https://script.google.com → Dự án mới → xoá code mẫu, dán toàn bộ file này vào.
 *  2. Đổi MA_BAO_VE bên dưới thành 1 chuỗi bí mật của bạn (VD: kdn-2027-xyz123). Bấm Lưu.
 *  3. Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web
 *       - Thực thi dưới dạng: Tôi (tài khoản của bạn)
 *       - Người có quyền truy cập: Bất kỳ ai
 *     → Triển khai → Cấp quyền (chọn tài khoản → Nâng cao → Đi tới dự án → Cho phép).
 *  4. Copy "URL ứng dụng web" (…/exec). Trên trang GitHub, mục 6 → "Cài đặt ghi tự động"
 *     dán URL đó và Mã bảo vệ. Trang nhớ trên máy đó.
 *  Sửa code sau này: Triển khai → Quản lý bản triển khai → Chỉnh sửa → Phiên bản mới (giữ nguyên URL).
 *
 * An toàn: chỉ ghi khi đúng Mã bảo vệ, và chỉ vào các file Tracking trong FILE_CHO_PHEP
 * (để trống danh sách = cho phép mọi file mà tài khoản của bạn sửa được).
 */
const MA_BAO_VE = 'DOI-MA-NAY';
const FILE_CHO_PHEP = [
  '1gaFOtnB3JqxTqnnA1ZYuKovC0PlWiNnZrvztIZr4KHc', // TITANI
  '1WQsnkNtrdBj144pL9xwHd1Wluvo1WkrwyIkz11H5Tes', // MEGA HOME
  '11XzDLIr_36ROV60R-6aZmLw1Vuzbb-Z9_LvA7SlzAv0', // TARA
  '1zgtWW4grYVxxFpeejYI2HKnyDuzzcR_whomKEOddQhk', // SANAKY
  '1uf9emjOfaBLJ6fR_YSta83xNrub6NEag8eFE5zTbEVQ', // SAO VIỆT
  '1JOvu5fMbJNcp2piH1ycJkLrt5D6RDah031MuZcYyjRw'  // MUTOSI
];
const SO_COT = 37, COT_PO = 4, COT_BILL = 23; // cột D = MÃ PO, cột W = MÃ BILL GIAO HÀNG (TD)

function doGet() { return out_({ok: true, msg: 'Apps Script Tracking KDN đang chạy'}); }

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ok: false, error: 'Dữ liệu gửi lên không hợp lệ'}); }
  if (!d || d.token !== MA_BAO_VE || MA_BAO_VE === 'DOI-MA-NAY') return out_({ok: false, error: 'Sai Mã bảo vệ (hoặc chưa đổi MA_BAO_VE trong script)'});
  if (FILE_CHO_PHEP.length && FILE_CHO_PHEP.indexOf(d.spreadsheetId) < 0) return out_({ok: false, error: 'File Tracking này chưa có trong FILE_CHO_PHEP của script'});
  const rows = (d.rows || []).filter(r => Array.isArray(r));
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.openById(d.spreadsheetId);
    const sh = ss.getSheetByName(d.tab) || ss.getSheets()[0];
    const last = sh.getLastRow(), have = {};
    if (last > 1) {
      const v = sh.getRange(2, 1, last - 1, COT_BILL).getValues();
      v.forEach(r => { have[key_(r[COT_PO - 1], r[COT_BILL - 1])] = 1; });
    }
    const newIdx = [], add = [];
    rows.forEach((r, i) => {
      const k = key_(r[COT_PO - 1], r[COT_BILL - 1]);
      if (have[k]) return; have[k] = 1; newIdx.push(i);
      const row = r.slice(0, SO_COT); while (row.length < SO_COT) row.push('');
      add.push(row.map(x => x === null || x === undefined ? '' : x));
    });
    if (!d.dry && add.length) sh.getRange(last + 1, 1, add.length, SO_COT).setValues(add);
    return out_({ok: true, added: d.dry ? 0 : add.length, skipped: rows.length - add.length, newIdx: newIdx, sheet: sh.getName()});
  } catch (err) {
    return out_({ok: false, error: String(err && err.message || err)});
  } finally { lock.releaseLock(); }
}

function key_(po, bill) { return String(po || '').toUpperCase().replace(/[^A-Z0-9]/g, '') + '|' + String(bill || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
