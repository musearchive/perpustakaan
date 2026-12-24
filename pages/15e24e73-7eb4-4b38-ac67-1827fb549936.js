globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const C = { bg: "#F2F6F8", paper: "#FBFDFE", card: "#FFFFFF", ink: "#1E2A33", sub: "#5C6B76", faint: "#8A98A3", line: "#D8E3EA", terra: "#0F7C8C", terraDeep: "#0B5A68", gold: "#C98A1B", chip: "#E3EEF2" };
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const VIDEOS = [["zQGOcOUBi6s", "The Immune System Explained I \u2013 Bacteria Infection", "Kurzgesagt \u2013 In a Nutshell", 54716101, "54,7 jt ditonton", "7:49", 469, "2014-07-01", "EN", "Sistem imun dijelaskan: bagaimana tubuh melawan infeksi bakteri.", 0, 0, 0, 4, 5], ["YI3tsmFsrOg", "The Deadliest Being on Planet Earth \u2013 The Bacteriophage", "Kurzgesagt \u2013 In a Nutshell", 35420842, "35,4 jt ditonton", "7:08", 428, "2018-05-13", "EN", "Bakteriofag, virus pemakan bakteri yang paling mematikan di Bumi.", 0, 1, 0, 4, 5], ["jAhjPd4uNFY", "Genetic Engineering Will Change Everything Forever \u2013 CRISPR", "Kurzgesagt \u2013 In a Nutshell", 30817529, "30,8 jt ditonton", "16:04", 964, "2016-08-10", "EN", "CRISPR dan rekayasa genetika yang akan mengubah segalanya.", 0, 2, 0, 4, 5], ["7_e0CA_nhaE", "The World War of the Ants \u2013 The Army Ant", "Kurzgesagt \u2013 In a Nutshell", 28716003, "28,7 jt ditonton", "7:14", 434, "2019-08-11", "EN", "Perang dunia semut: kehidupan dan strategi semut tentara.", 0, 3, 0, 4, 5], ["1AElONvi9WQ", "Why Blue Whales Don't Get Cancer - Peto's Paradox", "Kurzgesagt \u2013 In a Nutshell", 27599686, "27,6 jt ditonton", "7:07", 427, "2020-03-01", "EN", "Paradoks Peto: mengapa paus biru jarang terkena kanker.", 0, 0, 1, 4, 5], ["wOmjnioNulo", "Why Some Animals Can't Be Domesticated", "CGP Grey", 26645536, "26,6 jt ditonton", "5:35", 335, "2016-02-29", "EN", "Mengapa sebagian hewan tidak bisa dijinakkan.", 0, 1, 1, 4, 5], ["lXfEK8G8CUI", "How The Immune System ACTUALLY Works \u2013 IMMUNE", "Kurzgesagt \u2013 In a Nutshell", 26361791, "26,4 jt ditonton", "10:48", 648, "2021-08-10", "EN", "Bagaimana sistem imun sebenarnya bekerja.", 0, 2, 1, 4, 5], ["YNMkADpvO4w", "Simulating the Evolution of Aggression", "Primer", 25008568, "25 jt ditonton", "13:17", 797, "2019-07-27", "EN", "Simulasi evolusi perilaku agresif pada makhluk virtual.", 0, 3, 1, 4, 5], ["WdCRrcfan44", "SKELETON BONES SONG - LEARN IN 3 MINUTES!!!", "Neural Academy", 24286298, "24,3 jt ditonton", "3:24", 204, "2019-10-31", "EN", "Lagu animasi untuk menghafal tulang-tulang rangka dalam 3 menit.", 0, 0, 2, 4, 5], ["xyQY8a-ng6g", "How the food you eat affects your brain - Mia Nacamulli", "TED-Ed", 22088581, "22,1 jt ditonton", "4:52", 292, "2016-06-21", "EN", "Bagaimana makanan yang kamu makan memengaruhi otak.", 0, 1, 2, 4, 5], ["wfYbgdo8e-8", "You Are Two", "CGP Grey", 20265396, "20,3 jt ditonton", "4:57", 297, "2016-05-31", "EN", "Kamu adalah dua: hubungan manusia dengan mikroba di dalam tubuh.", 0, 2, 2, 4, 5], ["JiTz2i4VHFw", "Brain Tricks - This Is How Your Brain Works", "AsapSCIENCE", 17611282, "17,6 jt ditonton", "4:40", 280, "2013-01-31", "EN", "Trik otak: bagaimana otak kita bekerja dan kadang menipu kita.", 0, 3, 2, 4, 5], ["0ZGbIKd0XrM", "Simulating Natural Selection", "Primer", 15788367, "15,8 jt ditonton", "10:00", 600, "2018-11-15", "EN", "Simulasi seleksi alam dan bagaimana sifat berevolusi.", 0, 0, 3, 4, 5], ["f-ldPgEfAHI", "Mitosis: The Amazing Cell Process that Uses Division to Multiply! (Older Video 2016 )", "Amoeba Sisters", 15499380, "15,5 jt ditonton", "8:27", 507, "2016-04-15", "EN", "Mitosis: proses pembelahan sel yang menakjubkan.", 0, 1, 3, 4, 5], ["oqGuJhOeMek", "Cell vs. virus: A battle for health - Shannon Stiles", "TED-Ed", 13364518, "13,4 jt ditonton", "3:59", 239, "2014-04-17", "EN", "Sel versus virus: pertempuran demi kesehatan tubuh.", 0, 2, 3, 4, 5], ["oefAI2x2CQM", "Protein Synthesis: Transcription and Translation (Updated)", "Amoeba Sisters", 11990892, "12 jt ditonton", "8:47", 527, "2018-01-18", "EN", "Sintesis protein: transkripsi dan translasi.", 0, 3, 3, 4, 5], ["Qqe4thU-os8", "DNA Replication (Updated)", "Amoeba Sisters", 11562635, "11,6 jt ditonton", "8:11", 491, "2019-06-28", "EN", "Replikasi DNA dijelaskan dengan animasi kartun.", 0, 0, 4, 4, 5], ["6Hfelo_qAw0", "Why Can't Mules Have Babies?", "MinuteEarth", 10858683, "10,9 jt ditonton", "2:25", 145, "2016-08-23", "EN", "Mengapa bagal (hasil kawin kuda dan keledai) tidak bisa punya anak.", 0, 1, 4, 4, 5], ["eJ9Zjc-jdys", "Cellular Respiration (UPDATED)", "Amoeba Sisters", 8440992, "8,4 jt ditonton", "8:47", 527, "2021-04-29", "EN", "Respirasi seluler dan bagaimana sel menghasilkan energi.", 1, 0, 0, 4, 5], ["jBt5jZSWhMI", "Blood Flow through the Heart in 2 MINUTES", "Neural Academy", 7655987, "7,7 jt ditonton", "2:12", 132, "2018-09-16", "EN", "Aliran darah melalui jantung dijelaskan dalam 2 menit.", 1, 1, 0, 4, 5], ["uKP3lc9SOaA", "Why There Are No King Bees", "MinuteEarth", 7564995, "7,6 jt ditonton", "4:22", 262, "2024-08-07", "EN", "Mengapa tidak ada lebah raja dan bagaimana koloni lebah bekerja.", 1, 2, 0, 4, 5], ["CMiPYHNNg28", "Photosynthesis (UPDATED)", "Amoeba Sisters", 6805874, "6,8 jt ditonton", "7:59", 479, "2021-07-14", "EN", "Fotosintesis: bagaimana tumbuhan mengubah cahaya menjadi energi.", 1, 3, 0, 4, 5], ["lIEoO5KdPvg", "What is the Evidence for Evolution?", "Stated Clearly", 6677763, "6,7 jt ditonton", "11:22", 682, "2014-10-10", "EN", "Apa saja bukti ilmiah untuk evolusi?", 1, 0, 1, 4, 5], ["iLX_r_WPrIw", "Simulating the Evolution of Sacrificing for Family", "Primer", 6574541, "6,6 jt ditonton", "20:49", 1249, "2021-08-28", "EN", "Simulasi evolusi perilaku berkorban demi keluarga.", 1, 1, 1, 4, 5], ["7OLpKqTriio", "Epidemic, Endemic, and Eradication Simulations", "Primer", 6199326, "6,2 jt ditonton", "12:50", 770, "2020-05-17", "EN", "Simulasi epidemi, endemi, dan pemberantasan penyakit.", 1, 2, 1, 4, 5], ["zwibgNGe4aY", "What is DNA and How Does it Work?", "Stated Clearly", 5657539, "5,7 jt ditonton", "5:24", 324, "2012-08-30", "EN", "Apa itu DNA dan bagaimana cara kerjanya.", 1, 3, 1, 4, 5], ["PSRJfaAYkW4", "How does your immune system work? - Emma Bryce", "TED-Ed", 5260749, "5,3 jt ditonton", "5:23", 323, "2018-01-08", "EN", "Bagaimana sistem kekebalan tubuh bekerja.", 1, 0, 2, 4, 5], ["6XCkgXgKBqI", "Why Did T Rex Have Such Tiny Arms?", "MinuteEarth", 5228062, "5,2 jt ditonton", "2:59", 179, "2017-02-22", "EN", "Mengapa T-Rex punya lengan yang sangat kecil.", 1, 1, 2, 4, 5], ["PNtKXWNKGN8", "Simulating Supply and Demand", "Primer", 4885995, "4,9 jt ditonton", "12:22", 742, "2019-04-27", "EN", "Simulasi penawaran dan permintaan dalam ekonomi.", 1, 2, 2, 4, 5], ["NJLXdsO1GBI", "Where Do New Viruses Come From?", "Stated Clearly", 4773743, "4,8 jt ditonton", "10:10", 610, "2020-02-27", "EN", "Dari mana virus-virus baru berasal.", 1, 3, 2, 4, 5], ["tCoEYFbDVoI", "Simulating the Evolution of Rock, Paper, Scissors", "Primer", 4658769, "4,7 jt ditonton", "15:00", 900, "2024-07-13", "EN", "Simulasi evolusi strategi batu-gunting-kertas.", 1, 0, 3, 4, 5], ["goePYJ74Ydg", "Simulating Green Beard Altruism", "Primer", 4517644, "4,5 jt ditonton", "13:23", 803, "2021-03-27", "EN", 'Simulasi altruisme "green beard" dalam evolusi.', 1, 1, 3, 4, 5], ["GhHOjC4oxh8", "What is Evolution?", "Stated Clearly", 4051532, "4,1 jt ditonton", "8:47", 527, "2013-01-10", "EN", "Apa itu evolusi? Penjelasan dasar yang jelas.", 1, 2, 3, 4, 5], ["vWAA-SrrFUQ", "The Biggest Organism on Earth", "MinuteEarth", 3568990, "3,6 jt ditonton", "2:51", 171, "2013-09-17", "EN", "Organisme terbesar di Bumi.", 1, 3, 3, 4, 5], ["mZt1Gn0R22Q", "Myths and misconceptions about evolution - Alex Gendler", "TED-Ed", 3309559, "3,3 jt ditonton", "4:22", 262, "2013-07-08", "EN", "Mitos dan kesalahpahaman umum tentang evolusi.", 1, 0, 4, 4, 5]];
const HUB = "./79ac8970-274a-4e3c-810b-352b1768b5e9.html";
function Sheet({ n }) {
  return n === 0 ? /* @__PURE__ */ jsxDEV(Image, { src: "asset:sheet1.jpg", alt: "" }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 13,
    columnNumber: 20
  }, this) : /* @__PURE__ */ jsxDEV(Image, { src: "asset:sheet2.jpg", alt: "" }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 13,
    columnNumber: 62
  }, this);
}
function Thumb({ v }) {
  const [, , , , , dur, , , lang, , sheet, col, row, cols, rows] = v;
  return /* @__PURE__ */ jsxDEV("div", { style: { position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 12, background: C.chip }, children: [
    /* @__PURE__ */ jsxDEV("div", { "aria-hidden": "true", style: { position: "absolute", top: 0, left: 0, width: cols * 100 + "%", transform: "translate(" + -col * 100 / cols + "%, " + -row * 100 / rows + "%)" }, children: /* @__PURE__ */ jsxDEV(Sheet, { n: sheet }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 21,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 20,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: { position: "absolute", right: 6, bottom: 6, background: "rgba(20,16,12,0.82)", color: "#F2FBFD", fontSize: 11.5, fontWeight: 700, padding: "2px 6px", borderRadius: 6, letterSpacing: 0.2 }, children: dur }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 23,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("span", { style: { position: "absolute", left: 6, top: 6, background: lang === "ID" ? "#C8443A" : "#2F5D8A", color: "#FFFFFF", fontSize: 11, fontWeight: 800, padding: "2px 7px", borderRadius: 999, letterSpacing: 0.6 }, children: lang }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 24,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 19,
    columnNumber: 5
  }, this);
}
function Card({ v }) {
  const [id, title, channel, , vl, , , date, lang, note] = v;
  return /* @__PURE__ */ jsxDEV("article", { style: { background: C.card, border: "1px solid " + C.line, borderRadius: 16, padding: 10, display: "flex", flexDirection: "column", gap: 9, boxShadow: "0 1px 2px rgba(20,60,80,0.05), 0 6px 16px rgba(20,70,90,0.08)" }, children: [
    /* @__PURE__ */ jsxDEV("a", { href: "https://www.youtube.com/watch?v=" + id, target: "_blank", rel: "noopener noreferrer", style: { display: "block", textDecoration: "none" }, "aria-label": "Tonton " + title + " di YouTube", children: /* @__PURE__ */ jsxDEV(Thumb, { v }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 34,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 33,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { padding: "0 3px 2px", display: "flex", flexDirection: "column", gap: 5, flex: 1 }, children: [
      /* @__PURE__ */ jsxDEV("a", { href: "https://www.youtube.com/watch?v=" + id, target: "_blank", rel: "noopener noreferrer", style: { fontFamily: SERIF, fontSize: 16.5, fontWeight: 700, lineHeight: 1.3, color: C.ink, textDecoration: "none", overflowWrap: "anywhere" }, children: title }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 37,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13, color: C.sub }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { color: C.ink, fontWeight: 600 }, children: channel }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 38,
          columnNumber: 53
        }, this),
        " \xB7 ",
        vl,
        " \xB7 ",
        fmt(date)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 38,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13, lineHeight: 1.45, color: C.terraDeep, background: "#E8F4F7", borderRadius: 8, padding: "5px 9px" }, children: note }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 39,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { marginTop: "auto", paddingTop: 4, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 12, color: C.faint }, children: lang === "ID" ? "Bahasa Indonesia" : "Bahasa Inggris" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 41,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("a", { href: "https://www.youtube.com/watch?v=" + id, target: "_blank", rel: "noopener noreferrer", style: { display: "inline-block", background: C.terra, color: "#F4FCFD", borderRadius: 9999, padding: "6px 13px", fontSize: 12.5, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }, children: "\u25B6 Tonton di YouTube" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 42,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 40,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 36,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 32,
    columnNumber: 5
  }, this);
}
function fmt(d) {
  const M = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const [y, m, dd] = d.split("-");
  return Number(dd) + " " + M[Number(m) - 1] + " " + y;
}
function App() {
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("all");
  const [sort, setSort] = useState("popular");
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = VIDEOS.filter((v) => (lang === "all" || v[8] === lang) && (!needle || (v[1] + " " + v[2] + " " + v[9]).toLowerCase().includes(needle)));
    const sorted = [...out];
    if (sort === "popular") sorted.sort((a, b) => b[3] - a[3]);
    else if (sort === "newest") sorted.sort((a, b) => a[7] < b[7] ? 1 : a[7] > b[7] ? -1 : 0);
    else if (sort === "long") sorted.sort((a, b) => b[6] - a[6]);
    else if (sort === "title") sorted.sort((a, b) => a[1].localeCompare(b[1]));
    else if (sort === "short") sorted.sort((a, b) => a[6] - b[6]);
    return sorted;
  }, [q, lang, sort]);
  const pill = (active) => ({ border: "1px solid " + (active ? C.terra : C.line), background: active ? C.terra : C.paper, color: active ? "#F4FCFD" : C.ink, borderRadius: 9999, padding: "6px 13px", fontSize: 13, fontWeight: 700, cursor: "pointer" });
  const navLink = { color: C.terraDeep, textDecoration: "none", fontWeight: 700, fontSize: 13 };
  return /* @__PURE__ */ jsxDEV("div", { style: { background: C.bg, color: C.ink, fontFamily: SANS, minHeight: "100vh", padding: "0 0 32px" }, children: /* @__PURE__ */ jsxDEV("div", { style: { maxWidth: 1080, margin: "0 auto" }, children: [
    /* @__PURE__ */ jsxDEV("header", { style: { padding: "18px 18px 20px", background: "linear-gradient(135deg, #0B2545 0%, #114E6B 55%, #0F7C8C 100%)", color: "#F2FBFD", borderRadius: "0 0 22px 22px" }, children: [
      /* @__PURE__ */ jsxDEV("a", { href: HUB, style: { color: "#CDEEF3", textDecoration: "none", fontWeight: 700, fontSize: 13 }, children: "\u2039 Kembali ke Beranda" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 76,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11.5, letterSpacing: 2, textTransform: "uppercase", color: "#F6D98A", fontWeight: 800, marginTop: 12 }, children: "Animasi Sains, Matematika & Cara Kerja Teknologi (No AI) \xB7 YouTube" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 77,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("h1", { style: { fontFamily: SERIF, fontSize: 28, lineHeight: 1.15, margin: "6px 0 6px" }, children: "\u{1F9EC} Biologi, Otak, Evolusi & Simulasi Sistem" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 78,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#DDEFF3" }, children: "Biologi, sistem imun, DNA, sel, otak, evolusi, dan simulasi sistem dari Primer, Kurzgesagt, Stated Clearly, Amoeba Sisters, MinuteEarth, TED-Ed, CGP Grey, Neural Academy, dan AsapSCIENCE. Semua animasi buatan kreator manusia, tanpa AI." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 79,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 8, marginTop: 14, fontSize: 12.5 }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,248,238,0.22)" }, children: [
          /* @__PURE__ */ jsxDEV("b", { children: "35" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 81,
            columnNumber: 152
          }, this),
          " video"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 81,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,248,238,0.22)" }, children: [
          /* @__PURE__ */ jsxDEV("b", { children: "35" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 82,
            columnNumber: 164
          }, this),
          " Inggris"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 82,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,248,238,0.22)" }, children: [
          /* @__PURE__ */ jsxDEV("b", { children: "9" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 83,
            columnNumber: 152
          }, this),
          " channel"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 83,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 80,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 75,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { style: { padding: "16px 14px 0" }, children: [
      /* @__PURE__ */ jsxDEV("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Cari judul, channel, atau topik\u2026", "aria-label": "Cari video", style: { width: "100%", boxSizing: "border-box", fontSize: 16, padding: "11px 14px", borderRadius: 12, border: "1px solid " + C.line, background: C.paper, color: C.ink, outline: "none" } }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 88,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexWrap: "wrap", gap: 7, marginTop: 10, alignItems: "center" }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 12.5, color: C.sub, fontWeight: 700, marginRight: 2 }, children: "Urutkan:" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 90,
          columnNumber: 13
        }, this),
        [["popular", "Terpopuler"], ["newest", "Terbaru"], ["long", "Durasi terpanjang"], ["short", "Durasi terpendek"], ["title", "Judul A\u2013Z"]].map(([k, l]) => /* @__PURE__ */ jsxDEV("button", { onClick: () => setSort(k), style: pill(sort === k), children: l }, k, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 92,
          columnNumber: 15
        }, this))
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 89,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12.5, color: C.sub, margin: "12px 2px 10px" }, children: [
        "Menampilkan ",
        /* @__PURE__ */ jsxDEV("b", { style: { color: C.ink }, children: list.length }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 95,
          columnNumber: 94
        }, this),
        " dari ",
        VIDEOS.length,
        " video"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 95,
        columnNumber: 11
      }, this),
      list.length > 0 ? /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 12 }, children: list.map((v) => /* @__PURE__ */ jsxDEV(Card, { v }, v[0], false, {
        fileName: "source.canvas.tsx",
        lineNumber: 98,
        columnNumber: 32
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 97,
        columnNumber: 13
      }, this) : /* @__PURE__ */ jsxDEV("div", { style: { padding: 18, borderRadius: 14, background: C.paper, border: "1px dashed " + C.line, color: C.sub, fontSize: 13.5, textAlign: "center" }, children: "Tidak ada video yang cocok. Coba kata kunci lain atau pilih bahasa \u201CSemua\u201D." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 101,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 87,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("nav", { style: { padding: "22px 16px 0", display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxDEV("a", { href: "./df918677-fa99-434b-a760-aeb17a6e640a.html", style: navLink, children: "\u2039 Cara Kerja Komputer, Chip, AI & Teknologi 3D" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 106,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("a", { href: HUB, style: navLink, children: "Beranda" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 107,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("a", { href: "./79ac8970-274a-4e3c-810b-352b1768b5e9.html", style: navLink, children: "Beranda \u203A" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 108,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 105,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("footer", { style: { padding: "16px 16px 0", fontSize: 12, lineHeight: 1.6, color: C.sub, textAlign: "center" }, children: "Data judul, channel, jumlah tayangan, dan durasi diambil dari YouTube pada 24 Des 2026. Label EN = kreator berbahasa Inggris. Semua video dianimasikan oleh kreator atau studio manusia (No AI)." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 110,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 74,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 73,
    columnNumber: 5
  }, this);
}
export {
  App as default
};
