(function () {
  "use strict";
  var cfg = window.SITE_CONFIG;
  var deals = window.DEALS || [];
  var posts = window.POSTS || [];
  function shopUrl() { return cfg.shop.active === "backup" ? cfg.shop.backup : cfg.shop.primary; }
  function shopLabel() { return cfg.shop.active === "backup" ? "备用店" : "主店"; }
  function $(id) { return document.getElementById(id); }
  var brand = $("site-brand");
  if (brand) { brand.innerHTML = ""; brand.appendChild(document.createTextNode(cfg.siteName)); }
  var heroTitle = $("hero-title");
  if (heroTitle) { heroTitle.textContent = cfg.siteName; }
  var heroLead = $("hero-lead");
  if (heroLead) { heroLead.textContent = cfg.slogan; }
  var shopLink = $("shop-link");
  if (shopLink) { shopLink.href = shopUrl(); shopLink.textContent = "进店下单（" + shopLabel() + "）"; }
  var shopCurrent = $("shop-current");
  if (shopCurrent) { shopCurrent.innerHTML = ""; shopCurrent.appendChild(document.createTextNode("当前跳转：")); var strong = document.createElement("strong"); strong.textContent = shopLabel(); shopCurrent.appendChild(strong); shopCurrent.appendChild(document.createTextNode("；链接由 js/config.js 统一管理。")); }
  var footerNote = $("footer-note");
  if (footerNote) { footerNote.textContent = cfg.contentNote; }
  var footerYear = $("footer-year");
  if (footerYear) { footerYear.textContent = String(new Date().getFullYear()); }
  var STATUS_META = { active: { cls: "badge-active", text: "有效" }, expired: { cls: "badge-expired", text: "已失效" }, example: { cls: "badge-example", text: "示例" } };
  function sourceBlock(entry) {
    var wrap = document.createElement("div");
    if (!entry.sourceUrl || entry.sourceUrl.indexOf("[") === 0) { var span = document.createElement("span"); span.className = "source-link disabled"; span.textContent = "官方来源：" + (entry.sourceName || "未填写") + "（链接待补：" + entry.sourceUrl + "）"; wrap.appendChild(span); }
    else { var a = document.createElement("a"); a.className = "source-link"; a.href = entry.sourceUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "官方来源：" + (entry.sourceName || entry.sourceUrl); wrap.appendChild(a); }
    return wrap;
  }
  function dealCard(entry) {
    var meta = STATUS_META[entry.status] || STATUS_META.example;
    var card = document.createElement("article"); card.className = "card";
    var top = document.createElement("div"); var badge = document.createElement("span"); badge.className = "badge " + meta.cls; badge.textContent = meta.text; top.appendChild(badge);
    if (entry.tag && entry.tag !== meta.text) { var tag = document.createElement("span"); tag.className = "badge badge-example"; tag.style.marginLeft = "6px"; tag.textContent = entry.tag; top.appendChild(tag); }
    card.appendChild(top);
    var h3 = document.createElement("h3"); h3.textContent = entry.title; card.appendChild(h3);
    var summary = document.createElement("p"); summary.className = "summary"; summary.textContent = entry.summary || ""; card.appendChild(summary);
    var metaRow = document.createElement("div"); metaRow.className = "card-meta";
    var verify = document.createElement("span"); verify.className = "meta-item"; verify.textContent = "核验日期：" + (entry.verifyDate || "[填日期]"); metaRow.appendChild(verify);
    var expire = document.createElement("span"); expire.className = "meta-item"; expire.textContent = "有效期：" + (entry.expireDate || "[填日期]"); metaRow.appendChild(expire);
    card.appendChild(metaRow); card.appendChild(sourceBlock(entry));
    if (entry.note) { var note = document.createElement("p"); note.className = "card-note"; note.textContent = entry.note; card.appendChild(note); }
    return card;
  }
  function renderDeals(filter) {
    var list = $("deals-list"); if (!list) { return; } list.innerHTML = "";
    var items = deals.filter(function (d) { return filter === "all" || d.status === filter; });
    if (items.length === 0) { var empty = document.createElement("p"); empty.className = "summary"; empty.textContent = "暂无该状态的条目；新条目写入 js/deals-data.js 后自动显示。"; list.appendChild(empty); return; }
    items.forEach(function (d) { list.appendChild(dealCard(d)); });
  }
  var filterButtons = document.querySelectorAll(".filter-row button[data-filter]");
  filterButtons.forEach(function (btn) { btn.addEventListener("click", function () { filterButtons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); btn.setAttribute("aria-pressed", "true"); renderDeals(btn.getAttribute("data-filter")); }); });
  renderDeals("all");
  function postCard(p) {
    var card = document.createElement("article"); card.className = "card post-card";
    var badge = document.createElement("span"); var isExample = p.title.indexOf("【示例】") === 0; badge.className = "badge " + (isExample ? "badge-example" : "badge-active"); badge.textContent = isExample ? "示例" : "笔记"; card.appendChild(badge);
    var h3 = document.createElement("h3"); h3.textContent = p.title; card.appendChild(h3);
    var metaRow = document.createElement("div"); metaRow.className = "card-meta";
    var date = document.createElement("span"); date.className = "meta-item"; date.textContent = "发布：" + (p.date || "[填日期]"); metaRow.appendChild(date);
    if (Array.isArray(p.tags) && p.tags.length) { var tags = document.createElement("span"); tags.className = "meta-item"; tags.textContent = "标签：" + p.tags.join(" / "); metaRow.appendChild(tags); }
    card.appendChild(metaRow);
    var summary = document.createElement("p"); summary.className = "summary"; summary.textContent = p.summary || ""; card.appendChild(summary);
    var toggle = document.createElement("button"); toggle.className = "post-toggle"; toggle.type = "button"; toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "展开正文"; card.appendChild(toggle);
    var body = document.createElement("div"); body.className = "post-body"; (p.body || []).forEach(function (para) { var paraEl = document.createElement("p"); paraEl.textContent = para; body.appendChild(paraEl); }); card.appendChild(body);
    toggle.addEventListener("click", function () { var open = body.classList.toggle("open"); toggle.setAttribute("aria-expanded", open ? "true" : "false"); toggle.textContent = open ? "收起正文" : "展开正文"; });
    return card;
  }
  var postList = $("posts-list");
  if (postList) { if (posts.length === 0) { var empty = document.createElement("p"); empty.className = "summary"; empty.textContent = "暂无文章；新文章写入 js/posts-data.js 后自动显示。"; postList.appendChild(empty); } else { posts.forEach(function (p) { postList.appendChild(postCard(p)); }); } }
})();
