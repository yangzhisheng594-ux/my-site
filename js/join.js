(function () {
  "use strict";
  var cfg = window.SITE_CONFIG;
  var GROUP = cfg.group;
  var COUNT_KEY = "my_site_join_count";
  function $(id) { return document.getElementById(id); }
  var qrImg = $("qr-image");
  if (qrImg) {
    qrImg.src = GROUP.qrImage;
    qrImg.alt = "微信群活码（占位图，待本人替换为真实群码图片）";
  }
  var stored = parseInt(localStorage.getItem(COUNT_KEY), 10);
  if (isNaN(stored) || stored < 0) { stored = 0; }
  stored += 1;
  localStorage.setItem(COUNT_KEY, String(stored));
  var countEl = $("join-count");
  if (countEl) { countEl.textContent = String(stored); }
  var recordBtn = $("record-click");
  if (recordBtn) {
    recordBtn.addEventListener("click", function () {
      var n = parseInt(localStorage.getItem(COUNT_KEY), 10) || 0;
      n += 1;
      localStorage.setItem(COUNT_KEY, String(n));
      if (countEl) { countEl.textContent = String(n); }
    });
  }
  var alertBox = $("qr-alert");
  function setAlert(type, title, text) {
    if (!alertBox) { return; }
    alertBox.className = "alert " + type;
    alertBox.innerHTML = "";
    var t = document.createElement("strong");
    t.textContent = title;
    var d = document.createElement("span");
    d.textContent = text;
    alertBox.appendChild(t);
    alertBox.appendChild(d);
  }
  var rawDate = GROUP.qrExpiresAt;
  if (!rawDate || rawDate.indexOf("[") === 0) {
    setAlert("alert-info", "群码有效期尚未填写", "请本人在 js/config.js 的 group.qrExpiresAt 中补填 YYYY-MM-DD；当前图片为占位图，需替换为真实群码。");
  } else {
    var expiry = new Date(rawDate + "T00:00:00");
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var daysLeft = Math.round((expiry - today) / 86400000);
    if (isNaN(expiry.getTime())) {
      setAlert("alert-info", "有效期格式无法识别", "请使用 YYYY-MM-DD 格式填写 js/config.js 的 group.qrExpiresAt。");
    } else if (daysLeft < 0) {
      setAlert("alert-danger", "群码已过有效期", "群码图片与日期均需本人更换；本站不自动轮换群码。");
    } else if (daysLeft <= 7) {
      setAlert("alert-warn", "群码即将到期（剩余 " + daysLeft + " 天）", "请提前准备新群码；到期后由本人替换同路径图片并更新有效期。");
    } else {
      setAlert("alert-info", "群码有效期剩余 " + daysLeft + " 天", "到期前 7 天本站会自动显示提醒；当前计数为近似值，不代表真实群人数。");
    }
  }
  var manualNote = $("manual-note");
  if (manualNote) { manualNote.textContent = GROUP.manualNote; }
  var year = $("footer-year");
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
