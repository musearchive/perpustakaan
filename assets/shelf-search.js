/* Pencarian Lintas Semua Rak — musearchive/perpustakaan
 * Menyisipkan satu kotak pencarian ringkas (kaca pembesar + input + tombol × bulat)
 * di beranda Daftar Pustaka Utama, semua hub, dan semua sub-rak.
 * Mencari ke seluruh rak yang terindeks di data/search-index.json.gz.
 * Tidak menyentuh pencarian/filter bawaan halaman. */
(function () {
  "use strict";
  if (window.__perpCrossSearch) return;
  window.__perpCrossSearch = true;

  var path = location.pathname;
  var file = path.split("/").pop() || "";
  var inPages = /\/pages\//.test(path);
  var pageId = inPages ? file.replace(/\.html?$/i, "") : "";
  if (inPages && (!pageId || pageId === "index")) pageId = "";
  var base = inPages ? "../" : "./";
  var pagePrefix = inPages ? "./" : "./pages/";

  var INDEX = null;
  var indexPromise = null;
  var root = null;
  var input = null;
  var clearBtn = null;
  var results = null;
  var limit = 12;
  var token = 0;
  var lastQ = "";

  var KIND_LABEL = {
    novel: "Novel GL", fanfic: "Fanfic", komik: "Komik GL", animasi: "Animasi GL",
    buku: "Buku", video: "Video", chart: "Chart", pola: "Pola trading", akun: "Akun X"
  };
  var SRC_LABEL = {
    "archiveofourown.org": "Buka di AO3", "fanfiction.net": "Buka di FF.net",
    "52shuku.net": "Baca di 52shuku", "youtube.com": "Tonton di YouTube",
    "anilist.co": "Lihat di AniList", "f15library.com": "Buka di f15library",
    "x.com": "Lihat di X", "tvmaze.com": "Lihat info"
  };

  function normText(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  }
  function tkey(s) {
    return normText(s).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function looksLikeUrl(q) {
    var s = String(q || "").trim();
    if (/\s/.test(s)) return false;
    return /^https?:\/\//i.test(s) || /^(www\.|m\.)?[a-z0-9-]+(\.[a-z0-9-]+)*\.(net|org|com|me|co|be)\//i.test(s) ||
      /^(gl|52shuku)\//i.test(s) || /^[a-z0-9]+\/[a-z0-9_]+\.html?$/i.test(s);
  }

  // Sama dengan url_keys() di scripts/build_search_index.py
  function urlKeys(u) {
    var s = String(u || "").trim();
    if (!s) return [];
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s)) {
      if (/^(www\.|m\.)?[a-z0-9.-]+\.[a-z]{2,}\//i.test(s)) s = "https://" + s;
      else if (/^gl\//i.test(s)) return ["52:" + s.replace(/^\/+|\/+$/g, "").replace(/\.html?$/i, "").replace(/_\d+$/, "")];
      else return [];
    }
    var a = document.createElement("a");
    a.href = s;
    var host = (a.hostname || "").toLowerCase().replace(/^(www\.|m\.|mobile\.)/, "");
    var p;
    try { p = decodeURIComponent(a.pathname || ""); } catch (e) { p = a.pathname || ""; }
    var keys = [];
    var m;
    if (host === "archiveofourown.org") {
      if (p.indexOf("/works/") >= 0) {
        m = /\/(?:works|chapters)\/(\d+)/.exec(p);
        if (m) keys.push("ao3:" + m[1]);
      }
      var q = a.search || "";
      var tm = /[?&]work_search(?:%5B|\[)title(?:%5D|\])=([^&]*)/i.exec(q);
      if (tm) {
        var t = tm[1].replace(/\+/g, " ");
        try { t = decodeURIComponent(t); } catch (e) {}
        keys.push("ao3t:" + tkey(t));
      }
    } else if (host === "fanfiction.net") {
      m = /^\/s\/(\d+)/.exec(p);
      if (m) keys.push("ffn:" + m[1]);
    } else if (/52shuku\.(net|vip)$/.test(host)) {
      var sl = p.replace(/^\/+|\/+$/g, "").replace(/\.html?$/i, "").replace(/_\d+$/, "");
      if (sl) keys.push("52:" + sl);
    } else if (host === "youtube.com" || host === "youtu.be" || host === "youtube-nocookie.com") {
      var vid = "";
      if (host === "youtu.be") vid = p.replace(/^\/+|\/+$/g, "").split("/")[0];
      else {
        var vm = /[?&]v=([\w-]{6,})/.exec(a.search || "");
        if (vm) vid = vm[1];
        else {
          m = /^\/(?:shorts|embed|live)\/([\w-]{6,})/.exec(p);
          if (m) vid = m[1];
        }
      }
      if (vid) keys.push("yt:" + vid);
    } else if (host === "x.com" || host === "twitter.com") {
      m = /\/status\/(\d+)/.exec(p);
      if (m) keys.push("x:" + m[1]);
      else {
        m = /^\/([A-Za-z0-9_]+)\/?$/.exec(p);
        if (m) keys.push("xuser:" + m[1].toLowerCase());
      }
    } else if (host === "anilist.co") {
      m = /^\/(manga|anime)\/(\d+)/.exec(p);
      if (m) keys.push("anilist:" + m[1] + ":" + m[2]);
    } else if (host === "myanimelist.net") {
      m = /^\/(manga|anime)\/(\d+)/.exec(p);
      if (m) keys.push("mal:" + m[1] + ":" + m[2]);
    } else if (host === "mangadex.org") {
      m = /^\/title\/([0-9a-f-]{36})/i.exec(p);
      if (m) keys.push("mdx:" + m[1].toLowerCase());
    } else if (host === "mangago.me") {
      m = /^\/read-manga\/([^\/]+)/.exec(p);
      if (m) keys.push("mgo:" + m[1].toLowerCase());
    } else if (host === "dynasty-scans.com") {
      m = /^\/series\/([^\/]+)/.exec(p);
      if (m) keys.push("dyn:" + m[1].toLowerCase());
    } else if (host === "f15library.com") {
      m = /^\/books\/([^\/]+)/.exec(p);
      if (m) keys.push("f15:" + m[1].toLowerCase());
    }
    if (!keys.length) {
      var n = host + p.replace(/\/+$/, "");
      if (n) keys.push("url:" + n.toLowerCase());
    }
    return keys;
  }

  function loadGz(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("gagal memuat " + url);
      return r.arrayBuffer();
    }).then(function (buf) {
      var bytes = new Uint8Array(buf);
      if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        return new Response(stream).text();
      }
      return new TextDecoder("utf-8").decode(bytes);
    }).then(function (t) { return JSON.parse(t); });
  }

  function prepare(d) {
    var shelves = d.shelves || [];
    var items = d.items || [];
    var byKey = new Map();
    items.forEach(function (it, i) {
      it._i = i;
      (it.keys || []).forEach(function (k) {
        if (!byKey.has(k)) byKey.set(k, []);
        byKey.get(k).push(it);
      });
      it._title = normText([it.t, it.o].concat(it.alt || []).join(" "));
      it._author = normText(it.a);
      it._main = normText([it.t, it.o, it.a, it.st, it.m, it.tg].concat(it.alt || []).concat(
        it.sh.map(function (s) { return shelves[s][1] + " " + shelves[s][2]; })
      ).join(" "));
      it._syn = normText(it.syn);
      it._groups = [];
      it.sh.forEach(function (s) { if (it._groups.indexOf(shelves[s][2]) < 0) it._groups.push(shelves[s][2]); });
    });
    return { shelves: shelves, items: items, byKey: byKey, pages: d.pages || {}, home: d.home };
  }

  function ensureIndex() {
    if (!indexPromise) {
      indexPromise = loadGz(base + "data/search-index.json.gz").then(function (d) {
        INDEX = prepare(d);
        return INDEX;
      });
    }
    return indexPromise;
  }

  function context() {
    if (!INDEX) return { mode: "home" };
    var id = pageId || INDEX.home;
    if (!pageId || id === INDEX.home) return { mode: "home" };
    var p = INDEX.pages[id];
    if (!p) return { mode: "home" };
    if (p.s != null) return { mode: "shelf", si: p.s, group: INDEX.shelves[p.s][2] };
    if (p.g) return { mode: "hub", group: p.g };
    return { mode: "home" };
  }

  function search(q) {
    var raw = String(q || "").trim();
    if (!raw) return { url: false, hits: [] };
    if (looksLikeUrl(raw)) {
      var keys = urlKeys(raw);
      var hits = [];
      keys.forEach(function (k) {
        (INDEX.byKey.get(k) || []).forEach(function (it) { if (hits.indexOf(it) < 0) hits.push(it); });
      });
      // tautan AO3 pencarian berdasarkan judul: cocokkan juga judul persis
      keys.forEach(function (k) {
        if (k.indexOf("ao3t:") !== 0) return;
        var t = k.slice(5);
        INDEX.items.forEach(function (it) {
          if (it.k === "fanfic" && tkey(it.t) === t && hits.indexOf(it) < 0) hits.push(it);
        });
      });
      return { url: true, hits: hits };
    }
    var nq = normText(raw);
    if (nq.length < 2) return { url: false, hits: [], tooShort: true };
    var words = nq.split(/\s+/).filter(Boolean);
    var scored = [];
    INDEX.items.forEach(function (it) {
      var inMain = true, all = true;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        var m = it._main.indexOf(w) >= 0;
        if (!m) inMain = false;
        if (!m && it._syn.indexOf(w) < 0) { all = false; break; }
      }
      if (!all) return;
      var score = inMain ? 1000 : 0;
      if (it._title === nq) score += 120;
      else if (it._title.indexOf(nq) === 0) score += 70;
      else if (it._title.indexOf(nq) >= 0) score += 45;
      if (it._author && it._author.indexOf(nq) >= 0) score += 25;
      scored.push({ it: it, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score || a.it.t.localeCompare(b.it.t, "id"); });
    return { url: false, hits: scored.map(function (x) { return x.it; }) };
  }

  function shelfHref(si, it) {
    var s = INDEX.shelves[si];
    var h = pagePrefix + s[0] + ".html";
    if (it && it.an && it.k === "pola") h += "#" + it.an;
    return h;
  }

  function sourceLabel(u) {
    try {
      var a = document.createElement("a");
      a.href = u;
      var h = (a.hostname || "").replace(/^www\./, "");
      return SRC_LABEL[h] || "Buka sumber";
    } catch (e) { return "Buka sumber"; }
  }

  function cardHtml(it, ctx) {
    var here = false;
    var pills = it.sh.map(function (si) {
      var s = INDEX.shelves[si];
      var isHere = (ctx.mode === "shelf" && si === ctx.si) || (ctx.mode === "hub" && s[2] === ctx.group);
      if (isHere) here = true;
      return '<a class="pxs-pill' + (isHere ? " here" : "") + '" href="' + esc(shelfHref(si, it)) + '">' + esc(s[1]) + " →</a>";
    }).join("");
    var badges = '<span class="pxs-kind">' + esc(KIND_LABEL[it.k] || it.k) + "</span>";
    if (it.st) badges += '<span class="pxs-status">' + esc(it.st) + "</span>";
    if (here && ctx.mode !== "home") badges += '<span class="pxs-here">' + (ctx.mode === "hub" ? "Di koleksi ini" : "Di rak ini") + "</span>";
    var links = "";
    if (it.u) links += '<a class="pxs-src" href="' + esc(it.u) + '" target="_blank" rel="noopener noreferrer">' + esc(sourceLabel(it.u)) + " ↗</a>";
    var extra = (it.ul || []).filter(function (u) { return u !== it.u; }).slice(0, 3).map(function (u) {
      var lab = sourceLabel(u).replace(/^Lihat di |^Buka di /, "");
      return '<a class="pxs-alt" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(lab) + " ↗</a>";
    }).join("");
    var by = it.a ? '<div class="pxs-author">' + (it.k === "video" ? "Channel: " : it.k === "chart" ? "Akun: " : "Oleh ") + "<b>" + esc(it.a) + "</b>" + (it.m ? " · " + esc(it.m) : "") + "</div>"
      : (it.m ? '<div class="pxs-author">' + esc(it.m) + "</div>" : "");
    return '<article class="pxs-card">' +
      '<div class="pxs-badges">' + badges + "</div>" +
      '<h3 class="pxs-title">' + esc(it.t) + "</h3>" +
      (it.o ? '<div class="pxs-orig">' + esc(it.o) + "</div>" : "") +
      by +
      (it.syn ? '<p class="pxs-syn">' + esc(it.syn) + "</p>" : "") +
      (pills ? '<div class="pxs-where"><span>Ada di rak:</span><div class="pxs-pills">' + pills + "</div></div>" : "") +
      (links || extra ? '<div class="pxs-actions">' + links + extra + "</div>" : "") +
      "</article>";
  }

  function inCurrent(it, ctx) {
    if (ctx.mode === "shelf") return it.sh.indexOf(ctx.si) >= 0;
    if (ctx.mode === "hub") return it._groups.indexOf(ctx.group) >= 0;
    return false;
  }

  function section(title, count, list, ctx, more) {
    var h = '<div class="pxs-head"><h2>' + esc(title) + "</h2><span>" + count + " hasil</span></div>";
    if (!list.length) h += '<p class="pxs-empty">Tidak ada yang cocok di bagian ini.</p>';
    h += list.map(function (it) { return cardHtml(it, ctx); }).join("");
    if (more) h += '<button type="button" class="pxs-more" data-pxs-more="1">Tampilkan lebih banyak</button>';
    return h;
  }

  function render(q, keepLimit) {
    var my = ++token;
    if (!keepLimit) limit = 12;
    lastQ = q;
    var trimmed = String(q || "").trim();
    if (!trimmed) {
      results.hidden = true;
      results.innerHTML = "";
      return;
    }
    ensureIndex().then(function () {
      if (my !== token) return;
      var ctx = context();
      var res = search(trimmed);
      var hits = res.hits;
      var html = "";
      if (res.tooShort) {
        html = '<p class="pxs-empty">Ketik minimal 2 huruf.</p>';
      } else if (!hits.length) {
        html = '<div class="pxs-head"><h2>Pencarian lintas semua rak</h2></div><p class="pxs-empty">' +
          (res.url ? "Tautan ini tidak ditemukan di rak mana pun." : "Tidak ada hasil untuk “" + esc(trimmed) + "” di seluruh rak.") + "</p>";
      } else if (ctx.mode === "home") {
        html += section("Hasil di seluruh rak", hits.length, hits.slice(0, limit), ctx, hits.length > limit);
      } else {
        var here = hits.filter(function (it) { return inCurrent(it, ctx); });
        var others = hits.filter(function (it) { return !inCurrent(it, ctx); });
        var curName = ctx.mode === "shelf" ? INDEX.shelves[ctx.si][1] : ctx.group;
        html += section((ctx.mode === "shelf" ? "Di rak ini: " : "Di koleksi ini: ") + curName, here.length, here.slice(0, limit), ctx, false);
        if (here.length > limit) html += '<button type="button" class="pxs-more" data-pxs-more="1">Tampilkan lebih banyak</button>';
        if (others.length) {
          html += section("Di rak lain", others.length, others.slice(0, limit), ctx, others.length > limit);
        } else {
          html += '<div class="pxs-head"><h2>Di rak lain</h2></div><p class="pxs-empty">Tidak ada hasil lain di rak lain.</p>';
        }
      }
      results.innerHTML = html;
      results.hidden = false;
    }).catch(function () {
      results.innerHTML = '<p class="pxs-empty">Indeks pencarian belum bisa dimuat. Coba muat ulang halaman.</p>';
      results.hidden = false;
    });
  }

  function syncClear() {
    clearBtn.hidden = !input.value;
  }

  function build() {
    if (document.getElementById("pxs-root")) return;
    root = document.createElement("div");
    root.id = "pxs-root";
    root.className = "pxs-root";
    root.innerHTML =
      '<div class="pxs-inner">' +
      '<div class="pxs-label">🔎 Pencarian Lintas Semua Rak</div>' +
      '<div class="pxs-bar" role="search">' +
      '<svg class="pxs-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5 21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
      '<input class="pxs-input" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
      'placeholder="Cari judul, penulis, kata kunci, atau tempel tautan…" aria-label="Pencarian lintas semua rak" />' +
      '<button type="button" class="pxs-clear" aria-label="Hapus pencarian" hidden>×</button>' +
      "</div>" +
      '<div class="pxs-results" hidden></div>' +
      "</div>";
    document.body.insertBefore(root, document.body.firstChild);
    input = root.querySelector(".pxs-input");
    clearBtn = root.querySelector(".pxs-clear");
    results = root.querySelector(".pxs-results");
    input.addEventListener("input", function () { syncClear(); render(input.value); });
    input.addEventListener("search", function () { syncClear(); render(input.value); });
    input.addEventListener("focus", function () { ensureIndex().catch(function () {}); });
    clearBtn.addEventListener("click", function () {
      input.value = "";
      syncClear();
      render("");
      input.focus();
    });
    results.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-pxs-more]");
      if (b) {
        limit += 20;
        render(lastQ, true);
      }
    });
  }

  function css() {
    if (document.getElementById("pxs-style")) return;
    var st = document.createElement("style");
    st.id = "pxs-style";
    st.textContent = [
      ".pxs-root{box-sizing:border-box;width:100%;max-width:100%;padding:10px 12px 4px;background:transparent;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#1f2933;position:relative;z-index:5}",
      ".pxs-root *,.pxs-root *::before,.pxs-root *::after{box-sizing:border-box}",
      ".pxs-inner{max-width:760px;margin:0 auto;width:100%}",
      ".pxs-label{font-size:12px;font-weight:800;letter-spacing:.3px;color:#6b5b66;margin:0 2px 6px}",
      ".pxs-bar{display:flex;align-items:center;gap:8px;width:100%;min-width:0;background:#fff;border:1.5px solid #e3d3dc;border-radius:999px;padding:4px 6px 4px 14px;box-shadow:0 2px 8px rgba(80,40,60,.06)}",
      ".pxs-bar:focus-within{border-color:#b0446f;box-shadow:0 0 0 3px rgba(176,68,111,.14)}",
      ".pxs-ico{flex:0 0 auto;color:#9a7f8c}",
      ".pxs-input{flex:1 1 auto;min-width:0;width:100%;border:0;outline:0;background:transparent;font:inherit;font-size:15px;line-height:22px;color:#1f2933;padding:8px 0;-webkit-appearance:none;appearance:none}",
      ".pxs-input::-webkit-search-cancel-button,.pxs-input::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}",
      ".pxs-input::placeholder{color:#9a8f96}",
      ".pxs-clear{flex:0 0 auto;width:32px;height:32px;border-radius:50%;border:0;background:#f1e4ea;color:#6b3a50;font-size:20px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}",
      ".pxs-clear[hidden]{display:none}",
      ".pxs-results{margin-top:10px;padding:4px 0 8px}",
      ".pxs-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:12px 2px 8px}",
      ".pxs-head h2{font-size:15px;margin:0;color:#8a3459;font-weight:800;line-height:1.35;min-width:0;overflow-wrap:anywhere}",
      ".pxs-head span{font-size:12px;color:#7b6b74;white-space:nowrap}",
      ".pxs-card{background:#fff;border:1px solid #ecdfe6;border-radius:14px;padding:12px 12px 10px;margin:0 0 10px;box-shadow:0 1px 4px rgba(80,40,60,.05);min-width:0}",
      ".pxs-badges{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px}",
      ".pxs-kind,.pxs-status,.pxs-here{font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px;border:1px solid #ead7e0;background:#faf1f5;color:#8a3459}",
      ".pxs-status{background:#f3f6ef;border-color:#d6e2cc;color:#4f6e52}",
      ".pxs-here{background:#8a3459;border-color:#8a3459;color:#fff}",
      ".pxs-title{font-size:16px;line-height:1.35;margin:2px 0;color:#2a1f27;font-weight:800;overflow-wrap:anywhere}",
      ".pxs-orig{font-size:12.5px;color:#7b6b74;overflow-wrap:anywhere}",
      ".pxs-author{font-size:12.5px;color:#5f535a;margin-top:2px;overflow-wrap:anywhere}",
      ".pxs-syn{font-size:13.5px;line-height:1.55;color:#333;margin:6px 0 0;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}",
      ".pxs-where{margin-top:8px;font-size:12px;color:#7b6b74}",
      ".pxs-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}",
      ".pxs-pill{display:inline-flex;max-width:100%;font-size:12px;font-weight:700;border-radius:999px;padding:5px 10px;border:1px solid #e7c9d6;background:#fff7fa;color:#8a3459;text-decoration:none;overflow-wrap:anywhere}",
      ".pxs-pill.here{background:#fbeaf1;border-color:#d99ab4}",
      ".pxs-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}",
      ".pxs-src,.pxs-alt{display:inline-flex;align-items:center;border-radius:10px;font-size:12.5px;font-weight:800;padding:7px 10px;text-decoration:none}",
      ".pxs-src{background:#8a3459;color:#fff}",
      ".pxs-alt{background:#fff;border:1px solid #e7c9d6;color:#8a3459}",
      ".pxs-more{display:block;width:100%;margin:4px 0 8px;border-radius:12px;border:1px solid #e7c9d6;background:#fff;color:#8a3459;font:inherit;font-size:13.5px;font-weight:800;padding:10px;cursor:pointer}",
      ".pxs-empty{font-size:13.5px;color:#6b5b66;margin:4px 2px 8px}",
      "@media (prefers-color-scheme: dark){.pxs-label{color:#c9b6c0}.pxs-bar{background:#1d1a1c;border-color:#4a3a42}.pxs-input{color:#f3f4f6}.pxs-card{background:#1d1a1c;border-color:#3d3138}.pxs-title{color:#f6e7ee}.pxs-syn{color:#ddd}.pxs-pill,.pxs-alt,.pxs-more{background:#241f22}.pxs-head h2{color:#f0b7cc}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function start() {
    css();
    build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
