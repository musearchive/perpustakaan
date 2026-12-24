globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const HUB = "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html";
const BASE = "/";
const C = {
  bg: "#F7F3EA",
  paper: "#FFFDF8",
  ink: "#2A2620",
  sub: "#6B6257",
  faint: "#9A9084",
  line: "#E6DCCB",
  accent: "#2F7657",
  accentDeep: "#1E4D3A",
  gold: "#B8893A",
  chip: "#F1E9DA",
  bear: "#B4473A",
  blue: "#3B6FA0",
  purple: "#7A5AA6",
  grid: "#EDE3D1",
  chart: "#FBF6EC"
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const tone = (t) => t === "bull" ? C.accent : t === "bear" ? C.bear : t === "gold" ? C.gold : t === "blue" ? C.blue : t === "purple" ? C.purple : t === "sub" ? C.sub : t === "accentDeep" ? C.accentDeep : t === "accent" ? C.accent : C.ink;
function Dia({ d, title }) {
  const H = d.h || 196;
  const uid = "ah" + title.replace(/[^a-zA-Z0-9]/g, "").slice(0, 18);
  return /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 340 " + H, style: { width: "100%", height: "auto", display: "block", borderRadius: 12, border: "1px solid " + C.line }, role: "img", "aria-label": title, children: [
    /* @__PURE__ */ jsxDEV("defs", { children: ["bull", "bear", "gold", "blue", "ink"].map((tn) => /* @__PURE__ */ jsxDEV("marker", { id: uid + tn, markerWidth: "7", markerHeight: "7", refX: "6", refY: "3.5", orient: "auto", markerUnits: "strokeWidth", children: /* @__PURE__ */ jsxDEV("path", { d: "M0,0 L7,3.5 L0,7 z", fill: tone(tn) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 46,
      columnNumber: 13
    }, this) }, tn, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 45,
      columnNumber: 11
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 43,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("rect", { width: "340", height: H, fill: C.chart }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 50,
      columnNumber: 7
    }, this),
    [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxDEV("line", { x1: "0", y1: H / 5 * i, x2: "340", y2: H / 5 * i, stroke: C.grid, strokeWidth: "0.6" }, "h" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 51,
      columnNumber: 32
    }, this)),
    [1, 2, 3, 4, 5, 6, 7].map((i) => /* @__PURE__ */ jsxDEV("line", { x1: 340 / 8 * i, y1: "0", x2: 340 / 8 * i, y2: H, stroke: C.grid, strokeWidth: "0.6" }, "v" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 52,
      columnNumber: 41
    }, this)),
    (d.z || []).map((z, i) => /* @__PURE__ */ jsxDEV("g", { children: [
      /* @__PURE__ */ jsxDEV("rect", { x: z.r[0], y: z.r[1], width: z.r[2], height: z.r[3], fill: tone(z.c || "gold"), fillOpacity: "0.18", stroke: tone(z.c || "gold"), strokeOpacity: "0.55", strokeWidth: "0.7", rx: "2" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 55,
        columnNumber: 11
      }, this),
      z.label ? /* @__PURE__ */ jsxDEV("text", { x: z.lx ?? z.r[0] + 4, y: z.ly ?? z.r[1] + 11, fontSize: "9", fontWeight: "700", fill: tone(z.c || "gold"), fontFamily: SANS, children: z.label }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 56,
        columnNumber: 22
      }, this) : null
    ] }, "z" + i, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 54,
      columnNumber: 9
    }, this)),
    (d.vp || []).map((b, i) => /* @__PURE__ */ jsxDEV("rect", { x: b[0], y: b[1], width: b[2], height: b[3], fill: tone(b[4] || "blue"), fillOpacity: "0.45", rx: "1" }, "vp" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 59,
      columnNumber: 35
    }, this)),
    (d.l || []).map((l, i) => /* @__PURE__ */ jsxDEV("line", { x1: l.a[0], y1: l.a[1], x2: l.a[2], y2: l.a[3], stroke: tone(l.c || "sub"), strokeWidth: l.w || 1.1, strokeDasharray: l.solid ? void 0 : "4 3" }, "l" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 61,
      columnNumber: 9
    }, this)),
    d.p ? /* @__PURE__ */ jsxDEV("polyline", { points: d.p.map((q) => q.join(",")).join(" "), fill: "none", stroke: C.ink, strokeWidth: "1.9", strokeLinejoin: "round", strokeLinecap: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 63,
      columnNumber: 14
    }, this) : null,
    (d.curves || []).map((cv, i) => /* @__PURE__ */ jsxDEV("polyline", { points: cv.pts.map((q) => q.join(",")).join(" "), fill: "none", stroke: tone(cv.c || "blue"), strokeWidth: cv.w || 1.3, strokeDasharray: cv.dash ? "3 2" : void 0, strokeLinejoin: "round" }, "c" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 65,
      columnNumber: 9
    }, this)),
    (d.k || []).map((k, i) => {
      const [x, o, c, hi, lo, w] = k;
      const up = c < o;
      const cc = up ? C.accent : C.bear;
      const top = Math.min(o, c);
      const bh = Math.max(Math.abs(c - o), 1.2);
      return /* @__PURE__ */ jsxDEV("g", { children: [
        /* @__PURE__ */ jsxDEV("line", { x1: x, y1: hi, x2: x, y2: lo, stroke: cc, strokeWidth: "1.2" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 75,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("rect", { x: x - w / 2, y: top, width: w, height: bh, fill: up ? C.chart : cc, stroke: cc, strokeWidth: "1.2" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 76,
          columnNumber: 13
        }, this)
      ] }, "k" + i, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 74,
        columnNumber: 11
      }, this);
    }),
    (d.dots || []).map((p, i) => /* @__PURE__ */ jsxDEV("circle", { cx: p.x, cy: p.y, r: "3", fill: tone(p.c || "gold"), stroke: C.paper, strokeWidth: "1" }, "d" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 80,
      columnNumber: 37
    }, this)),
    (d.a || []).map((ar, i) => {
      const tn = ar.c || "bull";
      return /* @__PURE__ */ jsxDEV("line", { x1: ar.a[0], y1: ar.a[1], x2: ar.a[2], y2: ar.a[3], stroke: tone(tn), strokeWidth: "1.6", markerEnd: "url(#" + uid + (tn === "purple" || tn === "sub" ? "ink" : tn) + ")" }, "a" + i, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 83,
        columnNumber: 16
      }, this);
    }),
    (d.t || []).map((t, i) => /* @__PURE__ */ jsxDEV("text", { x: t.x, y: t.y, fontSize: t.z || 10, fontWeight: t.b === false ? 500 : 700, fill: tone(t.c || "ink"), textAnchor: t.a || "middle", fontFamily: SANS, children: t.s }, "t" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 86,
      columnNumber: 9
    }, this))
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 42,
    columnNumber: 5
  }, this);
}
function MtfFlow() {
  const steps = [
    { n: "1", tf: "Monthly / Weekly", title: "Bias Arah Besar", items: ["Struktur Elliott Wave (impuls / koreksi, Expanded Flat, ABC)", "Posisi harga terhadap 20/50/100/200 MA Weekly", "MACD Monthly/Weekly di atas atau di bawah zero line", "Zona supply/demand makro & VPVR HTF"], c: C.accentDeep },
    { n: "2", tf: "Daily", title: "Struktur & Level Kunci", items: ["Swing high/low, BOS / CHoCH Daily", "Level Fibonacci 0.5\u20130.786, Golden Pocket, ekstensi 1.618", "POC / VAH / VAL Volume Profile & Value Area", "Order Block, FVG, support/resistance yang belum diuji"], c: C.accent },
    { n: "3", tf: "4H / 1H", title: "Pola & Setup", items: ["Pola harmonik di PRZ, Gartley, AB=CD", "Wyckoff Spring/UTAD, chart pattern, H2/L2", "Divergensi RSI / MACD / CVD", "Tentukan area entry, invalidasi, dan target"], c: C.gold },
    { n: "4", tf: "15m / 5m", title: "Eksekusi & Trigger Orderflow", items: ["CHoCH / MSS LTF setelah liquidity sweep", "Candlestick trigger: pin bar, engulfing, signal bar", "Absorption / CVD divergence di footprint", "Hitung ukuran posisi dari jarak SL sebelum entry"], c: C.bear }
  ];
  return /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gap: 0 }, children: steps.map((s, i) => /* @__PURE__ */ jsxDEV("div", { children: [
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 12, background: C.paper, border: "1px solid " + C.line, borderRadius: 16, padding: 12 }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { flex: "0 0 40px", height: 40, borderRadius: 12, background: s.c, color: "#FFFDF8", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 18 }, children: s.n }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 105,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", color: C.gold }, children: s.tf }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 107,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 17, fontWeight: 700, color: C.accentDeep }, children: s.title }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 108,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("ul", { style: { margin: "6px 0 0", paddingLeft: 16, fontSize: 12.8, lineHeight: 1.5, color: C.ink }, children: s.items.map((it) => /* @__PURE__ */ jsxDEV("li", { children: it }, it, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 110,
          columnNumber: 38
        }, this)) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 109,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 106,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 104,
      columnNumber: 11
    }, this),
    i < steps.length - 1 ? /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", justifyContent: "center", padding: "2px 0" }, "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV("svg", { width: "22", height: "22", viewBox: "0 0 22 22", children: /* @__PURE__ */ jsxDEV("path", { d: "M11 2v15M5 12l6 6 6-6", fill: "none", stroke: C.gold, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 116,
      columnNumber: 63
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 116,
      columnNumber: 15
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 115,
      columnNumber: 13
    }, this) : null
  ] }, s.n, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 103,
    columnNumber: 9
  }, this)) }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 101,
    columnNumber: 5
  }, this);
}
function MtfDiagram() {
  const panels = [
    { x: 8, label: "Weekly", sub: "Bias" },
    { x: 92, label: "Daily", sub: "Level" },
    { x: 176, label: "4H", sub: "Setup" },
    { x: 260, label: "15m", sub: "Trigger" }
  ];
  return /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 340 170", style: { width: "100%", height: "auto", display: "block", borderRadius: 12, border: "1px solid " + C.line }, role: "img", "aria-label": "Diagram top-down multi-timeframe", children: [
    /* @__PURE__ */ jsxDEV("rect", { width: "340", height: "170", fill: C.chart }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 134,
      columnNumber: 7
    }, this),
    panels.map((p, i) => /* @__PURE__ */ jsxDEV("g", { children: [
      /* @__PURE__ */ jsxDEV("rect", { x: p.x, y: "22", width: "72", height: "104", rx: "8", fill: C.paper, stroke: C.line }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 137,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("text", { x: p.x + 36, y: "15", fontSize: "10.5", fontWeight: "700", fill: C.accentDeep, textAnchor: "middle", fontFamily: SANS, children: p.label }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 138,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("text", { x: p.x + 36, y: "140", fontSize: "9.5", fill: C.sub, textAnchor: "middle", fontFamily: SANS, children: p.sub }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 139,
        columnNumber: 11
      }, this),
      i < 3 ? /* @__PURE__ */ jsxDEV("path", { d: "M" + (p.x + 74) + " 74 l8 0 m-3 -3 l3 3 l-3 3", stroke: C.gold, strokeWidth: "1.6", fill: "none", strokeLinecap: "round" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 140,
        columnNumber: 20
      }, this) : null
    ] }, p.label, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 136,
      columnNumber: 9
    }, this)),
    /* @__PURE__ */ jsxDEV("polyline", { points: "14,40 30,70 40,56 56,96 66,84 74,104", fill: "none", stroke: C.ink, strokeWidth: "1.7", strokeLinejoin: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 144,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("rect", { x: "12", y: "98", width: "64", height: "12", fill: C.accent, fillOpacity: "0.18", stroke: C.accent, strokeOpacity: "0.5" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 145,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "22", y: "50", fontSize: "8.5", fontWeight: "700", fill: C.sub, fontFamily: SANS, children: "A" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 146,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "41", y: "52", fontSize: "8.5", fontWeight: "700", fill: C.sub, fontFamily: SANS, children: "B" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 147,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "70", y: "114", fontSize: "8.5", fontWeight: "700", fill: C.accent, fontFamily: SANS, children: "C?" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 148,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("line", { x1: "96", y1: "58", x2: "160", y2: "58", stroke: C.gold, strokeWidth: "1", strokeDasharray: "3 2" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 150,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("line", { x1: "96", y1: "96", x2: "160", y2: "96", stroke: C.gold, strokeWidth: "1", strokeDasharray: "3 2" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 151,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "158", y: "55", fontSize: "8", fill: C.gold, textAnchor: "end", fontFamily: SANS, children: "0.5" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 152,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "158", y: "93", fontSize: "8", fill: C.gold, textAnchor: "end", fontFamily: SANS, children: "0.786" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 153,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("rect", { x: "96", y: "100", width: "64", height: "10", fill: C.blue, fillOpacity: "0.18" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 154,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("polyline", { points: "98,36 112,62 122,50 136,84 146,76 158,104", fill: "none", stroke: C.ink, strokeWidth: "1.7", strokeLinejoin: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 155,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("polyline", { points: "182,50 196,40 206,78 218,60 232,100 240,92 244,84", fill: "none", stroke: C.ink, strokeWidth: "1.7", strokeLinejoin: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 157,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("rect", { x: "180", y: "96", width: "64", height: "10", fill: C.gold, fillOpacity: "0.2", stroke: C.gold, strokeOpacity: "0.5" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 158,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "233", y: "112", fontSize: "8", fill: C.gold, fontFamily: SANS, children: "D / PRZ" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 159,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "196", y: "36", fontSize: "8", fontWeight: "700", fill: C.sub, fontFamily: SANS, children: "X" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 160,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "204", y: "88", fontSize: "8", fontWeight: "700", fill: C.sub, fontFamily: SANS, children: "A" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 161,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("polyline", { points: "266,48 278,70 286,60 296,86 302,78 308,108 314,96 326,60", fill: "none", stroke: C.ink, strokeWidth: "1.7", strokeLinejoin: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 163,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("line", { x1: "286", y1: "86", x2: "326", y2: "86", stroke: C.bear, strokeWidth: "1", strokeDasharray: "3 2" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 164,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "326", y: "82", fontSize: "8", fill: C.bear, textAnchor: "end", fontFamily: SANS, children: "CHoCH" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 165,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("circle", { cx: "308", cy: "108", r: "3", fill: C.bear }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 166,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "308", y: "122", fontSize: "8", fill: C.bear, textAnchor: "middle", fontFamily: SANS, children: "sweep" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 167,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("text", { x: "170", y: "160", fontSize: "9.5", fill: C.sub, textAnchor: "middle", fontFamily: SANS, children: "Dari kiri ke kanan: arah besar \u2192 level \u2192 pola \u2192 pemicu entry" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 168,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 133,
    columnNumber: 5
  }, this);
}
const cat = (id) => BASE + id;
const RECIPES = [
  {
    id: "r1",
    n: 1,
    title: "Konfluensi Makro ala 7th Key / @JTheretohelp1",
    styles: ["Swing/Makro"],
    idea: "Pendekatan swing/posisi berbasis timeframe besar: arah ditentukan dari struktur Elliott Wave Weekly/Monthly, area beli/jual disaring dengan Fibonacci dan rasio harmonik, lalu dikonfirmasi moving average, MACD/Stoch RSI, dan distribusi volume (VPVR).",
    layers: [
      "Struktur Elliott Wave Weekly/Monthly: koreksi Expanded Flat atau ABC 5-3-5 yang mendekati selesai, atau gelombang 5 yang irregular/melemah.",
      "Pola harmonik Gartley atau AB=CD (AB \u2248 CD, atau BC sebagai proyeksi) yang titik D-nya jatuh di area yang sama.",
      "Fibonacci: zona retracement 0.5\u20130.786 untuk area masuk, lalu proyeksi A\u2192B\u2192C dan ekstensi 1.618 untuk target.",
      "Moving average Weekly 20/50/100/200 dan Bollinger Bands Basis Line sebagai support/resistance dinamis.",
      "Monthly/Weekly MACD cross atau center-line cross + Stoch RSI cross, ditambah suplai/permintaan dari Volume Profile (VPVR) di sisi kanan chart."
    ],
    entry: "Tunggu harga masuk zona 0.5\u20130.786 / titik D harmonik yang berimpit dengan MA Weekly atau tepi VPVR, lalu entry setelah candle Weekly/Daily close berbalik (mis. bullish engulfing atau hammer bervolume) atau setelah MACD/Stoch RSI cross searah.",
    sl: "Di bawah titik invalidasi struktur: di bawah titik D/C koreksi, atau di bawah level Fibonacci 0.786\u20130.886 / MA 200 Weekly yang menjadi penopang terakhir. Jika level itu ditembus close Weekly, hitungan batal.",
    tp: "TP1 di titik awal gelombang B atau level 0.5 retracement dari penurunan; TP2 di puncak sebelumnya / ekstensi 1.618; TP3 mengikuti proyeksi gelombang impuls berikutnya. Ambil sebagian di tiap target.",
    market: "Aset dengan tren besar yang jelas dan likuid (indeks, saham besar, BTC) pada koreksi mingguan/bulanan; cocok untuk swing beberapa minggu hingga bulan.",
    skip: "Hitungan Elliott masih ambigu atau B sudah melewati 200% A (flat tidak sah); MACD Weekly masih menurun tajam tanpa tanda divergensi; harga berada di tengah zona supply VPVR besar; atau tidak ada minimal 3 lapisan yang berimpit.",
    links: [
      { label: "Elliott Wave", href: "./69a8c139-77ca-4240-9477-f56db117081f.html" },
      { label: "Harmonic", href: "./231724ca-9b31-4b50-8595-3227b7b95591.html" },
      { label: "Fibonacci", href: "./2821c570-22a4-447d-8315-856ea13c82cf.html" },
      { label: "Indikator", href: "./2f142284-0e59-406a-aa86-68005f9043e2.html" }
    ],
    d: {
      p: [[10, 30], [40, 70], [62, 52], [88, 118], [120, 84], [140, 96], [160, 138], [176, 126], [196, 100], [214, 110], [236, 72], [258, 84], [284, 48], [306, 58], [330, 30]],
      z: [{ r: [130, 126, 70, 18], c: "gold", label: "Fib 0.5\u20130.786", lx: 134, ly: 156 }, { r: [236, 36, 100, 12], c: "bear", label: "VPVR Supply", lx: 234, ly: 32 }],
      curves: [{ pts: [[10, 62], [60, 70], [110, 90], [160, 112], [210, 112], [260, 100], [330, 78]], c: "blue" }, { pts: [[10, 84], [70, 90], [130, 104], [190, 116], [250, 118], [330, 104]], c: "purple", dash: true }],
      l: [{ a: [160, 138, 330, 138], c: "bear" }, { a: [88, 118, 236, 72], c: "gold" }],
      vp: [[316, 38, 18, 5], [308, 45, 26, 5], [312, 52, 22, 5], [322, 59, 12, 5], [318, 100, 16, 5], [310, 107, 24, 5], [304, 114, 30, 5], [312, 121, 22, 5]],
      t: [{ x: 40, y: 66, s: "A", c: "sub" }, { x: 62, y: 46, s: "B", c: "sub" }, { x: 124, y: 140, s: "C / D", c: "accentDeep", z: 9, a: "end" }, { x: 300, y: 22, s: "TP", c: "accent" }, { x: 118, y: 84, s: "AB=CD", c: "gold", z: 8.5 }, { x: 60, y: 184, s: "MA 50/200 W", c: "blue", z: 8.5 }, { x: 250, y: 174, s: "SL di bawah invalidasi", c: "bear", z: 8.5 }],
      h: 192
    }
  },
  {
    id: "r2",
    n: 2,
    title: "SMC/ICT + Orderflow Sniper",
    styles: ["Intraday/Sniper"],
    idea: "Entry presisi di timeframe kecil setelah likuiditas diambil: harga masuk Order Block / FVG timeframe besar, menyapu stop (liquidity sweep / SFP), lalu struktur kecil berbalik (CHoCH/MSS) dengan bukti absorpsi dari footprint dan CVD.",
    layers: [
      "Bias HTF searah: Daily/4H bullish (higher high & higher low) atau bearish.",
      "Harga masuk HTF Order Block atau FVG di area diskon (di bawah 50% dealing range untuk long; OTE 0.62\u20130.79).",
      "Liquidity Sweep: harga menembus swing low/equal lows lalu cepat kembali (SFP / stop hunt).",
      "LTF (5m/1m) CHoCH / MSS: struktur kecil break ke arah berlawanan, sering meninggalkan FVG baru.",
      "Footprint Absorption di titik sweep + CVD Divergence (harga membuat low baru, CVD tidak)."
    ],
    entry: "Limit atau market di FVG/OB LTF yang terbentuk setelah CHoCH, idealnya saat retest pertama. Entry hanya setelah candle LTF close menembus swing high terakhir (untuk long).",
    sl: "Beberapa tick di bawah wick sweep (low terendah setelah likuiditas diambil). Jika harga close kembali di bawah low sweep, setup batal.",
    tp: "TP1 di likuiditas internal terdekat (swing high LTF) atau sisi berlawanan FVG; TP2 di buy-side liquidity HTF / equal highs; sisakan runner sampai zona supply HTF.",
    market: "Sesi dengan likuiditas tinggi (London/New York untuk forex & indeks, jam aktif kripto), setelah atau saat pembukaan sesi ketika stop sering disapu.",
    skip: "Sweep terjadi di tengah range tanpa HTF OB/FVG; tidak ada CHoCH LTF; CVD justru mengonfirmasi penurunan; berita besar berdampak tinggi dalam beberapa menit; atau spread/likuiditas tipis.",
    links: [
      { label: "Wyckoff / SMC / ICT", href: "./57e07e93-7899-41ab-8e2c-1edd9dcc6118.html" },
      { label: "Orderflow & Kripto", href: "./c347b9b5-b3c1-4486-aa66-6aecd6150cd3.html" }
    ],
    d: {
      p: [[10, 40], [40, 70], [60, 56], [84, 96], [104, 80], [124, 104], [146, 92], [160, 138], [172, 112], [184, 90], [196, 100], [214, 72], [240, 82], [262, 52], [290, 62], [312, 36], [330, 28]],
      z: [{ r: [120, 116, 110, 24], c: "bull", label: "HTF Order Block / FVG", lx: 124, ly: 152 }, { r: [184, 92, 40, 10], c: "gold", label: "FVG LTF", lx: 228, ly: 100 }],
      l: [{ a: [84, 96, 170, 96], c: "bear" }, { a: [124, 104, 214, 104], c: "sub" }, { a: [150, 148, 190, 148], c: "bear" }, { a: [214, 72, 312, 72], c: "accent" }],
      curves: [{ pts: [[120, 172], [140, 170], [150, 176], [160, 168], [172, 180], [184, 172], [200, 166], [230, 160]], c: "blue", w: 1.2 }],
      dots: [{ x: 160, y: 138, c: "bear" }],
      a: [{ a: [200, 92, 214, 78], c: "bull" }],
      t: [{ x: 128, y: 92, s: "Equal lows", c: "bear", z: 8.5 }, { x: 160, y: 132, s: "Sweep", c: "bear", z: 8.5 }, { x: 196, y: 86, s: "CHoCH", c: "accent", z: 8.5 }, { x: 262, y: 68, s: "TP: buy-side liquidity", c: "accent", z: 8.5, a: "middle" }, { x: 176, y: 190, s: "CVD divergence", c: "blue", z: 8.5 }],
      h: 196
    }
  },
  {
    id: "r3",
    n: 3,
    title: "Wyckoff Spring/UTAD + Volume Profile",
    styles: ["Mean Reversion", "Swing/Makro"],
    idea: "Menggabungkan fase C Wyckoff dengan level lelang Volume Profile/TPO: Spring di bawah VAL (atau UTAD di atas VAH) yang ditolak dengan ekor panjang, lalu harga kembali ke dalam Value Area dan merebut POC.",
    layers: [
      "Trading range Wyckoff yang jelas (akumulasi atau distribusi) setelah tren sebelumnya.",
      "Spring (Phase C) menembus support range dan berada di bawah VAL; untuk short, UTAD menembus resistance dan berada di atas VAH.",
      "Buying Tail / Selling Tail (TPO Excess): ekor single prints di ujung ekstrem menandakan lelang ditolak.",
      "Harga reclaim kembali ke dalam Value Area (close di atas VAL untuk long) dengan volume yang mengecil saat uji ulang (Secondary Test).",
      "Reclaim POC sebagai konfirmasi kontrol pembeli (atau penjual untuk UTAD)."
    ],
    entry: "Entry agresif di Secondary Test setelah Spring dengan volume rendah; entry konservatif setelah harga close kembali di atas VAL dan merebut POC.",
    sl: "Di bawah low Spring (atau di atas high UTAD). Jika harga kembali close di bawah low Spring, akumulasi gagal.",
    tp: "TP1 di POC bila entry dari VAL; TP2 di VAH (atau VAL untuk short); TP3 di resistance range / Creek, lalu proyeksi penyebab-akibat Wyckoff (lebar range diproyeksikan dari titik breakout).",
    market: "Pasar ranging setelah tren panjang, atau fase akumulasi/distribusi di aset likuid dengan data volume yang andal.",
    skip: "Range tidak jelas atau terlalu sempit; breakdown di bawah Spring dengan volume besar dan close lemah (bukan Spring, tapi breakdown nyata); tidak ada excess/penolakan; atau harga gagal reclaim VAL.",
    links: [
      { label: "Wyckoff / SMC / ICT", href: "./57e07e93-7899-41ab-8e2c-1edd9dcc6118.html" },
      { label: "Price Action & Volume", href: "./06cc675e-d204-463f-951c-2251206d0ca4.html" },
      { label: "Market Profile", href: "./2a155610-375d-4195-8338-5fee1dbc825a.html" }
    ],
    d: {
      p: [[10, 36], [30, 70], [46, 50], [62, 92], [78, 62], [94, 96], [110, 66], [126, 94], [140, 70], [154, 122], [166, 100], [180, 110], [196, 86], [212, 76], [228, 62], [246, 70], [262, 46], [280, 54], [300, 34], [330, 26]],
      z: [{ r: [40, 56, 190, 10], c: "bear", label: "VAH / Resistance range", lx: 44, ly: 52 }, { r: [40, 94, 190, 10], c: "bull", label: "VAL / Support range", lx: 44, ly: 116 }],
      l: [{ a: [40, 80, 300, 80], c: "blue", solid: true, w: 1 }, { a: [140, 128, 190, 128], c: "bear" }],
      vp: [[314, 56, 12, 5], [306, 63, 20, 5], [300, 70, 26, 5], [296, 77, 30, 5], [300, 84, 26, 5], [306, 91, 20, 5], [314, 98, 12, 5]],
      dots: [{ x: 154, y: 122, c: "bear" }, { x: 180, y: 110, c: "gold" }],
      a: [{ a: [214, 84, 226, 66], c: "bull" }],
      t: [{ x: 154, y: 140, s: "Spring", c: "bear", z: 8.5 }, { x: 184, y: 122, s: "ST", c: "gold", z: 8.5 }, { x: 226, y: 90, s: "Reclaim POC", c: "accent", z: 8.5, a: "start" }, { x: 292, y: 78, s: "POC", c: "blue", z: 8.5, a: "end" }]
    }
  },
  {
    id: "r4",
    n: 4,
    title: "Harmonic PRZ + RSI/MACD Divergence + Candlestick Trigger",
    styles: ["Swing/Makro", "Mean Reversion"],
    idea: "Pola harmonik memberi zona pembalikan potensial (PRZ) yang presisi; divergensi oscillator menunjukkan momentum melemah; candlestick memberi pemicu masuk. Tiga lapisan ini mengurangi risiko masuk terlalu dini di PRZ.",
    layers: [
      "Pola harmonik valid (Gartley D = 0.786 XA, Bat D = 0.886 XA, Crab D = 1.618 XA) dengan rasio B dan C sesuai aturan.",
      "PRZ berimpit dengan Golden Pocket (0.618\u20130.65) dari swing yang lebih besar atau level support/resistance.",
      "Regular Divergence RSI atau MACD antara titik awal XA dan titik D (harga lower low, oscillator higher low untuk bullish).",
      "Candlestick trigger di PRZ: pin bar / hammer, bullish engulfing, atau morning star.",
      "Opsional: volume meningkat pada candle trigger dan struktur LTF mulai berbalik."
    ],
    entry: "Jangan entry hanya karena harga menyentuh PRZ. Tunggu candle trigger close di dalam/di atas PRZ, atau entry saat break high candle trigger.",
    sl: "Di luar PRZ, biasanya sedikit di bawah level 1.13 XA (atau di bawah X untuk Gartley/Bat). Jika harga close menembus batas PRZ, pola gagal.",
    tp: "TP1 di 0.382 AD; TP2 di 0.618 AD; TP3 di titik A. Geser SL ke breakeven setelah TP1.",
    market: "Pasar yang bergerak dalam swing jelas (4H/Daily), koreksi setelah impuls, dan volatilitas sedang.",
    skip: "Rasio pola melenceng jauh dari aturan; PRZ berada di tengah tren kuat tanpa divergensi; tidak ada candle pembalikan; atau ada level struktur besar yang baru saja ditembus searah tren.",
    links: [
      { label: "Harmonic", href: "./231724ca-9b31-4b50-8595-3227b7b95591.html" },
      { label: "Candlestick", href: "./e92a511b-bf65-426e-a144-91cb9cc3d477.html" },
      { label: "Divergensi", href: "./06cc675e-d204-463f-951c-2251206d0ca4.html" }
    ],
    d: {
      p: [[12, 120], [60, 36], [110, 88], [160, 52], [214, 124]],
      k: [[214, 124, 110, 104, 136, 7], [226, 110, 100, 96, 114, 7], [240, 100, 80, 76, 104, 7]],
      z: [{ r: [190, 112, 70, 20], c: "gold", label: "PRZ 0.786 XA", lx: 194, ly: 144 }],
      l: [{ a: [60, 36, 214, 36], c: "sub" }, { a: [160, 52, 300, 52], c: "accent" }, { a: [60, 36, 214, 124], c: "gold" }],
      curves: [{ pts: [[150, 160], [180, 172], [200, 164], [214, 166], [240, 156], [270, 150]], c: "blue", w: 1.2 }, { pts: [[160, 52], [214, 124]], c: "blue", dash: true }],
      a: [{ a: [246, 80, 262, 56], c: "bull" }, { a: [270, 66, 296, 50], c: "bull" }],
      t: [{ x: 12, y: 132, s: "X", c: "sub" }, { x: 60, y: 30, s: "A", c: "sub" }, { x: 110, y: 100, s: "B", c: "sub" }, { x: 160, y: 46, s: "C", c: "sub" }, { x: 214, y: 150, s: "", c: "sub" }, { x: 300, y: 48, s: "TP2 0.618", c: "accent", z: 8.5, a: "end" }, { x: 300, y: 32, s: "TP3 (A)", c: "sub", z: 8.5, a: "end" }, { x: 226, y: 140, s: "Engulfing", c: "accent", z: 8.5, a: "start" }, { x: 214, y: 188, s: "RSI higher low (divergensi)", c: "blue", z: 8.5 }],
      h: 194
    }
  },
  {
    id: "r5",
    n: 5,
    title: "Breakout Momentum Saham & Kripto (Minervini VCP + Volume + Donchian/EMA)",
    styles: ["Breakout"],
    idea: "Saham atau koin pemimpin yang sedang dalam tren naik membentuk basis yang makin menyempit (VCP, Cup & Handle, High & Tight Flag) dan volatilitas tertekan (squeeze). Breakout dengan volume besar menandakan permintaan institusi.",
    layers: [
      "Tren utama naik: harga di atas MA 50 dan MA 200, MA 50 di atas MA 200 (tahap 2 menurut Minervini).",
      "Basis VCP dengan kontraksi makin kecil (mis. 25% \u2192 12% \u2192 6%) atau Cup & Handle / High & Tight Flag.",
      "Bollinger Bands / Keltner Squeeze: bandwidth menyempit sebelum breakout.",
      "Breakout melewati pivot/resistance basis atau Donchian 20-hari high dengan volume > 150% rata-rata.",
      "Setelah breakout, harga bertahan di atas pivot dan mengikuti EMA 8/21 sebagai trailing."
    ],
    entry: "Beli saat breakout pivot dengan volume besar, atau saat pullback pertama ke pivot/EMA 8\u201321 yang bertahan (retest).",
    sl: "Di bawah low kontraksi terakhir VCP atau di bawah pivot yang ditembus; umumnya risiko dibatasi sekitar 5\u20138% untuk saham swing (sesuaikan dengan ukuran posisi).",
    tp: "Target bertahap +20\u201325% untuk saham momentum, atau proyeksi tinggi basis/cup; sisanya ditahan selama harga close di atas EMA 21.",
    market: "Pasar bullish atau fase awal tren baru, saham/koin dengan kekuatan relatif tinggi dan katalis fundamental/berita.",
    skip: "Breakout dengan volume rendah; pasar umum sedang turun; basis terlalu longgar atau banyak ayunan dalam; harga sudah jauh (>5%) di atas pivot (mengejar harga); atau breakout langsung gagal dan close kembali ke dalam basis.",
    links: [
      { label: "Price Action & Volume (VCP)", href: "./06cc675e-d204-463f-951c-2251206d0ca4.html" },
      { label: "Indikator (Squeeze, Donchian)", href: "./2f142284-0e59-406a-aa86-68005f9043e2.html" },
      { label: "Chart Pattern", href: "./c8f01d0c-4125-484f-ad6a-c335897b4144.html" }
    ],
    d: {
      p: [[10, 150], [34, 110], [52, 124], [74, 70], [100, 40], [116, 84], [132, 52], [146, 74], [160, 56], [172, 68], [184, 58], [194, 64], [206, 46], [222, 36], [236, 50], [250, 40], [270, 26], [290, 34], [310, 18], [330, 22]],
      z: [{ r: [100, 40, 110, 6], c: "bear" }],
      curves: [{ pts: [[100, 36], [140, 44], [180, 54], [206, 52], [240, 46], [280, 36], [330, 26]], c: "blue", dash: true }, { pts: [[100, 86], [140, 80], [180, 70], [206, 66], [240, 60], [280, 50], [330, 38]], c: "blue", dash: true }, { pts: [[10, 160], [80, 140], [150, 110], [220, 84], [330, 56]], c: "gold" }],
      l: [{ a: [100, 40, 210, 40], c: "bear", solid: true }],
      vp: [[104, 160, 8, 20], [118, 156, 8, 24], [132, 162, 8, 18], [146, 166, 8, 14], [160, 168, 8, 12], [174, 170, 8, 10], [188, 172, 8, 8], [206, 140, 8, 40, "bull"], [222, 150, 8, 30], [250, 160, 8, 20]],
      a: [{ a: [200, 60, 214, 40], c: "bull" }],
      t: [{ x: 150, y: 34, s: "Pivot VCP", c: "bear", z: 8.5 }, { x: 118, y: 92, s: "25%", c: "sub", z: 8 }, { x: 160, y: 82, s: "12%", c: "sub", z: 8 }, { x: 188, y: 76, s: "6%", c: "sub", z: 8 }, { x: 214, y: 136, s: "Vol >150%", c: "accent", z: 8.5, a: "start" }, { x: 300, y: 64, s: "EMA 21", c: "gold", z: 8.5 }],
      h: 188
    }
  },
  {
    id: "r6",
    n: 6,
    title: "Al Brooks Trend Continuation (H2/L2 + VWAP + EMA 20)",
    styles: ["Intraday/Sniper"],
    idea: "Dalam tren intraday yang kuat (spike lalu channel), koreksi biasanya berbentuk dua kaki (two-legged pullback). Setup High 2 (H2) pada tren naik atau Low 2 (L2) pada tren turun di dekat EMA 20 / VWAP memberi entry searah tren dengan risiko kecil.",
    layers: [
      "Tren kuat diawali Spike (beberapa candle tren besar berturut-turut), lalu berlanjut sebagai Channel.",
      "Koreksi dua kaki yang dangkal menuju EMA 20 dan/atau VWAP.",
      "H2: high candle kedua yang menembus high candle sebelumnya setelah kaki kedua (L2 kebalikannya untuk short).",
      "Signal bar berkualitas: close di dekat high (untuk long), ekor bawah, badan searah tren.",
      "Konteks: tidak ada trading range lebar atau barbwire di sekitar EMA; harga di sisi tren VWAP."
    ],
    entry: "Buy stop 1 tick di atas high signal bar H2 (sell stop di bawah low signal bar L2).",
    sl: "Di bawah low pullback / kaki kedua (atau 1 ATR kecil di bawah signal bar). Jika harga menembus EMA 20 dengan candle tren berlawanan yang kuat dan follow-through, tren mungkin berubah.",
    tp: "TP1 di swing high sebelumnya (uji ulang puncak tren); TP2 pada measured move setinggi spike atau channel; trailing mengikuti higher low baru.",
    market: "Hari tren (Trend Day) di indeks, futures, atau kripto; jam awal sesi ketika spike terbentuk.",
    skip: "Pasar sideways dengan candle saling tumpang tindih (barbwire/tight trading range); pullback sudah tiga kaki atau lebih dalam dan menembus EMA dengan kuat; signal bar doji; atau mendekati level HTF besar yang berlawanan.",
    links: [
      { label: "Market Profile & Al Brooks", href: "./2a155610-375d-4195-8338-5fee1dbc825a.html" },
      { label: "VWAP", href: "./06cc675e-d204-463f-951c-2251206d0ca4.html" }
    ],
    d: {
      k: [
        [16, 160, 146, 142, 164, 7],
        [30, 146, 128, 124, 150, 7],
        [44, 128, 108, 104, 132, 7],
        [58, 108, 86, 82, 112, 7],
        [72, 86, 64, 60, 90, 7],
        [90, 66, 78, 60, 84, 7],
        [104, 78, 90, 74, 96, 7],
        [118, 90, 82, 78, 94, 7],
        [134, 82, 96, 78, 102, 7],
        [148, 96, 106, 92, 112, 7],
        [162, 106, 98, 94, 110, 7],
        [178, 98, 80, 76, 102, 7],
        [194, 80, 62, 58, 84, 7],
        [210, 62, 50, 46, 66, 7],
        [228, 52, 66, 48, 72, 7],
        [242, 66, 76, 62, 82, 7],
        [258, 76, 60, 56, 80, 7],
        [274, 60, 44, 40, 64, 7],
        [290, 44, 34, 30, 48, 7],
        [310, 34, 26, 22, 38, 7]
      ],
      curves: [{ pts: [[16, 164], [60, 140], [110, 112], [160, 100], [210, 82], [260, 66], [320, 48]], c: "gold" }, { pts: [[16, 168], [70, 150], [120, 126], [170, 112], [220, 96], [270, 80], [320, 62]], c: "blue", dash: true }],
      l: [{ a: [104, 90, 162, 106], c: "sub" }, { a: [148, 112, 200, 112], c: "accent" }],
      dots: [{ x: 118, y: 82, c: "gold" }, { x: 162, y: 98, c: "accent" }],
      a: [{ a: [176, 96, 190, 70], c: "bull" }],
      t: [{ x: 44, y: 172, s: "Spike", c: "accentDeep", z: 8.5 }, { x: 118, y: 74, s: "H1", c: "gold", z: 8.5 }, { x: 162, y: 124, s: "H2", c: "accent", z: 8.5 }, { x: 240, y: 120, s: "EMA 20", c: "gold", z: 8.5 }, { x: 290, y: 92, s: "VWAP", c: "blue", z: 8.5 }, { x: 250, y: 40, s: "Channel", c: "sub", z: 8.5 }],
      h: 184
    }
  },
  {
    id: "r7",
    n: 7,
    title: "Crypto Derivatives Flush Reversal",
    styles: ["Intraday/Sniper", "Mean Reversion"],
    idea: "Di pasar perpetual kripto, posisi leverage yang terlalu padat bisa memicu cascade likuidasi. Saat funding ekstrem, harga menyapu klaster likuidasi di support/demand HTF, lalu open interest turun tajam (reset) dan CVD menunjukkan absorpsi \u2014 tanda penjual paksa sudah habis.",
    layers: [
      "Funding Rate ekstrem positif (long terlalu padat \u2192 risiko long flush) atau ekstrem negatif (short terlalu padat \u2192 risiko short squeeze).",
      "Liquidation Heatmap menunjukkan klaster likuidasi besar tepat di bawah support / zona demand HTF (atau di atas resistance untuk short squeeze).",
      "Liquidation Cascade: penurunan tajam bervolume besar yang menyapu klaster tersebut dan wick ke zona HTF.",
      "Open Interest turun tajam (OI Reset) menandakan posisi leverage tertutup paksa.",
      "CVD Absorption / CVD Divergence: tekanan jual agresif besar tetapi harga tidak lagi turun."
    ],
    entry: "Setelah wick cascade, tunggu harga reclaim level yang ditembus (close kembali di atas support) atau CHoCH LTF; entry saat retest area reclaim.",
    sl: "Di bawah ujung wick cascade (low ekstrem). Jika harga close di bawah low cascade, flush belum selesai.",
    tp: "TP1 di area harga sebelum cascade dimulai / POC lokal; TP2 di klaster likuidasi sisi berlawanan; TP3 di resistance HTF.",
    market: "Kripto dengan pasar derivatif aktif saat leverage tinggi, setelah reli panjang (long crowded) atau penurunan panjang (short crowded).",
    skip: "Funding normal; tidak ada support HTF di bawah; OI tetap naik saat harga turun (posisi baru masih dibuka searah cascade); berita fundamental besar yang mengubah valuasi; atau harga langsung breakdown tanpa reclaim.",
    links: [
      { label: "Orderflow & Derivatif Kripto", href: "./c347b9b5-b3c1-4486-aa66-6aecd6150cd3.html" },
      { label: "SMC / ICT", href: "./57e07e93-7899-41ab-8e2c-1edd9dcc6118.html" }
    ],
    d: {
      p: [[10, 60], [36, 48], [60, 66], [84, 54], [110, 72], [132, 64], [150, 90], [164, 80], [178, 112], [190, 104], [200, 146], [212, 118], [226, 100], [240, 110], [256, 84], [276, 70], [296, 78], [316, 56], [330, 50]],
      z: [{ r: [150, 122, 120, 16], c: "bull", label: "HTF Demand", lx: 154, ly: 133 }, { r: [270, 60, 64, 10], c: "bear" }],
      vp: [[320, 124, 6, 4, "bear"], [316, 130, 10, 4, "bear"], [310, 136, 16, 4, "bear"], [314, 142, 12, 4, "bear"]],
      curves: [{ pts: [[110, 170], [140, 168], [170, 176], [190, 172], [200, 186], [212, 176], [230, 168], [260, 162]], c: "blue", w: 1.2 }],
      l: [{ a: [150, 90, 250, 90], c: "accent" }],
      dots: [{ x: 200, y: 146, c: "bear" }],
      a: [{ a: [230, 104, 246, 86], c: "bull" }],
      t: [{ x: 70, y: 38, s: "Funding ekstrem +", c: "bear", z: 8.5 }, { x: 206, y: 160, s: "Cascade sweep", c: "bear", z: 8, a: "start" }, { x: 306, y: 124, s: "Liq. cluster", c: "bear", z: 8, a: "end" }, { x: 252, y: 86, s: "Reclaim", c: "accent", z: 8.5, a: "start" }, { x: 302, y: 56, s: "TP", c: "accent", z: 8.5 }, { x: 160, y: 190, s: "CVD absorpsi", c: "blue", z: 8.5 }],
      h: 196
    }
  },
  {
    id: "r8",
    n: 8,
    title: "Ichimoku + Market Profile Mean Reversion",
    styles: ["Mean Reversion", "Intraday/Sniper"],
    idea: "Ketika harga membuka atau bergerak di luar Value Area hari sebelumnya tetapi gagal diterima (failed auction), aturan 80% Market Profile memperkirakan harga berpeluang besar kembali menyeberangi Value Area menuju sisi seberangnya. Kumo/Kijun datar Ichimoku menjadi magnet tambahan.",
    layers: [
      "Harga berada di luar Value Area hari sebelumnya (di atas VAH atau di bawah VAL).",
      "Failed Auction: harga tidak mampu bertahan di luar VA dan kembali masuk (dua periode TPO 30 menit berturut-turut kembali di dalam VA untuk aturan 80%).",
      "Ichimoku: Kumo datar atau Kijun-sen datar di dalam/di sisi seberang VA bertindak sebagai magnet harga.",
      "Tidak ada tren kuat: harga di dalam atau dekat Kumo, Tenkan/Kijun datar, Chikou tanpa arah jelas.",
      "Konfirmasi tambahan: candle penolakan di luar VA, atau poor high/low di ekstrem."
    ],
    entry: "Setelah harga close/diterima kembali di dalam Value Area (aturan 80% terpenuhi), entry searah menuju sisi lain VA.",
    sl: "Di luar ekstrem failed auction (di atas high di luar VAH untuk short, di bawah low di luar VAL untuk long).",
    tp: "TP1 di POC; TP2 di sisi seberang Value Area (VAL bila masuk dari atas, VAH bila masuk dari bawah); TP3 di Kijun/Kumo datar bila berada lebih jauh.",
    market: "Hari seimbang / rotational (Normal Day, Non-Trend Day) dengan Value Area jelas dan volatilitas moderat.",
    skip: "Hari tren (Trend Day, Open Drive) di mana harga diterima di luar VA dengan follow-through; Kumo miring kuat searah breakout; berita besar; atau Value Area sangat sempit.",
    links: [
      { label: "Market Profile & Al Brooks", href: "./2a155610-375d-4195-8338-5fee1dbc825a.html" },
      { label: "Ichimoku", href: "./2821c570-22a4-447d-8315-856ea13c82cf.html" },
      { label: "Aturan 80%", href: "./06cc675e-d204-463f-951c-2251206d0ca4.html" }
    ],
    d: {
      p: [[10, 96], [30, 80], [50, 104], [70, 86], [90, 100], [110, 70], [128, 44], [144, 30], [158, 42], [170, 62], [184, 78], [200, 92], [218, 86], [236, 104], [254, 118], [272, 132], [290, 124], [310, 140], [330, 134]],
      z: [{ r: [10, 66, 250, 10], c: "bear", label: "VAH", lx: 14, ly: 62 }, { r: [10, 126, 250, 10], c: "bull", label: "VAL", lx: 14, ly: 148 }, { r: [262, 92, 72, 30], c: "purple", label: "Kumo datar", lx: 266, ly: 116 }],
      l: [{ a: [10, 100, 330, 100], c: "blue", solid: true, w: 1 }, { a: [150, 80, 250, 80], c: "gold" }],
      dots: [{ x: 144, y: 30, c: "bear" }],
      a: [{ a: [206, 94, 236, 118], c: "bear" }],
      t: [{ x: 146, y: 22, s: "Failed auction", c: "bear", z: 8.5 }, { x: 252, y: 76, s: "Kembali masuk VA", c: "gold", z: 8, a: "end" }, { x: 326, y: 96, s: "POC", c: "blue", z: 8.5, a: "end" }, { x: 300, y: 152, s: "Target VAL", c: "accent", z: 8.5 }]
    }
  }
];
const STYLES = ["Semua", "Swing/Makro", "Intraday/Sniper", "Breakout", "Mean Reversion"];
const pill = (bg, fg) => ({ fontSize: 10.5, fontWeight: 700, color: fg, background: bg, borderRadius: 999, padding: "2px 8px", display: "inline-block" });
function Block({ label, text, color }) {
  return /* @__PURE__ */ jsxDEV("div", { style: { borderLeft: "3px solid " + color, paddingLeft: 10 }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase", color }, children: label }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 438,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13, lineHeight: 1.5, color: C.ink, marginTop: 2 }, children: text }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 439,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 437,
    columnNumber: 5
  }, this);
}
function RecipeCard({ r }) {
  return /* @__PURE__ */ jsxDEV("article", { id: r.id, style: { background: C.paper, border: "1px solid " + C.line, borderRadius: 18, padding: 14 }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { flex: "0 0 38px", height: 38, borderRadius: 12, background: C.accentDeep, color: "#F6E7C1", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 16 }, children: [
        "R",
        r.n
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 448,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11, color: C.gold, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase" }, children: [
          "Resep ",
          r.n
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 450,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { style: { margin: "2px 0 0", fontFamily: SERIF, fontSize: 18, lineHeight: 1.25, color: C.ink }, children: r.title }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 451,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 449,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 447,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexWrap: "wrap", gap: 5, marginTop: 8 }, children: r.styles.map((s) => /* @__PURE__ */ jsxDEV("span", { style: pill(C.chip, C.accentDeep), children: s }, s, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 455,
      columnNumber: 30
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 454,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("p", { style: { margin: "10px 0 10px", fontSize: 13.3, lineHeight: 1.55, color: C.sub }, children: r.idea }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 457,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Dia, { d: r.d, title: "Diagram konfluensi " + r.title }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 458,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 12, fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase", color: C.accentDeep }, children: [
      "Checklist Konfluensi (",
      r.layers.length,
      " lapisan)"
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 459,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("ol", { style: { margin: "6px 0 12px", paddingLeft: 20, fontSize: 13, lineHeight: 1.55, color: C.ink }, children: r.layers.map((l) => /* @__PURE__ */ jsxDEV("li", { style: { marginBottom: 3 }, children: l }, l, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 461,
      columnNumber: 30
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 460,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gap: 10 }, children: [
      /* @__PURE__ */ jsxDEV(Block, { label: "Entry Trigger", text: r.entry, color: C.accent }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 464,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { label: "Invalidasi / Stop Loss", text: r.sl, color: C.bear }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 465,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { label: "Target / Take Profit", text: r.tp, color: C.blue }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 466,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { label: "Kondisi Pasar Cocok", text: r.market, color: C.gold }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 467,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { label: "Kapan HARUS Skip", text: r.skip, color: C.purple }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 468,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 463,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12, alignItems: "center" }, children: [
      /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 11.5, color: C.sub }, children: "Pelajari polanya:" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 471,
        columnNumber: 9
      }, this),
      r.links.map((l) => /* @__PURE__ */ jsxDEV("a", { href: l.href, style: { fontSize: 11.5, fontWeight: 700, color: C.accentDeep, background: C.bg, border: "1px solid " + C.line, borderRadius: 999, padding: "3px 9px", textDecoration: "none" }, children: [
        l.label,
        " \u2192"
      ] }, l.label, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 473,
        columnNumber: 11
      }, this))
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 470,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 446,
    columnNumber: 5
  }, this);
}
function parseNum(s) {
  const t = s.trim().replace(/\s/g, "").replace(/,/g, ".");
  if (!t) return NaN;
  const n = Number(t);
  return isFinite(n) ? n : NaN;
}
const fmt = (n, d = 2) => isFinite(n) ? n.toLocaleString("id-ID", { maximumFractionDigits: d, minimumFractionDigits: 0 }) : "\u2013";
const fmtUnit = (n) => {
  if (!isFinite(n)) return "\u2013";
  const a = Math.abs(n);
  const d = a >= 1e3 ? 2 : a >= 1 ? 4 : 8;
  return n.toLocaleString("id-ID", { maximumFractionDigits: d });
};
const inputStyle = { width: "100%", boxSizing: "border-box", padding: "11px 12px", borderRadius: 12, border: "1px solid " + C.line, background: C.bg, fontSize: 15, color: C.ink, fontFamily: SANS, outline: "none" };
const labelStyle = { display: "block", fontSize: 12, fontWeight: 700, color: C.accentDeep, marginBottom: 4 };
function Field({ label, value, onChange, hint }) {
  return /* @__PURE__ */ jsxDEV("label", { style: { display: "block" }, children: [
    /* @__PURE__ */ jsxDEV("span", { style: labelStyle, children: label }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 501,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("input", { value, inputMode: "decimal", onChange: (e) => onChange(e.target.value), style: inputStyle, "aria-label": label }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 502,
      columnNumber: 7
    }, this),
    hint ? /* @__PURE__ */ jsxDEV("span", { style: { display: "block", fontSize: 10.5, color: C.faint, marginTop: 3 }, children: hint }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 503,
      columnNumber: 15
    }, this) : null
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 500,
    columnNumber: 5
  }, this);
}
function Out({ label, value, sub, big }) {
  return /* @__PURE__ */ jsxDEV("div", { style: { background: C.bg, border: "1px solid " + C.line, borderRadius: 12, padding: "9px 10px" }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11, color: C.sub, fontWeight: 700 }, children: label }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 511,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: big ? 22 : 18, fontWeight: 700, color: C.accentDeep, marginTop: 2, wordBreak: "break-word" }, children: value }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 512,
      columnNumber: 7
    }, this),
    sub ? /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 10.5, color: C.faint, marginTop: 2 }, children: sub }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 513,
      columnNumber: 14
    }, this) : null
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 510,
    columnNumber: 5
  }, this);
}
function Calculator() {
  const [modal, setModal] = useState("10000000");
  const [risk, setRisk] = useState("1");
  const [entry, setEntry] = useState("100");
  const [sl, setSl] = useState("95");
  const [tp, setTp] = useState("112");
  const m = parseNum(modal), rk = parseNum(risk), en = parseNum(entry), s = parseNum(sl), t = parseNum(tp);
  const ok = [m, rk, en, s, t].every((x) => isFinite(x)) && m > 0 && rk > 0 && en > 0;
  const riskNom = ok ? m * rk / 100 : NaN;
  const dist = ok ? Math.abs(en - s) : NaN;
  const slPct = ok && dist > 0 ? dist / en * 100 : NaN;
  const units = ok && dist > 0 ? riskNom / dist : NaN;
  const posVal = isFinite(units) ? units * en : NaN;
  const reward = ok ? Math.abs(t - en) : NaN;
  const R = ok && dist > 0 ? reward / dist : NaN;
  const isLong = s < en, isShort = s > en;
  const dirOk = isLong && t > en || isShort && t < en;
  const be = isFinite(R) && R > 0 ? 1 / (1 + R) : NaN;
  const lev = isFinite(posVal) && m > 0 ? posVal / m : NaN;
  const wrs = [35, 40, 45, 50, 55, 60];
  let problem = "";
  if (!ok) problem = "Isi semua kolom dengan angka yang valid (modal, risiko, entry lebih dari 0).";
  else if (dist === 0) problem = "Harga Stop Loss tidak boleh sama dengan harga Entry.";
  else if (!dirOk) problem = "Untuk posisi Long, SL di bawah Entry dan TP di atas Entry. Untuk posisi Short, SL di atas Entry dan TP di bawah Entry.";
  return /* @__PURE__ */ jsxDEV("section", { id: "kalkulator", style: { marginTop: 24, background: C.paper, border: "1px solid " + C.line, borderRadius: 18, padding: 14 }, children: [
    /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 4px", fontFamily: SERIF, fontSize: 22, color: C.accentDeep }, children: "Kalkulator Position Sizing & Risk-Reward" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 547,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 12px", fontSize: 13, color: C.sub, lineHeight: 1.5 }, children: "Ubah angka di bawah; semua hasil langsung diperbarui. Gunakan titik atau koma sebagai desimal." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 548,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))", gap: 10 }, children: [
      /* @__PURE__ */ jsxDEV(Field, { label: "Modal Akun", value: modal, onChange: setModal, hint: "Dalam mata uang akun" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 550,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Field, { label: "Risiko per Trade (%)", value: risk, onChange: setRisk, hint: "Umumnya 0,5\u20132%" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 551,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Field, { label: "Harga Entry", value: entry, onChange: setEntry }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 552,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Field, { label: "Harga Stop Loss", value: sl, onChange: setSl }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 553,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Field, { label: "Harga Take Profit", value: tp, onChange: setTp }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 554,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 549,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 12, color: C.sub }, children: "Risiko cepat:" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 557,
        columnNumber: 9
      }, this),
      ["0.5", "1", "1.5", "2"].map((v) => /* @__PURE__ */ jsxDEV("button", { onClick: () => setRisk(v), style: { border: "1px solid " + (risk === v ? C.accentDeep : C.line), background: risk === v ? C.accentDeep : C.bg, color: risk === v ? "#FFFDF8" : C.accentDeep, borderRadius: 999, padding: "5px 11px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: SANS }, children: [
        v.replace(".", ","),
        "%"
      ] }, v, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 559,
        columnNumber: 11
      }, this)),
      ok && dist > 0 ? /* @__PURE__ */ jsxDEV("span", { style: pill(isLong ? C.accent : C.bear, "#FFFDF8"), children: isLong ? "Posisi Long" : "Posisi Short" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 561,
        columnNumber: 27
      }, this) : null
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 556,
      columnNumber: 7
    }, this),
    problem ? /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FBEDEA", border: "1px solid #EBC9C2", color: C.bear, fontSize: 13 }, children: problem }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 565,
      columnNumber: 9
    }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))", gap: 8, marginTop: 12 }, children: [
        /* @__PURE__ */ jsxDEV(Out, { label: "Risiko Nominal (1R)", value: fmt(riskNom), sub: fmt(rk) + "% dari modal" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 569,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Out, { label: "Jarak Stop Loss", value: fmt(slPct) + "%", sub: fmt(dist, 6) + " poin harga" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 570,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Out, { label: "Ukuran Posisi", value: fmtUnit(units) + " unit", sub: "coin / saham / kontrak" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 571,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Out, { label: "Nilai Posisi", value: fmt(posVal), sub: isFinite(lev) ? fmt(lev) + "\xD7 modal" + (lev > 1 ? " (perlu leverage/margin)" : "") : void 0 }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 572,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Out, { label: "Risk-to-Reward", value: "1 : " + fmt(R), sub: "Potensi profit " + fmt(reward * units), big: true }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 573,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Out, { label: "Breakeven Win Rate", value: fmt(be * 100, 1) + "%", sub: "1 \xF7 (1 + R)", big: true }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 574,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 568,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("h3", { style: { margin: "16px 0 6px", fontFamily: SERIF, fontSize: 17, color: C.ink }, children: "Tabel Expectancy per Trade" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 577,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 8px", fontSize: 12.3, color: C.sub, lineHeight: 1.5 }, children: "Expectancy (R) = (Win Rate \xD7 R) \u2212 (Loss Rate \xD7 1). Nilai positif berarti strategi menguntungkan dalam jangka panjang." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 578,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { overflowX: "auto", border: "1px solid " + C.line, borderRadius: 12 }, children: /* @__PURE__ */ jsxDEV("table", { style: { borderCollapse: "collapse", width: "100%", minWidth: 300 }, children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Win Rate" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 582,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Expectancy (R)" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 582,
            columnNumber: 46
          }, this),
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Expectancy (nominal)" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 582,
            columnNumber: 81
          }, this),
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Status" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 582,
            columnNumber: 122
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 581,
          columnNumber: 22
        }, this) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 581,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("tbody", { children: wrs.map((w) => {
          const p = w / 100;
          const e = p * R - (1 - p);
          const good = e > 0;
          return /* @__PURE__ */ jsxDEV("tr", { children: [
            /* @__PURE__ */ jsxDEV("td", { style: { ...tdS, fontWeight: 700 }, children: [
              w,
              "%"
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 591,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { style: tdS, children: [
              (e >= 0 ? "+" : "") + fmt(e),
              " R"
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 592,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { style: tdS, children: (e >= 0 ? "+" : "") + fmt(e * riskNom) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 593,
              columnNumber: 23
            }, this),
            /* @__PURE__ */ jsxDEV("td", { style: { ...tdS, color: good ? C.accent : C.bear, fontWeight: 700 }, children: good ? "Profitabel" : e === 0 ? "Impas" : "Merugi" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 594,
              columnNumber: 23
            }, this)
          ] }, w, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 590,
            columnNumber: 21
          }, this);
        }) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 584,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 580,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 579,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11.5, color: C.faint, marginTop: 6 }, children: "Belum memperhitungkan biaya transaksi, slippage, dan funding. Tambahkan biaya tersebut ke risiko bila signifikan." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 601,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 567,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 546,
    columnNumber: 5
  }, this);
}
const thS = { textAlign: "left", padding: "8px 8px", fontSize: 11.5, color: C.accentDeep, background: C.chip, borderBottom: "1px solid " + C.line, whiteSpace: "nowrap" };
const tdS = { padding: "7px 8px", fontSize: 12.5, color: C.ink, borderBottom: "1px solid " + C.line, verticalAlign: "top" };
const CHECKS = [
  { t: "Bias timeframe besar jelas", d: "Arah Monthly/Weekly/Daily sudah ditentukan dan trade searah bias (atau ada alasan kuat untuk counter-trend)." },
  { t: "Harga berada di level kunci HTF", d: "Zona supply/demand, Order Block, VAL/VAH/POC, Fibonacci 0.5\u20130.786, atau MA besar." },
  { t: "Minimal 3 lapisan konfluensi berimpit", d: "Misalnya pola + Fibonacci + divergensi/volume di area yang sama." },
  { t: "Ada trigger entry yang terkonfirmasi", d: "Candlestick pembalikan, CHoCH LTF, breakout bervolume, atau signal bar \u2014 bukan sekadar menyentuh zona." },
  { t: "Stop Loss di titik invalidasi struktur", d: "SL logis berdasarkan struktur, bukan angka acak, dan sudah dihitung sebelum entry." },
  { t: "Risk-Reward minimal 1 : 2", d: "Target realistis ke level berikutnya memberi imbalan minimal dua kali risiko." },
  { t: "Ukuran posisi sesuai risiko", d: "Risiko per trade \u2264 1\u20132% modal, dihitung dengan kalkulator di atas." },
  { t: "Kondisi mental & batas rugi aman", d: "Belum menyentuh batas rugi harian, tidak sedang revenge trading, dan tidak ada berita besar berdampak tinggi dalam waktu dekat." }
];
function Checklist() {
  const [on, setOn] = useState(CHECKS.map(() => false));
  const score = on.filter(Boolean).length;
  const status = score <= 3 ? { s: "Jangan Entry", c: C.bear, bg: "#FBEDEA" } : score <= 6 ? { s: "Perlu Konfirmasi", c: "#8A6420", bg: "#FBF1DC" } : { s: "Siap Eksekusi", c: C.accentDeep, bg: "#E3F0E8" };
  const toggle = (i) => setOn((prev) => prev.map((v, j) => j === i ? !v : v));
  return /* @__PURE__ */ jsxDEV("section", { id: "checklist", style: { marginTop: 24, background: C.paper, border: "1px solid " + C.line, borderRadius: 18, padding: 14 }, children: [
    /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 4px", fontFamily: SERIF, fontSize: 22, color: C.accentDeep }, children: "Checklist Pre-Trade Interaktif" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 629,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 12px", fontSize: 13, color: C.sub, lineHeight: 1.5 }, children: "Centang setiap poin yang sudah terpenuhi sebelum menekan tombol order." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 630,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gap: 8 }, children: CHECKS.map((c, i) => /* @__PURE__ */ jsxDEV(
      "div",
      {
        onClick: () => toggle(i),
        role: "checkbox",
        "aria-checked": on[i],
        tabIndex: 0,
        onKeyDown: (e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            toggle(i);
          }
        },
        style: { display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 10px", borderRadius: 12, border: "1px solid " + (on[i] ? C.accent : C.line), background: on[i] ? "#EEF5F0" : C.bg, cursor: "pointer" },
        children: [
          /* @__PURE__ */ jsxDEV("div", { style: { flex: "0 0 22px", height: 22, borderRadius: 6, border: "2px solid " + (on[i] ? C.accent : C.faint), background: on[i] ? C.accent : C.paper, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }, children: on[i] ? /* @__PURE__ */ jsxDEV("svg", { width: "14", height: "14", viewBox: "0 0 14 14", children: /* @__PURE__ */ jsxDEV("path", { d: "M3 7.5l2.6 2.6L11 4.5", fill: "none", stroke: "#FFFDF8", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 637,
            columnNumber: 72
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 637,
            columnNumber: 24
          }, this) : null }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 636,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
            /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13.5, fontWeight: 700, color: C.ink }, children: [
              i + 1,
              ". ",
              c.t
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 640,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12.2, color: C.sub, lineHeight: 1.45, marginTop: 2 }, children: c.d }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 641,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 639,
            columnNumber: 13
          }, this)
        ]
      },
      c.t,
      true,
      {
        fileName: "source.canvas.tsx",
        lineNumber: 633,
        columnNumber: 11
      },
      this
    )) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 631,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 12, display: "flex", gap: 12, alignItems: "center", padding: 12, borderRadius: 14, background: status.bg, border: "1px solid " + C.line }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 30, fontWeight: 700, color: status.c, lineHeight: 1 }, children: [
        score,
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 16, color: C.sub }, children: "/8" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 647,
          columnNumber: 114
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 647,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11.5, color: C.sub, fontWeight: 700 }, children: "Skor Kesiapan Trade" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 649,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 19, fontWeight: 700, color: status.c }, children: status.s }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 650,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 648,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("button", { onClick: () => setOn(CHECKS.map(() => false)), style: { border: "1px solid " + C.line, background: C.paper, color: C.accentDeep, borderRadius: 999, padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: SANS }, children: "Reset" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 652,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 646,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { height: 8, borderRadius: 999, background: C.chip, marginTop: 8, overflow: "hidden" }, children: /* @__PURE__ */ jsxDEV("div", { style: { width: score / 8 * 100 + "%", height: "100%", background: status.c, transition: "width 0.2s" } }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 655,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 654,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11.5, color: C.faint, marginTop: 6 }, children: "0\u20133: Jangan Entry \xB7 4\u20136: Perlu Konfirmasi \xB7 7\u20138: Siap Eksekusi. Poin Stop Loss dan ukuran posisi sebaiknya selalu terpenuhi, berapa pun skornya." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 657,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 628,
    columnNumber: 5
  }, this);
}
const RULES = [
  { title: "Circuit Breaker Drawdown Harian & Mingguan", mark: "CB", items: [
    "Risiko per trade: 0,5\u20131% modal untuk pemula, maksimal 2% untuk trader berpengalaman.",
    "Batas rugi harian: berhenti trading hari itu jika rugi mencapai 2\u20133% modal atau 2\u20133 kali rugi beruntun.",
    "Batas rugi mingguan: jika rugi mingguan mencapai 5\u20136%, kurangi ukuran posisi setengahnya pada minggu berikutnya sampai kembali profit.",
    "Drawdown akun 10%: evaluasi ulang strategi dan jurnal; drawdown 20%: hentikan trading live dan kembali ke simulasi.",
    "Hitung total risiko terbuka: jumlah risiko semua posisi yang masih berjalan sebaiknya tidak melebihi 3\u20135% modal, terutama bila asetnya berkorelasi (mis. BTC dan altcoin)."
  ] },
  { title: "Scaling In vs Scaling Out", mark: "SC", items: [
    "Scaling In (menambah posisi): hanya tambah saat posisi sudah profit atau saat konfirmasi baru muncul; total risiko setelah penambahan tetap dalam batas risiko awal.",
    "Piramida mengecil: penambahan berikutnya lebih kecil dari posisi awal (mis. 50% lalu 25%) agar harga rata-rata tidak terlalu dekat ke harga pasar.",
    "Jangan averaging down pada posisi rugi tanpa rencana; menambah posisi yang salah memperbesar kerugian.",
    "Scaling Out (mengambil profit bertahap): misalnya 50% di TP1, 30% di TP2, dan 20% sisanya sebagai runner.",
    "Setelah TP1 tercapai, pertimbangkan menggeser SL ke breakeven agar sisa posisi menjadi 'trade gratis'."
  ] },
  { title: "Aturan Breakeven & Trailing Stop", mark: "TS", items: [
    "Breakeven: geser SL ke harga entry (ditambah biaya) setelah harga bergerak minimal 1R searah atau mencapai TP1.",
    "Trailing berbasis ATR: SL mengikuti harga pada jarak 2\u20133 \xD7 ATR (mis. Chandelier Exit) \u2014 cocok untuk tren dengan volatilitas berubah-ubah.",
    "Trailing berbasis struktur: SL dipindah ke bawah higher low terbaru (long) atau di atas lower high terbaru (short) setelah struktur baru terbentuk.",
    "Trailing berbasis EMA 21 (atau EMA 8 untuk momentum cepat): keluar saat candle close menembus EMA ke arah berlawanan.",
    "Jangan menggeser SL menjauh dari harga untuk 'memberi ruang'; itu memperbesar risiko yang sudah direncanakan."
  ] },
  { title: "Anti-Tilt & Anti-Revenge Trading", mark: "AT", items: [
    "Setelah 2 kali rugi beruntun, berhenti minimal 30\u201360 menit dan tinjau apakah setup memang sesuai rencana.",
    "Jangan menaikkan ukuran posisi untuk 'balas dendam' setelah rugi; ukuran posisi selalu dihitung dari rumus risiko.",
    "Jangan trading saat emosi, lelah, atau terdistraksi; kondisi mental adalah bagian dari checklist.",
    "Catat setiap trade di jurnal: alasan entry, konfluensi, emosi, hasil dalam R, dan pelajaran.",
    "Evaluasi mingguan berdasarkan proses (apakah aturan dipatuhi), bukan hanya hasil untung-rugi satu trade."
  ] }
];
function Rules() {
  return /* @__PURE__ */ jsxDEV("section", { id: "risiko", style: { marginTop: 24 }, children: [
    /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 4px", fontFamily: SERIF, fontSize: 22, color: C.accentDeep }, children: "Aturan Manajemen Risiko & Drawdown" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 697,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 12px", fontSize: 13, color: C.sub, lineHeight: 1.5 }, children: "Konfluensi menaikkan peluang, tetapi manajemen risiko yang menjaga akun tetap bertahan. Angka batas di bawah adalah pedoman umum yang bisa disesuaikan dengan toleransi risiko masing-masing." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 698,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: 12 }, children: RULES.map((r) => /* @__PURE__ */ jsxDEV("div", { style: { background: C.paper, border: "1px solid " + C.line, borderRadius: 18, padding: 14 }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }, children: [
        /* @__PURE__ */ jsxDEV("div", { style: { width: 38, height: 38, borderRadius: 12, background: C.accentDeep, color: "#F6E7C1", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 14 }, children: r.mark }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 703,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 16.5, fontWeight: 700, lineHeight: 1.25 }, children: r.title }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 704,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 702,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("ul", { style: { margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.55, color: C.ink }, children: r.items.map((it) => /* @__PURE__ */ jsxDEV("li", { style: { marginBottom: 4 }, children: it }, it, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 707,
        columnNumber: 36
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 706,
        columnNumber: 13
      }, this)
    ] }, r.title, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 701,
      columnNumber: 11
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 699,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 696,
    columnNumber: 5
  }, this);
}
function HeroArt() {
  return /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 320 110", style: { width: "100%", height: "auto", display: "block", maxWidth: 420 }, "aria-hidden": "true", children: [
    /* @__PURE__ */ jsxDEV("rect", { x: "0", y: "0", width: "320", height: "110", rx: "14", fill: "rgba(255,253,248,0.10)" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 719,
      columnNumber: 7
    }, this),
    [28, 55, 82].map((y) => /* @__PURE__ */ jsxDEV("line", { x1: "8", y1: y, x2: "312", y2: y, stroke: "rgba(255,253,248,0.18)", strokeWidth: "0.7" }, y, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 720,
      columnNumber: 32
    }, this)),
    /* @__PURE__ */ jsxDEV("rect", { x: "150", y: "70", width: "160", height: "16", fill: "rgba(246,231,193,0.22)" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 721,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("polyline", { points: "10,40 40,62 58,50 86,80 108,66 130,86 160,78 184,96 204,72 226,60 250,40 276,48 310,20", fill: "none", stroke: "#F6E7C1", strokeWidth: "2.4", strokeLinejoin: "round", strokeLinecap: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 722,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("polyline", { points: "10,56 60,66 110,76 160,84 210,82 260,70 310,52", fill: "none", stroke: "#FFFFFF", strokeWidth: "1.1", strokeDasharray: "4 3", opacity: "0.8" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 723,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("line", { x1: "120", y1: "96", x2: "310", y2: "96", stroke: "#FFFFFF", strokeWidth: "1", strokeDasharray: "3 3", opacity: "0.7" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 724,
      columnNumber: 7
    }, this),
    [[130, 86], [184, 96]].map((p, i) => /* @__PURE__ */ jsxDEV("circle", { cx: p[0], cy: p[1], r: "3.5", fill: "#FFFFFF" }, i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 725,
      columnNumber: 69
    }, this)),
    /* @__PURE__ */ jsxDEV("text", { x: "12", y: "16", fontSize: "9", fill: "#F6E7C1", textAnchor: "start", fontFamily: SANS, children: "Zona konfluensi \xB7 Fibonacci \xB7 MA \xB7 Volume Profile" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 726,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 718,
    columnNumber: 5
  }, this);
}
const NAV = [
  { href: "#mtf", label: "Kerangka MTF" },
  { href: "#resep", label: "8 Resep Konfluensi" },
  { href: "#kalkulator", label: "Kalkulator Risiko" },
  { href: "#checklist", label: "Checklist Pre-Trade" },
  { href: "#risiko", label: "Aturan Risiko" }
];
function App() {
  const [style, setStyle] = useState("Semua");
  const shown = useMemo(() => style === "Semua" ? RECIPES : RECIPES.filter((r) => r.styles.indexOf(style) >= 0), [style]);
  return /* @__PURE__ */ jsxDEV(Page, { title: "Playbook Konfluensi Multi-Aliran & Manajemen Risiko", summary: "Panduan menggabungkan pola dari berbagai aliran analisis teknikal secara top-down multi-timeframe: 8 resep konfluensi siap pakai, kalkulator position sizing & risk-reward, checklist pre-trade, dan aturan manajemen risiko.", width: "wide", children: /* @__PURE__ */ jsxDEV("div", { style: { background: C.bg, margin: "-8px -4px 0", padding: "4px 0 24px", fontFamily: SANS, color: C.ink }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { marginBottom: 10 }, children: /* @__PURE__ */ jsxDEV("a", { href: HUB, style: { display: "inline-block", fontSize: 13, fontWeight: 700, color: C.accentDeep, textDecoration: "none", background: C.paper, border: "1px solid " + C.line, borderRadius: 999, padding: "7px 13px" }, children: "\u2190 Kembali ke Hub" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 747,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 746,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("header", { style: { padding: "22px 16px", borderRadius: 22, background: "linear-gradient(135deg, #1B4332 0%, #2F7657 55%, #B8893A 140%)", color: "#FFFDF8" }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12, letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.85, fontWeight: 700 }, children: "Ensiklopedia Pola Trading Lengkap \xB7 Pendamping" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 750,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("h1", { style: { margin: "6px 0 8px", fontFamily: SERIF, fontSize: 28, lineHeight: 1.15 }, children: "Playbook Konfluensi Multi-Aliran & Manajemen Risiko" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 751,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 14px", fontSize: 14.5, lineHeight: 1.55, opacity: 0.95 }, children: "Satu pola jarang cukup. Playbook ini menunjukkan cara menggabungkan Elliott Wave, harmonik, Fibonacci, SMC/ICT, Wyckoff, orderflow, Volume & Market Profile, Al Brooks, Ichimoku, dan indikator dalam kerangka top-down \u2014 lalu menghitung ukuran posisi dan risiko sebelum entry." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 752,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(HeroArt, {}, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 755,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 14 }, children: [["4", "Langkah MTF"], ["8", "Resep"], ["8", "Cek Pre-Trade"], ["4", "Aturan Risiko"]].map((m, i) => /* @__PURE__ */ jsxDEV("div", { style: { background: "rgba(255,253,248,0.14)", borderRadius: 14, padding: "10px 4px", textAlign: "center" }, children: [
        /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 22, fontWeight: 700 }, children: m[0] }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 759,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 10.5, opacity: 0.9, lineHeight: 1.25 }, children: m[1] }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 760,
          columnNumber: 17
        }, this)
      ] }, i, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 758,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 756,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 749,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("nav", { style: { display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }, "aria-label": "Navigasi bagian", children: NAV.map((n) => /* @__PURE__ */ jsxDEV("a", { href: n.href, style: { fontSize: 12, fontWeight: 700, color: C.accentDeep, background: C.paper, border: "1px solid " + C.line, borderRadius: 999, padding: "6px 11px", textDecoration: "none" }, children: n.label }, n.href, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 767,
      columnNumber: 27
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 766,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { id: "mtf", style: { marginTop: 22 }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 4px", fontFamily: SERIF, fontSize: 22, color: C.accentDeep }, children: "Kerangka Top-Down Multi-Timeframe (MTF)" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 771,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 12px", fontSize: 13, color: C.sub, lineHeight: 1.55 }, children: "Mulai dari timeframe terbesar untuk menentukan arah, turun ke timeframe menengah untuk mencari level dan pola, lalu gunakan timeframe kecil hanya untuk mengatur timing entry dan memperkecil jarak stop loss." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 772,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(MtfDiagram, {}, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 773,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { height: 12 } }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 774,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(MtfFlow, {}, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 775,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 12, background: C.paper, border: "1px solid " + C.line, borderRadius: 14, padding: 12, fontSize: 13, lineHeight: 1.55 }, children: [
        /* @__PURE__ */ jsxDEV("b", { style: { color: C.accentDeep }, children: "Prinsip emas:" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 777,
          columnNumber: 13
        }, this),
        " timeframe besar menentukan ",
        /* @__PURE__ */ jsxDEV("i", { children: "arah" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 777,
          columnNumber: 93
        }, this),
        " dan ",
        /* @__PURE__ */ jsxDEV("i", { children: "lokasi" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 777,
          columnNumber: 109
        }, this),
        ", timeframe kecil menentukan ",
        /* @__PURE__ */ jsxDEV("i", { children: "kapan" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 777,
          columnNumber: 151
        }, this),
        ". Jika sinyal timeframe kecil bertentangan dengan bias timeframe besar, utamakan bias besar atau lewati trade."
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 776,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 10, overflowX: "auto", border: "1px solid " + C.line, borderRadius: 12, background: C.paper }, children: /* @__PURE__ */ jsxDEV("table", { style: { borderCollapse: "collapse", width: "100%", minWidth: 320 }, children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Gaya Trading" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 781,
            columnNumber: 26
          }, this),
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Bias" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 781,
            columnNumber: 59
          }, this),
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Setup" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 781,
            columnNumber: 84
          }, this),
          /* @__PURE__ */ jsxDEV("th", { style: thS, children: "Eksekusi" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 781,
            columnNumber: 110
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 781,
          columnNumber: 22
        }, this) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 781,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("tbody", { children: [["Posisi / Makro", "Monthly", "Weekly", "Daily"], ["Swing", "Weekly", "Daily", "4H / 1H"], ["Intraday", "Daily", "4H / 1H", "15m / 5m"], ["Scalping", "4H / 1H", "15m", "5m / 1m"]].map((r) => /* @__PURE__ */ jsxDEV("tr", { children: r.map((c, j) => /* @__PURE__ */ jsxDEV("td", { style: { ...tdS, fontWeight: j === 0 ? 700 : 400 }, children: c }, j, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 784,
          columnNumber: 51
        }, this)) }, r[0], false, {
          fileName: "source.canvas.tsx",
          lineNumber: 784,
          columnNumber: 19
        }, this)) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 782,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 780,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 779,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 770,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { id: "resep", style: { marginTop: 26 }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 4px", fontFamily: SERIF, fontSize: 22, color: C.accentDeep }, children: "8 Resep Konfluensi Multi-Aliran Siap Pakai" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 792,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 10px", fontSize: 13, color: C.sub, lineHeight: 1.55 }, children: "Setiap resep berisi diagram konfluensi, checklist lapisan, trigger entry, invalidasi, target, kondisi pasar yang cocok, dan kapan harus skip. Saring berdasarkan gaya trading." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 793,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }, children: STYLES.map((s) => {
        const active = style === s;
        return /* @__PURE__ */ jsxDEV("button", { onClick: () => setStyle(s), "aria-pressed": active, style: { border: "1px solid " + (active ? C.accentDeep : C.line), background: active ? C.accentDeep : C.paper, color: active ? "#FFFDF8" : C.accentDeep, borderRadius: 999, padding: "7px 12px", fontSize: 12.5, fontWeight: 700, cursor: "pointer", fontFamily: SANS }, children: s }, s, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 798,
          columnNumber: 17
        }, this);
      }) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 794,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12.5, color: C.sub, marginBottom: 10 }, children: [
        "Menampilkan ",
        shown.length,
        " dari ",
        RECIPES.length,
        " resep",
        style === "Semua" ? "" : " untuk gaya " + style,
        "."
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 802,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: 14, alignItems: "start" }, children: shown.map((r) => /* @__PURE__ */ jsxDEV(RecipeCard, { r }, r.id, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 804,
        columnNumber: 31
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 803,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 791,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Calculator, {}, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 808,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Checklist, {}, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 809,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Rules, {}, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 810,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { style: { marginTop: 24, background: C.paper, border: "1px solid " + C.line, borderRadius: 18, padding: 14 }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 8px", fontFamily: SERIF, fontSize: 20, color: C.accentDeep }, children: "Catatan Penggunaan" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 813,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("ul", { style: { margin: 0, paddingLeft: 18, fontSize: 13.3, lineHeight: 1.6 }, children: [
        /* @__PURE__ */ jsxDEV("li", { children: "Resep adalah kerangka belajar untuk menggabungkan pola; tidak ada konfluensi yang menjamin hasil. Selalu gunakan stop loss." }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 815,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("li", { children: "Detail, diagram, dan sumber tiap pola ada di halaman kategori ensiklopedia yang ditautkan di setiap resep." }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 816,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("li", { children: "Resep 1 merangkum ciri analisis multi-timeframe yang umum terlihat pada chart publik akun @JTheretohelp1 (7th Key Financial), disusun sebagai kerangka umum, bukan kutipan aturan resmi dari akun tersebut." }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 817,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("li", { children: "Konten ini bersifat edukasi dan bukan saran keuangan." }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 818,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 814,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 12 }, children: /* @__PURE__ */ jsxDEV("a", { href: HUB, style: { display: "inline-block", fontSize: 13, fontWeight: 700, color: "#FFFDF8", background: C.accentDeep, borderRadius: 999, padding: "9px 15px", textDecoration: "none" }, children: "\u2190 Kembali ke Hub Ensiklopedia" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 821,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 820,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 812,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 745,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 744,
    columnNumber: 5
  }, this);
}
export {
  App as default
};
