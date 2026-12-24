globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "ew-impulse", "name": "Impulse Wave (Gelombang Impuls 5-3-5-3-5)", "bias": "bullish", "type": "Motif", "group": "Gelombang Motif (Motive)", "d": { "p": [[4, 134], [14, 124], [58, 86], [92, 104], [160, 34], [196, 58], [262, 18], [276, 44]], "t": [{ "x": 58, "y": 78, "s": "1" }, { "x": 92, "y": 118, "s": "2" }, { "x": 160, "y": 26, "s": "3" }, { "x": 196, "y": 72, "s": "4" }, { "x": 262, "y": 12, "s": "5" }, { "x": 8, "y": 128, "s": "0", "c": "faint" }, { "x": 150, "y": 140, "s": "Struktur 5-3-5-3-5", "c": "sub" }] }, "def": "Gelombang impuls adalah gerak lima gelombang searah tren utama: gelombang 1, 3, 5 bergerak searah tren, sedangkan 2 dan 4 adalah koreksi. Ini pola dasar yang mendorong harga dalam Prinsip Gelombang Elliott.", "rules": ["Terdiri dari lima gelombang: tiga searah tren (1, 3, 5) dan dua koreksi (2, 4).", "Gelombang 2 tidak pernah melewati awal gelombang 1.", "Gelombang 3 tidak pernah menjadi gelombang terpendek di antara 1, 3, dan 5.", "Gelombang 4 tidak boleh masuk ke wilayah harga gelombang 1 (kecuali pada diagonal)."], "entry": "Setelah gelombang 2 selesai (umumnya retrace 50\u201361,8% gelombang 1) untuk mengejar gelombang 3; atau setelah gelombang 4 selesai.", "sl": "Sedikit di bawah awal gelombang 1 (untuk entri setelah gelombang 2) atau di bawah akhir gelombang 1 (untuk entri setelah gelombang 4).", "tp": "Akhir gelombang 3 / gelombang 5; gelombang 3 sering mencapai 161,8% dari panjang gelombang 1.", "stats": "Tidak ada studi statistik baku untuk hitungan gelombang; keandalan bergantung pada kepatuhan terhadap 3 aturan mutlak.", "trap": "Menghitung gelombang 4 yang overlap gelombang 1 sebagai impuls \u2014 itu melanggar aturan dan biasanya menandakan diagonal atau koreksi.", "src": "ThePatternSite \u2013 Basic Elliott Wave", "url": "https://thepatternsite.com/EWBasic.html", "kw": "impulse impuls 12345" }, { "id": "ew-ext1", "name": "Extended Wave 1 (Ekstensi Gelombang 1)", "bias": "bullish", "type": "Motif", "group": "Gelombang Motif (Motive)", "d": { "p": [[12, 126], [26, 110], [34, 118], [50, 92], [60, 102], [78, 76], [92, 112], [120, 84], [140, 96], [176, 62], [196, 76], [232, 44]], "l": [{ "a": [78, 70, 92, 70], "c": "faint" }], "t": [{ "x": 78, "y": 68, "s": "1", "c": "accent" }, { "x": 92, "y": 124, "s": "2" }, { "x": 176, "y": 54, "s": "3" }, { "x": 196, "y": 88, "s": "4" }, { "x": 232, "y": 36, "s": "5" }, { "x": 70, "y": 142, "s": "Gel. 1 memanjang (9 sub-gelombang)", "c": "sub" }] }, "def": "Ekstensi adalah gelombang impuls yang sangat panjang dengan sub-gelombang yang membesar. Pada ekstensi gelombang 1, gelombang pertama terbagi menjadi sembilan sub-gelombang, sementara gelombang 3 dan 5 berukuran normal.", "rules": ["Gelombang 1 yang berekstensi tersusun dari sembilan sub-gelombang yang mirip bentuk dan durasinya.", "Jika gelombang 1 berekstensi, gelombang 3 dan 5 tidak berekstensi.", "Sebagian besar impuls memiliki satu ekstensi (di gelombang 1, 3, atau 5); gelombang 3 paling sering berekstensi."], "entry": "Setelah koreksi gelombang 2 selesai tanpa menembus awal gelombang 1.", "sl": "Di bawah awal gelombang 1.", "tp": "Gelombang 3 dan 5 berikutnya; perhatikan kesamaan panjang gelombang non-ekstensi.", "stats": "Tidak ada statistik baku; ini pedoman struktur dari literatur Elliott Wave.", "trap": "Salah mengira sembilan sub-gelombang sebagai impuls baru yang sudah selesai, padahal baru gelombang 1.", "src": "ThePatternSite \u2013 Wave One Extension", "url": "https://thepatternsite.com/EWExtension1.html", "kw": "extension ekstensi" }, { "id": "ew-ext3", "name": "Extended Wave 3 (Ekstensi Gelombang 3)", "bias": "bullish", "type": "Motif", "group": "Gelombang Motif (Motive)", "d": { "p": [[12, 126], [44, 100], [64, 112], [84, 92], [94, 100], [112, 74], [122, 84], [142, 56], [158, 98], [188, 72], [206, 86], [250, 52]], "t": [{ "x": 44, "y": 92, "s": "1" }, { "x": 64, "y": 124, "s": "2" }, { "x": 142, "y": 48, "s": "3", "c": "accent" }, { "x": 158, "y": 110, "s": "4" }, { "x": 250, "y": 44, "s": "5" }, { "x": 110, "y": 134, "s": "Gel. 3 terpanjang & berekstensi", "c": "sub" }] }, "def": "Ekstensi gelombang 3 adalah bentuk paling umum: gelombang 3 memanjang dan terbagi menjadi sembilan sub-gelombang, sedangkan gelombang 1 dan 5 berukuran normal. Gelombang 3 biasanya menjadi bagian terkuat dari tren.", "rules": ["Ekstensi gelombang 3 tersusun dari sembilan sub-gelombang.", "Jika gelombang 3 berekstensi, gelombang 1 dan 5 tidak berekstensi.", "Gelombang 4 tidak boleh overlap gelombang 1; gelombang 3 tidak pernah terpendek.", "Ekstensi bisa memiliki ekstensi di dalamnya (extension within extension)."], "entry": "Saat sub-gelombang korektif di dalam gelombang 3 selesai, atau pada awal gelombang 3 setelah gelombang 2.", "sl": "Di bawah akhir gelombang 1 (batas overlap gelombang 4) atau di bawah awal gelombang 1.", "tp": "Ujung gelombang 3; sering 161,8% dari gelombang 1.", "stats": "Tidak ada statistik baku; gelombang 3 disebut paling sering berekstensi menurut Bulkowski/Frost & Prechter.", "trap": "Keluar terlalu awal karena mengira gelombang 3 sudah selesai saat sub-gelombangnya masih berjalan.", "src": "ThePatternSite \u2013 Wave Three Extension", "url": "https://thepatternsite.com/EWExtension3.html", "kw": "extension ekstensi" }, { "id": "ew-ext5", "name": "Extended Wave 5 (Ekstensi Gelombang 5)", "bias": "bullish", "type": "Motif", "group": "Gelombang Motif (Motive)", "d": { "p": [[10, 128], [46, 98], [68, 110], [118, 62], [140, 76], [160, 64], [172, 72], [190, 52], [202, 60], [220, 40], [232, 48], [252, 26]], "t": [{ "x": 46, "y": 90, "s": "1" }, { "x": 68, "y": 122, "s": "2" }, { "x": 118, "y": 54, "s": "3" }, { "x": 140, "y": 88, "s": "4" }, { "x": 252, "y": 18, "s": "5", "c": "accent" }, { "x": 200, "y": 134, "s": "Gel. 5 memanjang setelah gel. 3 normal", "c": "sub" }] }, "def": "Pada ekstensi gelombang 5, gelombang terakhir memanjang dan terbagi menjadi sembilan sub-gelombang, sementara gelombang 1 dan 3 normal. Bentuk ini sering muncul setelah gelombang 3 yang tidak berekstensi.", "rules": ["Ekstensi gelombang 5 tersusun dari sembilan sub-gelombang.", "Jika gelombang 5 berekstensi, gelombang 1 dan 3 tidak berekstensi.", "Gelombang 4 tidak boleh overlap gelombang 1; gelombang 3 tidak pernah menjadi gelombang aksi terpendek."], "entry": "Pada koreksi sub-gelombang di awal ekstensi gelombang 5, searah tren.", "sl": "Di bawah awal ekstensi atau di bawah akhir gelombang 4.", "tp": "Ujung ekstensi gelombang 5; waspadai pembalikan tajam setelahnya.", "stats": "Tidak ada statistik baku; ini pedoman struktur.", "trap": "Ekstensi gelombang 5 sering diakhiri pembalikan cepat; jangan mengejar beli di ujungnya.", "src": "ThePatternSite \u2013 Wave Five Extension", "url": "https://thepatternsite.com/EWExtension5.html", "kw": "extension ekstensi" }, { "id": "ew-trunc", "name": "Truncation (Wave 5 Gagal / Truncated Fifth)", "bias": "bearish", "type": "Motif / Pembalikan", "group": "Gelombang Motif (Motive)", "d": { "p": [[12, 126], [52, 84], [84, 102], [170, 30], [206, 56], [240, 42], [272, 70]], "l": [{ "a": [150, 30, 262, 30], "c": "bear" }], "t": [{ "x": 52, "y": 76, "s": "1" }, { "x": 84, "y": 116, "s": "2" }, { "x": 170, "y": 22, "s": "3" }, { "x": 206, "y": 70, "s": "4" }, { "x": 240, "y": 36, "s": "5", "c": "bear" }, { "x": 262, "y": 24, "s": "Puncak gel. 3", "c": "bear", "a": "end" }, { "x": 150, "y": 140, "s": "Gel. 5 gagal melewati gel. 3", "c": "sub" }] }, "def": "Truncation adalah gelombang motif yang gagal menyelesaikan trennya: sub-gelombang kelima tidak mampu melewati akhir gelombang ketiga. Ini tanda kelelahan tren dan sering diikuti pembalikan tajam.", "rules": ["Truncation adalah gelombang motif yang gagal menyelesaikan tren.", "Gelombang 5 tidak bergerak melewati akhir gelombang 3.", "Strukturnya tetap 5-3-5-3-5."], "entry": "Setelah harga menembus balik garis yang menghubungkan akhir gelombang 4 (konfirmasi kegagalan gelombang 5).", "sl": "Sedikit di atas puncak gelombang 5 yang gagal (untuk posisi jual).", "tp": "Awal gelombang 5 / area akhir gelombang 4, lalu lebih jauh bila tren berbalik.", "stats": "Tidak ada statistik baku; truncation digambarkan sebagai sinyal kelelahan tren.", "trap": "Menganggap gelombang 5 gagal terlalu dini sebelum struktur 5 sub-gelombangnya lengkap.", "src": "ThePatternSite \u2013 Truncation", "url": "https://thepatternsite.com/EWTruncation.html", "kw": "truncation gagal fifth" }, { "id": "ew-lead535", "name": "Leading Diagonal (Diagonal Awal 5-3-5-3-5)", "bias": "bullish", "type": "Motif / Diagonal", "group": "Gelombang Motif (Motive)", "d": { "p": [[14, 124], [70, 70], [104, 98], [160, 52], [190, 84], [236, 44], [272, 30]], "l": [{ "a": [56, 72.8, 262, 31.6] }, { "a": [86, 100.9, 246, 74.9] }], "t": [{ "x": 70, "y": 62, "s": "1" }, { "x": 104, "y": 112, "s": "2" }, { "x": 160, "y": 44, "s": "3" }, { "x": 190, "y": 98, "s": "4" }, { "x": 236, "y": 36, "s": "5" }, { "x": 140, "y": 140, "s": "Wave 4 overlap wilayah wave 1", "c": "sub" }] }, "def": "Leading diagonal adalah gelombang motif berbentuk baji yang muncul di posisi gelombang 1 sebuah impuls atau gelombang A sebuah zigzag. Gelombang 4 hampir selalu overlap gelombang 1, dan bentuk umumnya menyempit di antara dua garis tren.", "rules": ["Sub-gelombang biasanya mengikuti dua garis tren yang menyempit (converging).", "Sub-gelombang 4 sering overlap sub-gelombang 1.", "Hitungan sub-gelombang 5-3-5-3-5.", "Biasanya muncul sebagai gelombang 1 impuls atau gelombang A zigzag; setelah selesai biasanya dikoreksi dalam."], "entry": "Setelah diagonal selesai dan koreksi dalam berikutnya (gelombang 2) berakhir, searah tren baru.", "sl": "Di bawah awal diagonal (awal gelombang 1).", "tp": "Kelanjutan tren baru; gelombang 3 setelahnya biasanya kuat.", "stats": "Tidak ada statistik baku. Bulkowski menyebut subdivisi 5-3-5-3-5; Elliott Wave International mencatat contoh 3-3-3-3-3 juga ada.", "trap": "Menyebutnya sebagai koreksi tiga gelombang karena bentuknya tumpang tindih dan terlihat 'berantakan'.", "src": "ThePatternSite \u2013 Leading Diagonal", "url": "https://thepatternsite.com/EWleadingTriangle.html", "kw": "leading diagonal baji wedge" }, { "id": "ew-lead333", "name": "Leading Diagonal (Diagonal Awal 3-3-3-3-3)", "bias": "bullish", "type": "Motif / Diagonal", "group": "Gelombang Motif (Motive)", "d": { "p": [[14, 124], [70, 72], [104, 98], [160, 54], [190, 84], [236, 46], [272, 30]], "l": [{ "a": [56, 74.8, 262, 33.6] }, { "a": [86, 100.9, 246, 74.9] }], "t": [{ "x": 70, "y": 64, "s": "1" }, { "x": 104, "y": 112, "s": "2" }, { "x": 160, "y": 46, "s": "3" }, { "x": 190, "y": 98, "s": "4" }, { "x": 236, "y": 38, "s": "5" }, { "x": 140, "y": 140, "s": "Subdivisi 3-3-3-3-3 (varian)", "c": "sub" }] }, "def": "Varian leading diagonal yang seluruh sub-gelombangnya berupa 'tiga', sehingga hitungannya 3-3-3-3-3 seperti ending diagonal. Bentuknya tetap baji menyempit di posisi gelombang 1 atau A dan menandai awal tren baru.", "rules": ["Muncul di posisi gelombang 1 impuls atau gelombang A zigzag.", "Elliott Wave International: pada beberapa contoh subdivisinya tampak 3-3-3-3-3, pada dua kasus dapat dilabeli 5-3-5-3-5 \u2014 definisi ketatnya belum pasti.", "Gelombang 4 hampir selalu overlap gelombang 1 tetapi tidak melewati akhir gelombang 2.", "Leading diagonal di posisi gelombang 1 biasanya diikuti retracement yang dalam."], "entry": "Setelah koreksi dalam pasca-diagonal selesai, searah tren baru.", "sl": "Di bawah awal diagonal.", "tp": "Kelanjutan tren baru setelah koreksi gelombang 2.", "stats": "Tidak ada statistik baku; sumber berbeda soal subdivisi, jadi konfirmasi dengan struktur setelahnya.", "trap": "Memaksakan label diagonal padahal itu rangkaian gelombang 1-2 yang lazim.", "src": "Elliott Wave International \u2013 Diagonals", "url": "https://www.elliottwave.com/waveopedia/elliott-wave-pattern-diagonals/", "kw": "leading diagonal 33333" }, { "id": "ew-ending", "name": "Ending Diagonal (Diagonal Akhir / Wedge 3-3-3-3-3)", "bias": "bearish", "type": "Motif / Diagonal", "group": "Gelombang Motif (Motive)", "d": { "p": [[10, 130], [40, 112], [120, 70], [146, 86], [176, 58], [196, 74], [216, 52], [230, 64], [244, 48], [274, 110]], "l": [{ "a": [120, 70, 216, 52] }, { "a": [146, 86, 230, 64] }, { "a": [216, 52, 236, 40], "c": "bear" }], "t": [{ "x": 120, "y": 62, "s": "1" }, { "x": 146, "y": 98, "s": "2" }, { "x": 176, "y": 50, "s": "3" }, { "x": 196, "y": 86, "s": "4" }, { "x": 244, "y": 40, "s": "5" }, { "x": 40, "y": 106, "s": "Gel. 5 besar", "c": "faint", "a": "start" }, { "x": 262, "y": 104, "s": "Pembalikan tajam", "c": "bear", "a": "end" }] }, "def": "Ending diagonal atau wedge adalah gerak menyempit di antara dua garis tren yang biasanya muncul di gelombang 5 (atau gelombang C) saat gerak sebelumnya 'terlalu jauh terlalu cepat'. Semua sub-gelombangnya berupa tiga, dan setelah selesai biasanya diikuti pembalikan tajam.", "rules": ["Sub-gelombang mengikuti dua garis tren yang menyempit; hitungan 3-3-3-3-3.", "Sub-gelombang 4 sering overlap sub-gelombang 1.", "Throw-over terjadi saat harga menembus garis tren yang menghubungkan akhir sub-gelombang 1 dan 3.", "Biasanya bagian dari gelombang 5; rising ending diagonal biasanya diikuti penurunan tajam minimal kembali ke titik awalnya."], "entry": "Setelah gelombang 5 diagonal selesai dan harga berbalik menembus garis tren bawah diagonal.", "sl": "Di atas ujung gelombang 5 / throw-over (untuk posisi jual pada rising ending diagonal).", "tp": "Level awal diagonal, sering lebih jauh.", "stats": "Tidak ada statistik baku; EWI menyebut diagonal yang teridentifikasi tepat sebagai salah satu sinyal terbaik untuk pembalikan.", "trap": "Masuk berlawanan arah sebelum gelombang 5 selesai, karena throw-over bisa memperpanjang pola.", "src": "ThePatternSite \u2013 Ending Diagonal", "url": "https://thepatternsite.com/EWDiagTriangle.html", "kw": "ending diagonal wedge" }, { "id": "ew-zigzag", "name": "Zigzag (Koreksi Zigzag 5-3-5)", "bias": "bearish", "type": "Koreksi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[14, 40], [40, 30], [120, 104], [170, 76], [250, 128], [274, 100]], "t": [{ "x": 120, "y": 116, "s": "A" }, { "x": 170, "y": 68, "s": "B" }, { "x": 250, "y": 140, "s": "C" }, { "x": 40, "y": 22, "s": "Puncak tren", "c": "faint" }, { "x": 140, "y": 20, "s": "Zigzag 5-3-5: B jauh dari awal A", "c": "sub" }] }, "def": "Zigzag adalah koreksi tajam A-B-C dengan subdivisi 5-3-5. Gelombang B berakhir jauh sebelum awal gelombang A, sehingga koreksi ini menelusuri harga cukup dalam melawan tren.", "rules": ["Zigzag adalah koreksi ABC dari gelombang motif.", "Mengikuti konfigurasi sub-gelombang 5-3-5.", "Sub-gelombang B berakhir jauh dari awal sub-gelombang A.", "Dalam impuls, gelombang 2 sering berupa zigzag, sedangkan gelombang 4 jarang."], "entry": "Setelah gelombang C (lima sub-gelombang) selesai, searah tren utama yang lebih besar.", "sl": "Sedikit melewati akhir gelombang C.", "tp": "Arah tren utama; target awal di sekitar awal gelombang A.", "stats": "Tidak ada statistik baku; ini aturan struktur.", "trap": "Mengira pantulan gelombang B sebagai akhir koreksi, padahal gelombang C lima sub-gelombang masih akan turun.", "src": "Elliott Wave International \u2013 Zigzags", "url": "https://www.elliottwave.com/waveopedia/zigzags/", "kw": "zigzag koreksi" }, { "id": "ew-double-zz", "name": "Double Zigzag (Zigzag Ganda W-X-Y)", "bias": "bearish", "type": "Koreksi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[8, 30], [30, 24], [70, 76], [92, 58], [126, 100], [150, 70], [184, 112], [206, 94], [244, 134], [274, 104]], "t": [{ "x": 126, "y": 112, "s": "W" }, { "x": 150, "y": 62, "s": "X" }, { "x": 244, "y": 142, "s": "Y" }, { "x": 150, "y": 20, "s": "Double Zigzag W-X-Y", "c": "sub" }] }, "def": "Double zigzag adalah dua pola zigzag yang disambung oleh gelombang X berupa 'tiga'. Pola ini muncul terutama ketika zigzag pertama belum mencapai target koreksi yang wajar.", "rules": ["Dua pola zigzag yang digabungkan oleh gelombang X bertipe 'tiga'.", "Sub-gelombang B pada setiap zigzag berakhir jauh dari awal sub-gelombang A.", "Dilabeli W-X-Y; gelombang X selalu korektif, biasanya zigzag lain."], "entry": "Setelah zigzag kedua (Y) selesai, searah tren yang lebih besar.", "sl": "Melewati akhir gelombang Y.", "tp": "Arah tren utama setelah koreksi selesai.", "stats": "Tidak ada statistik baku; EWI menyebut formasi ini lebih jarang dibanding zigzag tunggal.", "trap": "Menganggap akhir zigzag pertama sebagai akhir koreksi, lalu terkena zigzag kedua.", "src": "ThePatternSite \u2013 Double Zigzag", "url": "https://thepatternsite.com/EWDoubleZigzag.html", "kw": "double zigzag ganda wxy" }, { "id": "ew-triple-zz", "name": "Triple Zigzag (Zigzag Tripel W-X-Y-X-Z)", "bias": "bearish", "type": "Koreksi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[6, 26], [40, 66], [56, 52], [84, 88], [100, 70], [128, 100], [144, 82], [172, 112], [188, 96], [216, 124], [232, 108], [262, 138]], "t": [{ "x": 84, "y": 100, "s": "W" }, { "x": 100, "y": 62, "s": "X" }, { "x": 172, "y": 124, "s": "Y" }, { "x": 188, "y": 88, "s": "X" }, { "x": 262, "y": 136, "s": "Z" }, { "x": 140, "y": 18, "s": "Triple Zigzag W-X-Y-X-Z", "c": "sub" }] }, "def": "Triple zigzag adalah tiga zigzag berturut-turut yang dipisahkan gelombang X. Menurut Elliott Wave International, zigzag kadang muncul dua atau paling banyak tiga kali berturut-turut, khususnya bila zigzag pertama kurang dari target normal.", "rules": ["Tiga zigzag dipisahkan oleh gelombang X bertipe 'tiga'.", "Dilabeli W-X-Y-X-Z.", "Bersudut lebih tajam dibanding kombinasi sideways (double/triple three)."], "entry": "Setelah zigzag ketiga (Z) selesai, searah tren lebih besar.", "sl": "Melewati akhir gelombang Z.", "tp": "Arah tren utama setelah koreksi selesai.", "stats": "Tidak ada statistik baku; formasi ini jarang.", "trap": "Terus melawan tren karena mengira koreksi sudah selesai di Y.", "src": "Elliott Wave International \u2013 Zigzags", "url": "https://www.elliottwave.com/waveopedia/zigzags/", "kw": "triple zigzag wxyxz" }, { "id": "ew-regular-flat", "name": "Regular Flat (Koreksi Datar Reguler 3-3-5)", "bias": "bullish", "type": "Koreksi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[12, 118], [44, 104], [96, 50], [140, 96], [186, 58], [240, 104], [274, 60]], "l": [{ "a": [84, 50, 250, 50], "c": "faint" }, { "a": [130, 96, 250, 96], "c": "faint" }], "t": [{ "x": 84, "y": 40, "s": "Awal A", "c": "faint", "a": "start" }, { "x": 140, "y": 110, "s": "A" }, { "x": 186, "y": 50, "s": "B" }, { "x": 240, "y": 118, "s": "C" }, { "x": 150, "y": 20, "s": "Regular Flat 3-3-5", "c": "sub" }] }, "def": "Regular flat adalah koreksi A-B-C bersubdivisi 3-3-5 yang bergerak menyamping. Gelombang B berakhir kira-kira di awal gelombang A, dan gelombang C berakhir sedikit melewati akhir gelombang A.", "rules": ["Struktur 3-3-5: A tiga, B tiga, C lima.", "Gelombang B berakhir dekat awal gelombang A.", "Gelombang C berakhir dekat akhir gelombang A, sering sedikit melewatinya; jika C jauh melewati A, itu zigzag.", "Flat cenderung muncul saat tren besar kuat dan sering mendahului atau mengikuti ekstensi; lebih sering di gelombang 4 daripada gelombang 2."], "entry": "Setelah gelombang C selesai di sekitar akhir gelombang A, searah tren utama.", "sl": "Sedikit melewati akhir gelombang C.", "tp": "Kelanjutan tren utama.", "stats": "Tidak ada statistik baku; flat biasanya mengoreksi lebih sedikit daripada zigzag.", "trap": "Salah melabeli gelombang A lima sub-gelombang sebagai flat \u2014 itu zigzag.", "src": "Elliott Wave International \u2013 Flats", "url": "https://www.elliottwave.com/waveopedia/flats/", "kw": "flat regular datar" }, { "id": "ew-expanded-flat", "name": "Expanded Flat (Koreksi Datar Melebar 3-3-5)", "bias": "bullish", "type": "Koreksi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[10, 112], [40, 100], [92, 62], [136, 100], [190, 34], [250, 122], [276, 70]], "l": [{ "a": [80, 62, 206, 62], "c": "faint" }, { "a": [126, 100, 262, 100], "c": "faint" }], "t": [{ "x": 92, "y": 54, "s": "Awal A", "c": "faint" }, { "x": 136, "y": 114, "s": "A" }, { "x": 190, "y": 26, "s": "B", "c": "bear" }, { "x": 250, "y": 136, "s": "C" }, { "x": 140, "y": 18, "s": "Expanded Flat: B tembus awal A, C tembus akhir A", "c": "sub" }] }, "def": "Expanded flat adalah koreksi 3-3-5 di mana gelombang B berakhir melewati awal gelombang A dan gelombang C berakhir jauh melewati akhir gelombang A. Pola ini jauh lebih umum daripada regular flat; Elliott menyebutnya 'irregular flat'. Karena B menembus puncak sebelumnya, pola ini sering menjebak trader breakout.", "rules": ["Struktur 3-3-5; gelombang A adalah tiga (jika lima, itu zigzag).", "Gelombang B berakhir melewati awal gelombang A (retrace lebih dari 100% A).", "Gelombang C berakhir melewati akhir gelombang A; jika C berhenti sebelum akhir A, itu running flat.", "Pedoman (bukan aturan): B sering berakhir di sekitar 123,6\u2013138,2% A, dan C sering sekitar 161,8% panjang A yang diproyeksikan dari akhir B."], "entry": "Setelah gelombang C lima sub-gelombang selesai di bawah akhir A, searah tren utama (beli pada expanded flat yang mengoreksi tren naik).", "sl": "Sedikit melewati akhir gelombang C.", "tp": "Target awal di sekitar awal gelombang A, lalu kelanjutan tren.", "stats": "Tidak ada statistik baku; EWI menyebut expanded flat jauh lebih umum daripada regular flat.", "trap": "Membeli breakout di atas puncak lama saat gelombang B, lalu terjebak ketika gelombang C turun menembus bawah A.", "src": "The Right Trader \u2013 Expanded Flat", "url": "https://therighttrader.com/learn/elliott-wave-and-cycles/expanded-flat", "kw": "expanded flat melebar irregular" }, { "id": "ew-running-flat", "name": "Running Flat (Koreksi Datar Berjalan 3-3-5)", "bias": "bullish", "type": "Koreksi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[10, 116], [40, 104], [92, 62], [136, 100], [196, 36], [246, 84], [276, 44]], "l": [{ "a": [80, 62, 210, 62], "c": "faint" }, { "a": [126, 100, 262, 100], "c": "faint" }], "t": [{ "x": 136, "y": 114, "s": "A" }, { "x": 196, "y": 28, "s": "B" }, { "x": 246, "y": 96, "s": "C", "c": "accent" }, { "x": 140, "y": 18, "s": "Running Flat: C gagal mencapai akhir A", "c": "sub" }] }, "def": "Running flat adalah varian langka 3-3-5: gelombang B berakhir melewati awal gelombang A seperti pada expanded flat, tetapi gelombang C gagal mencapai level akhir gelombang A. Ini menandakan kekuatan tren yang sangat besar.", "rules": ["Gelombang B berakhir melewati awal gelombang A.", "Gelombang C berakhir sebelum akhir gelombang A.", "Running flat langka, jadi pastikan kombinasi sub-gelombang 3-3-5.", "Jika gelombang B ternyata lima sub-gelombang, kemungkinan itu gelombang pertama impuls derajat lebih tinggi."], "entry": "Setelah gelombang C yang lemah selesai, searah tren utama.", "sl": "Di bawah akhir gelombang C.", "tp": "Kelanjutan tren utama yang kuat.", "stats": "Tidak ada statistik baku; EWI memperingatkan hampir tidak ada contoh nyata, jadi jangan melabelinya terlalu dini.", "trap": "Melabeli running flat terlalu cepat \u2014 EWI menyebut sembilan dari sepuluh kali hasilnya salah.", "src": "Elliott Wave International \u2013 Flats", "url": "https://www.elliottwave.com/waveopedia/flats/", "kw": "running flat" }, { "id": "ew-tri-contract", "name": "Contracting Triangle (Segitiga Menyempit A-B-C-D-E)", "bias": "bilateral", "type": "Koreksi / Konsolidasi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[10, 128], [40, 96], [56, 104], [70, 118], [104, 40], [140, 100], [176, 54], [212, 86], [246, 66], [262, 30]], "l": [{ "a": [104, 40, 250, 62] }, { "a": [70, 118, 250, 70] }], "t": [{ "x": 70, "y": 132, "s": "A" }, { "x": 104, "y": 33, "s": "B" }, { "x": 140, "y": 114, "s": "C" }, { "x": 176, "y": 47, "s": "D" }, { "x": 212, "y": 79, "s": "E" }] }, "def": "Segitiga menyempit adalah konsolidasi mendatar A-B-C-D-E yang seluruh gelombangnya berupa 'tiga'. Garis atas menurun dan garis bawah menaik sehingga pola menyempit menuju apex, lalu tren sebelumnya biasanya berlanjut.", "rules": ["Dibatasi dua garis tren yang menyempit.", "Terdiri dari lima gelombang A-B-C-D-E.", "Setiap gelombang A-B-C-D-E terdiri dari tiga sub-gelombang (3-3-3-3-3).", "Volume dan volatilitas cenderung menurun selama pola, tetapi bukan syarat."], "entry": "Setelah gelombang E selesai dan harga breakout searah tren sebelum segitiga (thrust).", "sl": "Di sisi berlawanan segitiga atau di luar gelombang E.", "tp": "Proyeksi lebar terluas segitiga dari titik breakout; tren sebelumnya biasanya berlanjut.", "stats": "Tidak ada statistik baku khusus versi Elliott; segitiga biasanya muncul sebelum gerakan terakhir tren yang lebih besar.", "trap": "Menganggap breakout palsu gelombang E sebagai akhir pola, atau trading di dalam segitiga tanpa menunggu breakout.", "src": "ThePatternSite \u2013 Symmetrical Triangle", "url": "https://thepatternsite.com/EWTriangleSymmetrical.html", "kw": "triangle segitiga abcde" }, { "id": "ew-tri-barrier", "name": "Barrier Triangle (Segitiga Penghalang / Ascending\u2013Descending)", "bias": "bilateral", "type": "Koreksi / Konsolidasi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[10, 128], [40, 96], [56, 104], [70, 118], [104, 40], [140, 118], [176, 56], [212, 118], [246, 70], [262, 30]], "l": [{ "a": [104, 40, 250, 66] }, { "a": [64, 118, 252, 118] }], "t": [{ "x": 70, "y": 132, "s": "A" }, { "x": 104, "y": 33, "s": "B" }, { "x": 140, "y": 132, "s": "C" }, { "x": 176, "y": 49, "s": "D" }, { "x": 212, "y": 132, "s": "E" }] }, "def": "Barrier triangle adalah segitiga dengan satu garis mendatar (penghalang) dan satu garis miring. Versi descending punya dasar mendatar, versi ascending punya puncak mendatar; keduanya koreksi 3-3-3-3-3.", "rules": ["Salah satu sisi mendatar (penghalang) dan sisi lain menyempit.", "Descending: dasar gelombang berada di harga yang hampir sama pada garis mendatar, puncak mengikuti garis menurun.", "Ascending: puncak hampir sama pada garis mendatar, dasar mengikuti garis menaik.", "Lima gelombang A-B-C-D-E dengan konfigurasi 3-3-3-3-3."], "entry": "Setelah gelombang E selesai dan harga breakout searah tren sebelum segitiga (thrust).", "sl": "Di sisi berlawanan segitiga atau di luar gelombang E.", "tp": "Proyeksi lebar terluas segitiga dari titik breakout; tren sebelumnya biasanya berlanjut.", "stats": "Tidak ada statistik baku khusus versi Elliott; segitiga biasanya muncul sebelum gerakan terakhir tren yang lebih besar.", "trap": "Menganggap breakout palsu gelombang E sebagai akhir pola, atau trading di dalam segitiga tanpa menunggu breakout.", "src": "ThePatternSite \u2013 Ascending Triangle (EW)", "url": "https://thepatternsite.com/EWTriangleAscending.html", "kw": "triangle segitiga abcde" }, { "id": "ew-tri-expand", "name": "Expanding Triangle (Segitiga Melebar / Reverse Symmetrical)", "bias": "bilateral", "type": "Koreksi / Konsolidasi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[10, 128], [40, 96], [56, 104], [70, 100], [104, 56], [140, 112], [176, 42], [212, 126], [246, 28], [262, 30]], "l": [{ "a": [104, 56, 240, 24] }, { "a": [70, 100, 240, 130] }], "t": [{ "x": 70, "y": 114, "s": "A" }, { "x": 104, "y": 49, "s": "B" }, { "x": 140, "y": 126, "s": "C" }, { "x": 176, "y": 35, "s": "D" }, { "x": 212, "y": 140, "s": "E" }] }, "def": "Expanding triangle (reverse symmetrical) adalah konsolidasi A-B-C-D-E yang melebar: setiap ayunan lebih besar dari sebelumnya. Semua gelombangnya berupa 'tiga'.", "rules": ["Gelombang membentuk puncak dan dasar mengikuti dua garis tren yang melebar (diverging).", "Lima gelombang A-B-C-D-E.", "Setiap gelombang A-B-C-D-E terdiri dari tiga sub-gelombang (3-3-3-3-3)."], "entry": "Setelah gelombang E selesai dan harga breakout searah tren sebelum segitiga (thrust).", "sl": "Di sisi berlawanan segitiga atau di luar gelombang E.", "tp": "Proyeksi lebar terluas segitiga dari titik breakout; tren sebelumnya biasanya berlanjut.", "stats": "Tidak ada statistik baku khusus versi Elliott; segitiga biasanya muncul sebelum gerakan terakhir tren yang lebih besar.", "trap": "Menganggap breakout palsu gelombang E sebagai akhir pola, atau trading di dalam segitiga tanpa menunggu breakout.", "src": "ThePatternSite \u2013 Reverse Symmetrical Triangle", "url": "https://thepatternsite.com/EWRevSymmetrical.html", "kw": "triangle segitiga abcde" }, { "id": "ew-tri-running", "name": "Running Triangle (Segitiga Berjalan)", "bias": "bilateral", "type": "Koreksi / Konsolidasi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[10, 128], [40, 96], [56, 104], [70, 104], [104, 44], [140, 86], [176, 56], [212, 112], [246, 72], [262, 30]], "l": [{ "a": [88, 41.3, 262, 70.3] }, { "a": [124, 56.9, 262, 187.2] }], "t": [{ "x": 70, "y": 118, "s": "A" }, { "x": 104, "y": 37, "s": "B" }, { "x": 140, "y": 79, "s": "C" }, { "x": 176, "y": 49, "s": "D" }, { "x": 212, "y": 126, "s": "E" }] }, "def": "Running triangle mirip segitiga simetris, tetapi gelombang B berjalan melewati awal gelombang A, menandakan tren besar yang kuat. EWI menyebut running triangle jauh lebih umum daripada running flat.", "rules": ["Puncak dan dasar mengikuti dua garis tren yang menyempit.", "Lima gelombang A-B-C-D-E.", "Gelombang B bergerak melewati awal gelombang A.", "Setiap gelombang terdiri dari tiga sub-gelombang (3-3-3-3-3)."], "entry": "Setelah gelombang E selesai dan harga breakout searah tren sebelum segitiga (thrust).", "sl": "Di sisi berlawanan segitiga atau di luar gelombang E.", "tp": "Proyeksi lebar terluas segitiga dari titik breakout; tren sebelumnya biasanya berlanjut.", "stats": "Tidak ada statistik baku khusus versi Elliott; segitiga biasanya muncul sebelum gerakan terakhir tren yang lebih besar.", "trap": "Menganggap breakout palsu gelombang E sebagai akhir pola, atau trading di dalam segitiga tanpa menunggu breakout.", "src": "ThePatternSite \u2013 Running Triangle", "url": "https://thepatternsite.com/EWTriangleRunning.html", "kw": "triangle segitiga abcde" }, { "id": "ew-double-three", "name": "Double Three (Kombinasi W-X-Y)", "bias": "bilateral", "type": "Koreksi / Kombinasi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[8, 124], [36, 100], [70, 60], [92, 80], [112, 56], [134, 78], [160, 50], [180, 74], [202, 52], [224, 76], [246, 50], [274, 22]], "l": [{ "a": [60, 48, 252, 48], "c": "faint" }, { "a": [84, 84, 252, 84], "c": "faint" }], "t": [{ "x": 134, "y": 90, "s": "W" }, { "x": 160, "y": 42, "s": "X" }, { "x": 246, "y": 42, "s": "Y" }, { "x": 150, "y": 140, "s": "Double Three W-X-Y (sideways)", "c": "sub" }] }, "def": "Double three adalah kombinasi menyamping dari dua pola korektif sederhana (zigzag, flat, atau segitiga) yang dihubungkan gelombang X. Kombinasi ini memperpanjang durasi koreksi setelah target harga sebagian besar tercapai.", "rules": ["Tersusun dari pola korektif sederhana: zigzag, flat, dan segitiga; segitiga hanya boleh menjadi komponen terakhir.", "Komponen dilabeli W dan Y, gelombang penghubung X.", "Umumnya mendatar; komponen biasanya berganti bentuk, misalnya flat lalu segitiga.", "Tidak pernah ada lebih dari satu zigzag atau satu segitiga dalam kombinasi."], "entry": "Setelah komponen Y selesai dan harga keluar dari rentang kombinasi searah tren besar.", "sl": "Di luar sisi berlawanan rentang kombinasi.", "tp": "Kelanjutan tren besar setelah koreksi waktu selesai.", "stats": "Tidak ada statistik baku; ini aturan struktur kombinasi.", "trap": "Mengira koreksi selesai setelah W, lalu terjebak gerakan menyamping Y.", "src": "Elliott Wave International \u2013 Combinations", "url": "https://www.elliottwave.com/waveopedia/combinations/", "kw": "double three wxy combination kombinasi" }, { "id": "ew-triple-three", "name": "Triple Three (Kombinasi W-X-Y-X-Z)", "bias": "bilateral", "type": "Koreksi / Kombinasi", "group": "Gelombang Korektif (Corrective)", "d": { "p": [[6, 120], [30, 100], [58, 62], [74, 80], [90, 58], [106, 80], [124, 54], [138, 78], [154, 56], [170, 78], [188, 52], [202, 76], [218, 54], [234, 78], [250, 52], [276, 24]], "l": [{ "a": [50, 48, 256, 48], "c": "faint" }, { "a": [66, 84, 256, 84], "c": "faint" }], "t": [{ "x": 106, "y": 90, "s": "W" }, { "x": 124, "y": 46, "s": "X" }, { "x": 170, "y": 90, "s": "Y" }, { "x": 188, "y": 44, "s": "X" }, { "x": 250, "y": 44, "s": "Z" }, { "x": 150, "y": 140, "s": "Triple Three W-X-Y-X-Z", "c": "sub" }] }, "def": "Triple three adalah kombinasi tiga pola korektif sederhana yang dihubungkan dua gelombang X. Elliott Wave International mencatat triple three mungkin hanya ada secara teoretis: dari puluhan ribu pola, penulisnya hanya ingat satu yang tidak bisa dilabeli lebih sederhana.", "rules": ["Tiga komponen korektif (W, Y, Z) dipisahkan dua gelombang X.", "Komponen berupa zigzag, flat, atau segitiga; segitiga hanya di posisi akhir.", "Karakter umumnya mendatar."], "entry": "Setelah komponen Z selesai dan harga keluar dari rentang searah tren besar.", "sl": "Di luar sisi berlawanan rentang.", "tp": "Kelanjutan tren besar.", "stats": "Tidak ada statistik baku; sangat jarang menurut EWI.", "trap": "Memaksakan label triple three padahal struktur bisa dijelaskan dengan hitungan yang lebih sederhana.", "src": "Elliott Wave International \u2013 Combinations", "url": "https://www.elliottwave.com/waveopedia/combinations/", "kw": "triple three wxyxz" }, { "id": "ew-alternation", "name": "Rule of Alternation (Aturan Alternasi Wave 2 vs 4)", "bias": "bilateral", "type": "Pedoman", "group": "Pedoman & Fibonacci", "d": { "p": [[12, 126], [60, 70], [112, 112], [190, 34], [236, 62], [274, 20]], "t": [{ "x": 60, "y": 62, "s": "1" }, { "x": 112, "y": 124, "s": "2", "c": "bear" }, { "x": 190, "y": 26, "s": "3" }, { "x": 236, "y": 74, "s": "4", "c": "accent" }, { "x": 274, "y": 14, "s": "5" }, { "x": 104, "y": 138, "s": "Gel. 2: zigzag tajam", "c": "bear" }, { "x": 236, "y": 90, "s": "Gel. 4: flat/segitiga", "c": "accent" }] }, "def": "Alternasi adalah pedoman bahwa gelombang 2 dan gelombang 4 cenderung berbeda bentuk dan kedalaman. Jika gelombang 2 tajam dan dalam (misalnya zigzag), gelombang 4 biasanya lebih dangkal dan menyamping (flat atau segitiga), dan sebaliknya.", "rules": ["Pedoman, bukan aturan mutlak: boleh tidak terpenuhi tanpa membatalkan hitungan.", "Gelombang 2 dan 4 cenderung tidak mengulang bentuk yang sama.", "Jika gelombang 2 berupa flat, gelombang 4 cenderung zigzag (menurut Bulkowski)."], "entry": "Gunakan untuk memperkirakan bentuk dan area akhir gelombang 4 setelah melihat gelombang 2.", "sl": "Sesuai struktur gelombang 4; batas aturan overlap gelombang 1.", "tp": "Gelombang 5 setelah gelombang 4 selesai.", "stats": "Tidak ada statistik baku; ini pedoman (guideline).", "trap": "Menganggap alternasi sebagai aturan wajib lalu membuang hitungan yang sebenarnya valid.", "src": "BabyPips \u2013 3 Cardinal Rules & Guidelines", "url": "https://www.babypips.com/learn/forex/the-3-cardinal-rules-and-some-guidelines", "kw": "alternation alternasi" }, { "id": "ew-equality", "name": "Equality Guideline (Pedoman Kesamaan W1 = W5)", "bias": "bullish", "type": "Pedoman", "group": "Pedoman & Fibonacci", "d": { "p": [[12, 126], [58, 80], [92, 100], [170, 40], [204, 64], [250, 20]], "l": [{ "a": [58, 80, 58, 126], "s": 1, "c": "accent" }, { "a": [204, 64, 204, 108], "s": 1, "c": "accent" }, { "a": [250, 20, 250, 64], "s": 1, "c": "accent" }], "t": [{ "x": 58, "y": 72, "s": "1" }, { "x": 92, "y": 114, "s": "2" }, { "x": 170, "y": 32, "s": "3" }, { "x": 204, "y": 78, "s": "4" }, { "x": 250, "y": 14, "s": "5" }, { "x": 140, "y": 140, "s": "Jika gel. 3 berekstensi, gel. 1 \u2248 gel. 5", "c": "sub" }] }, "def": "Pedoman kesamaan menyatakan bahwa dua gelombang motif yang tidak berekstensi cenderung sama panjang. Ketika gelombang 3 berekstensi, gelombang 1 dan 5 sering berakhir dengan panjang yang kira-kira sama.", "rules": ["Ketika gelombang 3 berekstensi, gelombang 1 dan 5 sering kira-kira sama panjang (BabyPips).", "Jika tidak sama, gelombang 5 sering berhubungan 61,8% dengan gelombang 1.", "Pedoman, bukan aturan mutlak."], "entry": "Gunakan untuk memproyeksikan area akhir gelombang 5 setelah gelombang 4 selesai.", "sl": "Di bawah akhir gelombang 4.", "tp": "Proyeksi panjang gelombang 1 dari akhir gelombang 4.", "stats": "Tidak ada statistik baku; pedoman proyeksi.", "trap": "Menganggap target kesamaan pasti tercapai dan mengabaikan divergensi atau truncation.", "src": "BabyPips \u2013 3 Cardinal Rules & Guidelines", "url": "https://www.babypips.com/learn/forex/the-3-cardinal-rules-and-some-guidelines", "kw": "equality kesamaan" }, { "id": "ew-channeling", "name": "Wave Channeling (Kanal Gelombang)", "bias": "bullish", "type": "Pedoman", "group": "Pedoman & Fibonacci", "d": { "p": [[12, 126], [58, 84], [92, 102], [170, 38], [204, 62], [258, 16]], "l": [{ "a": [92, 102, 204, 62], "s": 1, "c": "accent" }, { "a": [150, 30, 246, 6], "s": 1, "c": "accent" }, { "a": [40, 140, 120, 124], "c": "faint" }], "t": [{ "x": 58, "y": 76, "s": "1" }, { "x": 92, "y": 116, "s": "2" }, { "x": 170, "y": 30, "s": "3" }, { "x": 204, "y": 76, "s": "4" }, { "x": 258, "y": 10, "s": "5" }, { "x": 140, "y": 140, "s": "Hubungkan akhir gel. 2 & 4, paralelkan dari akhir gel. 3", "c": "sub" }] }, "def": "Channeling adalah teknik menarik garis paralel pada pola untuk memperkirakan di mana sebuah gelombang berakhir. Pada impuls, hubungkan akhir gelombang 2 dan 4 lalu gambar garis paralel melalui akhir gelombang 3 untuk mendapat area target gelombang 5.", "rules": ["Hubungkan akhir gelombang 2 dan 4; gambar paralel melalui akhir gelombang 3.", "Gelombang 5 sering berakhir di atau sedikit melewati garis kanal atas.", "Kanal adalah pedoman; gelombang yang berakhir jauh dari garis tetap sah jika aturan terpenuhi."], "entry": "Gunakan garis kanal sebagai area ambil untung atau antisipasi akhir gelombang 5.", "sl": "Sesuai struktur gelombang yang sedang berjalan.", "tp": "Garis kanal paralel di sisi berlawanan.", "stats": "Tidak ada statistik baku; pedoman.", "trap": "Menganggap sentuhan garis kanal sebagai pembalikan pasti.", "src": "Elliott Wave Insight \u2013 Elliott Wave Rules", "url": "https://elliottwaveinsight.com/elliott-wave-rules/", "kw": "channeling kanal channel" }, { "id": "ew-rules-fib", "name": "3 Aturan Mutlak Elliott Wave + Rasio Fibonacci Antar-Gelombang", "bias": "bilateral", "type": "Pedoman / Aturan", "group": "Pedoman & Fibonacci", "d": { "p": [[12, 126], [60, 78], [100, 102], [176, 32], [206, 70], [262, 18]], "l": [{ "a": [20, 126, 120, 126], "c": "bear" }, { "a": [50, 78, 222, 78], "c": "accent" }, { "a": [186, 32, 262, 32], "c": "faint" }], "t": [{ "x": 60, "y": 70, "s": "1" }, { "x": 100, "y": 116, "s": "2" }, { "x": 176, "y": 24, "s": "3" }, { "x": 206, "y": 84, "s": "4" }, { "x": 262, "y": 12, "s": "5" }, { "x": 124, "y": 138, "s": "Awal gel. 1: batas gel. 2", "c": "bear", "a": "middle" }, { "x": 276, "y": 92, "s": "Akhir gel. 1: batas gel. 4", "c": "accent", "a": "end" }] }, "def": "Ada tiga aturan yang tidak boleh dilanggar dalam pelabelan gelombang impuls. Selain itu ada pedoman Fibonacci yang membantu memperkirakan di mana gelombang korektif dan gelombang pendorong mungkin berakhir.", "rules": ["Aturan 1: gelombang 3 tidak pernah menjadi yang terpendek di antara gelombang 1, 3, dan 5.", "Aturan 2: gelombang 2 tidak pernah melewati awal gelombang 1 (tidak retrace lebih dari 100%).", "Aturan 3: gelombang 4 tidak pernah masuk ke wilayah harga gelombang 1 (kecuali diagonal).", "Pedoman Fibonacci: gelombang 2 sering retrace 50\u201361,8% gelombang 1; gelombang 4 sering 23,6\u201338,2% gelombang 3.", "Ringkasan umum: W2 \u2248 61,8% W1 \u2022 W3 \u2248 161,8% W1 \u2022 W4 \u2248 38,2% W3 \u2022 W5 \u2248 100% W1."], "entry": "Gunakan level aturan sebagai batas invalidasi hitungan; gunakan zona Fibonacci sebagai area masuk searah tren.", "sl": "Tepat di luar level aturan yang relevan (awal gelombang 1 atau akhir gelombang 1).", "tp": "Proyeksi Fibonacci gelombang berikutnya.", "stats": "Tidak ada statistik baku; aturan hanya bisa membuktikan hitungan salah, bukan membuktikan benar (BabyPips).", "trap": "Melanggar aturan tetapi tetap mempertahankan hitungan karena 'kelihatan cocok'.", "src": "BabyPips \u2013 3 Cardinal Rules & Guidelines", "url": "https://www.babypips.com/learn/forex/the-3-cardinal-rules-and-some-guidelines", "kw": "aturan rules fibonacci cardinal" }];
const META = { "num": 1, "title": "Kategori 1: Elliott Wave & Teori Gelombang", "summary": "Gelombang motif, gelombang korektif (termasuk Expanded Flat), pedoman alternasi, channeling, dan rasio Fibonacci antar-gelombang.", "intro": "Gelombang motif, gelombang korektif (termasuk Expanded Flat), pedoman alternasi, channeling, dan rasio Fibonacci antar-gelombang.", "bulk": 0 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "next": { "href": "./231724ca-9b31-4b50-8595-3227b7b95591.html", "label": "Harmonic" } };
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
  grid: "#EDE3D1",
  chart: "#FBF6EC"
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const STROKE = { ink: C.ink, faint: "#B9AD9B", sub: "#8A7F70", gold: C.gold, bull: C.accent, bear: C.bear, accent: C.accent, blue: C.blue };
const FILL = { bull: C.accent, bear: C.bear, gold: C.gold, blue: C.blue, purple: "#7A5AA6" };
const sc = (c, d = "#6B6257") => c && STROKE[c] || d;
const BIAS_LABEL = { bullish: "Bullish", bearish: "Bearish", bilateral: "Bilateral" };
const biasColor = (b) => b === "bullish" ? C.accent : b === "bearish" ? C.bear : C.gold;
function DiagramSvg({ d, uid }) {
  const mid = "ah-" + uid;
  return /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 280 148", style: { width: "100%", height: "auto", display: "block" }, role: "img", children: [
    /* @__PURE__ */ jsxDEV("defs", { children: /* @__PURE__ */ jsxDEV("marker", { id: mid, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse", children: /* @__PURE__ */ jsxDEV("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: C.ink }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 41,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 40,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 39,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("rect", { width: "280", height: "148", fill: C.chart }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 44,
      columnNumber: 7
    }, this),
    [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxDEV("line", { x1: 0, y1: i * 29.6, x2: 280, y2: i * 29.6, stroke: C.grid, strokeWidth: 0.6 }, "h" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 46,
      columnNumber: 9
    }, this)),
    [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxDEV("line", { x1: i * 40, y1: 0, x2: i * 40, y2: 148, stroke: C.grid, strokeWidth: 0.6 }, "v" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 49,
      columnNumber: 9
    }, this)),
    (d.z || []).map((z, i) => {
      const f = FILL[z.c] || C.gold;
      return /* @__PURE__ */ jsxDEV("rect", { x: z.r[0], y: z.r[1], width: z.r[2], height: z.r[3], fill: f, fillOpacity: 0.18, stroke: f, strokeOpacity: 0.5, strokeWidth: 0.7, rx: 2 }, "z" + i, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 53,
        columnNumber: 16
      }, this);
    }),
    (d.l || []).map((l, i) => /* @__PURE__ */ jsxDEV("line", { x1: l.a[0], y1: l.a[1], x2: l.a[2], y2: l.a[3], stroke: sc(l.c), strokeWidth: 1.1, strokeDasharray: l.s ? void 0 : "4 3" }, "l" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 56,
      columnNumber: 9
    }, this)),
    d.p ? /* @__PURE__ */ jsxDEV("polyline", { points: d.p.map((q) => q[0] + "," + q[1]).join(" "), fill: "none", stroke: C.ink, strokeWidth: 1.8, strokeLinejoin: "round", strokeLinecap: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 58,
      columnNumber: 14
    }, this) : null,
    d.p2 ? /* @__PURE__ */ jsxDEV("polyline", { points: d.p2.map((q) => q[0] + "," + q[1]).join(" "), fill: "none", stroke: C.blue, strokeWidth: 1.8, strokeLinejoin: "round", strokeLinecap: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 59,
      columnNumber: 15
    }, this) : null,
    d.p3 ? /* @__PURE__ */ jsxDEV("polyline", { points: d.p3.map((q) => q[0] + "," + q[1]).join(" "), fill: "none", stroke: C.gold, strokeWidth: 1.8, strokeLinejoin: "round", strokeLinecap: "round" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 60,
      columnNumber: 15
    }, this) : null,
    (d.k || []).map((k, i) => {
      const up = k[2] < k[1];
      const cc = up ? C.accent : C.bear;
      const top = Math.min(k[1], k[2]);
      const bh = Math.max(Math.abs(k[2] - k[1]), 1.2);
      return /* @__PURE__ */ jsxDEV("g", { children: [
        /* @__PURE__ */ jsxDEV("line", { x1: k[0], y1: k[3], x2: k[0], y2: k[4], stroke: cc, strokeWidth: 1.2 }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 68,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("rect", { x: k[0] - k[5] / 2, y: top, width: k[5], height: bh, fill: up ? C.chart : cc, stroke: cc, strokeWidth: 1.2 }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 69,
          columnNumber: 13
        }, this)
      ] }, "k" + i, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 67,
        columnNumber: 11
      }, this);
    }),
    (d.a || []).map((a, i) => /* @__PURE__ */ jsxDEV("line", { x1: a.a[0], y1: a.a[1], x2: a.a[2], y2: a.a[3], stroke: sc(a.c, C.accent), strokeWidth: 1.6, markerEnd: "url(#" + mid + ")" }, "a" + i, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 74,
      columnNumber: 9
    }, this)),
    (d.t || []).map((t, i) => /* @__PURE__ */ jsxDEV(
      "text",
      {
        x: t.x,
        y: t.y,
        fontSize: t.z || 10,
        fontFamily: SANS,
        fontWeight: 700,
        textAnchor: t.a === "start" ? "start" : t.a === "end" ? "end" : "middle",
        fill: sc(t.c, C.ink),
        stroke: C.chart,
        strokeWidth: 2.6,
        strokeLinejoin: "round",
        paintOrder: "stroke",
        children: t.s
      },
      "t" + i,
      false,
      {
        fileName: "source.canvas.tsx",
        lineNumber: 77,
        columnNumber: 9
      },
      this
    ))
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 38,
    columnNumber: 5
  }, this);
}
const pill = (active) => ({
  border: "1px solid " + (active ? C.accentDeep : C.line),
  background: active ? C.accentDeep : C.paper,
  color: active ? "#FFFDF8" : C.sub,
  borderRadius: 999,
  padding: "7px 13px",
  fontSize: 13,
  fontFamily: SANS,
  fontWeight: 600,
  cursor: "pointer",
  whiteSpace: "nowrap"
});
const navLink = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  padding: "7px 11px",
  borderRadius: 10,
  border: "1px solid " + C.line,
  background: C.paper,
  color: C.accentDeep,
  fontSize: 12.5,
  fontWeight: 600,
  textDecoration: "none",
  fontFamily: SANS
};
function Block({ title, children, tone }) {
  return /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 12 }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 11.5, letterSpacing: 0.6, textTransform: "uppercase", fontWeight: 700, color: tone || C.gold, marginBottom: 4 }, children: title }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 103,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 14, lineHeight: 1.55, color: C.ink }, children }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 104,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 102,
    columnNumber: 5
  }, this);
}
function Card({ p, n }) {
  const bc = biasColor(p.bias);
  return /* @__PURE__ */ jsxDEV("article", { id: p.id, style: { background: C.paper, border: "1px solid " + C.line, borderRadius: 18, overflow: "hidden", boxShadow: "0 1px 0 rgba(42,38,32,0.04)" }, children: [
    /* @__PURE__ */ jsxDEV("div", { style: { padding: "14px 14px 10px" }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 11, fontWeight: 700, color: C.faint, padding: "3px 0" }, children: [
          "#",
          n
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 115,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 11, fontWeight: 700, color: "#FFFDF8", background: bc, borderRadius: 999, padding: "3px 9px" }, children: BIAS_LABEL[p.bias] }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 116,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 11, fontWeight: 700, color: C.accentDeep, background: C.chip, borderRadius: 999, padding: "3px 9px" }, children: p.type }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 117,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 114,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("h3", { style: { margin: 0, fontFamily: SERIF, fontSize: 19, lineHeight: 1.3, color: C.ink }, children: p.name }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 119,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12, color: C.faint, marginTop: 3 }, children: p.group }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 120,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 113,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { margin: "0 12px", border: "1px solid " + C.line, borderRadius: 12, overflow: "hidden", background: C.chart }, children: /* @__PURE__ */ jsxDEV(DiagramSvg, { d: p.d, uid: p.id }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 123,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 122,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { padding: "2px 14px 16px" }, children: [
      p.fib && p.fib.length > 0 ? /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }, children: p.fib.map((f, i) => /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 12, border: "1px solid #E2CFA6", background: "#FBF3E1", color: "#6E4F17", borderRadius: 8, padding: "4px 8px" }, children: [
        /* @__PURE__ */ jsxDEV("b", { children: f[0] }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 130,
          columnNumber: 17
        }, this),
        " ",
        f[1]
      ] }, i, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 129,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 127,
        columnNumber: 11
      }, this) : null,
      /* @__PURE__ */ jsxDEV(Block, { title: "Definisi & Cara Kerja", children: p.def }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 135,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { title: "Aturan Struktur & Rasio Kunci", children: /* @__PURE__ */ jsxDEV("ul", { style: { margin: 0, paddingLeft: 18 }, children: p.rules.map((r, i) => /* @__PURE__ */ jsxDEV("li", { style: { marginBottom: 3 }, children: r }, i, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 139,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 137,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 136,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { title: "Setup Trading", children: /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gap: 6 }, children: [["Entry", p.entry, C.blue], ["Stop Loss (Invalidasi)", p.sl, C.bear], ["Target (TP)", p.tp, C.accent]].map((row, i) => /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 8, alignItems: "flex-start", background: C.bg, borderRadius: 10, padding: "7px 9px" }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { flex: "0 0 auto", fontSize: 11, fontWeight: 800, color: row[2], minWidth: 62, paddingTop: 2 }, children: row[0] }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 147,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { fontSize: 13.5 }, children: row[1] }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 148,
          columnNumber: 17
        }, this)
      ] }, i, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 146,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 144,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 143,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { title: "Statistik / Catatan Sumber", tone: p.stats.indexOf("Statistik Bulkowski") === 0 ? C.accentDeep : C.gold, children: /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13.5, color: C.sub }, children: p.stats }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 154,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 153,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(Block, { title: "Jebakan Umum", tone: C.bear, children: /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 13.5 }, children: p.trap }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 157,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 156,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("a", { href: p.url, target: "_blank", rel: "noopener noreferrer", style: { display: "inline-block", marginTop: 14, padding: "9px 13px", borderRadius: 10, background: C.accentDeep, color: "#FFFDF8", fontSize: 13, fontWeight: 700, textDecoration: "none" }, children: [
        "Tautan Sumber: ",
        p.src,
        " \u2197"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 159,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 125,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 112,
    columnNumber: 5
  }, this);
}
const FILTERS = [
  { id: "semua", label: "Semua" },
  { id: "bullish", label: "Bullish" },
  { id: "bearish", label: "Bearish" },
  { id: "bilateral", label: "Bilateral" },
  { id: "reversal", label: "Reversal" },
  { id: "continuation", label: "Continuation" }
];
function matchesFilter(p, f) {
  if (f === "semua") return true;
  if (f === "bullish" || f === "bearish" || f === "bilateral") return p.bias === f;
  const t = p.type.toLowerCase();
  if (f === "reversal") return t.indexOf("reversal") >= 0 || t.indexOf("pembalikan") >= 0;
  if (f === "continuation") return t.indexOf("continuation") >= 0 || t.indexOf("kelanjutan") >= 0;
  return true;
}
function NavBar() {
  return /* @__PURE__ */ jsxDEV("nav", { style: { display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }, children: [
    /* @__PURE__ */ jsxDEV("a", { href: NAV.hub, style: { ...navLink, background: C.accentDeep, color: "#FFFDF8", borderColor: C.accentDeep }, children: "\u2190 Kembali ke Hub" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 188,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      NAV.prev ? /* @__PURE__ */ jsxDEV("a", { href: NAV.prev.href, style: navLink, children: [
        "\u2039 Sebelumnya: ",
        NAV.prev.label
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 190,
        columnNumber: 21
      }, this) : null,
      NAV.next ? /* @__PURE__ */ jsxDEV("a", { href: NAV.next.href, style: navLink, children: [
        "Berikutnya: ",
        NAV.next.label,
        " \u203A"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 191,
        columnNumber: 21
      }, this) : null
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 189,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 187,
    columnNumber: 5
  }, this);
}
function App() {
  const [q, setQ] = useState("");
  const [f, setF] = useState("semua");
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PATTERNS.filter((p) => {
      if (!matchesFilter(p, f)) return false;
      if (!s) return true;
      const hay = [p.name, p.type, p.group, p.def, p.kw, p.stats, p.rules.join(" "), (p.fib || []).map((x) => x.join(" ")).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(s) >= 0;
    });
  }, [q, f]);
  const groups = useMemo(() => {
    const out = [];
    shown.forEach((p) => {
      const last = out[out.length - 1];
      if (last && last.g === p.group) last.items.push(p);
      else out.push({ g: p.group, items: [p] });
    });
    return out;
  }, [shown]);
  return /* @__PURE__ */ jsxDEV(Page, { title: META.title, summary: META.summary, width: "wide", children: /* @__PURE__ */ jsxDEV("div", { style: { background: C.bg, margin: "-8px -4px 0", padding: "4px 0 24px", fontFamily: SANS, color: C.ink }, children: [
    /* @__PURE__ */ jsxDEV(NavBar, {}, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 222,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("header", { style: { marginTop: 14, padding: "20px 16px", borderRadius: 20, background: "linear-gradient(135deg, #1E4D3A 0%, #2F7657 60%, #3E8A68 100%)", color: "#FFFDF8" }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: { fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase", opacity: 0.85, fontWeight: 700 }, children: [
        "Ensiklopedia Pola Trading Lengkap \xB7 Kategori ",
        META.num,
        " dari 10"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 224,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("h1", { style: { margin: "6px 0 6px", fontFamily: SERIF, fontSize: 26, lineHeight: 1.2 }, children: META.title }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 225,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.5, opacity: 0.95 }, children: META.intro }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 226,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }, children: [
        /* @__PURE__ */ jsxDEV("span", { style: { background: "rgba(255,253,248,0.16)", borderRadius: 999, padding: "5px 11px", fontSize: 12.5, fontWeight: 700 }, children: [
          PATTERNS.length,
          " pola"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 228,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { style: { background: "rgba(255,253,248,0.16)", borderRadius: 999, padding: "5px 11px", fontSize: 12.5, fontWeight: 700 }, children: [
          META.bulk,
          " pola dengan statistik Bulkowski"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 229,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 227,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 223,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 14, background: C.paper, border: "1px solid " + C.line, borderRadius: 16, padding: 12 }, children: [
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          value: q,
          onChange: (e) => setQ(e.target.value),
          placeholder: "Cari nama pola, rasio, istilah\u2026 (mis. 0.786, spring, doji)",
          "aria-label": "Cari pola",
          style: { width: "100%", boxSizing: "border-box", padding: "11px 12px", borderRadius: 12, border: "1px solid " + C.line, background: C.bg, fontSize: 14, color: C.ink, fontFamily: SANS, outline: "none" }
        },
        void 0,
        false,
        {
          fileName: "source.canvas.tsx",
          lineNumber: 234,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 7, flexWrap: "wrap", marginTop: 10 }, children: FILTERS.map((x) => /* @__PURE__ */ jsxDEV("button", { type: "button", onClick: () => setF(x.id), style: pill(f === x.id), children: x.label }, x.id, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 243,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 241,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 9, fontSize: 12.5, color: C.sub }, children: [
        "Menampilkan ",
        shown.length,
        " dari ",
        PATTERNS.length,
        " pola."
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 246,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 233,
      columnNumber: 9
    }, this),
    shown.length === 0 ? /* @__PURE__ */ jsxDEV("div", { style: { marginTop: 16, padding: 18, borderRadius: 14, background: C.paper, border: "1px dashed " + C.line, color: C.sub, fontSize: 14 }, children: "Tidak ada pola yang cocok. Coba kata kunci lain atau pilih filter \u201CSemua\u201D." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 250,
      columnNumber: 11
    }, this) : null,
    groups.map((grp) => /* @__PURE__ */ jsxDEV("section", { style: { marginTop: 22 }, children: [
      /* @__PURE__ */ jsxDEV("h2", { style: { margin: "0 0 10px", fontFamily: SERIF, fontSize: 20, color: C.accentDeep, borderBottom: "2px solid " + C.line, paddingBottom: 6 }, children: [
        grp.g,
        " ",
        /* @__PURE__ */ jsxDEV("span", { style: { fontFamily: SANS, fontSize: 13, color: C.faint, fontWeight: 600 }, children: [
          "\xB7 ",
          grp.items.length,
          " pola"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 258,
          columnNumber: 23
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 257,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 330px), 1fr))", gap: 14 }, children: grp.items.map((p) => /* @__PURE__ */ jsxDEV(Card, { p, n: PATTERNS.indexOf(p) + 1 }, p.id, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 262,
        columnNumber: 17
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 260,
        columnNumber: 13
      }, this)
    ] }, grp.g, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 256,
      columnNumber: 11
    }, this)),
    /* @__PURE__ */ jsxDEV("footer", { style: { marginTop: 26 }, children: [
      /* @__PURE__ */ jsxDEV("p", { style: { fontSize: 12, color: C.faint, lineHeight: 1.5 }, children: "Diagram bersifat skematis untuk membantu mengenali bentuk pola. Statistik dikutip dari sumber yang tertaut pada tiap kartu dan bukan jaminan hasil trading." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 269,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(NavBar, {}, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 272,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 268,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 221,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 220,
    columnNumber: 5
  }, this);
}
export {
  App as default
};
