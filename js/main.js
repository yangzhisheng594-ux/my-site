/* ============================================================
 * 首页渲染逻辑（原生 JS，无依赖）
 * 数据来源：js/config.js、js/products-data.js、js/guide-data.js
 * ============================================================ */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG;
  var products = window.PRODUCTS || [];
  var guide = window.GUIDE || [];

  function $(id) { return document.getElementById(id); }

  /* ---------- 店铺主备 ---------- */
  function shopUrl() {
    return cfg.shop.active === "backup" ? cfg.shop.backup : cfg.shop.primary;
  }
  function shopLabel() {
    return cfg.shop.active === "backup" ? "备用店" : "主店";
  }

  /* ---------- 固定文案 ---------- */
  var brand = $("site-brand");
  if (brand) { brand.innerHTML = ""; brand.appendChild(document.createTextNode(cfg.siteName)); }

  var heroTitle = $("hero-title");
  if (heroTitle) { heroTitle.textContent = cfg.siteName; }
  var heroLead = $("hero-lead");
  if (heroLead) { heroLead.textContent = cfg.slogan; }

  var shopLink = $("shop-link");
  if (shopLink) {
    shopLink.href = shopUrl();
    shopLink.textContent = "进店下单（" + shopLabel() + "）";
  }
  var shopCurrent = $("shop-current");
  if (shopCurrent) {
    shopCurrent.innerHTML = "";
    shopCurrent.appendChild(document.createTextNode("当前跳转："));
    var strong = document.createElement("strong");
    strong.textContent = shopLabel();
    shopCurrent.appendChild(strong);
    shopCurrent.appendChild(document.createTextNode("；链接由 js/config.js 统一管理。"));
  }

  var footerNote = $("footer-note");
  if (footerNote) { footerNote.textContent = cfg.contentNote; }
  var footerYear = $("footer-year");
  if (footerYear) { footerYear.textContent = String(new Date().getFullYear()); }

  /* ---------- 商品卡片（中转站 / 桌面工具 / 课程） ---------- */
  function isPlaceholderLink(link) {
    return !link || link.indexOf("[") === 0;
  }

  function productCard(p) {
    var card = document.createElement("article");
    card.className = "card";

    var top = document.createElement("div");
    var badge = document.createElement("span");
    badge.className = "badge " + (p.status === "active" ? "badge-active" : "badge-example");
    badge.textContent = p.status === "active" ? "上架" : "示例";
    top.appendChild(badge);
    card.appendChild(top);

    var h3 = document.createElement("h3");
    h3.textContent = p.title;
    card.appendChild(h3);

    var summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = p.summary || "";
    card.appendChild(summary);

    var metaRow = document.createElement("div");
    metaRow.className = "card-meta";
    var price = document.createElement("span");
    price.className = "meta-item";
    price.textContent = "价格/额度：" + (p.price || "[待填]");
    metaRow.appendChild(price);
    card.appendChild(metaRow);

    if (p.note) {
      var note = document.createElement("p");
      note.className = "card-note";
      note.textContent = p.note;
      card.appendChild(note);
    }

    /* 跳转按钮：卡片自身 link 优先，否则用板块总链接 */
    var sectionCfg = cfg.sections[p.category] || {};
    var link = p.link && !isPlaceholderLink(p.link) ? p.link : sectionCfg.url;
    var btn = document.createElement("a");
    btn.className = "btn btn-primary";
    if (isPlaceholderLink(link)) {
      btn.href = "#";
      btn.setAttribute("aria-disabled", "true");
      btn.classList.add("btn-disabled");
      btn.textContent = "链接待补";
      btn.addEventListener("click", function (e) { e.preventDefault(); });
    } else {
      btn.href = link;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.textContent = sectionCfg.label ? "前往" + sectionCfg.label : "前往购买";
    }
    card.appendChild(btn);

    return card;
  }

  function renderProducts(category, containerId) {
    var list = $(containerId);
    if (!list) { return; }
    list.innerHTML = "";
    var items = products.filter(function (p) { return p.category === category; });
    if (items.length === 0) {
      var empty = document.createElement("p");
      empty.className = "summary";
      empty.textContent = "暂无条目；新条目写入 js/products-data.js 后自动显示。";
      list.appendChild(empty);
      return;
    }
    items.forEach(function (p) { list.appendChild(productCard(p)); });
  }

  renderProducts("api", "api-list");
  renderProducts("tools", "tools-list");
  renderProducts("courses", "courses-list");

  /* ---------- 教程手风琴 ---------- */
  function guideCard(g) {
    var card = document.createElement("article");
    card.className = "card post-card";

    var badge = document.createElement("span");
    var isExample = g.title.indexOf("【示例】") === 0;
    badge.className = "badge " + (isExample ? "badge-example" : "badge-active");
    badge.textContent = g.group || (isExample ? "示例" : "教程");
    card.appendChild(badge);

    var h3 = document.createElement("h3");
    h3.textContent = g.title;
    card.appendChild(h3);

    var metaRow = document.createElement("div");
    metaRow.className = "card-meta";
    var date = document.createElement("span");
    date.className = "meta-item";
    date.textContent = "发布：" + (g.date || "[填日期]");
    metaRow.appendChild(date);
    if (Array.isArray(g.tags) && g.tags.length) {
      var tags = document.createElement("span");
      tags.className = "meta-item";
      tags.textContent = "标签：" + g.tags.join(" / ");
      metaRow.appendChild(tags);
    }
    card.appendChild(metaRow);

    var summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = g.summary || "";
    card.appendChild(summary);

    var toggle = document.createElement("button");
    toggle.className = "post-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "展开正文";
    card.appendChild(toggle);

    var body = document.createElement("div");
    body.className = "post-body";
    (g.body || []).forEach(function (para) {
      var paraEl = document.createElement("p");
      paraEl.textContent = para;
      body.appendChild(paraEl);
    });
    card.appendChild(body);

    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "收起正文" : "展开正文";
    });

    return card;
  }

  var guideList = $("guide-list");
  if (guideList) {
    if (guide.length === 0) {
      var empty = document.createElement("p");
      empty.className = "summary";
      empty.textContent = "暂无教程；新文章写入 js/guide-data.js 后自动显示。";
      guideList.appendChild(empty);
    } else {
      guide.forEach(function (g) { guideList.appendChild(guideCard(g)); });
    }
  }

  /* ---------- 加群：页内展开（方案1，单文件部署可用） ---------- */
  var joinToggle = $("join-toggle");
  var joinPanel = $("join-panel");
  var heroJoinBtn = $("hero-join-btn");

  function openJoin() {
    if (!joinPanel) { return; }
    joinPanel.hidden = false;
    joinToggle.setAttribute("aria-expanded", "true");
    joinToggle.textContent = "收起群码";
    joinPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function closeJoin() {
    if (!joinPanel) { return; }
    joinPanel.hidden = true;
    joinToggle.setAttribute("aria-expanded", "false");
    joinToggle.textContent = "展开群码";
  }
  if (joinToggle) {
    joinToggle.addEventListener("click", function () {
      if (joinPanel.hidden) { openJoin(); } else { closeJoin(); }
    });
  }
  if (heroJoinBtn) {
    heroJoinBtn.addEventListener("click", function () {
      openJoin();
    });
  }

  /* 群码图 + 有效期提醒（与 join.html 同逻辑） */
  var GROUP = cfg.group;
  var qrImg = $("qr-image");
  if (qrImg) {
    qrImg.src = GROUP.qrImage;
    qrImg.alt = "微信群活码（占位图，待本人替换为真实群码图片）";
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
      setAlert("alert-info", "群码有效期剩余 " + daysLeft + " 天", "到期前 7 天本站会自动显示提醒。");
    }
  }
  var manualNote = $("manual-note");
  if (manualNote) { manualNote.textContent = GROUP.manualNote; }
})();
