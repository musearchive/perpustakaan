/* Daftar Bacaan Saya — tombol Simpan (Wishlist) & ♥ (Favorit) + daftar tersimpan.
   Data disimpan di localStorage browser (kunci bersama untuk /baihe-arsip/ dan /perpustakaan/). */
(function () {
  "use strict";
  if (window.__musearchiveReadingList) return;
  window.__musearchiveReadingList = true;

  var KEY = "musearchive_reading_list_v1";
  var SELF = document.currentScript || document.querySelector("script[src*='reading-list.js']");
  var SITE_ATTR = SELF && SELF.getAttribute("data-site");
  var SITE = SITE_ATTR === "baihe" || SITE_ATTR === "perpustakaan" ? SITE_ATTR
    : (/\/baihe-arsip(\/|$)/.test(location.pathname) ? "baihe" : "perpustakaan");
  var SITE_LABEL = { baihe: "Koleksi Baihe", perpustakaan: "Perpustakaan" };
  var IS_PAGE = /\/daftar-bacaan\.html?$/i.test(location.pathname);
  var PAGE_PREFIX = /\/pages\//.test(location.pathname) ? "../" : "./";

  /* ---------------- storage ---------------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var d = JSON.parse(raw);
      var arr = Array.isArray(d) ? d : (d && Array.isArray(d.items) ? d.items : []);
      return arr.filter(function (x) { return x && x.key && x.title; }).map(function (x) {
        x.list = x.list === "favorit" ? "favorit" : "wishlist";
        x.site = x.site === "baihe" ? "baihe" : "perpustakaan";
        x.alts = Array.isArray(x.alts) ? x.alts : [];
        return x;
      });
    } catch (e) { return []; }
  }
  var ITEMS = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 1, items: ITEMS })); } catch (e) { toast("Penyimpanan browser penuh atau diblokir."); }
    refreshAll();
  }

  /* ---------------- helpers ---------------- */
  function normText(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g, " ").trim();
  }
  function clean(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function normUrl(u) {
    if (!u) return "";
    var a;
    try { a = new URL(u, location.href); } catch (e) { return ""; }
    if (!/^https?:$/.test(a.protocol)) return "";
    var host = a.hostname.replace(/^(www|m|mobile)\./i, "").toLowerCase();
    var path = a.pathname.replace(/\/+$/, "");
    var m;
    if (host === location.hostname) {
      // internal page link (e.g. pola trading) — keep path + hash
      return "page:" + path.replace(/^\/(baihe-arsip|perpustakaan)\//, "$1/") + (a.hash || "");
    }
    if (/(^|\.)52shuku\.net$/.test(host)) {
      var p = path.replace(/\.html?$/i, "").replace(/_\d+$/, "").replace(/^\/+/, "");
      return "52:" + p.toLowerCase();
    }
    if (/(^|\.)fanfiction\.net$/.test(host) && (m = path.match(/\/s\/(\d+)/))) return "ffn:" + m[1];
    if (/(^|\.)archiveofourown\.org$/.test(host)) {
      if ((m = path.match(/\/works\/(\d+)/))) return "ao3:" + m[1];
      var t = a.searchParams.get("work_search[title]");
      if (t) return "ao3t:" + normText(t) + "|" + normText(a.searchParams.get("work_search[creators]") || "");
    }
    if (host === "youtu.be") return "yt:" + path.replace(/^\//, "");
    if (/(^|\.)youtube\.com$/.test(host)) {
      var v = a.searchParams.get("v");
      if (v) return "yt:" + v;
      if ((m = path.match(/\/(shorts|embed|live)\/([\w-]+)/))) return "yt:" + m[2];
    }
    if ((host === "x.com" || host === "twitter.com") && (m = path.match(/\/status\/(\d+)/))) return "x:" + m[1];
    var q = "";
    if (/jjwxc\.net$/.test(host) && a.searchParams.get("novelid")) q = "?novelid=" + a.searchParams.get("novelid");
    return host + path.toLowerCase() + q;
  }

  function titleKey(title, author) {
    var t = normText(title);
    if (!t) return "";
    return "t:" + t + "|" + normText(author).replace(/\(.*?\)/g, "").trim();
  }

  function findItem(keys) {
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      var mine = [it.key].concat(it.alts || []);
      for (var j = 0; j < keys.length; j++) if (keys[j] && mine.indexOf(keys[j]) >= 0) return it;
    }
    return null;
  }

  /* ---------------- card detection ---------------- */
  var CARD_SEL = [
    "article.gy-card", "article.fb-card", "article.pk-card", ".ap-work",
    "article.xs-card", "article.pxs-card", "article.card",
    "#root article"
  ].join(",");

  function isExternal(a) {
    var h = a.getAttribute("href") || "";
    if (!/^https?:/i.test(a.href || "")) return false;
    if (a.hostname === location.hostname) return false;
    if (/cursor\.com$/.test(a.hostname)) return false;
    return /^https?:/i.test(h) || true;
  }

  function collectCards(root) {
    var set = [];
    var seen = new Set();
    function add(el) { if (el && !seen.has(el) && !el.closest("#rl-root, #rl-fab")) { seen.add(el); set.push(el); } }
    root.querySelectorAll(CARD_SEL).forEach(function (el) {
      if (el.matches("article.ap-card")) return;
      // nested article inside another article: skip inner
      if (el.tagName === "ARTICLE" && el.parentElement && el.parentElement.closest("article")) return;
      if (el.matches(".ap-work") && el.parentElement && el.parentElement.closest(".ap-work")) return;
      add(el);
    });
    // Hub FF.net: baris peringkat "judul / oleh penulis"
    root.querySelectorAll('a[href*="fanfiction.net/s/"]').forEach(function (a) {
      if (a.closest("article, #rl-root")) return;
      var row = a.parentElement && a.parentElement.parentElement;
      if (row && row.children.length >= 2 && row.querySelector("a") === a) add(row);
    });
    // Hub AO3: kartu peringkat berupa <a> besar
    root.querySelectorAll('a[href*="archiveofourown.org"]').forEach(function (a) {
      if (a.closest("article, #rl-root")) return;
      if (a.children.length >= 2 && /oleh/i.test(a.textContent)) add(a);
    });
    // VinnyDiF: tiap chart adalah <section id> dengan tautan postingan X
    if (/vinnydif/i.test(document.title)) {
      root.querySelectorAll("section[id]").forEach(function (s) {
        if (s.querySelector('a[href*="/status/"]')) add(s);
      });
    }
    return set;
  }

  var ACTION_RE = /^(baca|tonton|lihat|buka|cari|salin|sinopsis|anilist|mangadex|dynasty|mangago|mangaupdates|novelupdates|myanimelist|goodreads|sumber|tautan|▶|unduh|download|kunjungi|situs|web|official|resmi|trailer|nonton|lanjut|halaman|indeks)/i;

  function pickLink(card) {
    var anchors = [];
    if (card.tagName === "A") anchors.push(card);
    card.querySelectorAll("a[href]").forEach(function (a) { anchors.push(a); });
    var ext = anchors.filter(isExternal);
    if (card.tagName === "SECTION") {
      var st = ext.filter(function (a) { return /\/status\//.test(a.href); })[0];
      if (st) return st.href;
    }
    var pref = ext.filter(function (a) { return /52shuku\.net/i.test(a.hostname); })[0];
    if (pref) return pref.href;
    // link judul (teksnya judul, bukan label aksi)
    var titleLink = ext.filter(function (a) {
      var tx = clean(a.textContent);
      return tx && !ACTION_RE.test(tx) && !a.getAttribute("aria-label") && tx.length > 1;
    })[0];
    if (titleLink) return titleLink.href;
    var act = ext.filter(function (a) { return !/novelupdates\.com/i.test(a.hostname) || ext.length === 1; })[0];
    if (act) return act.href;
    if (ext[0]) return ext[0].href;
    // internal link with anchor (pola trading etc.)
    var internal = anchors.filter(function (a) { return a.hostname === location.hostname && a.hash; })[0];
    if (internal) return internal.href;
    if (card.id) return location.href.split("#")[0] + "#" + card.id;
    return "";
  }

  function pickTitle(card, url) {
    var h = card.querySelector("h2, h3, h4, .gy-t, .fb-t, .pk-t, .xs-title, .pxs-title, .ap-wt, a.title, .title");
    if (h && clean(h.textContent)) return clean(h.textContent);
    if (card.tagName === "A") {
      var d = card.querySelector("div > div");
      if (d && clean(d.textContent)) return clean(d.textContent);
    }
    // link judul
    var anchors = Array.prototype.slice.call(card.querySelectorAll("a[href]")).filter(isExternal);
    for (var i = 0; i < anchors.length; i++) {
      var tx = clean(anchors[i].textContent);
      if (tx && !ACTION_RE.test(tx) && !anchors[i].getAttribute("aria-label")) return tx;
    }
    // chart posts: label aset/timeframe
    var sp = card.querySelector("span");
    if (sp && clean(sp.textContent) && card.tagName !== "DIV") {
      var s0 = clean(sp.textContent);
      if (card.tagName === "SECTION" || /·/.test(s0)) return s0;
    }
    // first substantial text line that is not a badge
    var walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null);
    var n, best = "";
    while ((n = walker.nextNode())) {
      var t = clean(n.nodeValue);
      if (!t || t.length < 2) continue;
      if (n.parentElement && n.parentElement.closest(".rl-ctl, [aria-hidden=true]")) continue;
      if (/^[★✓✎♥♡📖✍❤📅#\d\s.,]+$/.test(t)) continue;
      if (/^(tamat|berlanjut|★ pilihan|sinopsis:?|chapter|bab)$/i.test(t)) continue;
      best = t; break;
    }
    if (best) return best;
    var img = card.querySelector("img[alt]");
    if (img && img.alt) return clean(img.alt);
    return clean(document.title.split("·")[0]);
  }

  function pickAuthor(card) {
    if (card.matches && card.matches(".ap-work")) {
      var ac = card.closest("article.ap-card");
      var nm = ac && ac.querySelector(".ap-name");
      if (nm && clean(nm.textContent)) return clean(nm.textContent).slice(0, 120);
    }
    var el = card.querySelector(".gy-a, .fb-a, .pk-a, .xs-author, .pxs-author");
    var txt = "";
    if (el) txt = clean(el.textContent);
    if (!txt) {
      var all = card.querySelectorAll("div, span, p");
      for (var i = 0; i < all.length; i++) {
        var t = clean(all[i].textContent);
        if (/^(penulis|oleh|by|channel|akun)\s*:?\s+/i.test(t) && t.length < 140 && all[i].children.length <= 3) { txt = t; break; }
      }
    }
    if (!txt) return "";
    txt = txt.replace(/^(penulis|oleh|by|channel|akun)\s*:?\s*/i, "");
    txt = txt.split(" · ")[0];
    return clean(txt).slice(0, 120);
  }

  function shelfName() {
    var t = clean(document.title);
    t = t.replace(/\s*·\s*Koleksi Baihe\s*$/i, "");
    return t || SITE_LABEL[SITE];
  }

  function describe(card) {
    var url = pickLink(card);
    var title = pickTitle(card, url);
    var author = pickAuthor(card);
    var keys = [];
    var uk = normUrl(url);
    if (uk) keys.push(uk);
    var tk = titleKey(title, author);
    if (tk) keys.push(tk);
    if (!keys.length) return null;
    return { url: url, title: title, author: author, keys: keys };
  }

  /* ---------------- actions ---------------- */
  function setList(desc, target) {
    var it = findItem(desc.keys);
    if (it && it.list === target) {
      ITEMS = ITEMS.filter(function (x) { return x !== it; });
      save();
      toast(target === "favorit" ? "Dihapus dari Favorit" : "Dihapus dari Wishlist");
      return;
    }
    if (it) {
      it.list = target;
      // merge aliases
      desc.keys.forEach(function (k) { if (k !== it.key && it.alts.indexOf(k) < 0) it.alts.push(k); });
      save();
      toast(target === "favorit" ? "Dipindah ke Favorit ♥" : "Dipindah ke Wishlist");
      return;
    }
    ITEMS.unshift({
      key: desc.keys[0],
      alts: desc.keys.slice(1),
      title: desc.title,
      author: desc.author || "",
      url: desc.url || "",
      shelf: shelfName(),
      page: location.href.split("#")[0],
      site: SITE,
      list: target,
      at: Date.now()
    });
    save();
    toast(target === "favorit" ? "Disimpan ke Favorit ♥" : "Disimpan ke Wishlist");
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;padding:0;border:0;";
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
    } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function copyUrl(url, btn) {
    function done(ok) {
      if (!ok) { toast("Tidak bisa menyalin otomatis. Tautan: " + url); return; }
      if (!btn.getAttribute("data-rl-label")) btn.setAttribute("data-rl-label", btn.textContent);
      btn.textContent = "✓ Tersalin";
      btn.classList.add("done");
      clearTimeout(btn.__rlT);
      btn.__rlT = setTimeout(function () {
        btn.textContent = btn.getAttribute("data-rl-label") || "Salin tautan";
        btn.classList.remove("done");
      }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(fallbackCopy(url)); });
    } else done(fallbackCopy(url));
  }

  function makeCtl(card) {
    var ctl = document.createElement("div");
    ctl.className = "rl-ctl";
    ctl.innerHTML = '<button type="button" class="rl-save" aria-pressed="false">Simpan</button>' +
      '<button type="button" class="rl-fav" aria-pressed="false" aria-label="Favorit" title="Favorit"><span class="rl-heart" aria-hidden="true">♡</span><span class="rl-fav-txt">Favorit</span></button>' +
      '<button type="button" class="rl-copy">Salin tautan</button>';
    ctl.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      var desc = describe(card);
      if (!desc) return;
      if (b.classList.contains("rl-copy")) { copyUrl(desc.url || location.href.split("#")[0], b); return; }
      setList(desc, b.classList.contains("rl-fav") ? "favorit" : "wishlist");
    });
    return ctl;
  }

  var ACTION_BOX = ".gy-actions, .fb-cardactions, .pk-cardactions, .ap-wactions, .xs-actions, .pxs-actions";

  function attach(card) {
    var ctl;
    if (card.tagName === "A") {
      // kartu berupa tautan: taruh tombol sebagai saudara setelahnya
      var nx = card.nextElementSibling;
      if (nx && nx.classList.contains("rl-ctl") && nx.__rlCard === card) return;
      ctl = makeCtl(card);
      ctl.__rlCard = card;
      ctl.classList.add("rl-after");
      card.insertAdjacentElement("afterend", ctl);
      card.__rlCtl = ctl;
      return;
    }
    var existing = card.querySelector(":scope > .rl-ctl, :scope .rl-ctl");
    if (existing && existing.__rlCard === card) return;
    ctl = makeCtl(card);
    ctl.__rlCard = card;
    var box = card.querySelector(ACTION_BOX);
    if (box && !box.closest("article") !== false) {
      // only if the action box belongs to this card
      var owner = box.parentElement.closest("article, .ap-work");
      if (owner === card || card.contains(box) && !box.parentElement.closest("article") ) { box.appendChild(ctl); card.__rlCtl = ctl; updateCtl(card); return; }
    }
    if (box && card.contains(box)) {
      box.appendChild(ctl);
      card.__rlCtl = ctl;
      if (box.getBoundingClientRect().width < ctlWidth(ctl) - 1) placeFullWidth(card, ctl);
      return;
    }
    ctl.classList.add("rl-block");
    if (isRowLayout(card)) { placeFullWidth(card, ctl); card.__rlCtl = ctl; return; }
    card.appendChild(ctl);
    card.__rlCtl = ctl;
    if (card.getBoundingClientRect().width < ctlWidth(ctl) + 8) { /* sangat sempit: biarkan membungkus */ }
  }

  function ctlWidth(ctl) {
    var w = 0, n = 0;
    Array.prototype.forEach.call(ctl.children, function (b) { w += b.getBoundingClientRect().width; n++; });
    return w + Math.max(0, n - 1) * 6;
  }

  function isRowLayout(el) {
    var cs = getComputedStyle(el);
    if ((cs.display === "flex" || cs.display === "inline-flex") && cs.flexDirection.indexOf("row") === 0) return el.children.length > 1;
    if ((cs.display === "grid" || cs.display === "inline-grid") && cs.gridTemplateColumns.split(" ").length > 1) return true;
    return false;
  }

  // Taruh deretan tombol sebagai baris penuh di bawah seluruh kartu (di bawah sampul + isi).
  function placeFullWidth(card, ctl) {
    ctl.classList.add("rl-block", "rl-full");
    if (isRowLayout(card)) {
      card.classList.add("rl-wrapcard");
      card.appendChild(ctl);
      return;
    }
    // cari leluhur mendatar di dalam kartu (mis. baris sampul | isi)
    var node = ctl.parentElement;
    while (node && node !== card) {
      var par = node.parentElement;
      if (par && isRowLayout(par)) {
        if ((getComputedStyle(par).display || "").indexOf("grid") >= 0) {
          // grid: sisipkan setelah blok baris, biarkan
        }
        par.classList.add("rl-wrapcard");
        par.appendChild(ctl);
        return;
      }
      node = par;
    }
    card.appendChild(ctl);
  }

  // Kartu berjajar mendatar (sampul | isi): taruh tombol di kolom isi, bukan sebagai kolom baru.
  function contentHost(card) {
    var cs = getComputedStyle(card);
    var rowFlex = (cs.display === "flex" || cs.display === "inline-flex") && cs.flexDirection.indexOf("row") === 0;
    var grid = cs.display === "grid" || cs.display === "inline-grid";
    if (!rowFlex && !grid) return card;
    var kids = Array.prototype.filter.call(card.children, function (k) { return !k.classList.contains("rl-ctl"); });
    if (kids.length < 2) return card;
    if (grid && cs.gridTemplateColumns.split(" ").length < 2) return card;
    var best = null, bw = -1;
    kids.forEach(function (k) {
      if (k.getAttribute("aria-hidden") === "true") return;
      var w = k.getBoundingClientRect().width;
      if (w > bw) { bw = w; best = k; }
    });
    return best || card;
  }

  function ctlOf(card) {
    if (card.__rlCtl && card.__rlCtl.isConnected) return card.__rlCtl;
    return null;
  }

  function updateCtl(card) {
    var ctl = ctlOf(card);
    if (!ctl) return;
    var desc = card.__rlDesc;
    if (!desc || !card.__rlDescAt || Date.now() - card.__rlDescAt > 4000) { desc = describe(card); card.__rlDesc = desc; card.__rlDescAt = Date.now(); }
    var it = desc ? findItem(desc.keys) : null;
    var sb = ctl.querySelector(".rl-save");
    var fb = ctl.querySelector(".rl-fav");
    var cp = ctl.querySelector(".rl-copy");
    if (cp && card.__rlHasCopy == null) {
      card.__rlHasCopy = Array.prototype.some.call(card.querySelectorAll("button"), function (b) {
        return !b.closest(".rl-ctl") && /^\s*salin tautan\s*$/i.test(b.textContent);
      });
    }
    if (cp && card.__rlHasCopy && !cp.hidden) cp.hidden = true;
    var inWish = !!it && it.list === "wishlist";
    var inFav = !!it && it.list === "favorit";
    var label = inWish ? "✓ Tersimpan" : "Simpan";
    if (sb.textContent !== label) sb.textContent = label;
    sb.classList.toggle("on", inWish);
    sb.classList.toggle("other", inFav);
    sb.setAttribute("aria-pressed", inWish ? "true" : "false");
    sb.title = inWish ? "Tersimpan di Wishlist — ketuk untuk menghapus" : "Simpan ke Wishlist";
    var heart = inFav ? "♥" : "♡";
    var hi = fb.querySelector(".rl-heart");
    if (hi && hi.textContent !== heart) hi.textContent = heart;
    fb.classList.toggle("on", inFav);
    fb.setAttribute("aria-pressed", inFav ? "true" : "false");
    fb.title = inFav ? "Ada di Favorit — ketuk untuk menghapus" : "Simpan ke Favorit";
  }

  var CARDS = [];
  function scan() {
    var root = document.body;
    if (!root) return;
    CARDS = collectCards(root);
    CARDS.forEach(function (c) { attach(c); updateCtl(c); });
    placeFab();
  }

  /* ---------------- floating button ---------------- */
  var fab = null;
  function ensureFab() {
    if (fab || IS_PAGE) return;
    fab = document.createElement("button");
    fab.type = "button";
    fab.id = "rl-fab";
    fab.setAttribute("aria-label", "Buka Daftar Bacaan Saya");
    fab.innerHTML = '<span class="rl-fab-ico" aria-hidden="true">🔖</span><span class="rl-fab-txt">Daftar Bacaan</span><span class="rl-fab-n">0</span>';
    fab.addEventListener("click", function () { openPanel(); });
    document.body.appendChild(fab);
    updateFab();
  }
  function updateFab() {
    if (!fab) return;
    var n = ITEMS.length;
    fab.querySelector(".rl-fab-n").textContent = n > 999 ? "999+" : String(n);
    fab.classList.toggle("has", n > 0);
  }
  var fabSpot = null;
  function placeFab() {
    if (!fab) return;
    // Hindari menutupi kolom pencarian yang menempel (sticky) di bawah layar.
    var stickies = document.querySelectorAll(".gy-search");
    var bottom = 14;
    for (var i = 0; i < stickies.length; i++) {
      var s = getComputedStyle(stickies[i]);
      if (s.position === "sticky" || s.position === "fixed") {
        var r = stickies[i].getBoundingClientRect();
        if (r.top > window.innerHeight / 2) bottom = Math.max(bottom, window.innerHeight - r.top + 10);
      }
    }
    bottom = 14;
    if (fabSpot !== bottom) { fab.style.bottom = "calc(" + bottom + "px + env(safe-area-inset-bottom, 0px))"; fabSpot = bottom; }
  }

  /* ---------------- panel / page ---------------- */
  var panel = null, state = { tab: "semua", site: "semua", q: "" };
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.id = "rl-toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }

  function buildPanel() {
    if (panel) return panel;
    panel = document.createElement("div");
    panel.id = "rl-root";
    if (IS_PAGE) panel.className = "rl-page";
    panel.innerHTML =
      (IS_PAGE ? "" : '<div class="rl-backdrop" data-rl-close="1"></div>') +
      '<section class="rl-sheet" role="dialog" aria-modal="' + (IS_PAGE ? "false" : "true") + '" aria-label="Daftar Bacaan Saya">' +
      '<header class="rl-head"><div><div class="rl-kicker">KOLEKSI SAYA</div><h2 class="rl-title">Daftar Bacaan Saya</h2><div class="rl-total"></div></div>' +
      (IS_PAGE ? '<a class="rl-x" href="' + PAGE_PREFIX + 'index.html" aria-label="Kembali ke beranda">✕</a>' : '<button type="button" class="rl-x" data-rl-close="1" aria-label="Tutup">✕</button>') +
      "</header>" +
      '<div class="rl-tabs" role="tablist">' +
      '<button type="button" role="tab" data-tab="semua">Semua <span>0</span></button>' +
      '<button type="button" role="tab" data-tab="wishlist">Wishlist <span>0</span></button>' +
      '<button type="button" role="tab" data-tab="favorit">Favorit <span>0</span></button>' +
      "</div>" +
      '<div class="rl-search"><input type="search" placeholder="Cari di daftar tersimpan…" aria-label="Cari di daftar tersimpan" autocomplete="off"></div>' +
      '<div class="rl-sites"></div>' +
      '<div class="rl-list"></div>' +
      '<footer class="rl-foot">' +
      '<button type="button" class="rl-exp">⬇ Ekspor Cadangan</button>' +
      '<button type="button" class="rl-imp">⬆ Impor Cadangan</button>' +
      '<input type="file" class="rl-file" accept="application/json,.json" hidden>' +
      (IS_PAGE ? "" : '<a class="rl-fullpage" href="' + PAGE_PREFIX + 'daftar-bacaan.html">Buka sebagai halaman penuh →</a>') +
      "</footer></section>";
    if (IS_PAGE) {
      var host = document.getElementById("rl-page-host") || document.body;
      host.appendChild(panel);
    } else document.body.appendChild(panel);

    panel.addEventListener("click", function (e) {
      if (e.target.closest("[data-rl-close]")) { closePanel(); return; }
      var tab = e.target.closest("[data-tab]");
      if (tab) { state.tab = tab.getAttribute("data-tab"); renderPanel(); return; }
      var sf = e.target.closest("[data-site]");
      if (sf) { state.site = sf.getAttribute("data-site"); renderPanel(); return; }
      var row = e.target.closest(".rl-item");
      if (row) {
        var key = row.getAttribute("data-key");
        var it = ITEMS.filter(function (x) { return x.key === key; })[0];
        if (!it) return;
        if (e.target.closest(".rl-copyitem")) {
          copyUrl(it.url || it.page || location.href, e.target.closest(".rl-copyitem"));
        } else if (e.target.closest(".rl-del")) {
          ITEMS = ITEMS.filter(function (x) { return x !== it; });
          save(); toast("Dihapus dari Daftar Bacaan");
        } else if (e.target.closest(".rl-move")) {
          it.list = it.list === "favorit" ? "wishlist" : "favorit";
          save(); toast(it.list === "favorit" ? "Dipindah ke Favorit ♥" : "Dipindah ke Wishlist");
        }
        return;
      }
      if (e.target.closest(".rl-exp")) exportJson();
      if (e.target.closest(".rl-imp")) panel.querySelector(".rl-file").click();
    });
    panel.querySelector(".rl-search input").addEventListener("input", function (e) { state.q = e.target.value; renderPanel(true); });
    panel.querySelector(".rl-file").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (f) importJson(f);
      e.target.value = "";
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) closePanel(); });
    return panel;
  }

  function openPanel() {
    buildPanel();
    panel.classList.add("open");
    document.documentElement.classList.add("rl-lock");
    renderPanel();
  }
  function closePanel() {
    if (!panel || IS_PAGE) return;
    panel.classList.remove("open");
    document.documentElement.classList.remove("rl-lock");
  }

  function fmtDate(ts) {
    try { return new Date(ts).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; }
  }

  function renderPanel(keepFocus) {
    if (!panel) return;
    var nAll = ITEMS.length;
    var nW = ITEMS.filter(function (x) { return x.list === "wishlist"; }).length;
    var nF = nAll - nW;
    panel.querySelector(".rl-total").textContent = nAll + " tersimpan · " + nW + " Wishlist · " + nF + " Favorit";
    var tabs = panel.querySelectorAll("[data-tab]");
    tabs.forEach(function (b) {
      var t = b.getAttribute("data-tab");
      b.querySelector("span").textContent = t === "semua" ? nAll : t === "wishlist" ? nW : nF;
      b.classList.toggle("on", t === state.tab);
      b.setAttribute("aria-selected", t === state.tab ? "true" : "false");
    });
    var inTab = ITEMS.filter(function (x) { return state.tab === "semua" || x.list === state.tab; });
    var sites = ["baihe", "perpustakaan"].filter(function (s) { return inTab.some(function (x) { return x.site === s; }); });
    var siteBox = panel.querySelector(".rl-sites");
    if (sites.length > 1 || (sites.length === 1 && state.site !== "semua")) {
      var html = '<button type="button" data-site="semua" class="' + (state.site === "semua" ? "on" : "") + '">Semua sumber <span>' + inTab.length + "</span></button>";
      ["baihe", "perpustakaan"].forEach(function (s) {
        var c = inTab.filter(function (x) { return x.site === s; }).length;
        if (!c && state.site !== s) return;
        html += '<button type="button" data-site="' + s + '" class="' + (state.site === s ? "on" : "") + '">' + SITE_LABEL[s] + " <span>" + c + "</span></button>";
      });
      siteBox.innerHTML = html;
      siteBox.hidden = false;
    } else { siteBox.innerHTML = ""; siteBox.hidden = true; }

    var q = normText(state.q);
    var list = inTab.filter(function (x) {
      if (state.site !== "semua" && x.site !== state.site) return false;
      if (!q) return true;
      return normText([x.title, x.author, x.shelf, SITE_LABEL[x.site]].join(" ")).indexOf(q) >= 0;
    });
    var box = panel.querySelector(".rl-list");
    if (!list.length) {
      var msg = !ITEMS.length ? "Belum ada yang disimpan. Ketuk <b>Simpan</b> untuk Wishlist atau <b>♡</b> untuk Favorit di kartu buku, novel, fanfic, komik, atau video."
        : "Tidak ada item yang cocok di bagian ini.";
      box.innerHTML = '<div class="rl-empty">' + msg + "</div>";
      return;
    }
    box.innerHTML = list.map(function (x) {
      var fav = x.list === "favorit";
      var href = x.url || x.page || "#";
      return '<article class="rl-item ' + (fav ? "is-fav" : "is-wish") + '" data-key="' + esc(x.key) + '">' +
        '<div class="rl-item-top"><span class="rl-badge ' + (fav ? "fav" : "wish") + '">' + (fav ? "♥ Favorit" : "Wishlist") + '</span><span class="rl-src">' + esc(SITE_LABEL[x.site]) + "</span></div>" +
        '<h3 class="rl-item-t">' + esc(x.title) + "</h3>" +
        (x.author ? '<div class="rl-item-a">Penulis: <b>' + esc(x.author) + "</b></div>" : "") +
        (x.shelf ? '<div class="rl-item-s">📚 ' + esc(x.shelf) + "</div>" : "") +
        '<div class="rl-item-act">' +
        '<a class="rl-open" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">Buka ↗</a>' +
        '<button type="button" class="rl-copyitem">Salin tautan</button>' +
        '<button type="button" class="rl-move">' + (fav ? "Ke Wishlist" : "Ke Favorit") + "</button>" +
        '<button type="button" class="rl-del">Hapus</button>' +
        "</div></article>";
    }).join("");
  }

  function exportJson() {
    var data = { app: "musearchive-daftar-bacaan", v: 1, exportedAt: new Date().toISOString(), items: ITEMS };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    var d = new Date();
    var name = "daftar-bacaan-saya-" + d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") + ".json";
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast("Cadangan diunduh (" + ITEMS.length + " item)");
  }

  function importJson(file) {
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var d = JSON.parse(String(rd.result));
        var arr = Array.isArray(d) ? d : (d && Array.isArray(d.items) ? d.items : null);
        if (!arr) throw new Error("format");
        var added = 0, updated = 0;
        arr.forEach(function (x) {
          if (!x || !x.title) return;
          var keys = [x.key].concat(Array.isArray(x.alts) ? x.alts : []).filter(Boolean);
          if (!keys.length) keys = [titleKey(x.title, x.author)];
          var ex = findItem(keys);
          var list = x.list === "favorit" ? "favorit" : "wishlist";
          if (ex) { if (ex.list !== list) { ex.list = list; updated++; } return; }
          ITEMS.push({
            key: keys[0], alts: keys.slice(1), title: String(x.title), author: String(x.author || ""),
            url: String(x.url || ""), shelf: String(x.shelf || ""), page: String(x.page || ""),
            site: x.site === "baihe" ? "baihe" : "perpustakaan", list: list, at: +x.at || Date.now()
          });
          added++;
        });
        save();
        toast("Impor selesai: " + added + " ditambahkan, " + updated + " diperbarui");
      } catch (e) { toast("File cadangan tidak dikenali."); }
    };
    rd.readAsText(file);
  }

  /* ---------------- refresh ---------------- */
  function refreshAll() {
    updateFab();
    CARDS.forEach(function (c) { if (c.isConnected) { c.__rlDescAt = 0; updateCtl(c); } });
    if (panel && (IS_PAGE || panel.classList.contains("open"))) renderPanel();
  }

  window.addEventListener("storage", function (e) {
    if (e.key === KEY || e.key === null) { ITEMS = load(); refreshAll(); }
  });

  /* ---------------- styles ---------------- */
  function css() {
    var st = document.createElement("style");
    st.id = "rl-style";
    st.textContent = [
      ".rl-ctl{display:inline-flex;align-items:center;gap:5px;vertical-align:middle;flex:0 0 auto;max-width:100%}",
      ".rl-ctl.rl-block{display:flex;margin-top:10px}",
      ".rl-ctl.rl-after{display:flex;justify-content:flex-end;margin:-4px 0 10px;padding:0 4px}",
      ".rl-ctl button{font:inherit;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;cursor:pointer;box-sizing:border-box;white-space:nowrap;line-height:1}",
      ".rl-save{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:5px 10px;border-radius:999px;border:1px solid #d9b8c8;background:#fff;color:#9d3c68;font-size:12px!important;font-weight:800!important}",
      ".rl-save.on{background:#9d3c68;border-color:#9d3c68;color:#fff}",
      ".rl-save.other{border-style:dashed}",
      ".rl-fav{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:32px;padding:5px 10px;border-radius:999px;border:1px solid #d9b8c8;background:#fff;color:#b0446f;font-size:12px!important;font-weight:800!important}",
      ".rl-fav .rl-heart{font-size:15px;line-height:1}",
      ".rl-copy{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:5px 10px;border-radius:999px;border:1px solid #d9b8c8;background:#fff;color:#6b4a5a;font-size:12px!important;font-weight:800!important}",
      ".rl-copy.done{background:#e8f6ee;border-color:#7fbf9a;color:#1f7a45}",
      ".rl-ctl{flex-wrap:wrap;row-gap:6px}",
      ".rl-ctl button[hidden]{display:none!important}",
      ".rl-wrapcard{flex-wrap:wrap!important}",
      ".rl-ctl.rl-full{flex:0 0 100%!important;width:100%!important;max-width:100%!important;grid-column:1/-1!important;box-sizing:border-box}",
      ".rl-fav.on{background:#fdeaf2;border-color:#c2557f;color:#c2185b}",
      ".gy-actions .rl-ctl,.fb-cardactions .rl-ctl,.xs-actions .rl-ctl,.pxs-actions .rl-ctl{margin-left:0}",
      "#rl-fab{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom, 0px));z-index:2147482000;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px 0 10px;border-radius:999px;border:1px solid #e3c3d2;background:rgba(255,255,255,.96);color:#8a3459;font:800 13px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:0 4px 16px rgba(90,35,64,.18);cursor:pointer}",
      "#rl-fab .rl-fab-ico{font-size:15px}",
      "#rl-fab .rl-fab-n{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#f1dbe5;color:#8a3459;display:inline-flex;align-items:center;justify-content:center;font-size:11.5px}",
      "#rl-fab.has .rl-fab-n{background:#9d3c68;color:#fff}",
      "#rl-toast{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top, 0px));transform:translate(-50%,-10px);z-index:2147483001;background:#2a1f27;color:#fff;font:600 13px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:9px 14px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .18s,transform .18s;max-width:90vw;text-align:center}",
      "#rl-toast.show{opacity:1;transform:translate(-50%,0)}",
      "html.rl-lock,html.rl-lock body{overflow:hidden!important}",
      "#rl-root{position:fixed;inset:0;z-index:2147483000;display:none;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#2a1f27}",
      "#rl-root.open{display:block}",
      "#rl-root .rl-backdrop{position:absolute;inset:0;background:rgba(30,15,25,.45)}",
      "#rl-root .rl-sheet{position:absolute;left:0;right:0;bottom:0;max-height:92vh;display:flex;flex-direction:column;background:#fffafb;border-radius:22px 22px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.18);overflow:hidden}",
      "@media (min-width:720px){#rl-root .rl-sheet{left:auto;top:0;bottom:0;width:440px;max-height:none;border-radius:22px 0 0 22px}}",
      "#rl-root .rl-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:16px 16px 8px}",
      "#rl-root .rl-kicker{font-size:11px;font-weight:800;letter-spacing:.12em;color:#c2557f}",
      "#rl-root .rl-title{margin:2px 0 0;font-size:22px;line-height:1.2;color:#4a1f35;font-weight:800}",
      "#rl-root .rl-total{font-size:12.5px;color:#7b6b74;margin-top:3px}",
      "#rl-root .rl-x{flex:0 0 auto;width:38px;height:38px;border-radius:999px;border:1px solid #ecd9e2;background:#fff;color:#8a3459;font-size:16px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}",
      "#rl-root .rl-tabs{display:flex;gap:6px;padding:6px 16px 4px}",
      "#rl-root .rl-tabs button{flex:1;min-height:40px;border-radius:12px;border:1px solid #ecd9e2;background:#fff;color:#6b4a5a;font:800 13.5px/1 inherit;cursor:pointer}",
      "#rl-root .rl-tabs button span{display:inline-block;margin-left:3px;font-size:12px;opacity:.8}",
      "#rl-root .rl-tabs button.on{background:#9d3c68;border-color:#9d3c68;color:#fff}",
      "#rl-root .rl-search{padding:8px 16px 4px}",
      "#rl-root .rl-search input{width:100%;box-sizing:border-box;min-height:42px;border-radius:12px;border:1px solid #e3cdd7;background:#fff;padding:8px 12px;font:inherit;font-size:15px;color:#2a1f27}",
      "#rl-root .rl-sites{display:flex;flex-wrap:wrap;gap:6px;padding:6px 16px 2px}",
      "#rl-root .rl-sites button{border-radius:999px;border:1px solid #e7c9d6;background:#fff;color:#8a3459;font:700 12.5px/1 inherit;padding:8px 11px;cursor:pointer}",
      "#rl-root .rl-sites button.on{background:#fbeaf1;border-color:#c2557f}",
      "#rl-root .rl-list{flex:1 1 auto;overflow:auto;padding:8px 16px 8px;-webkit-overflow-scrolling:touch}",
      "#rl-root .rl-empty{padding:26px 12px;text-align:center;color:#7b6b74;font-size:14px;line-height:1.55;border:1px dashed #e7c9d6;border-radius:14px;background:#fff}",
      "#rl-root .rl-item{background:#fff;border:1px solid #efe0e7;border-left:5px solid #d98bb0;border-radius:14px;padding:10px 12px;margin:0 0 10px}",
      "#rl-root .rl-item.is-fav{border-left-color:#c2185b}",
      "#rl-root .rl-item-top{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:4px}",
      "#rl-root .rl-badge{font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px;background:#faf1f5;color:#8a3459;border:1px solid #ead7e0}",
      "#rl-root .rl-badge.fav{background:#c2185b;border-color:#c2185b;color:#fff}",
      "#rl-root .rl-src{font-size:11.5px;color:#8a7a82;font-weight:700}",
      "#rl-root .rl-item-t{margin:2px 0;font-size:16px;line-height:1.35;color:#2a1f27;font-weight:800;overflow-wrap:anywhere}",
      "#rl-root .rl-item-a{font-size:12.5px;color:#5f535a}",
      "#rl-root .rl-item-s{font-size:12px;color:#7b6b74;margin-top:2px;overflow-wrap:anywhere}",
      "#rl-root .rl-item-act{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:9px}#rl-root .rl-item-act>*{min-width:0;padding-left:4px!important;padding-right:4px!important;white-space:nowrap}@media (max-width:340px){#rl-root .rl-item-act{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "#rl-root .rl-item-act a,#rl-root .rl-item-act button{display:inline-flex;align-items:center;justify-content:center;min-height:34px;border-radius:11px;font:800 12px/1 inherit;padding:7px 9px;cursor:pointer;text-decoration:none}",
      "#rl-root .rl-open{background:#9d3c68;border:1px solid #9d3c68;color:#fff}",
      "#rl-root .rl-move{background:#fff;border:1px solid #e3c3d2;color:#9d3c68}",
      "#rl-root .rl-copyitem{background:#fff;border:1px solid #e3c3d2;color:#6b4a5a}",
      "#rl-root .rl-copyitem.done{background:#e8f6ee;border-color:#7fbf9a;color:#1f7a45}",
      "#rl-root .rl-del{background:#fff;border:1px solid #ecd9e2;color:#8a5a6c}",
      "#rl-root .rl-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 16px calc(12px + env(safe-area-inset-bottom, 0px));border-top:1px solid #f1e2e9;background:#fff}",
      "#rl-root .rl-foot button{flex:1 1 140px;min-height:40px;border-radius:12px;border:1px solid #e3c3d2;background:#fff7fa;color:#8a3459;font:800 13px/1 inherit;cursor:pointer}",
      "#rl-root .rl-fullpage{flex:1 1 100%;text-align:center;font-size:12.5px;font-weight:700;color:#8a3459;text-decoration:none;padding:4px}",
      "#rl-root.rl-page{position:static;display:block;min-height:100vh;background:#fffafb}",
      "#rl-root.rl-page .rl-sheet{position:static;max-height:none;border-radius:0;box-shadow:none;max-width:720px;margin:0 auto;min-height:100vh}",
      "#rl-root.rl-page .rl-list{overflow:visible}",
      "@media (prefers-color-scheme: dark){.rl-save,.rl-fav{background:#1d1a1c;border-color:#5a3a48;color:#f0b7cc}.rl-save.on{background:#9d3c68;color:#fff}#rl-fab{background:rgba(29,26,28,.96);color:#f0b7cc;border-color:#5a3a48}#rl-root{color:#f3e9ee}#rl-root .rl-sheet{background:#171416}#rl-root .rl-title{color:#f6c6d8}#rl-root .rl-tabs button,#rl-root .rl-search input,#rl-root .rl-sites button,#rl-root .rl-x,#rl-root .rl-item,#rl-root .rl-move,#rl-root .rl-del,#rl-root .rl-foot,#rl-root .rl-foot button{background:#221d20;color:#f0d6e1;border-color:#4a3540}#rl-root .rl-tabs button.on{background:#9d3c68;color:#fff}#rl-root .rl-item-t{color:#f6e7ee}#rl-root .rl-search input{color:#f3e9ee}#rl-root .rl-empty{background:#221d20}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  /* ---------------- boot ---------------- */
  var timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(scan, 180); }

  function start() {
    css();
    ensureFab();
    if (IS_PAGE) { buildPanel(); renderPanel(); }
    scan();
    var obs = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.closest && t.closest("#rl-root, #rl-fab, #rl-toast, .rl-ctl")) continue;
        schedule(); return;
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", function () { placeFab(); }, { passive: true });
    window.addEventListener("resize", function () { placeFab(); });
    if (/[?&]daftar=1/.test(location.search) && !IS_PAGE) openPanel();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
