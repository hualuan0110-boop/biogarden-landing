# HƯỚNG DẪN ĐẨY TRANG LÊN CLOUDFLARE PAGES

Mục đích: đưa trang BioGarden lên mạng để có link thật
(dạng `https://biogarden-landing.pages.dev`), gửi link này cho TikTok Ads.

Có 2 cách. **Cách A (kéo-thả trực tiếp) nhanh nhất**, không cần GitHub.
**Cách B (nối repo GitHub)** tiện hơn về lâu dài vì mỗi lần anh up code mới
lên GitHub là trang tự đăng lại. Anh chọn 1 trong 2.

---

## Cập nhật 2026-12-04 — TRANG ĐÃ LÊN MẠNG

Anh đã đẩy trang lên thành công dưới dạng **Worker** (không phải Pages, nhưng
vẫn chạy y hệt trang tĩnh): **https://biogarden-landing.hualuan0110.workers.dev**
— đã kiểm tra: đủ nội dung, đủ 10 ảnh, liều 3.000–5.000m³, địa chỉ và hotline
đúng. Phần dưới đây chỉ dùng khi anh muốn tạo thêm project Pages mới.

**Vì sao không thấy thẻ Pages:** giao diện Cloudflare mới gộp Workers và
Pages vào chung 1 danh sách (như ảnh anh chụp: project `.workers.dev` và
`.pages.dev` nằm lẫn nhau), không còn thẻ Pages riêng. Muốn tạo project Pages
mới thì bấm nút **+ Create application** góc phải trên → chọn **Pages**.

---

## ĐỔI TỪ WORKER SANG PAGES — lấy link biogarden-landing.pages.dev (miễn phí)

Anh đang có Worker tên `biogarden-landing` chạy ở link workers.dev. Muốn lấy
link pages.dev thì phải xóa Worker cũ trước, vì tên project là duy nhất trong
tài khoản — chưa xóa thì tạo Pages cùng tên sẽ báo tên đã tồn tại.

### Bước 1 — Xóa Worker cũ

1. Vào dash.cloudflare.com → **Workers & Pages**.
2. Bấm vào project **biogarden-landing** (dòng đầu tiên).
3. Bấm thẻ **Settings** (Cài đặt) → kéo xuống dưới cùng → bấm **Delete**
   (Xóa) → gõ tên `biogarden-landing` để xác nhận → Delete.
4. Link cũ `biogarden-landing.hualuan0110.workers.dev` sẽ không mở được nữa
   — không sao, chưa chạy quảng cáo nên không ảnh hưởng gì.
5. Yên tâm: code vẫn còn nguyên trên GitHub (repo `biogarden-landing`) và
   trong file zip trên máy anh. Xóa Worker chỉ gỡ bản đang chạy, không mất code.

### Bước 2 — Tạo Pages mới tên biogarden-landing

1. Quay lại **Workers & Pages** → bấm **+ Create application** → chọn **Pages**.
2. Chọn 1 trong 2 cách:
   - **Upload assets** (nhanh nhất): đặt tên project `biogarden-landing` →
     kéo cả thư mục `biogarden-landing` vào → **Deploy site**.
   - **Connect to Git** (tiện cập nhật sau này): chọn repo `biogarden-landing`
     trên GitHub → Framework preset: **None**, Build command: **để trống**,
     Build output directory: **`/`** → **Save and Deploy**.
3. Chờ khoảng 1 phút. Link mới: **https://biogarden-landing.pages.dev**.
4. Mở link kiểm tra: đủ ảnh, đủ nội dung, nút Gọi/Zalo mở đúng số 0949 086 952.

### Sau này cập nhật trang

- Dùng **Connect to Git**: chỉ cần up code mới lên GitHub, Cloudflare tự
  đăng lại, link giữ nguyên.
- Dùng **Upload assets**: vào project → **Create deployment** → kéo thư mục
  đã sửa vào → Deploy site, link giữ nguyên.

---

## Cách A — Kéo-thả trực tiếp (khuyên dùng)

### Bước 1 — Tạo tài khoản Cloudflare (nếu chưa có)

1. Mở dash.cloudflare.com.
2. Bấm **Sign up**, đăng ký bằng email, đặt mật khẩu.
3. Mở email xác nhận của Cloudflare, bấm xác nhận. Đăng nhập vào.

### Bước 2 — Tạo project Pages

1. Trong trang quản lý Cloudflare, bấm menu bên trái **Workers & Pages**.
2. Bấm nút **+ Create application** góc phải trên → chọn **Pages** → chọn
   **Upload assets** (tải tài sản lên trực tiếp).
3. Đặt tên project: `biogarden-landing` (đây sẽ thành link
   `https://biogarden-landing.pages.dev`).
   Nếu báo tên đã có người dùng, đổi tên khác, ví dụ `biogarden-landing-01`.
4. Bấm **Create project**.

### Bước 3 — Kéo thư mục vào và Deploy

1. Kéo thả cả thư mục `biogarden-landing` (thư mục đã giải nén trên máy anh,
   bên trong có `index.html`, `styles.css`, `app.js`, thư mục `images/`...)
   vào khung upload trên trình duyệt.
   - Hoặc bấm **Select from computer** rồi chọn các file bên trong thư mục.
   - **Phải kéo cả thư mục `images/` theo** thì ảnh mới hiện trên trang thật.
2. Chờ tải lên xong (tổng khoảng 2MB).
3. Bấm **Deploy site** (Triển khai trang).
4. Chờ khoảng 1 phút. Cloudflare hiện link: `https://biogarden-landing.pages.dev`.
   Bấm vào link để xem trang thật.

### Bước 4 — Kiểm tra trang thật

1. Mở link trên điện thoại thật: ảnh hiện đủ, chữ to, nút bấm được.
2. Bấm nút **Gọi** và **Zalo**: phải mở đúng số 0949 086 952.
3. Bấm gửi thử form: lúc này form sẽ báo "Form chưa nối Google Sheet"
   — **đây là bình thường**, vì anh chưa làm bước Google Sheet. Trang hiển
   thị vẫn đúng, chỉ form chưa gửi được. Làm xong bước Sheet thì form chạy.

### Cập nhật trang sau này (Cách A)

1. Vào Cloudflare → Workers & Pages → bấm project `biogarden-landing`.
2. Bấm **Create deployment** (Tạo triển khai mới).
3. Kéo thả lại thư mục `biogarden-landing` đã sửa vào → **Deploy site**.
   Link trang giữ nguyên.

---

## Cách B — Nối repo GitHub (đã up code lên GitHub rồi thì dùng cách này)

### Bước 1 — Tạo tài khoản và nối GitHub

1. Mở dash.cloudflare.com, đăng nhập (tạo tài khoản như Cách A nếu chưa có).
2. Bấm menu **Workers & Pages** → nút **+ Create application** góc phải trên
   → chọn **Pages** → **Connect to Git** (Kết nối với Git).
3. Chọn **GitHub** → Cloudflare hỏi quyền truy cập GitHub: bấm cho phép,
   chọn repo `biogarden-landing` (repo anh vừa up code lên).

### Bước 2 — Cài đặt build

1. Chọn repo `biogarden-landing` → bấm **Begin setup**.
2. Điền đúng như sau:
   - Framework preset: **None**
   - Build command: **để trống**
   - Build output directory: **`/`** (thư mục gốc)
3. Bấm **Save and Deploy**. Chờ khoảng 1 phút.
4. Cloudflare cấp link `https://biogarden-landing.pages.dev`.

### Cập nhật trang sau này (Cách B)

Chỉ cần up code mới lên GitHub (như hướng dẫn trong file
`HUONG-DAN-UP-GITHUB.md`), Cloudflare tự đăng lại trang, không cần làm gì
thêm. Link trang giữ nguyên.

---

## Sửa lỗi nhanh

- **Trang trắng / lỗi 404:** do up thiếu file — up lại cả thư mục, chắc chắn
  có file `index.html` ở ngay thư mục gốc.
- **Trang hiện chữ nhưng không có ảnh:** do thiếu thư mục `images/` lúc up
  — up bổ sung cả thư mục `images/` (Cách A: Create deployment rồi kéo lại
  toàn bộ thư mục).
- **Tên project đã có người dùng:** đổi tên khác, ví dụ thêm `-01` vào cuối.
  Link trang sẽ đổi theo tên mới.
- **Không thấy nút "Upload assets":** chắc chắn anh đang ở mục
  Workers & Pages → Create → Pages (thẻ Pages, không phải thẻ Workers).
- **Muốn tên miền riêng sau này:** vào project → **Custom domains** → thêm
  tên miền của anh. Không bắt buộc lúc test.
