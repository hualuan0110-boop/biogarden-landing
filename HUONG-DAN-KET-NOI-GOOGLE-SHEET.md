# HƯỚNG DẪN TỰ KẾT NỐI GOOGLE SHEET VỚI TRANG BIOGARDEN

Mục đích: khách gửi form trên trang → đơn tự chạy vào Google Sheet của anh
(tab "Don hang"), kèm email thông báo (nếu anh bật).

Cần chuẩn bị: tài khoản Google của anh, bộ file trang web đã giải nén
(thư mục `biogarden-landing`), file `apps-script.gs` trong đó.

Tổng cộng 4 việc: (1) tạo Sheet, (2) dán code, (3) Deploy lấy URL,
(4) dán URL vào `app.js`. Khoảng 10 phút.

---

## Bước 1 — Tạo Google Sheet mới

1. Mở sheets.google.com, bấm **Blank spreadsheet** (Bảng tính trống).
2. Đặt tên file: **BioGarden - Don hang** (góc trái trên).
3. Không cần tạo cột gì cả — code sẽ tự tạo tab "Don hang" và dòng tiêu đề
   khi có đơn đầu tiên.

## Bước 2 — Dán code vào Apps Script

1. Trong Sheet vừa tạo: bấm menu **Extensions** (Tiện ích mở rộng)
   → **Apps Script**. Một tab mới mở ra.
2. Trong khung code có sẵn đoạn `function myFunction()...` — bôi đen toàn bộ,
   xóa hết.
3. Mở file `apps-script.gs` trong thư mục `biogarden-landing` trên máy anh,
   bôi đen toàn bộ nội dung, copy.
4. Dán vào khung code Apps Script.
5. (Không bắt buộc) Tìm dòng:
   `var NOTIFY_EMAIL = 'TODO_DAT_EMAIL_NHAN_THONG_BAO';`
   Thay phần `TODO_DAT_EMAIL_NHAN_THONG_BAO` bằng email của anh, giữ nguyên
   dấu nháy đơn. Ví dụ: `var NOTIFY_EMAIL = 'john@gmail.com';`
   Để nguyên cũng được: đơn vẫn vào Sheet, chỉ không có email báo.
6. Bấm nút **Save** (hình đĩa mềm, hoặc Ctrl+S). Lần đầu nó hỏi tên project,
   gõ `BioGarden Form` rồi OK.

## Bước 3 — Deploy để lấy URL Web App

1. Bấm nút **Deploy** (Triển khai) góc phải trên → **New deployment**
   (Triển khai mới).
2. Bấm biểu tượng bánh răng bên cạnh "Select type" → chọn **Web app**.
3. Điền:
   - Description: `BioGarden form` (tùy ý)
   - Execute as: **Me** (Tôi)
   - Who has access: **Anyone** (Bất kỳ ai)
4. Bấm **Deploy**.
5. Google hỏi quyền: chọn tài khoản Google của anh → hiện màn hình
   "Google hasn't verified this app" → bấm **Advanced** (Nâng cao)
   → bấm **"Go to BioGarden Form (unsafe)"** → bấm **Allow** (Cho phép).
   (Đây là code của chính anh, Google chưa kiểm duyệt nên nó cảnh báo vậy —
   cứ bấm tiếp.)
6. Copy URL Web App hiện ra. Nó có dạng:
   `https://script.google.com/macros/s/AKfyc.../exec`
   (rất dài, kết thúc bằng `/exec`).

## Bước 4 — Kiểm tra nhanh URL

Mở URL vừa copy trên trình duyệt. Phải thấy dòng này (có thêm
`"version":"v8"` ở cuối cũng đúng):

```
{"ok":true,"service":"biogarden-lead","version":"v8"}
```

Thấy vậy là đường truyền đã thông. Nếu thấy lỗi khác thì xem mục "Sửa lỗi"
bên dưới.

## Bước 5 — Dán URL vào app.js

1. Mở file `app.js` trong thư mục `biogarden-landing` bằng Notepad
   (chuột phải → Open with → Notepad).
2. Tìm dòng: `APPS_SCRIPT_URL: 'TODO_DAT_URL_WEB_APP_O_DAY'`
3. Thay phần `TODO_DAT_URL_WEB_APP_O_DAY` bằng URL vừa copy, giữ nguyên
   dấu nháy đơn hai bên. Ví dụ:
   `APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfyc.../exec'`
4. Lưu file (Ctrl+S).

## Bước 6 — Nén lại và up lên Cloudflare

1. Nén lại cả thư mục `biogarden-landing` thành file zip (chuột phải thư mục
   → Send to → Compressed folder).
2. Up file zip (hoặc cả thư mục) lên Cloudflare Pages như lần trước.
3. Muốn thử ngay trên máy: mở file `index.html` trong thư mục rồi gửi thử
   1 đơn, không cần up mạng.

## Bước 7 — Gửi thử 1 đơn

1. Mở trang web (bản đã up hoặc bản trên máy).
2. Điền form: tên, số điện thoại thật của anh, chọn sản phẩm,
   bấm "Xác nhận đặt hàng".
3. Phải thấy popup "Đã nhận đơn hàng!" kèm mã đơn (dạng BG261206-1234).
4. Mở Google Sheet → tab **"Don hang"** → phải có 1 dòng mới với đúng tên
   + số điện thoại vừa gửi, đủ 14 cột, cột 'Trạng thái' là 'Mới nhận'.
   Có là xong.

---

## Sửa lỗi nhanh

- **Form báo "Form chưa nối Google Sheet…":**
  `app.js` chưa dán URL, hoặc còn chữ TODO trong dòng `APPS_SCRIPT_URL`.
  Làm lại Bước 5.
- **Gửi rồi mà Sheet không có dòng:** kiểm tra 3 chỗ —
  (a) URL dán trong `app.js` có đuôi `/exec` không (đuôi `/dev` là sai);
  (b) lúc Deploy đã chọn "Anyone" chưa (chọn "Only myself" thì khách gửi
  không được);
  (c) mở URL `/exec` trên trình duyệt xem có hiện `{"ok":true}` không.
- **Không nhận email báo đơn:** kiểm tra `NOTIFY_EMAIL` đã sửa đúng email
  chưa, và xem hộp Spam.
- **Sau này sửa code Apps Script:** Deploy → Manage deployments → bấm biểu
  tượng bút chì → Version: chọn **New version** → Deploy. URL giữ nguyên,
  không cần dán lại vào `app.js`.
- **Lưu ý:** TikTok Pixel và tawk.to (cấu hình trong `app.js`) không liên quan
  tới việc form vào Sheet. Chưa có Pixel ID hay Property ID thì form vẫn chạy
  bình thường; nút Chat mở panel dự phòng.
