/* BioGarden landing page — form + TikTok Pixel + UTM */
(function () {
  'use strict';

  var CONFIG = {
    // TODO: dán URL Web App của Apps Script vào đây sau khi triển khai (xem README.md bước 3).
    // Ví dụ: 'https://script.google.com/macros/s/AKfyc.../exec'
    APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbx33jg10KeeNFpfXvE2PtTbybxv-nkErNiCWE7S1rqc-pie_0qnHxkAnehJFVmdOzDgzA/exec'
  };

  /* ---------- TikTok Pixel ---------- */
  function ttqTrack(event, params) {
    try {
      if (typeof window.ttq !== 'undefined' && window.ttq.track) {
        window.ttq.track(event, params || {});
      }
    } catch (e) { /* Pixel chưa sẵn sàng thì bỏ qua, không chặn form */ }
  }

  /* ---------- UTM ---------- */
  function getUtm() {
    var q = new URLSearchParams(window.location.search);
    return {
      utm_source: q.get('utm_source') || '',
      utm_medium: q.get('utm_medium') || '',
      utm_campaign: q.get('utm_campaign') || '',
      utm_content: q.get('utm_content') || ''
    };
  }

  /* ---------- SĐT Việt Nam: 0 + đầu 3/5/7/8/9 + 8 số ---------- */
  function validPhone(p) {
    return /^0(3|5|7|8|9)\d{8}$/.test(p.replace(/[\s.]/g, ''));
  }

  document.addEventListener('DOMContentLoaded', function () {
    // ViewContent: khách đã xem nội dung sản phẩm
    ttqTrack('ViewContent', { content_name: 'BioGarden - BioClear + BioControl' });

    // Contact: bấm nút gọi / Zalo
    document.querySelectorAll('[data-event="contact"]').forEach(function (el) {
      el.addEventListener('click', function () {
        ttqTrack('Contact');
      });
    });

    // Popup cảm ơn: đóng
    var popup = document.getElementById('thankyou');
    var closeBtn = document.getElementById('thankyou-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () { popup.hidden = true; });
    }
    if (popup) {
      popup.addEventListener('click', function (e) {
        if (e.target === popup) popup.hidden = true;
      });
    }

    // Form đặt hàng
    var form = document.getElementById('order-form');
    var errBox = document.getElementById('form-error');
    var submitBtn = document.getElementById('submit-btn');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errBox.hidden = true;
      errBox.textContent = '';

      var data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim().replace(/[\s.]/g, ''),
        province: form.province.value,
        product: (form.querySelector('input[name="product"]:checked') || {}).value || '',
        quantity: form.quantity.value,
        notes: form.notes.value.trim()
      };
      var utm = getUtm();
      data.utm_source = utm.utm_source;
      data.utm_medium = utm.utm_medium;
      data.utm_campaign = utm.utm_campaign;
      data.utm_content = utm.utm_content;

      if (!data.name) { showErr('Anh/chị nhập họ tên giúp em.'); return; }
      if (!validPhone(data.phone)) { showErr('Số điện thoại chưa đúng. Anh/chị nhập số di động 10 số, bắt đầu bằng 0.'); return; }
      if (!data.product) { showErr('Anh/chị chọn sản phẩm quan tâm giúp em.'); return; }
      if (!CONFIG.APPS_SCRIPT_URL || CONFIG.APPS_SCRIPT_URL.indexOf('TODO') === 0) {
        showErr('Form chưa nối Google Sheet (thiếu URL Web App). Anh xem README.md bước 3.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';

      fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok) {
            // SubmitForm: chỉ đếm 1 lần khi gửi thành công (không đếm ở nút bấm)
            ttqTrack('SubmitForm', { content_name: data.product });
            form.reset();
            popup.hidden = false;
          } else {
            showErr('Gửi chưa được, anh/chị bấm gửi lại giúp em. (' + ((res && res.error) || 'lỗi không rõ') + ')');
          }
        })
        .catch(function () {
          showErr('Mạng lỗi, anh/chị bấm gửi lại giúp em. Hoặc gọi trực tiếp 0949 086 952.');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Đặt hàng — Nhận hàng mới trả tiền';
        });

      function showErr(msg) {
        errBox.textContent = msg;
        errBox.hidden = false;
        errBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
