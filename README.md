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
> **Tối ưu mobile v5.1 (2026-12-04):** sửa các lỗi khuất/mất trên điện thoại
> (dòng tin cậy trên ảnh hero bị tràn, thanh trên tràn ở máy 320px, combo bị
> bóp) + thêm menu hamburger, bấm thẻ sản phẩm thì tích sẵn vào form, tạm
> tính tiền live, nút nổi tự ẩn khi đang xem mục đặt hàng, nút bấm có phản
> hồi khi chạm.
> **Giao diện v6 'Agrumi' (2026-12-04):** theo mẫu Agrumi trên Scrolltide —
> nền trắng ấm #FFFEF8, xanh da trời #5FA8E8, vàng chanh #F7D54A, chữ serif
> Playfair Display + Be Vietnam Pro; ảnh hero full-bleed với chữ BIOGARDEN
> vàng nhạt cắt ở mép dưới; sản phẩm trình bày dạng 'luồng' một sản phẩm
> một màn, ảnh gói trong bong bóng trời xanh, số thứ tự serif lớn; nút đen
> có vòng tròn vàng; footer xanh với chữ BIOGARDEN cắt mép. KHÔNG bịa
> '4.9★ / 12.000 ao' như mẫu có (chưa có số thật). Thao tác thông minh v5.1
> giữ nguyên.
> **Giao diện v7 'Agrumi + UPDRAFT' (2026-12-05):** giữ hệ Agrumi, đổi khu
> vực sản phẩm thành 3 khung dọc song hành (3 panel cao bằng nhau, bong
> bóng ở trên, giá + nút đặt căn đều ở đáy panel); sửa nút CTA thành flex
> để mũi tên trong vòng tròn vàng luôn căn giữa dọc dù chữ xuống dòng.
> **Giao diện v8 (2026-12-06):** theo bản chỉ đạo marketing V8 — BioClear
> chủ lực (65–70%), BioControl bổ trợ (30–35%), KHÔNG đưa BioDigest/
> BioConvert vào chiến dịch này. 10 mục: hero mới, chọn tình trạng ao
> (tương tác), nỗi lo đáy ao, BioClear (thẻ thành phần/mật độ), bằng chứng
> (gallery bấm phóng to), câu hỏi thường quan tâm (thay cho review giả —
> chưa có phản hồi thật), BioControl, giá + combo 2 sản phẩm, FAQ 12 câu,
> form có mã đơn. Hệ màu mới: trắng, xanh lá CTA, xanh dương, xanh đậm.
> Ảnh WebP (nhẹ hơn 53%). Pixel + tawk.to chỉ tải khi đã điền ID thật
> trong app.js CONFIG (không còn mã giả trong trang); chưa có ID thì nút
> Chat mở panel dự phòng (Zalo/gọi/chọn chủ đề). Sheet mới 14 cột, có mã
> đơn + trạng thái 'Mới nhận', chống ghi trùng.
> **Ô liên hệ 1 dòng (2026-12-06):** form chỉ còn 1 ô nhập cho họ tên + số
> điện thoại — khách gõ 1 dòng 1 lần (ví dụ: Nguyễn Văn A 0912345678), trang
> tự tách tên/SĐT/tỉnh/địa chỉ và hiện dòng xem trước để khách kiểm tra;
> tỉnh/thành + địa chỉ thu gọn sau nút "Thêm…" (không bắt buộc), vì bên em
> gọi xác nhận rồi hỏi sau cũng được.
> **Mục đặt hàng dạng +/− (2026-12-06):** bỏ ô ghi chú (tình trạng ao khách
> chọn ở mục 02 vẫn tự ghi vào Sheet để bên em thấy); chọn sản phẩm bằng nút
> +/− từng dòng (BioClear, BioControl), tổng COD cập nhật theo thời gian
> thực, tối đa 20 gói/dòng; tick "Tôi chỉ cần tư vấn" thì khóa bộ đếm.
> **Sửa câu chữ + mobile (2026-12-06):** bỏ hết câu "chưa có/chưa ghi rõ/
> đang cập nhật" — viết lại tự tin, hướng khách gọi tư vấn; popup chat đưa
> Zalo lên đầu, cuộn được trên màn hình nhỏ; sửa lỗi ô số lượng bị vỡ trên
> điện thoại (do CSS ô nhập đè lên), khóa cuộn ngang trang.
> **Bản ngắn gọn + neo giá (2026-12-06):** trang rút từ 10 mục còn 7 mục —
> bỏ mục nỗi lo, gallery bằng chứng và mục câu hỏi thường quan tâm (trùng
> FAQ); thẻ tình trạng ao bỏ ảnh, chỉ còn chữ; trang chỉ còn 3 ảnh có ý
> nghĩa (ảnh trại, gói BioClear, gói BioControl). Neo giá: giá gốc
> 180.000đ/gói, giá dùng thử 90.000đ/gói (combo 360.000đ → 180.000đ); tổng
> tiền trong form hiện cả giá gốc và số tiền tiết kiệm. Nút chat nổi xanh
> đổi thành nút Zalo nổi (xanh dương, có chữ "Zalo", bấm là mở
> zalo.me/0949086952), luôn hiện ngoài giao diện.
> **Bỏ câu ủ + tên công ty (2026-12-06):** bỏ hẳn câu hỏi "Có cần ủ trước
> khi sử dụng không?" trong FAQ (giờ FAQ còn 11 câu); tên công ty trong
> chân trang đổi thành "BIOGARDEN BY ASIA" theo chỉ đạo của anh.
> **Thiết kế lại Premium Bio v10 (2026-12-06):** theo phong cách trang
> tham khảo (nước hoa cao cấp) — nền ngà, chữ serif lớn, sản phẩm nổi trên
> nền sáng, chuyển động: gói sản phẩm trôi nhẹ (float), hào quang vàng
> nhịp sau gói hero, ảnh nền trại zoom chậm (ken-burns), các mục hiện dần
> khi cuộn tới, nút bấm nhấc lên khi rê chuột. Màu: ngà + xanh đậm + vàng
> gold + xanh nước. Thêm BioConvert thành sản phẩm thứ 3 (gói cắt từ poster
> anh gửi, in đúng KLT: 250G) — trang giờ có 3 sản phẩm BioClear (chủ lực),
> BioControl, BioConvert; mục đặt hàng có 3 dòng +/−; bảng thông số thêm
> liều BioConvert 3.000–5.000m³. BioDigest vẫn chưa đưa vào.
> **Vòng xoay 3D v11 (2026-12-06):** bỏ mục giá, mục BioClear chi tiết, bảng
> thông số và mục Bộ ba (3 thẻ sản phẩm) — đập vào mắt đầu tiên là vòng xoay
> 3D với 3 poster gốc đầy đủ (BioClear, BioControl, BioConvert, 900px).
> Vuốt/kéo để xoay vòng tròn, tự xoay sau 5 giây, bấm mũi tên/chấm để
> chuyển, bấm vào ảnh giữa để phóng to xem rõ. Nền hero xanh đậm + ảnh trại
> mờ + zoom chậm. Thêm mục "Hệ giải pháp toàn diện" (3 mắt xích: dọn nền,
> kiểm soát, ổn định màu nước). Giá neo 180k→90k chỉ còn ở dòng giá trong
> hero, thanh sticky và tổng tiền form. Các file ảnh gói cắt sẵn
> (bioclear/biocontrol/bioconvert-pack-250g) vẫn nằm trong images/ làm
> tư liệu, trang không dùng tới.
> **Đổi thứ tự mục (2026-12-06):** vùng đặt hàng chuyển lên ngay dưới mục
> "Một hệ giải pháp, ba mắt xích" (thứ tự mới: hero vòng xoay → hệ giải
> pháp → form đặt hàng → tình trạng ao → FAQ).

Trang đích bán men vi sinh BioGarden từ TikTok Ads. V8 chỉ có 2 sản phẩm:
**BIOCLEAR chủ lực** (làm sạch nước và đáy ao, 65–70% nội dung) và **BIOCONTROL**
bổ trợ (nấm đồng tiền, tảo xanh). BioDigest và BioConvert KHÔNG đưa vào
chiến dịch V8.
1 form đặt hàng duy nhất, dữ liệu về Google Sheet (14 cột, có mã đơn + trạng thái).

## Cấu trúc repo

| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ nội dung trang (5 mục, vòng xoay 3D — 3 poster gốc, hệ giải pháp toàn diện) |
| `styles.css` | Giao diện mobile-first: trắng, xanh lá CTA, xanh dương, xanh đậm, Playfair + Be Vietnam Pro |
| `app.js` | Gửi form về Apps Script (mã đơn, chống trùng), TikTok Pixel + tawk.to (chỉ tải khi có ID thật), UTM, chọn tình trạng ao, chat, lightbox |
| `apps-script.gs` | Code Google Apps Script: nhận form, ghi vào Sheet 14 cột (mã đơn, địa chỉ, giá, ship, tổng, trạng thái 'Mới nhận'), chống ghi trùng, gửi email |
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
6. Mở `app.js`, điền `TIKTOK_PIXEL_ID` trong phần CONFIG bằng Pixel ID thật
   (lấy trong TikTok Ads Manager → Tools → Events Manager). Để trống thì
   Pixel không tải, form vẫn chạy bình thường.
7. (Chat trực tuyến) Muốn bật live chat tawk.to: tạo tài khoản tawk.to, tạo
   property, rồi điền `TAWK_PROPERTY_ID` trong CONFIG của `app.js`. Chưa điền
   thì nút Chat mở panel dự phòng (Zalo/gọi điện/chọn chủ đề tư vấn).
8. Push code lên GitHub, Cloudflare tự deploy lại.
9. Gửi thử 1 form trên trang thật, kiểm tra: dòng mới có trong Sheet không
   (đủ 14 cột, có mã đơn + trạng thái 'Mới nhận'), email thông báo có về
   không, TikTok Pixel Helper có thấy sự kiện SubmitForm không.

## Sự kiện TikTok Pixel trên trang

| Sự kiện | Khi nào bắn |
|---|---|
| PageView | Mở trang (mã Pixel tự bắn, chỉ khi có Pixel ID thật) |
| ViewContent | Mở trang, đã xem nội dung sản phẩm |
| SelectProblem | Bấm chọn 1 tình trạng ao |
| ClickOrder | Bấm nút đặt hàng ở bất kỳ đâu |
| ClickProductBioClear | Bấm nút đặt BioClear |
| ClickProductBioControl | Bấm nút đặt BioControl |
| FormStart | Khách bắt đầu điền form (1 lần) |
| Contact | Bấm nút Gọi hoặc Zalo |
| ClickLiveChat | Bấm nút Chat |
| ChatStarted | Khách bắt đầu chat thật (chỉ khi tawk.to đã nối) |
| SubmitForm + FormSubmitSuccess | Gửi form thành công, Sheet đã nhận — chỉ đếm 1 lần |

Không có sự kiện Purchase trên trang: trạng thái "đã chốt đơn / đã giao thành công"
cập nhật trong Sheet theo dõi đơn, Pixel không biết được hàng đã giao hay chưa.

## UTM

Link quảng cáo TikTok gắn UTM đầy đủ, ví dụ:
`https://biogarden-landing.pages.dev/?utm_source=tiktok&utm_medium=cpc&utm_campaign=bioclear-test1&utm_content=video-hook-a&utm_term=ao-duc`
UTM (cả utm_term) được lưu cùng mỗi dòng đơn trong Sheet để biết video nào mang đơn về.

## TODO — chưa được ghi số/chữ chốt vào trang

- [ ] **Liều dùng — CHƯA CHỐT (V8, bản chỉ đạo phần I):** trang V8 vẫn ghi
      1 gói 250g cho 3.000–5.000m³ (ao đang vận hành) theo poster chính hãng.
      Đã kiểm tra lại file v7: liều vận hành thống nhất 3.000–5.000m³ ở mọi
      khu vực (không có mâu thuẫn nội bộ); số 1.000–1.500m³ chỉ là liều xử lý
      lần đầu theo nhãn, đã ghi rõ. Vấn đề thật là poster (3.000–5.000m³) khác
      xác nhận của công ty ngày 28/11 (BioControl 1 gói/3.000m³) và nhãn
      (2.000–3.000m³) — cần anh hỏi lại công ty rồi sửa trang nếu cần.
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
- [ ] Gửi thử form: dòng mới về Sheet (đủ 14 cột, có mã đơn + trạng thái
      'Mới nhận'), email về, popup cảm ơn hiện mã đơn.
- [ ] TikTok Pixel Helper thấy đủ PageView, ViewContent, SubmitForm (gửi form thử).
- [ ] Bấm nút Gọi và Zalo: mở đúng số 0949 086 952. Bấm nút Chat: mở panel
      dự phòng (chưa có tawk.to) hoặc cửa sổ tawk.to (đã nối).
- [ ] Chọn tình trạng ao: thẻ đổi trạng thái, hiện hướng quản lý, bấm nút tư
      vấn thì ghi chú trong form có tình trạng đã chọn.
- [ ] Gallery: bấm ảnh thì phóng to, đóng được.
- [ ] Kiểm tra từng con số trên trang: 250g, 90.000đ, 3.000–5.000m³,
      Bacillus 10^9 CFU/g, hotline 0949 086 952. Trang không còn BioDigest
      hay BioConvert.
