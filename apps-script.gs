/**
 * BioGarden — Form đặt hàng -> Google Sheet
 * Cách dùng (xem README.md bước 3):
 *  1. Tạo Google Sheet mới, đặt tên tab đầu tiên là "Don hang".
 *  2. Mở Extensions > Apps Script, xóa code mẫu, dán toàn bộ file này vào.
 *  3. Sửa NOTIFY_EMAIL thành email nhận thông báo đơn mới.
 *  4. Deploy > New deployment > Web app:
 *       Execute as: Me
 *       Who has access: Anyone
 *     Bấm Deploy, copy URL Web App, dán vào APPS_SCRIPT_URL trong app.js.
 *  5. Gửi thử 1 form trên trang thật, kiểm tra dòng mới có trong Sheet không.
 */

var SHEET_NAME = 'Don hang';
var NOTIFY_EMAIL = 'TODO_DAT_EMAIL_NHAN_THONG_BAO'; // ví dụ: 'john@gmail.com'

var HEADERS = [
  'Thời gian', 'Họ tên', 'Số điện thoại', 'Tỉnh/thành',
  'Sản phẩm', 'Số lượng', 'Ghi chú ao',
  'UTM source', 'UTM medium', 'UTM campaign', 'UTM content'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse(e.postData.contents);

    // Kiểm tra dữ liệu tối thiểu
    if (!data.name || !data.phone) {
      return jsonOut({ ok: false, error: 'thieu ten hoac sdt' });
    }
    if (!/^0(3|5|7|8|9)\d{8}$/.test(String(data.phone).replace(/[\s.]/g, ''))) {
      return jsonOut({ ok: false, error: 'sdt khong hop le' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      data.name,
      "'" + data.phone, // dấu ' để Sheets giữ số 0 đầu và không đổi định dạng
      data.province || '',
      data.product || '',
      data.quantity || '',
      data.notes || '',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || '',
      data.utm_content || ''
    ]);

    // Gửi email thông báo đơn mới (chỉ khi đã điền email thật)
    if (NOTIFY_EMAIL && NOTIFY_EMAIL.indexOf('TODO') !== 0) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: '[BioGarden] Đơn mới: ' + data.product + ' - ' + data.name,
        body: 'Họ tên: ' + data.name +
          '\nSĐT: ' + data.phone +
          '\nTỉnh/thành: ' + (data.province || '-') +
          '\nSản phẩm: ' + (data.product || '-') +
          '\nSố lượng: ' + (data.quantity || '-') +
          '\nGhi chú ao: ' + (data.notes || '-') +
          '\nUTM: ' + [data.utm_source, data.utm_medium, data.utm_campaign].join(' / ')
      });
    }

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Kiểm tra nhanh: mở URL Web App trên trình duyệt phải thấy {"ok":true,"service":"biogarden-lead"}
function doGet() {
  return jsonOut({ ok: true, service: 'biogarden-lead' });
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
