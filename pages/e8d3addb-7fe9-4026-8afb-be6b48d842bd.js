globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};

const SHELVES = [{ "status": "completed", "no": 1, "count": 87, "kmax": 47031, "kmin": 2740, "url": "./644d9935-740a-410f-aa37-79c0b855b613.html" }, { "status": "completed", "no": 2, "count": 88, "kmax": 2731, "kmin": 1707, "url": "./faf7f01a-0a1d-42df-83af-6b3b5f2e388d.html" }, { "status": "completed", "no": 3, "count": 87, "kmax": 1693, "kmin": 1188, "url": "./0c8b15b9-5a3a-4db0-85c2-1ba1f120c248.html" }, { "status": "completed", "no": 4, "count": 85, "kmax": 1150, "kmin": 856, "url": "./371183e0-ab29-4dbe-a7d2-93d291944524.html" }, { "status": "ongoing", "no": 1, "count": 75, "kmax": 9631, "kmin": 1559, "url": "./949a1883-bf90-49f6-98ac-a159dc992575.html" }, { "status": "ongoing", "no": 2, "count": 69, "kmax": 1551, "kmin": 980, "url": "./b18fe789-f896-4731-af0d-b6eb71a1833c.html" }, { "status": "ongoing", "no": 3, "count": 69, "kmax": 972, "kmin": 751, "url": "./ed36497b-4fdf-4365-9d19-ba7a8eba2482.html" }, { "status": "ongoing", "no": 4, "count": 72, "kmax": 748, "kmin": 585, "url": "./5ad2cb2c-0195-4639-8cc9-1d9da1057fb9.html" }, { "status": "ongoing", "no": 5, "count": 68, "kmax": 584, "kmin": 484, "url": "./de998538-72ac-456f-a77d-f2b6b392595d.html" }, { "status": "ongoing", "no": 6, "count": 76, "kmax": 483, "kmin": 414, "url": "./086da21e-3e0a-41b4-b06a-b67e9d6f4263.html" }];
const TOTAL = { "completed": 347, "ongoing": 429 };
const TOP25 = [["I Would Bring You the Stars and the Moon", "GutterWitch", 47031, "11/11", "Tamat", "https://archiveofourown.org/works/62233987"], ["Hotshot", "SarcastCity", 25288, "50/50", "Tamat", "https://archiveofourown.org/works/40752774"], ["Rumours (Terrible and True)", "SunsetSharkbite", 18165, "21/21", "Tamat", "https://archiveofourown.org/works/38426080"], ["Run at the Cup.", "TheHomelyBadger", 17687, "33/33", "Tamat", "https://archiveofourown.org/works/38670828"], ["The Threads Of Fate Tangle And Twist", "Misthios", 15566, "16/16", "Tamat", "https://archiveofourown.org/works/36528271"], ["Teenage Sumprat", "SunsetSharkbite", 15254, "28/28", "Tamat", "https://archiveofourown.org/works/36793138"], ["Heavy is the Crown", "Luna_Monroe", 14624, "37/37", "Tamat", "https://archiveofourown.org/works/60133222"], ["Cerulean eyes for the damaged soul", "loveshazel", 13701, "32/32", "Tamat", "https://archiveofourown.org/works/39945543"], ["Plus One", "wiseturtlebear", 13464, "3/3", "Tamat", "https://archiveofourown.org/works/35255689"], ["Everything That\u2019s Wonderful", "SunsetSharkbite", 11291, "3/3", "Tamat", "https://archiveofourown.org/works/36549202"], ["count the ways", "sophnyx", 10850, "8/8", "Tamat", "https://archiveofourown.org/works/35825698"], ["In Good Taste", "SarcastCity", 10376, "6/6", "Tamat", "https://archiveofourown.org/works/43374126"], ["the heart's epiphany", "cityseeker", 10165, "7/7", "Tamat", "https://archiveofourown.org/works/35448292"], ["Infuriating", "SarcastCity", 9631, "19/25", "Berlanjut", "https://archiveofourown.org/works/57341497"], ["Very Good Friends", "SunsetSharkbite", 8942, "4/4", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=Very+Good+Friends&work_search%5Bcreators%5D=SunsetSharkbite"], ["Fool's game", "seultoki", 8857, "23/23", "Tamat", "https://archiveofourown.org/works/60890161"], ["For Legal Reasons, we are in love", "SunsetSharkbite", 8315, "15/15", "Tamat", "https://archiveofourown.org/works/58047325"], ["Knockout", "SarcastCity", 8229, "19/19", "Tamat", "https://archiveofourown.org/works/40406568"], ["Gaze at me with your soul", "Nekef", 7951, "20/20", "Tamat", "https://archiveofourown.org/works/62266195"], ["heart rhythms", "goldfyshie927", 7950, "11/11", "Tamat", "https://archiveofourown.org/works/36558961"], ["where you go, I'm going (so jump and I'm jumping)", "camwolfe", 7713, "30/30", "Tamat", "https://archiveofourown.org/works/61982065"], ["say i\u2019m your queen (i don\u2019t wanna leave this)", "raizldc", 7669, "27/27", "Tamat", "https://archiveofourown.org/works/57287698"], ["The Arrangement", "haLoO_HaLAy", 7467, "34/35", "Berlanjut", "https://archiveofourown.org/works/39775860"], ["I know a place", "endlessmurmurs", 7352, "14/14", "Tamat", "https://archiveofourown.org/works/35507641"], ["Physical Education", "SunsetSharkbite", 7272, "5/5", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=Physical+Education&work_search%5Bcreators%5D=SunsetSharkbite"], ["Fortuitous", "SarcastCity", 7169, "20/75", "Berlanjut", "https://archiveofourown.org/works/40996224"], ["Make Out Lessons with a Boxer", "p0etess", 7041, "8/8", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=Make+Out+Lessons+with+a+Boxer&work_search%5Bcreators%5D=p0etess"], ["be but sworn my love", "antant616", 6641, "14/14", "Tamat", "https://archiveofourown.org/works/61141498"], ["All we share is this small town", "SunsetSharkbite", 6281, "16/16", "Tamat", "https://archiveofourown.org/works/35770198"], ["Butterflies (Don't Belong in Zoos)", "AmberZ10", 6225, "27/27", "Tamat", "https://archiveofourown.org/works/36060508"], ["save the last dance for me", "panglosian", 6110, "16/16", "Tamat", "https://archiveofourown.org/works/36468745"], ["Unhinged.", "loveshazel", 5947, "18/18", "Tamat", "https://archiveofourown.org/works/41735313"], ["You burgled my friends apartment (and stole my heart).", "Whatiwatchedlast", 5937, "15/15", "Tamat", "https://archiveofourown.org/works/35300863"], ["Thaw Me Out", "Kayseix", 5851, "44/?", "Berlanjut", "https://archiveofourown.org/works/67483061"], ["They say that only Fools (believe in fairytales)", "SunsetSharkbite", 5739, "19/19", "Tamat", "https://archiveofourown.org/works/41739249"], ["like a carpenter who makes stairs", "TheHomelyBadger", 5671, "7/7", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=like+a+carpenter+who+makes+stairs&work_search%5Bcreators%5D=TheHomelyBadger"], ["Glass Houses", "Misthios", 5668, "10/10", "Tamat", "https://archiveofourown.org/works/35761555"], ['"Good girl, Cupcake"', "Frickminister", 5362, "5/5", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=%22Good+girl%2C+Cupcake%22&work_search%5Bcreators%5D=Frickminister"], ["And There Was Only One Healer", "UmbreonGurl", 5224, "13/13", "Tamat", "https://archiveofourown.org/works/35473417"], ["stream starting soon...", "velvetcaitvi", 5168, "4/4", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=stream+starting+soon...&work_search%5Bcreators%5D=velvetcaitvi"], ["On the line", "Allfyxs", 5006, "25/?", "Berlanjut", "https://archiveofourown.org/works/61231390"], ["just to know you're alive", "pigeonmom", 5003, "17/17", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=just+to+know+you%27re+alive&work_search%5Bcreators%5D=pigeonmom"], ["my words go dry (you alone keep me alive)", "commandmetobewell", 4975, "17/?", "Berlanjut", "https://archiveofourown.org/works/61132798"], ["There Is Just One Thing I Need", "SunsetSharkbite", 4680, "12/12", "Tamat", "https://archiveofourown.org/works/51965050"], ["A Family Affair", "orayofsunshine", 4651, "7/7", "Tamat", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=A+Family+Affair&work_search%5Bcreators%5D=orayofsunshine"], ["Littlest Adventures", "AMisfitToo", 4624, "42/43", "Berlanjut", "https://archiveofourown.org/works/60882421"], ["Rest & Recovery", "SarcastCity", 4570, "3/?", "Berlanjut", "https://archiveofourown.org/works/search?work_search%5Btitle%5D=Rest+%26+Recovery&work_search%5Bcreators%5D=SarcastCity"], ["Evergreen", "realbigbird", 4308, "25/25", "Tamat", "https://archiveofourown.org/works/47319685"], ["Is Love Just Violence", "Chelsayyy182", 4227, "17/17", "Tamat", "https://archiveofourown.org/works/41945715"], ["overtaken", "eightfold", 4199, "11/16", "Berlanjut", "https://archiveofourown.org/works/61268812"]];
const C = { bg: "#FBF3E8", paper: "#FFFBF5", card: "#FFFDF9", ink: "#2E2233", sub: "#6E5A66", line: "#EAD9C6", teal: "#1F5C63", tealDeep: "#143F45", copper: "#B8693A", rose: "#A8496B", chip: "#F4E6D4" };
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const SPINES_T = ["#1F4E79", "#2E6BA3", "#27567F", "#34689A"];
const SPINES_O = ["#B5623A", "#9C4468", "#C27A45", "#A8566B", "#B86E3A", "#8E4A66"];
const fmt = (n) => n.toLocaleString("id-ID");
function Spine({ shelf }) {
  const done = shelf.status === "completed";
  const color = done ? SPINES_T[(shelf.no - 1) % SPINES_T.length] : SPINES_O[(shelf.no - 1) % SPINES_O.length];
  return /* @__PURE__ */ jsxDEV("div", { "aria-hidden": "true", style: { width: 50, height: 74, flex: "0 0 auto", borderRadius: "3px 7px 7px 3px", background: color, color: "#FFF6EA", boxShadow: "inset 5px 0 0 rgba(0,0,0,0.18), inset 7px 0 0 rgba(255,255,255,0.10), 0 3px 8px rgba(70,40,30,0.22)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingLeft: 5, boxSizing: "border-box" }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 9, letterSpacing: 0.8, textTransform: "uppercase", opacity: 0.85 }, children: "Rak" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 20,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 24, fontWeight: 700, lineHeight: 1 }, children: shelf.no }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 21,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 19,
    columnNumber: 5
  }, this);
}
function ShelfCard({ shelf }) {
  const done = shelf.status === "completed";
  const label = (done ? "Rak Tamat " : "Rak Berlanjut ") + shelf.no;
  return /* @__PURE__ */ jsxDEV("a", { href: shelf.url, style: { display: "flex", gap: 14, alignItems: "center", padding: 12, background: C.card, border: "1px solid " + C.line, borderRadius: 14, textDecoration: "none", color: C.ink, boxShadow: "0 2px 8px rgba(90,50,30,0.07)" }, children: [
    /* @__PURE__ */ jsxDEV(Spine, { shelf }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 31,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 18, fontWeight: 700, color: done ? C.tealDeep : "#8A4A24" }, children: label }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 33,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13, color: C.sub, marginTop: 3 }, children: [
        /* @__PURE__ */ jsxDEV("b", { style: { color: C.ink }, children: shelf.count }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 34,
          columnNumber: 67
        }, this),
        " fanfic \xB7 ",
        fmt(shelf.kmax),
        " \u2013 ",
        fmt(shelf.kmin),
        " kudos"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 34,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12.5, color: C.teal, fontWeight: 700, marginTop: 5 }, children: "Buka rak \u2192" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 35,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 32,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 30,
    columnNumber: 5
  }, this);
}
function Stat({ n, label, color }) {
  return /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, padding: "9px 8px", borderRadius: 12, background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,246,234,0.22)", textAlign: "center" }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { fontFamily: SERIF, fontSize: 21, fontWeight: 700, color }, children: n }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 44,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12, color: "#F3E7D8" }, children: label }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 45,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 43,
    columnNumber: 5
  }, this);
}
function App() {
  const tamat = SHELVES.filter((s) => s.status === "completed");
  const lanjut = SHELVES.filter((s) => s.status === "ongoing");
  const sectionTitle = { fontFamily: SERIF, fontSize: 21, margin: "0 0 4px", color: C.tealDeep };
  return /* @__PURE__ */ jsxDEV("div", { style: { background: C.bg, color: C.ink, fontFamily: SANS, minHeight: "100vh", padding: "0 0 32px" }, children: /* @__PURE__ */ jsxDEV("div", { style: { maxWidth: 760, margin: "0 auto" }, children: [
    /* @__PURE__ */ jsxDEV("header", { style: { padding: "30px 20px 22px", background: "linear-gradient(135deg, #143F45 0%, #1F5C63 55%, #2C7570 100%)", color: "#FFF6EA", borderRadius: "0 0 22px 22px", textAlign: "center" }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#F4E3B2", fontWeight: 800 }, children: "Archive of Our Own \xB7 Caitlyn/Vi" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 58,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("h1", { style: { fontFamily: SERIF, fontSize: 30, lineHeight: 1.15, margin: "8px 0 6px" }, children: "Perpustakaan Fanfic Caitlyn/Vi" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 59,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { width: 64, height: 2, background: "#F4E3B2", margin: "8px auto 10px", opacity: 0.8 } }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 60,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 auto", maxWidth: 520, fontSize: 14, lineHeight: 1.55, color: "#F3E7D8" }, children: "Koleksi fanfiksi Caitlyn/Vi (League of Legends) yang populer dan berseri \u2014 hanya karya dengan minimal 3 chapter \u2014 dipisah menjadi rak Tamat dan rak Berlanjut. Semua sinopsis dalam bahasa Indonesia." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 61,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 8, marginTop: 16 }, children: [
        /* @__PURE__ */ jsxDEV(Stat, { n: fmt(TOTAL.completed + TOTAL.ongoing), label: "Total fanfic", color: "#FFF6EA" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 63,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Stat, { n: fmt(TOTAL.completed), label: "Tamat", color: "#F4E3B2" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 64,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(Stat, { n: fmt(TOTAL.ongoing), label: "Berlanjut", color: "#F7C9A3" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 65,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 62,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 57,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { style: { padding: "20px 16px 0" }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: sectionTitle, children: "\u2713 Rak Tamat (Completed)" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 70,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 10px", fontSize: 13, color: C.sub }, children: [
        tamat.length,
        " rak \xB7 ",
        fmt(TOTAL.completed),
        " fanfic yang sudah tamat, dari kudos terbanyak ke bawah."
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 71,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: tamat.map((s) => /* @__PURE__ */ jsxDEV(ShelfCard, { shelf: s }, s.url, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 73,
        columnNumber: 31
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 72,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 69,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { style: { padding: "22px 16px 0" }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: { ...sectionTitle, color: "#8A4A24" }, children: "\u270E Rak Berlanjut (Ongoing)" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 78,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 10px", fontSize: 13, color: C.sub }, children: [
        lanjut.length,
        " rak \xB7 ",
        fmt(TOTAL.ongoing),
        " fanfic yang masih berlanjut, dari kudos terbanyak ke bawah."
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 79,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: lanjut.map((s) => /* @__PURE__ */ jsxDEV(ShelfCard, { shelf: s }, s.url, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 81,
        columnNumber: 32
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 80,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 77,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { style: { padding: "22px 16px 0" }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: sectionTitle, children: "50 paling banyak kudos" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 86,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { padding: "6px 14px", borderRadius: 14, background: C.card, border: "1px solid " + C.line, boxShadow: "0 2px 8px rgba(90,50,30,0.07)" }, children: TOP25.map((t, i) => /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 10, alignItems: "baseline", padding: "9px 0", borderTop: i ? "1px solid " + C.line : "none" }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { fontFamily: SERIF, color: C.copper, fontWeight: 700, width: 24, flex: "0 0 auto" }, children: i + 1 }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 90,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ jsxDEV("a", { href: t[5], target: "_blank", rel: "noopener noreferrer", style: { fontFamily: SERIF, fontSize: 16, fontWeight: 700, color: C.ink, textDecoration: "none" }, children: t[0] }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 92,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12.5, color: C.sub, marginTop: 2 }, children: [
            "oleh ",
            t[1],
            " \xB7 ",
            t[3],
            " chapter \xB7 ",
            t[4]
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 93,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 91,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 12.5, color: C.sub, whiteSpace: "nowrap" }, children: [
          "\u2665 ",
          fmt(t[2])
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 95,
          columnNumber: 17
        }, this)
      ] }, t[0] + i, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 89,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 87,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 85,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { style: { padding: "22px 16px 0" }, children: /* @__PURE__ */ jsxDEV("div", { style: { padding: 14, borderRadius: 14, background: C.paper, border: "1px solid " + C.line, fontSize: 13, lineHeight: 1.6, color: C.sub }, children: [
      /* @__PURE__ */ jsxDEV("b", { style: { color: C.ink }, children: "Cara pakai:" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 103,
        columnNumber: 13
      }, this),
      " ketuk salah satu rak untuk membuka daftarnya. Di dalam rak tersedia pencarian, filter genre, filter panjang kata, dan urutan berdasarkan kudos, chapter, jumlah kata, atau yang terbaru. Judul dan nama penulis dibiarkan dalam bahasa aslinya agar mudah dikenali di AO3."
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 102,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 101,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("footer", { style: { padding: "20px 16px 0", fontSize: 12, lineHeight: 1.6, color: C.sub, textAlign: "center" }, children: [
      "Sumber: daftar karya ",
      /* @__PURE__ */ jsxDEV("a", { href: "https://archiveofourown.org/tags/Caitlyn*s*Vi%20(League%20of%20Legends)/works", target: "_blank", rel: "noopener noreferrer", style: { color: C.teal }, children: "Caitlyn/Vi (League of Legends) di AO3" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 108,
        columnNumber: 32
      }, this),
      ", diurutkan berdasarkan kudos, diambil 24 Des 2026. Hanya metadata daftar yang dicatat."
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 107,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 56,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 55,
    columnNumber: 5
  }, this);
}
export {
  App as default
};
