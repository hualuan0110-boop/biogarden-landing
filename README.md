# BioGarden Landing Page — HTML tự viết, Cloudflare Pages, GitHub, Google Sheet

> **TRANG ĐÃ LÊN MẠNG:** https://biogarden-landing.pages.dev (đổi từ Worker
> sang Pages ngày 2026-12-04, đã kiểm tra: đủ nội dung, đủ 10 ảnh).
> **Giao diện v2 (2026-12-04):** thiết kế hiện đại — font Be Vietnam Pro, hero
> nền xanh đậm, nút pill, thẻ bo tròn + bóng mềm, form dạng thẻ, FAQ accordion.
> Nội dung, số liệu, form và Pixel giữ nguyên. Form sẽ chạy được sau khi làm
> xong bước Google Sheet (Bước 3).
> **Thêm BioDigest (2026-12-04):** trang có 3 sản phẩm; BioDigest trộn thức ăn
> 5g/kg (phòng), 10g/kg (trị); ảnh gói cắt từ ảnh thật (đã cắt bỏ KLT: 500G).
> **Giao diện v4 'flat editorial' (2026-12-04):** theo hướng Refero (Seed/Ease/
> sweetgreen/Allbirds) — Playfair Display cho tiêu đề, Be Vietnam Pro cho nội
> dung; nền canvas #FFFEFC, xanh đậm #0F3E17, keylime #E1F4DF; không gradient,
> không bóng đổ; nút chính xanh đậm; số lượng chọn dạng pill.
> **Giao diện v5 'Verge' (2026-12-04):** làm lại theo đúng 1 mẫu Verge trên
> Scrolltide — nền kem #F5F2E9, xanh đậm #0C2B1A, lime acid #C8F542; chữ
> BIOGARDEN khổng lồ, ảnh trại nuôi full-width bo tròn, mục cách nhau 64–112px,
> khung trang rộng 1180px (hết tù túng); form trong thẻ xanh đậm, nút gửi lime;
> nút nổi mobile chỉ còn 1 nút lime. KHÔNG bịa số liệu/testimonial (mẫu Verge
> có mục đó nhưng trang chưa có bằng chứng thật).

Trang đích bán men vi sinh BioGarden từ TikTok Ads. 3 sản phẩm: **BIOCLEAR chủ lực**
(làm sạch nước và đáy ao), **BIOCONTROL** (nấm đồng tiền, tảo xanh) và **BIODIGEST**
(trộn thức ăn, đường ruột/phân trắng).
1 form đặt hàng duy nhất, dữ liệu về Google Sheet.

## Cấu trúc repo

| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ nội dung trang (9 mục theo brief Giai đoạn 1) |
| `styles.css` | Giao diện mobile-first, xanh lá + trắng |
| `app.js` | Gửi form về Apps Script, TikTok Pixel, UTM |
| `apps-script.gs` | Code Google Apps Script: nhận form, ghi vào Sheet, gửi email |
| `images/biocontrol-250g.jpg` | Ảnh gói BioControl thật, in đúng KLT: 250G |

## Bước 1 — Đưa mã nguồn lên GitHub

> Hướng dẫn chi tiết từng bước ở file `HUONG-DAN-UP-GITHUB.md` trong thư mục
> này. Tóm tắt:

1. Anh tạo tài khoản GitHub (nếu chưa có) tại github.com.
2. Tạo repo mới tên `biogarden-landing`, chọn **Private**.
3. Đưa toàn bộ thư mục này lên repo (kéo thả trên web GitHub, hoặc git push).

## Bước 2 — Đưa lên Cloudflare Pages

> Hướng dẫn chi tiết từng bước ở file `HUONG-DAN-UP-CLOUDFLARE.md` trong thư
> mục này (2 cách: kéo-thả trực tiếp — nhanh nhất, hoặc nối repo GitHub).
> Tóm tắt:

1. Anh tạo tài khoản Cloudflare (miễn phí) tại dash.cloudflare.com.
2. Vào **Workers & Pages → Create → Pages → Connect to Git**, chọn repo `biogarden-landing`.
3. Cài đặt build: Framework preset **None**, Build command **để trống**,
   Build output directory **`/`** (thư mục gốc). Bấm **Save and Deploy**.
4. Cloudflare cấp link dạng `https://biogarden-landing.pages.dev`. Mỗi lần push code
   mới lên GitHub, Cloudflare tự deploy lại.
5. Sau này muốn tên miền riêng thì gắn thêm trong Cloudflare (không bắt buộc lúc test).

## Bước 3 — Nối form với Google Sheet

> Hướng dẫn chi tiết từng bước (kèm sửa lỗi) ở file
> `HUONG-DAN-KET-NOI-GOOGLE-SHEET.md` trong thư mục này. Tóm tắt:

1. Anh tạo Google Sheet mới, đặt tên tab đầu tiên là `Don hang`.
2. Trong Sheet: **Extensions → Apps Script**, xóa code mẫu, dán toàn bộ
   `apps-script.gs` vào.
3. Sửa `NOTIFY_EMAIL` trong file đó thành email anh muốn nhận thông báo đơn mới.
4. **Deploy → New deployment → Web app**, chọn:
   - Execute as: **Me**
   - Who has access: **Anyone**
   Bấm **Deploy**, copy URL Web App.
5. Mở `app.js`, dán URL đó vào `APPS_SCRIPT_URL` (thay dòng TODO).
6. Mở `index.html`, thay `YOUR_TIKTOK_PIXEL_ID` bằng Pixel ID thật
   (lấy trong TikTok Ads Manager → Tools → Events Manager).
7. Push code lên GitHub, Cloudflare tự deploy lại.
8. Gửi thử 1 form trên trang thật, kiểm tra: dòng mới có trong Sheet không,
   email thông báo có về không, TikTok Pixel Helper có thấy sự kiện SubmitForm không.

## Sự kiện TikTok Pixel trên trang

| Sự kiện | Khi nào bắn |
|---|---|
| PageView | Mở trang (mã Pixel tự bắn) |
| ViewContent | Mở trang, đã xem nội dung sản phẩm |
| Contact | Bấm nút Gọi hoặc Zalo |
| SubmitForm | Gửi form thành công — chỉ đếm 1 lần |

Không có sự kiện Purchase trên trang: trạng thái "đã chốt đơn / đã giao thành công"
cập nhật trong Sheet theo dõi đơn, Pixel không biết được hàng đã giao hay chưa.

## UTM

Link quảng cáo TikTok gắn UTM đầy đủ, ví dụ:
`https://biogarden-landing.pages.dev/?utm_source=tiktok&utm_medium=cpc&utm_campaign=bioclear-test1&utm_content=video-hook-a`
UTM được lưu cùng mỗi dòng đơn trong Sheet để biết video nào mang đơn về.

## TODO — chưa được ghi số/chữ chốt vào trang

- [x] **Liều dùng — ĐÃ CHỐT 2026-12-04:** cả 2 sản phẩm đều 1 gói 250g cho
      3.000–5.000m³ (ao đang vận hành), theo lời anh + poster chính hãng của công
      ty (cả 2 poster đều ghi số này). Lưu ý: số này khác xác nhận 28/11
      (BioControl 1 gói/3.000m³) và nhãn (2.000–3.000m³). Nhãn còn ghi xử lý lần
      đầu 1 gói cho 1.000–1.500m³ — đã ghi vào bảng kỹ thuật.
- [x] **Ảnh gói BioClear 250g đúng — ĐÃ XONG:** cắt gói từ poster chính hãng
      `bioclear.jpg`, in đúng KLT: 250G (`images/bioclear-pack-250g.jpg`).
      Ảnh `bioclear_truoc.jpg` in KLT: 500G nên không dùng.
- [x] **Ảnh ao thật — ĐÃ XONG:** 8 ảnh anh gửi 2026-12-04 đã đưa vào trang
      (nước đục, thiết bị bám cặn, váng bám bờ bạt, test NO2, ao tròn, trại nuôi,
      tôm thu hoạch, đo pH). Ảnh `SC05_1.2.webp` có logo GIA LỢI nên KHÔNG dùng.
- [x] **Ảnh tôm thẻ chân trắng thật** — đã dùng ảnh tôm thu hoạch (`tom-thu-hoach.jpg`).
- [x] **Địa chỉ công ty — ĐÃ XONG:** 72 Đường A, Khu Tái Định Cư Long Sơn,
      Phường Long Bình, TP.HCM (đọc từ mặt sau bao bì BioClear và BioControl,
      hai bên khớp nhau). Mã số thuế: chưa có, đang chờ anh.
- [ ] **Chính sách đổi trả + bảo mật đầy đủ** (hiện chỉ có 1 câu bảo mật ở chân trang).
- [x] **Đại lý — ĐÃ CHỐT 2026-12-04:** không phân biệt đại lý hay khách lẻ,
      ai để lại thông tin thì liên hệ. Giá cố định 90.000đ/gói. Trang không cần
      mục riêng cho đại lý.
- [ ] **LƯU Ý ẢNH BAO BÌ:** mặt sau bao bì in hotline **097.999.4586** và
      **TCVN 6168:2002** — hai thứ anh dặn không dùng trong tài liệu. Vì vậy chỉ dùng
      ảnh **mặt trước** của bao bì, không đăng ảnh mặt sau lên trang.

## Kiểm tra trước khi chạy ads (Giai đoạn 5)

- [ ] Mở trang trên điện thoại thật: chữ to, nút bấm được, không vỡ bố cục.
- [ ] Tốc độ mở trang dưới 3 giây trên 4G.
- [ ] Gửi thử form: dòng mới về Sheet, email về, popup cảm ơn hiện.
- [ ] TikTok Pixel Helper thấy đủ PageView, ViewContent, SubmitForm (gửi form thử).
- [ ] Bấm nút Gọi và Zalo: mở đúng số 0949 086 952.
- [ ] Kiểm tra từng con số trên trang: 250g, 90.000đ, 3.000–5.000m³,
      Bacillus 10^9 CFU/g, hotline 0949 086 952.
