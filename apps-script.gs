/**
 * BioGarden — Form đặt hàng V8 -> Google Sheet
 * Cách dùng (xem README.md bước 3):
 *  1. Tạo Google Sheet mới, đặt tên file ví dụ "BioGarden - Don hang".
 *  2. Mở Extensions > Apps Script, xóa code mẫu, dán toàn bộ file này vào.
 *  3. Sửa NOTIFY_EMAIL thành email nhận thông báo đơn mới.
 *  4. Deploy > New deployment > Web app:
 *       Execute as: Me
 *       Who has access: Anyone
 *     Bấm Deploy, copy URL Web App, dán vào APPS_SCRIPT_URL trong app.js.
 *  5. Gửi thử 1 form trên trang thật, kiểm tra dòng mới có trong Sheet không.
 *
 * Bảng "Don hang" có 14 cột (tự tạo khi đơn đầu tiên tới):
 *  Mã đơn | Thời gian | Họ tên | Số điện thoại | Tỉnh/thành | Địa chỉ |
 *  Sản phẩm | Số lượng | Giá sản phẩm | Phí vận chuyển | Tổng tiền |
 *  Ghi chú | Nguồn quảng cáo | Trạng thái
 * Trạng thái mặc định của đơn mới: "Mới nhận".
 * Chống ghi trùng: mỗi đơn có 1 mã đơn duy nhất (BG + ngày + 4 số ngẫu
 * nhiên); bấm gửi nhiều lần cùng 1 mã chỉ ghi 1 dòng.
 */

var SHEET_NAME = 'Don hang';
var NOTIFY_EMAIL = 'TODO_DAT_EMAIL_NHAN_THONG_BAO'; // ví dụ: 'john@gmail.com'

var HEADERS = [
  'Mã đơn', 'Thời gian', 'Họ tên', 'Số điện thoại', 'Tỉnh/thành', 'Địa chỉ',
  'Sản phẩm', 'Số lượng', 'Giá sản phẩm', 'Phí vận chuyển', 'Tổng tiền',
  'Ghi chú', 'Nguồn quảng cáo', 'Trạng thái'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse(e.postData.contents);

    // Kiểm tra dữ liệu tối thiểu
    if (!data.name || !data.phone || !data.product) {
      return jsonOut({ ok: false, error: 'thieu ten, sdt hoac san pham' });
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

    // Mã đơn: lấy mã khách gửi lên, nếu chưa có thì tự tạo
    var orderCode = data.orderCode || makeOrderCode();

    // Chống ghi trùng: mã đơn đã có trong cột 1 thì không ghi thêm
    if (sheet.getLastRow() > 1) {
      var codes = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < codes.length; i++) {
        if (codes[i][0] === orderCode) {
          return jsonOut({ ok: true, orderCode: orderCode, duplicate: true });
        }
      }
    }

    var utm = [data.utm_source, data.utm_medium, data.utm_campaign, data.utm_content, data.utm_term]
      .filter(function (x) { return x; }).join(' / ');

    sheet.appendRow([
      orderCode,
      new Date(),
      data.name,
      "'" + data.phone, // dấu ' để Sheets giữ số 0 đầu và không đổi định dạng
      data.province || '',
      data.address || '',
      data.product || '',
      data.quantity || '',
      data.unitPrice === undefined || data.unitPrice === null ? '' : data.unitPrice,
      data.shipping === undefined || data.shipping === null ? 0 : data.shipping,
      data.total === undefined || data.total === null ? '' : data.total,
      data.notes || '',
      utm,
      'Mới nhận'
    ]);

    // Gửi email thông báo đơn mới (chỉ khi đã điền email thật)
    if (NOTIFY_EMAIL && NOTIFY_EMAIL.indexOf('TODO') !== 0) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: '[BioGarden] Đơn mới ' + orderCode + ': ' + data.product + ' - ' + data.name,
        body: 'Mã đơn: ' + orderCode +
          '\nHọ tên: ' + data.name +
          '\nSĐT: ' + data.phone +
          '\nTỉnh/thành: ' + (data.province || '-') +
          '\nĐịa chỉ: ' + (data.address || '-') +
          '\nSản phẩm: ' + (data.product || '-') +
          '\nSố lượng: ' + (data.quantity || '-') +
          '\nGiá sản phẩm: ' + (data.unitPrice || '-') +
          '\nPhí vận chuyển: ' + (data.shipping === undefined ? '-' : data.shipping) +
          '\nTổng tiền: ' + (data.total === '' || data.total === undefined ? 'chưa tính (cần tư vấn)' : data.total) +
          '\nGhi chú ao: ' + (data.notes || '-') +
          '\nNguồn: ' + (utm || '-')
      });
    }

    return jsonOut({ ok: true, orderCode: orderCode });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Kiểm tra nhanh: mở URL Web App trên trình duyệt phải thấy {"ok":true,"service":"biogarden-lead"}
function doGet() {
  return jsonOut({ ok: true, service: 'biogarden-lead', version: 'v8' });
}

function makeOrderCode() {
  var now = new Date();
  var stamp = Utilities.formatDate(now, 'Asia/Ho_Chi_Minh', 'yyMMdd');
  return 'BG' + stamp + '-' + (1000 + Math.floor(Math.random() * 9000));
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
