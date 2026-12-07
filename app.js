/**
 * BioGarden landing page — V8 (2026-12-06)
 *
 * CẤU HÌNH — điền 3 giá trị dưới đây (đều là việc của anh):
 *  1. APPS_SCRIPT_URL: dán link Web App /exec của Google Apps Script
 *     (xem HUONG-DAN-KET-NOI-GOOGLE-SHEET.md). Để nguyên TODO thì form
 *     sẽ báo lỗi "chưa nối Google Sheet" khi khách bấm gửi.
 *  2. TIKTOK_PIXEL_ID: dán Pixel ID thật lấy từ TikTok Ads Manager.
 *     Để trống ('') thì Pixel không tải — trang chạy bình thường, không
 *     có mã giả nào trong trang.
 *  3. TAWK_PROPERTY_ID: dán Property ID của tawk.to (mục Admin > Chat
 *     Widget). Để trống ('') thì nút Chat mở panel dự phòng (Zalo/gọi
 *     điện + chọn chủ đề tư vấn), không phải nút chat giả.
 */
var CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbwIz6JCmqRxK_kouish6wnAkuh8P7nNOhwvVYJaAg3csPdx0TaT5iPHq6FNoeVCdZpx4g/exec',
  TIKTOK_PIXEL_ID: 'DCAVOJRC77U6K0A47Q8G',
  TAWK_PROPERTY_ID: ''
};

var PRICE_PER_PACK = 90000; // giá dùng thử
var PRICE_ANCHOR = 180000; // giá gốc neo — giá dùng thử là PRICE_PER_PACK
var PRICE_MAP = {
  'BioClear': 90000,
  'BioControl': 90000,
  'BioConvert': 90000,
  'Combo BioClear + BioControl': 180000,
  'Tư vấn': 0
};
var PHONE_RE = /^0(3|5|7|8|9)\d{8}$/;

function fmt(n) { return Number(n).toLocaleString('vi-VN'); }

/* ---------- UTM ---------- */
var UTM = {};
(function () {
  var params = new URLSearchParams(window.location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    UTM[k] = params.get(k) || '';
  });
})();

/* ---------- TikTok Pixel — chỉ tải khi có ID thật ----------
   Dùng đúng code gốc của TikTok, không sửa. LỖI CŨ (2026-12-07): hàm
   ttq.instance bản trước gọi đệ quy chính nó (ttq.instance(e)) nên khi
   events.js của TikTok khởi tạo và gọi instance(pixelCode) thì tràn stack
   (Uncaught RangeError: Maximum call stack size exceeded), Pixel chết
   ngay lúc tải, không gửi được sự kiện nào. Bản gốc đọc instance từ
   ttq._i (do ttq.load tạo ra) và ttq.load phải tạo sẵn ttq._i/_t/_o. */
function ttqTrack(event, data) {
  if (window.ttq && typeof window.ttq.track === 'function') {
    try { window.ttq.track(event, data || {}); } catch (e) { /* bỏ qua */ }
  }
}
(function loadTikTokPixel() {
  var id = CONFIG.TIKTOK_PIXEL_ID;
  if (!id || id.indexOf('YOUR_') === 0) return; // chưa có ID thật: không tải gì cả
  !function (w, d, t) {
    w.TiktokAnalyticsObject = t;
    var ttq = w[t] = w[t] || [];
    ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
    ttq.setAndDefer = function (t, e) {
      t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
    };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) {
      for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
      return e;
    };
    ttq.load = function (e, n) {
      var i = "https://analytics.tiktok.com/i18n/pixel/events.js";
      ttq._i = ttq._i || {};
      ttq._i[e] = [];
      ttq._i[e]._u = i;
      ttq._t = ttq._t || {};
      ttq._t[e] = +new Date;
      ttq._o = ttq._o || {};
      ttq._o[e] = n || {};
      var o = d.createElement("script");
      o.type = "text/javascript";
      o.async = !0;
      o.src = i + "?sdkid=" + e + "&lib=" + t;
      var a = d.getElementsByTagName("script")[0];
      a.parentNode.insertBefore(o, a);
    };
    ttq.load(id);
    ttq.page();
  }(window, document, 'ttq');
  ttqTrack('ViewContent', { content_name: 'BioClear' });
})();

/* ---------- Live Chat (tawk.to) — chỉ tải khi có Property ID thật ---------- */
var tawkReady = false;
window.Tawk_API = window.Tawk_API || {};
window.Tawk_LoadStart = new Date();
window.Tawk_API.onLoad = function () {
  tawkReady = true;
  // Nút Zalo vẫn giữ nguyên — Zalo là kênh chat thường trực của trang.
};
window.Tawk_API.onChatStarted = function () { ttqTrack('ChatStarted'); };
(function loadTawk() {
  var id = CONFIG.TAWK_PROPERTY_ID;
  if (!id || id.indexOf('YOUR_') === 0) return; // chưa có ID thật: dùng panel dự phòng
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://embed.tawk.to/' + id + '/default';
  s.charset = 'UTF-8';
  s.setAttribute('crossorigin', '*');
  s.onerror = function () { tawkReady = false; }; // tải lỗi -> nút Chat mở panel dự phòng
  document.head.appendChild(s);
})();

function openChat() {
  if (tawkReady && window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
    window.Tawk_API.maximize();
    return;
  }
  var panel = document.getElementById('chat-panel');
  if (panel) panel.hidden = false;
}
function closeChatPanel() {
  var panel = document.getElementById('chat-panel');
  if (panel) panel.hidden = true;
}

/* ---------- Theo dõi click (Pixel) ---------- */
document.addEventListener('click', function (ev) {
  var trackEl = ev.target.closest('[data-track]');
  if (trackEl) {
    trackEl.getAttribute('data-track').split(/\s+/).forEach(function (n) {
      if (n === 'click-order') ttqTrack('ClickOrder', { content_name: 'order' });
      else if (n === 'click-product-bioclear') ttqTrack('ClickProductBioClear', { content_name: 'BioClear' });
      else if (n === 'click-product-biocontrol') ttqTrack('ClickProductBioControl', { content_name: 'BioControl' });
      else if (n === 'click-product-bioconvert') ttqTrack('ClickProductBioConvert', { content_name: 'BioConvert' });
      else if (n === 'click-live-chat') ttqTrack('ClickLiveChat');
    });
  }
  var contactEl = ev.target.closest('[data-event="contact"]');
  if (contactEl) ttqTrack('Contact');
  var chatEl = ev.target.closest('[data-chat]');
  if (chatEl) openChat();
});

/* ---------- Panel chat dự phòng ---------- */
document.getElementById('chat-panel-close').addEventListener('click', closeChatPanel);
document.getElementById('chat-panel').addEventListener('click', function (ev) {
  if (ev.target === this) closeChatPanel();
});
document.querySelectorAll('[data-chat-topic]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var notes = document.getElementById('f-notes');
    var topic = btn.getAttribute('data-chat-topic');
    if (notes) {
      notes.value = notes.value ? notes.value + ' ' + topic : topic;
    }
    closeChatPanel();
    scrollToForm();
  });
});

/* ---------- Chọn tình trạng ao (Section 02) ---------- */
var PROBLEMS = {
  'nuoc-kho-on-dinh': {
    title: 'Nước ao khó ổn định',
    lines: [
      'Nước ao lên màu khó, pH và oxy dao động theo ngày.',
      'Tình trạng này thường đi kèm chất hữu cơ tích tụ và hệ vi sinh chưa ổn định.',
      'Hướng quản lý: đo pH/oxy định kỳ, giảm thức ăn thừa, bổ sung vi sinh hỗ trợ phân giải chất hữu cơ theo liều tư vấn.'
    ]
  },
  'day-tich-tu': {
    title: 'Đáy ao tích tụ nhiều chất hữu cơ',
    lines: [
      'Thức ăn thừa và phân tôm lắng xuống đáy, sinh khí độc NH3/H2S khi phân hủy yếm khí.',
      'Đáy bẩn là nguyên nhân âm thầm khiến tôm stress và dễ bệnh, dù mặt nước nhìn vẫn bình thường.',
      'Hướng quản lý: xiphong đáy định kỳ, tăng oxy đáy, dùng vi sinh hỗ trợ phân giải chất hữu cơ ở nền đáy.'
    ]
  },
  'bat-nhot-vang': {
    title: 'Bạt ao có nhớt, váng',
    lines: [
      'Nhớt và váng bám bạt bờ, dây oxy, nhá ăn — dấu hiệu chất hữu cơ và tảo bám.',
      'Bạt nhớt làm giảm oxy hòa tan và tạo chỗ cho tảo, vi khuẩn có hại bám.',
      'Hướng quản lý: vệ sinh bạt bờ, kiểm soát tảo, bổ sung vi sinh để cạnh tranh nguồn hữu cơ.'
    ]
  },
  'nuoc-co-mui': {
    title: 'Nước ao có mùi khó chịu',
    lines: [
      'Mùi hôi thường do chất hữu cơ phân hủy yếm khí sinh H2S.',
      'Mùi khó chịu là dấu hiệu đáy ao đang thiếu oxy và tích tụ khí độc.',
      'Hướng quản lý: xiphong đáy, tăng sục khí, xử lý nền đáy và theo dõi chỉ số nước.'
    ]
  },
  'quan-ly-vi-sinh': {
    title: 'Muốn tìm hiểu cách quản lý hệ vi sinh',
    lines: [
      'Hệ vi sinh ổn định giúp nước và đáy ao sạch hơn, tôm khỏe hơn.',
      'Vi sinh có lợi cạnh tranh chỗ ở và thức ăn với vi sinh gây hại, đồng thời phân giải chất hữu cơ.',
      'Hướng quản lý: dùng vi sinh định kỳ theo liều, kết hợp đo nước và vệ sinh ao. Để lại số điện thoại để được tư vấn liều dùng theo ao nhà mình.'
    ]
  }
};
var problemDetail = document.getElementById('problem-detail');
var problemEmptyHTML = problemDetail.innerHTML;
function selectedProblems() {
  return Array.prototype.slice.call(document.querySelectorAll('.problem-card.selected'))
    .map(function (c) { return c.getAttribute('data-problem'); });
}
function renderProblemDetail() {
  var selected = selectedProblems();
  if (!selected.length) { problemDetail.innerHTML = problemEmptyHTML; return; }
  var html = selected.map(function (key) {
    var p = PROBLEMS[key];
    if (!p) return '';
    return '<div class="problem-item"><h4>' + p.title + '</h4>' +
      '<p>' + p.lines[0] + '</p>' +
      '<p><strong>Vì sao cần quan tâm:</strong> ' + p.lines[1] + '</p>' +
      '<p><strong>Hướng quản lý:</strong> ' + p.lines[2] + '</p></div>';
  }).join('');
  html += '<p>Cần tư vấn cụ thể cho ao nhà mình? Bấm “Tư vấn tình trạng ao của tôi” bên dưới.</p>';
  problemDetail.innerHTML = html;
}
document.querySelectorAll('.problem-card').forEach(function (card) {
  card.addEventListener('click', function () {
    var wasSelected = card.classList.contains('selected');
    card.classList.toggle('selected');
    card.setAttribute('aria-pressed', String(!wasSelected));
    if (!wasSelected) ttqTrack('SelectProblem', { problem: card.getAttribute('data-problem') });
    renderProblemDetail();
  });
});
function scrollToForm() {
  var form = document.getElementById('order-form');
  if (!form) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
document.getElementById('problem-cta').addEventListener('click', function () {
  var selected = selectedProblems();
  if (selected.length) {
    var titles = selected.map(function (k) { return PROBLEMS[k] ? PROBLEMS[k].title : k; });
    var notes = document.getElementById('f-notes');
    var text = 'Tình trạng ao: ' + titles.join('; ') + '.';
    if (notes) notes.value = notes.value ? notes.value + ' ' + text : text;
  }
  scrollToForm();
});

/* ---------- Ô liên hệ 1 dòng: tách tên + SĐT (+ tỉnh, địa chỉ) — PURE, không dùng DOM ---------- */
var PROVINCES = ['An Giang', 'Bà Rịa - Vũng Tàu', 'Bạc Liêu', 'Bến Tre', 'Bình Định', 'Bình Dương', 'Bình Phước', 'Bình Thuận', 'Cà Mau', 'Cần Thơ', 'Đà Nẵng', 'Đắk Lắk', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Nội', 'Hà Tĩnh', 'Hải Dương', 'Hải Phòng', 'Hậu Giang', 'Hồ Chí Minh', 'Huế', 'Kiên Giang', 'Kon Tum', 'Khánh Hòa', 'Lâm Đồng', 'Long An', 'Nam Định', 'Nghệ An', 'Ninh Bình', 'Ninh Thuận', 'Phú Yên', 'Quảng Bình', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sài Gòn', 'Sóc Trăng', 'Tây Ninh', 'Thanh Hóa', 'Thái Bình', 'Thừa Thiên Huế', 'Tiền Giang', 'TP Hồ Chí Minh', 'TP.HCM', 'TPHCM', 'Trà Vinh', 'Vĩnh Long', 'Vũng Tàu'];
var PROVINCES_SORTED = PROVINCES.slice().sort(function (a, b) { return b.length - a.length; });

function normalizeVN(s) {
  return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim();
}
function matchProvinceExact(text) {
  var n = normalizeVN(text);
  if (!n) return '';
  for (var i = 0; i < PROVINCES_SORTED.length; i++) {
    if (n === normalizeVN(PROVINCES_SORTED[i])) return PROVINCES_SORTED[i];
  }
  return '';
}
function matchProvinceEnd(text) {
  var n = normalizeVN(text);
  for (var i = 0; i < PROVINCES_SORTED.length; i++) {
    var pn = normalizeVN(PROVINCES_SORTED[i]);
    if (n === pn || n.slice(-pn.length - 1) === ' ' + pn) return PROVINCES_SORTED[i];
  }
  return '';
}
function matchProvinceStart(text) {
  var n = normalizeVN(text);
  for (var i = 0; i < PROVINCES_SORTED.length; i++) {
    var pn = normalizeVN(PROVINCES_SORTED[i]);
    if (n === pn) return { name: PROVINCES_SORTED[i], rest: '' };
    if (n.indexOf(pn + ' ') === 0) return { name: PROVINCES_SORTED[i], rest: text.slice(PROVINCES_SORTED[i].length).trim() };
  }
  return null;
}
/* Cắt tên tỉnh ở cuối chuỗi (so khớp không dấu), trả về phần còn lại làm địa chỉ.
   normalizeVN giữ nguyên độ dài chuỗi đã chuẩn hóa khoảng trắng, nên vị trí
   trong chuỗi đã chuẩn hóa khớp với chuỗi gốc. */
function stripProvinceEnd(text, provinceName) {
  var n = normalizeVN(text);
  var pn = normalizeVN(provinceName);
  if (n === pn) return '';
  if (n.slice(-pn.length - 1) === ' ' + pn) return text.slice(0, n.length - pn.length - 1).trim();
  return text;
}
function splitProvinceAddress(tail) {
  var out = { province: '', address: '' };
  if (!tail) return out;
  var comma = tail.indexOf(',');
  if (comma !== -1) {
    var left = tail.slice(0, comma).trim();
    var right = tail.slice(comma + 1).trim();
    var prov = matchProvinceExact(left);
    if (prov) { out.province = prov; out.address = right; return out; }
    var provR = matchProvinceExact(right);
    if (provR) { out.province = provR; out.address = left; return out; }
    var endR = matchProvinceEnd(right);
    if (endR) { out.province = endR; out.address = (left ? left + ', ' : '') + stripProvinceEnd(right, endR); return out; }
    out.address = tail;
    return out;
  }
  var start = matchProvinceStart(tail);
  if (start) { out.province = start.name; out.address = start.rest; return out; }
  var end = matchProvinceEnd(tail);
  if (end) { out.province = end; out.address = stripProvinceEnd(tail, end); return out; }
  out.address = tail;
  return out;
}
function parseContact(line) {
  var result = { name: '', phone: '', province: '', address: '' };
  var raw = (line || '').replace(/\+84\s?/g, '0').replace(/\s+/g, ' ').trim();
  if (!raw) return result;
  var m = raw.match(/0[35789](?:[\s.]?\d){8}/);
  if (!m) return result;
  result.phone = m[0].replace(/[\s.]/g, '');
  var before = raw.slice(0, m.index).trim();
  var after = raw.slice(m.index + m[0].length).trim();
  if (before) {
    result.name = before;
    var parts = splitProvinceAddress(after);
    result.province = parts.province;
    result.address = parts.address;
  } else {
    var comma = after.indexOf(',');
    var left = comma === -1 ? after : after.slice(0, comma).trim();
    var right = comma === -1 ? '' : after.slice(comma + 1).trim();
    var endProv = matchProvinceEnd(left);
    if (endProv) { result.province = endProv; left = stripProvinceEnd(left, endProv); }
    result.name = left;
    if (right) {
      var rp = splitProvinceAddress(right);
      if (!result.province) result.province = rp.province;
      result.address = rp.address;
    }
  }
  return result;
}

/* ---------- Form đặt hàng ---------- */
var form = document.getElementById('order-form');
var submitBtn = document.getElementById('submit-btn');
var formError = document.getElementById('form-error');
var orderTotalEl = document.getElementById('order-total');
var currentOrderCode = null;

/* Ô liên hệ 1 dòng: xem trước phần đã tách + ô tỉnh/địa chỉ thu gọn (không bắt buộc) */
var contactInput = document.getElementById('f-contact');
var contactPreview = document.getElementById('contact-preview');
var addressToggle = document.getElementById('address-toggle');
var addressFields = document.getElementById('address-fields');
var provinceEdited = false;
var addressEdited = false;
function resetContactUI() {
  contactPreview.hidden = true;
  contactPreview.textContent = '';
  addressFields.hidden = true;
  addressToggle.setAttribute('aria-expanded', 'false');
  addressToggle.textContent = '＋ Thêm tỉnh/thành và địa chỉ nhận hàng (không bắt buộc)';
  provinceEdited = false;
  addressEdited = false;
}
function refreshContactPreview() {
  var parsed = parseContact(contactInput.value);
  var bits = [];
  if (parsed.name) bits.push('Tên: ' + parsed.name);
  if (parsed.phone) bits.push('SĐT: ' + parsed.phone);
  var prov = form.province.value.trim();
  var addr = form.address.value.trim();
  if (prov) bits.push('Tỉnh: ' + prov);
  if (addr) bits.push('Đ/c: ' + addr);
  if (bits.length) { contactPreview.textContent = '✓ ' + bits.join(' · '); contactPreview.hidden = false; }
  else { contactPreview.hidden = true; contactPreview.textContent = ''; }
}
contactInput.addEventListener('input', function () {
  var parsed = parseContact(contactInput.value);
  if (!provinceEdited) form.province.value = parsed.province;
  if (!addressEdited) form.address.value = parsed.address;
  refreshContactPreview();
});
form.province.addEventListener('input', function () { provinceEdited = true; refreshContactPreview(); });
form.address.addEventListener('input', function () { addressEdited = true; refreshContactPreview(); });
addressToggle.addEventListener('click', function () {
  var open = addressFields.hidden;
  addressFields.hidden = !open;
  addressToggle.setAttribute('aria-expanded', String(open));
  addressToggle.textContent = open ? '－ Ẩn tỉnh/thành và địa chỉ nhận hàng' : '＋ Thêm tỉnh/thành và địa chỉ nhận hàng (không bắt buộc)';
});

function makeOrderCode() {
  var d = new Date();
  function p(n) { return String(n).padStart(2, '0'); }
  return 'BG' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) +
    '-' + (1000 + Math.floor(Math.random() * 9000));
}

var MAX_QTY = 20;
var QTY_IDS = { 'BioClear': 'qty-bioclear', 'BioControl': 'qty-biocontrol', 'BioConvert': 'qty-bioconvert' };
function getQty(product) {
  var el = document.getElementById(QTY_IDS[product]);
  return el ? parseInt(el.value, 10) || 0 : 0;
}
function setQty(product, n) {
  var el = document.getElementById(QTY_IDS[product]);
  if (!el) return;
  el.value = String(Math.max(0, Math.min(MAX_QTY, n)));
}
function calcOrder() {
  if (form.consult.checked) return { product: 'Tư vấn', quantity: 0, unit: 0, total: 0, anchor: 0, save: 0, kind: 'consult', count: 0 };
  var parts = [];
  var count = 0;
  ['BioClear', 'BioControl', 'BioConvert'].forEach(function (p) {
    var q = getQty(p);
    if (q > 0) { parts.push(p + ' x' + q); count += q; }
  });
  if (count === 0) return { product: '', quantity: 0, unit: PRICE_PER_PACK, total: 0, anchor: 0, save: 0, kind: 'empty', count: 0 };
  var total = PRICE_PER_PACK * count;
  var anchor = PRICE_ANCHOR * count;
  return { product: parts.join(' + '), quantity: count, unit: PRICE_PER_PACK, total: total, anchor: anchor, save: anchor - total, kind: 'normal', count: count };
}

function updateTotal() {
  var o = calcOrder();
  if (o.kind === 'consult') {
    orderTotalEl.textContent = 'Chưa tính tiền hàng — bên em tư vấn rồi báo giá.';
    return;
  }
  if (o.kind === 'empty') {
    orderTotalEl.textContent = 'Tổng COD: 0đ — bấm + để chọn số lượng, hoặc tick "Tôi chỉ cần tư vấn".';
    return;
  }
  orderTotalEl.textContent = 'Tạm tính: ' + fmt(o.total) + 'đ (' + o.count + ' gói) · Giá gốc: ' + fmt(o.anchor) + 'đ · Tiết kiệm: ' + fmt(o.save) + 'đ' +
    ' · Phí vận chuyển: 0đ (miễn phí) · Tổng thanh toán (COD): ' + fmt(o.total) + 'đ';
}
form.addEventListener('change', updateTotal);
updateTotal();

/* Nút +/− từng sản phẩm */
document.querySelectorAll('.stepper-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var product = btn.getAttribute('data-stepper');
    var step = parseInt(btn.getAttribute('data-step'), 10);
    setQty(product, getQty(product) + step);
    updateTotal();
  });
});

/* Tick "chỉ cần tư vấn" -> khóa bộ đếm số lượng */
var consultBox = document.getElementById('f-consult');
function applyConsultState() {
  var disabled = consultBox.checked;
  document.querySelectorAll('.stepper-btn').forEach(function (b) { b.disabled = disabled; });
  document.getElementById('stepper-list').classList.toggle('is-disabled', disabled);
}
consultBox.addEventListener('change', function () { applyConsultState(); updateTotal(); });

/* Bấm nút chọn sản phẩm ở bất kỳ đâu -> bấm + sẵn số lượng trong form */
document.querySelectorAll('[data-product]').forEach(function (el) {
  el.addEventListener('click', function () {
    var v = el.getAttribute('data-product');
    if (v === 'BioClear' || v === 'BioControl' || v === 'BioConvert') {
      consultBox.checked = false;
      applyConsultState();
      if (getQty(v) === 0) setQty(v, 1);
    } else if (v === 'Combo BioClear + BioControl') {
      consultBox.checked = false;
      applyConsultState();
      if (getQty('BioClear') === 0) setQty('BioClear', 1);
      if (getQty('BioControl') === 0) setQty('BioControl', 1);
    } else if (v === 'Tư vấn') {
      consultBox.checked = true;
      applyConsultState();
    }
    updateTotal();
  });
});

/* ---------- Hiện dần khi cuộn tới (hiệu ứng động) ---------- */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();

/* FormStart: bắn 1 lần khi khách bắt đầu điền form */
form.addEventListener('focusin', function () { ttqTrack('FormStart'); }, { once: true });

function showError(msg) {
  formError.textContent = msg;
  formError.hidden = false;
}
function hideError() { formError.hidden = true; }

form.addEventListener('submit', function (ev) {
  ev.preventDefault();
  hideError();

  var contact = parseContact(form.contact.value);
  if (!provinceEdited) form.province.value = contact.province;
  if (!addressEdited) form.address.value = contact.address;
  var o0 = calcOrder();
  if (!contact.phone) { showError('Chưa thấy số điện thoại — nhập tên và số điện thoại vào 1 dòng, ví dụ: Nguyễn Văn A 0912345678.'); form.contact.focus(); return; }
  if (!PHONE_RE.test(contact.phone)) { showError('Số điện thoại chưa đúng — 10 số, bắt đầu bằng 0 (ví dụ: 0912345678).'); form.contact.focus(); return; }
  if (!contact.name) { showError('Nhập họ tên giúp em (ghi cùng dòng với số điện thoại).'); form.contact.focus(); return; }
  if (o0.kind === 'empty') { showError('Chưa chọn số lượng — bấm + để thêm gói, hoặc tick "Tôi chỉ cần tư vấn".'); return; }
  var name = contact.name;
  var phone = contact.phone;

  if (!CONFIG.APPS_SCRIPT_URL || CONFIG.APPS_SCRIPT_URL.indexOf('TODO_') === 0) {
    showError('Form chưa nối Google Sheet nên chưa gửi được đơn. Anh/chị gọi 0949 086 952 để đặt hàng giúp em.');
    return;
  }

  if (!currentOrderCode) currentOrderCode = makeOrderCode();
  var o = calcOrder();
  /* Từng sản phẩm 1 dòng trên Sheet: gửi kèm danh sách items để Apps Script
     ghi mỗi sản phẩm thành 1 dòng (cùng mã đơn). Giữ lại product/quantity/
     total gộp để tương thích bản Apps Script cũ và email thông báo. */
  var items = [];
  if (o.kind === 'normal') {
    ['BioClear', 'BioControl', 'BioConvert'].forEach(function (p) {
      var q = getQty(p);
      if (q > 0) items.push({ product: p, quantity: q, unitPrice: PRICE_PER_PACK });
    });
  }
  var payload = {
    orderCode: currentOrderCode,
    name: name,
    phone: phone,
    province: form.province.value.trim(),
    address: form.address.value.trim(),
    product: o.product,
    items: items,
    quantity: o.quantity,
    unitPrice: o.unit,
    shipping: 0,
    total: o.total,
    notes: form.notes.value.trim(),
    utm_source: UTM.utm_source,
    utm_medium: UTM.utm_medium,
    utm_campaign: UTM.utm_campaign,
    utm_content: UTM.utm_content,
    utm_term: UTM.utm_term
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'Đang gửi…';

  fetch(CONFIG.APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify(payload)
  })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data && data.ok) {
        var code = data.orderCode || currentOrderCode;
        document.getElementById('thankyou-order-code').textContent = code;
        document.getElementById('thankyou').hidden = false;
        ttqTrack('SubmitForm', { content_name: o.product, value: o.total, currency: 'VND' });
        ttqTrack('FormSubmitSuccess', { content_name: o.product, value: o.total, currency: 'VND' });
        form.reset();
        currentOrderCode = null;
        updateTotal();
        resetContactUI();
        applyConsultState();
      } else {
        showError('Gửi đơn chưa thành công' + (data && data.error ? ' (' + data.error + ')' : '') + '. Anh/chị bấm gửi lại giúp em, thông tin đã nhập vẫn còn nguyên.');
      }
    })
    .catch(function () {
      showError('Không gửi được đơn (mạng hoặc link Google Sheet có vấn đề). Anh/chị bấm gửi lại giúp em, hoặc gọi 0949 086 952.');
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Xác nhận đặt hàng';
    });
});

/* Popup cảm ơn: đóng */
document.getElementById('thankyou-close').addEventListener('click', function () {
  document.getElementById('thankyou').hidden = true;
});
document.getElementById('thankyou').addEventListener('click', function (ev) {
  if (ev.target === this) this.hidden = true;
});
document.addEventListener('keydown', function (ev) {
  if (ev.key === 'Escape') {
    document.getElementById('thankyou').hidden = true;
    closeChatPanel();
    document.getElementById('lightbox').hidden = true;
  }
});

/* ---------- Phóng to ảnh (bấm poster trong vòng xoay để xem rõ) ---------- */
var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightbox-img');
var lightboxCaption = document.getElementById('lightbox-caption');
function openLightbox(src, alt, cap) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightboxCaption.textContent = cap || '';
  lightbox.hidden = false;
}
document.getElementById('lightbox-close').addEventListener('click', function () { lightbox.hidden = true; });
lightbox.addEventListener('click', function (ev) {
  if (ev.target === this) lightbox.hidden = true;
});

/* ---------- Vòng xoay 3D: 3 poster trên một vòng tròn ---------- */
var carousel = document.getElementById('carousel');
var ring = document.getElementById('carousel-ring');
var carouselCaption = document.getElementById('carousel-caption');
var carouselDots = Array.prototype.slice.call(document.querySelectorAll('#carousel-dots button'));
var CAROUSEL_CAPTIONS = [
  'BioClear — Làm sạch nước và đáy ao · 90.000đ/gói',
  'BioControl — Nấm đồng tiền, tảo xanh · 90.000đ/gói',
  'BioConvert — Xử lý màu nước · 90.000đ/gói'
];
var carouselRot = 0; /* độ, giảm 120 mỗi lần sang sản phẩm sau */
var carouselTimer = null;
var carouselPaused = false;

function carouselIndex() {
  return (((-Math.round(carouselRot / 120)) % 3) + 3) % 3;
}
function carouselApply() {
  ring.classList.remove('dragging');
  ring.style.transform = 'rotateY(' + carouselRot + 'deg)';
  var idx = carouselIndex();
  carouselDots.forEach(function (d, j) {
    d.classList.toggle('active', j === idx);
    d.setAttribute('aria-selected', String(j === idx));
  });
  if (carouselCaption) carouselCaption.textContent = CAROUSEL_CAPTIONS[idx];
  carouselResetAuto();
}
function carouselGoTo(i) {
  var cur = Math.round(carouselRot / 120);
  var target = -i;
  var delta = ((target - cur) % 3 + 3) % 3;
  if (delta === 2) delta = -1;
  carouselRot = (cur + delta) * 120;
  carouselApply();
}
function carouselNext() { carouselRot -= 120; carouselApply(); }
function carouselPrev() { carouselRot += 120; carouselApply(); }
function carouselResetAuto() {
  if (carouselTimer) clearInterval(carouselTimer);
  if (carouselPaused) return;
  carouselTimer = setInterval(function () { carouselRot -= 120; carouselApply(); }, 5000);
}
document.getElementById('carousel-next').addEventListener('click', carouselNext);
document.getElementById('carousel-prev').addEventListener('click', carouselPrev);
carouselDots.forEach(function (d, j) {
  d.addEventListener('click', function () { carouselGoTo(j); });
});
/* Vuốt / kéo để xoay vòng */
var dragStartX = null, dragBaseRot = 0, dragMoved = false, suppressClick = false;
ring.addEventListener('pointerdown', function (ev) {
  dragStartX = ev.clientX;
  dragBaseRot = carouselRot;
  dragMoved = false;
  carouselPaused = true;
  if (carouselTimer) clearInterval(carouselTimer);
  ring.classList.add('dragging');
  try { ring.setPointerCapture(ev.pointerId); } catch (e) { /* bỏ qua */ }
});
ring.addEventListener('pointermove', function (ev) {
  if (dragStartX === null) return;
  var dx = ev.clientX - dragStartX;
  if (Math.abs(dx) > 8) dragMoved = true;
  carouselRot = dragBaseRot + dx * 0.5;
  ring.style.transform = 'rotateY(' + carouselRot + 'deg)';
});
function carouselEndDrag() {
  if (dragStartX === null) return;
  dragStartX = null;
  if (dragMoved) suppressClick = true;
  carouselRot = Math.round(carouselRot / 120) * 120;
  carouselPaused = false;
  carouselApply();
}
ring.addEventListener('pointerup', carouselEndDrag);
ring.addEventListener('pointercancel', carouselEndDrag);
ring.addEventListener('mouseenter', function () {
  carouselPaused = true;
  if (carouselTimer) clearInterval(carouselTimer);
});
ring.addEventListener('mouseleave', function () {
  carouselPaused = false;
  carouselResetAuto();
});
/* Bấm vào ảnh: ảnh đang ở giữa thì phóng to xem rõ, ảnh bên thì xoay tới */
document.querySelectorAll('.carousel-slide').forEach(function (slide) {
  slide.addEventListener('click', function () {
    if (suppressClick) { suppressClick = false; return; }
    var i = parseInt(slide.getAttribute('data-index'), 10);
    if (i === carouselIndex()) {
      var img = slide.querySelector('img');
      openLightbox(img.currentSrc || img.src, img.alt || '', CAROUSEL_CAPTIONS[i]);
    } else {
      carouselGoTo(i);
    }
  });
});
/* Link chân trang -> cuộn tới vòng xoay và xoay tới đúng sản phẩm */
document.querySelectorAll('[data-goto-slide]').forEach(function (el) {
  el.addEventListener('click', function (ev) {
    ev.preventDefault();
    var i = parseInt(el.getAttribute('data-goto-slide'), 10);
    carousel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    carouselGoTo(i);
  });
});
carouselResetAuto();

/* ---------- Menu mobile ---------- */
var menuBtn = document.getElementById('menu-btn');
var mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', function () {
  var open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
mobileMenu.addEventListener('click', function (ev) {
  if (ev.target.closest('a, button')) {
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('click', function (ev) {
  if (!ev.target.closest('.topbar') && mobileMenu.classList.contains('open')) {
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- Ẩn thanh CTA khi đang ở khu vực đặt hàng ---------- */
var stickyBar = document.getElementById('sticky-bar');
var orderSection = document.getElementById('dat-hang');
if ('IntersectionObserver' in window && stickyBar && orderSection) {
  new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      stickyBar.classList.toggle('hidden', entry.isIntersecting);
    });
  }, { threshold: 0.1 }).observe(orderSection);
}
