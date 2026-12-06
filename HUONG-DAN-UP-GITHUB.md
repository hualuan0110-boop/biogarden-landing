# HƯỚNG DẪN UP MÃ NGUỒN LÊN GITHUB

Mục đích: đưa bộ file trang web lên GitHub để lưu mã nguồn và để bước sau
nối sang Cloudflare Pages (Cloudflare sẽ tự lấy code từ đây để đăng trang).

Cách làm: chỉ dùng trình duyệt web, không cần cài đặt gì, không cần gõ lệnh.
Khoảng 5 phút.

---

## Bước 1 — Tạo tài khoản GitHub (nếu chưa có)

1. Mở github.com.
2. Bấm **Sign up**, điền email, mật khẩu, tên đăng nhập rồi làm theo hướng
   dẫn. GitHub sẽ gửi email xác nhận — anh mở email bấm xác nhận là xong.
3. Đã có tài khoản thì đăng nhập rồi sang Bước 2.

## Bước 2 — Tạo repo mới

1. Đăng nhập GitHub xong, bấm dấu **+** góc phải trên → **New repository**.
2. Điền:
   - Repository name: `biogarden-landing`
   - Description: để trống cũng được (có thể ghi `Landing page BioGarden`)
   - Chọn **Private** (riêng tư — chỉ anh xem được)
   - **KHÔNG tick** vào "Add a README file" (đã có README trong bộ file rồi)
   - **KHÔNG tick** vào "Add .gitignore" và "Choose a license"
3. Bấm **Create repository**.

## Bước 3 — Up file lên repo

1. Trang repo mới hiện ra, bấm vào dòng chữ **"uploading an existing file"**
   (giữa trang).
   (Hoặc bấm nút **Add file** góc phải → **Upload files** — giống nhau.)
2. Trên máy anh, mở thư mục `biogarden-landing` (thư mục đã giải nén từ file
   zip, bên trong có `index.html`, `styles.css`, `app.js`, thư mục `images/`...).
3. Bấm **Ctrl+A** để chọn tất cả file và thư mục bên trong, rồi kéo thả tất
   cả vào khung upload trên trình duyệt.
   - **Lưu ý:** kéo thả phần bên TRONG thư mục, không kéo thả cả thư mục zip.
   - Không up file `.zip` lên đây — up các file đã giải nén.
   - Thư mục `images/` phải được kéo theo (trong đó có 10 ảnh).
4. Chờ trình duyệt tải lên xong (tổng khoảng 2MB, rất nhanh). Danh sách file
   hiện ra bên dưới, kiểm tra có đủ: `index.html`, `styles.css`, `app.js`,
   `apps-script.gs`, `README.md`, 2 file hướng dẫn, thư mục `images/`.
5. Kéo xuống dưới, ô **Commit changes**: ghi `Landing page BioGarden v1`
   (hoặc để nguyên chữ mặc định cũng được).
6. Bấm nút xanh **Commit changes**.

## Bước 4 — Kiểm tra lại

1. Trang repo hiện danh sách file. Bấm vào thư mục `images/` — phải thấy đủ
   10 ảnh bên trong.
2. Bấm vào file `index.html` — phải thấy nội dung trang (dòng đầu là
   `<!DOCTYPE html>`).
3. Thấy đủ như vậy là xong. GitHub chỉ là chỗ lưu mã nguồn — mở file
   `index.html` trên GitHub sẽ KHÔNG thấy trang web đẹp như thật (không có
   ảnh, không có giao diện). Muốn xem trang thật thì làm bước Cloudflare
   sau, hoặc mở file `index.html` trên máy anh.

---

## Sau này cập nhật file (ví dụ đã có URL Google Sheet)

Khi anh làm xong bước Google Sheet và sửa file `app.js` (dán URL vào), chỉ
cần up lại file đó:

1. Vào repo `biogarden-landing` trên GitHub.
2. Bấm **Add file** → **Upload files** → kéo thả file `app.js` đã sửa vào
   → **Commit changes**. GitHub tự ghi đè file cũ bằng file mới.
3. Cloudflare (đã nối repo) sẽ tự đăng lại trang mới.

Sửa 1-2 dòng chữ nhỏ thì không cần up file: mở file đó trên GitHub, bấm
biểu tượng bút chì góc phải, sửa trực tiếp rồi bấm **Commit changes**.

## Sửa lỗi nhanh

- **Kéo thả không được:** thử trình duyệt Chrome hoặc Edge, và chắc chắn đã
  giải nén file zip ra thư mục trước khi kéo.
- **Thiếu thư mục `images/`:** do lúc kéo thả không chọn hết (Ctrl+A) — up bổ
  sung bằng cách Add file → Upload files → kéo thư mục `images/` vào.
- **Lỡ tick "Add a README file" lúc tạo repo:** không sao, cứ up file bình
  thường, GitHub sẽ ghi đè README của anh lên README mặc định.
- **Repo đang là Public:** vào repo → Settings → Danger Zone → Change
  visibility → Make private.
