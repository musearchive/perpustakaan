globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "wy-acc1", "name": "Wyckoff Accumulation Schematic #1 (Akumulasi dengan Spring)", "bias": "bullish", "type": "Akumulasi", "group": "Metode Wyckoff", "d": { "p": [[6, 30], [26, 52], [40, 70], [52, 104], [66, 72], [80, 80], [96, 100], [112, 76], [128, 98], [142, 80], [158, 100], [172, 124], [184, 96], [196, 76], [208, 62], [220, 50], [232, 66], [246, 40], [270, 18]], "z": [{ "r": [48, 66, 186, 40], "c": "blue" }], "l": [{ "a": [46, 68, 238, 68], "c": "bear" }, { "a": [46, 104, 238, 104], "c": "bull" }], "t": [{ "x": 52, "y": 116, "s": "SC", "c": "bear" }, { "x": 66, "y": 62, "s": "AR", "c": "sub" }, { "x": 96, "y": 112, "s": "ST", "c": "sub" }, { "x": 172, "y": 138, "s": "Spring", "c": "bull" }, { "x": 208, "y": 54, "s": "SOS", "c": "bull" }, { "x": 232, "y": 80, "s": "LPS", "c": "bull" }, { "x": 262, "y": 12, "s": "Markup", "c": "bull", "a": "end", "z": 8.5 }] }, "def": "Skema akumulasi Wyckoff menggambarkan fase ketika pelaku besar mengumpulkan posisi setelah tren turun. Pada Schematic #1 terjadi spring: harga turun sebentar di bawah support trading range lalu kembali masuk ke dalam range.", "rules": ["Fase A menghentikan tren turun: PS, SC (selling climax), AR (automatic rally), ST (secondary test).", "Fase B membangun 'cause'; volume pada ayunan turun cenderung mengecil.", "Fase C: spring menembus support lalu ditutup kembali di dalam TR; spring bervolume rendah menandakan supply habis.", "Fase D: SOS (sign of strength) dan LPS (last point of support); Fase E: markup keluar dari TR."], "entry": "Beli pada spring/test bervolume rendah, atau pada LPS setelah SOS.", "sl": "Di bawah low spring.", "tp": "Target dihitung dari lebar TR (cause) dengan metode Point & Figure, minimal resistance atas TR.", "stats": "Tidak ada statistik baku; Wyckoff Analytics menjelaskan spring/shakeout biasanya terjadi di akhir TR tetapi tidak wajib.", "trap": "Menganggap setiap tembusan support sebagai spring tanpa melihat close kembali ke dalam range dan volume.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "wyckoff akumulasi spring schematic" }, { "id": "wy-acc2", "name": "Wyckoff Accumulation Schematic #2 (Akumulasi tanpa Spring)", "bias": "bullish", "type": "Akumulasi", "group": "Metode Wyckoff", "d": { "p": [[6, 30], [26, 52], [40, 70], [52, 104], [66, 72], [80, 80], [96, 100], [112, 76], [128, 98], [142, 82], [156, 92], [170, 74], [184, 64], [200, 72], [214, 56], [226, 64], [242, 42], [270, 18]], "z": [{ "r": [48, 66, 186, 40], "c": "blue" }], "l": [{ "a": [46, 68, 238, 68], "c": "bear" }, { "a": [46, 104, 238, 104], "c": "bull" }], "t": [{ "x": 52, "y": 116, "s": "SC", "c": "bear" }, { "x": 66, "y": 62, "s": "AR", "c": "sub" }, { "x": 96, "y": 112, "s": "ST", "c": "sub" }, { "x": 170, "y": 64, "s": "SOS", "c": "bull" }, { "x": 200, "y": 86, "s": "LPS", "c": "bull" }, { "x": 140, "y": 140, "s": "Tanpa Spring", "c": "sub" }, { "x": 262, "y": 12, "s": "Markup", "c": "bull", "a": "end", "z": 8.5 }] }, "def": "Pada Accumulation Schematic #2, pengujian supply terjadi lebih tinggi di dalam trading range tanpa spring atau shakeout. Identifikasi Fase C pada skema ini lebih menantang.", "rules": ["Fase A sama: PS, SC, AR, ST.", "Tidak ada spring; pengujian supply terjadi lebih tinggi di dalam TR.", "SOS dan LPS pada Fase D menandai dominasi demand.", "Fase E: harga meninggalkan TR dalam markup."], "entry": "Beli pada LPS setelah SOS.", "sl": "Di bawah LPS atau support TR.", "tp": "Resistance atas TR lalu proyeksi cause.", "stats": "Tidak ada statistik baku; sumber: Wyckoff Analytics.", "trap": "Menunggu spring yang tidak pernah terjadi sehingga melewatkan LPS.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "wyckoff akumulasi schematic 2" }, { "id": "wy-dist1", "name": "Wyckoff Distribution Schematic #1 (Distribusi dengan UTAD)", "bias": "bearish", "type": "Distribusi", "group": "Metode Wyckoff", "d": { "p": [[6, 118], [26, 96], [40, 78], [52, 44], [66, 76], [80, 68], [96, 48], [112, 72], [128, 50], [142, 68], [158, 48], [172, 24], [184, 52], [196, 72], [208, 86], [220, 98], [232, 82], [246, 108], [270, 130]], "z": [{ "r": [48, 42, 186, 40], "c": "purple" }], "l": [{ "a": [46, 44, 238, 44], "c": "bear" }, { "a": [46, 80, 238, 80], "c": "bull" }], "t": [{ "x": 52, "y": 34, "s": "BC", "c": "bull" }, { "x": 66, "y": 90, "s": "AR", "c": "sub" }, { "x": 96, "y": 38, "s": "ST", "c": "sub" }, { "x": 172, "y": 16, "s": "UTAD", "c": "bear" }, { "x": 208, "y": 98, "s": "SOW", "c": "bear" }, { "x": 232, "y": 70, "s": "LPSY", "c": "bear" }, { "x": 262, "y": 142, "s": "Markdown", "c": "bear", "a": "end", "z": 8.5 }] }, "def": "Skema distribusi menggambarkan fase ketika pelaku besar melepas posisi setelah tren naik. Pada Schematic #1 terdapat UTAD (upthrust after distribution): harga menembus resistance lalu kembali masuk ke trading range.", "rules": ["Fase A: PSY (preliminary supply), BC (buying climax), AR (automatic reaction), ST.", "Fase B membangun cause untuk tren turun; pelaku besar adalah net seller.", "Fase C: UT atau UTAD menguji demand tersisa; ini bull trap.", "Fase D: SOW dan LPSY; Fase E: markdown."], "entry": "Jual setelah UTAD, atau lebih aman pada LPSY di Fase D.", "sl": "Di atas high UTAD.", "tp": "Support bawah TR lalu proyeksi cause.", "stats": "Tidak ada statistik baku; Wyckoff Analytics menyebut UTAD tidak wajib.", "trap": "Short terlalu awal setelah satu UT karena pelaku besar bisa membuat beberapa UT.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "wyckoff distribusi utad" }, { "id": "wy-dist2", "name": "Wyckoff Distribution Schematic #2 (Distribusi tanpa UTAD)", "bias": "bearish", "type": "Distribusi", "group": "Metode Wyckoff", "d": { "p": [[6, 118], [26, 96], [40, 78], [52, 44], [66, 76], [80, 68], [96, 48], [112, 72], [128, 50], [142, 66], [156, 56], [170, 74], [184, 84], [200, 76], [214, 92], [226, 84], [242, 106], [270, 130]], "z": [{ "r": [48, 42, 186, 40], "c": "purple" }], "l": [{ "a": [46, 44, 238, 44], "c": "bear" }, { "a": [46, 80, 238, 80], "c": "bull" }], "t": [{ "x": 52, "y": 34, "s": "BC", "c": "bull" }, { "x": 66, "y": 90, "s": "AR", "c": "sub" }, { "x": 96, "y": 38, "s": "ST", "c": "sub" }, { "x": 156, "y": 46, "s": "UT", "c": "bear" }, { "x": 214, "y": 104, "s": "SOW", "c": "bear" }, { "x": 140, "y": 140, "s": "Tanpa UTAD", "c": "sub" }, { "x": 262, "y": 142, "s": "Markdown", "c": "bear", "a": "end", "z": 8.5 }] }, "def": "Pada Distribution Schematic #2 tidak ada UTAD. Demand bisa sangat lemah sehingga harga tidak mencapai level BC atau ST awal, dan pengujian demand Fase C berupa UT pada lower high di dalam TR.", "rules": ["Tidak ada UTAD.", "Fase C dapat berupa UT pada lower high di dalam TR.", "SOW dan LPSY menandai dominasi supply.", "Breakdown support sering dites kembali dengan rally yang gagal."], "entry": "Jual pada LPSY atau saat rally gagal di bekas support setelah breakdown.", "sl": "Di atas LPSY / high UT.", "tp": "Proyeksi cause ke bawah.", "stats": "Tidak ada statistik baku; sumber: Wyckoff Analytics.", "trap": "Menganggap distribusi hanya valid jika ada UTAD.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "wyckoff distribusi schematic 2" }, { "id": "wy-reacc", "name": "Wyckoff Re-Accumulation (Akumulasi Ulang)", "bias": "bullish", "type": "Kelanjutan", "group": "Metode Wyckoff", "d": { "p": [[6, 120], [24, 96], [40, 72], [56, 60], [72, 92], [88, 70], [104, 94], [120, 72], [136, 96], [150, 116], [162, 90], [176, 70], [190, 60], [204, 74], [218, 56], [236, 36], [270, 16]], "z": [{ "r": [52, 58, 170, 44], "c": "blue" }], "l": [{ "a": [50, 60, 226, 60], "c": "bear" }, { "a": [50, 98, 226, 98], "c": "bull" }], "t": [{ "x": 56, "y": 50, "s": "Tren naik", "c": "sub", "a": "start" }, { "x": 150, "y": 130, "s": "Spring", "c": "bull" }, { "x": 190, "y": 52, "s": "SOS", "c": "bull" }, { "x": 204, "y": 88, "s": "LPS", "c": "bull" }] }, "def": "Re-accumulation adalah trading range yang terbentuk di tengah tren naik yang lebih besar, tempat pelaku besar mengambil untung sebagian dan menambah posisi. Fase B\u2013E biasanya lebih singkat dan lebih kecil dibanding akumulasi utama.", "rules": ["Terjadi dalam tren naik jangka panjang.", "Pada re-accumulation, titik PS, SC, dan ST tidak terlihat di Fase A; Fase A lebih mirip awal distribusi.", "TR re-accumulation kadang disebut 'stepping stones' menuju target lebih tinggi."], "entry": "Beli pada spring/LPS di dalam TR re-accumulation.", "sl": "Di bawah support TR atau spring.", "tp": "Kelanjutan markup.", "stats": "Tidak ada statistik baku; sumber: Wyckoff Analytics.", "trap": "Mengira konsolidasi di tengah tren naik sebagai distribusi.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "re-accumulation akumulasi ulang" }, { "id": "wy-redist", "name": "Wyckoff Re-Distribution (Distribusi Ulang)", "bias": "bearish", "type": "Kelanjutan", "group": "Metode Wyckoff", "d": { "p": [[6, 28], [24, 52], [40, 76], [56, 88], [72, 56], [88, 78], [104, 54], [120, 76], [136, 52], [150, 32], [162, 58], [176, 78], [190, 88], [204, 74], [218, 92], [236, 112], [270, 132]], "z": [{ "r": [52, 46, 170, 44], "c": "purple" }], "l": [{ "a": [50, 48, 226, 48], "c": "bear" }, { "a": [50, 90, 226, 90], "c": "bull" }], "t": [{ "x": 56, "y": 98, "s": "Tren turun", "c": "sub", "a": "start" }, { "x": 150, "y": 22, "s": "UTAD", "c": "bear" }, { "x": 190, "y": 100, "s": "SOW", "c": "bear" }, { "x": 204, "y": 62, "s": "LPSY", "c": "bear" }] }, "def": "Re-distribution adalah trading range di dalam tren turun yang lebih besar, tempat pelaku besar melanjutkan distribusi. Fase A bisa terlihat seperti awal akumulasi dengan aksi klimaks ke bawah.", "rules": ["Terjadi dalam tren turun yang lebih besar.", "Fase A dapat menyerupai awal akumulasi.", "Fase B\u2013E dianalisis mirip dengan distribusi di puncak pasar."], "entry": "Jual pada UTAD/LPSY di dalam TR re-distribution.", "sl": "Di atas resistance TR atau UTAD.", "tp": "Kelanjutan markdown.", "stats": "Tidak ada statistik baku; sumber: Wyckoff Analytics.", "trap": "Mengira konsolidasi di tengah tren turun sebagai akumulasi.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "re-distribution distribusi ulang" }, { "id": "wy-spring", "name": "Spring & Shakeout Setup (Spring dan Shakeout)", "bias": "bullish", "type": "Likuiditas / Akumulasi", "group": "Metode Wyckoff", "d": { "p": [[8, 40], [40, 70], [64, 104], [88, 80], [112, 102], [136, 82], [160, 104], [176, 128], [190, 100], [206, 76], [224, 60], [244, 40], [270, 20]], "z": [{ "r": [56, 76, 150, 32], "c": "blue" }], "l": [{ "a": [50, 78, 214, 78], "c": "bear" }, { "a": [50, 106, 214, 106], "c": "bull" }], "t": [{ "x": 176, "y": 142, "s": "Spring", "c": "bull" }, { "x": 206, "y": 66, "s": "SOS", "c": "bull" }, { "x": 64, "y": 116, "s": "SC", "c": "bear" }], "a": [{ "a": [214, 62, 240, 34], "c": "bull" }] }, "def": "Spring adalah gerakan harga di bawah support trading range yang cepat berbalik dan ditutup kembali di dalam range. Terminal shakeout di akhir TR akumulasi seperti 'spring on steroids'. Spring adalah contoh bear trap.", "rules": ["Harga menembus support TR lalu kembali ditutup di dalam TR.", "Spring bervolume rendah menandakan supply kemungkinan habis.", "Spring sering diikuti satu atau lebih test; test yang berhasil membuat higher low dengan volume lebih kecil.", "SOS setelah spring memvalidasi analisis."], "entry": "Beli pada spring bervolume rendah atau pada test setelahnya.", "sl": "Di bawah low spring.", "tp": "Resistance atas TR lalu kelanjutan markup.", "stats": "Tidak ada statistik baku; sumber: Wyckoff Analytics.", "trap": "Membeli saat harga masih berada di bawah support tanpa close kembali ke dalam range.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "spring shakeout wyckoff" }, { "id": "wy-utad", "name": "Upthrust After Distribution (UTAD / Upthrust Setelah Distribusi)", "bias": "bearish", "type": "Likuiditas / Distribusi", "group": "Metode Wyckoff", "d": { "p": [[8, 108], [40, 78], [64, 44], [88, 68], [112, 46], [136, 66], [160, 44], [176, 20], [190, 48], [206, 72], [224, 88], [244, 108], [270, 128]], "z": [{ "r": [56, 40, 150, 32], "c": "purple" }], "l": [{ "a": [50, 42, 214, 42], "c": "bear" }, { "a": [50, 70, 214, 70], "c": "bull" }], "t": [{ "x": 176, "y": 12, "s": "UTAD", "c": "bear" }, { "x": 206, "y": 84, "s": "SOW", "c": "bear" }, { "x": 64, "y": 34, "s": "BC", "c": "bull" }], "a": [{ "a": [214, 86, 240, 114], "c": "bear" }] }, "def": "UTAD adalah padanan distribusi dari spring dan terminal shakeout. Terjadi di tahap akhir trading range dan menjadi pengujian definitif terhadap demand baru setelah breakout di atas resistance TR.", "rules": ["Harga bergerak di atas resistance TR lalu cepat berbalik dan ditutup di dalam TR.", "UTAD adalah bull trap bagi trader breakout.", "UTAD tidak wajib dalam skema distribusi."], "entry": "Jual setelah UTAD gagal, atau tunggu LPSY.", "sl": "Di atas high UTAD.", "tp": "Support bawah TR.", "stats": "Tidak ada statistik baku; sumber: Wyckoff Analytics.", "trap": "Menganggap breakout di atas resistance sebagai awal tren naik tanpa melihat close kembali.", "src": "Wyckoff Analytics \u2013 The Wyckoff Method", "url": "https://www.wyckoffanalytics.com/wyckoff-method/", "kw": "utad upthrust" }, { "id": "wy-3laws", "name": "3 Hukum Dasar Wyckoff (Supply & Demand, Cause & Effect, Effort vs Result)", "bias": "bilateral", "type": "Hukum Dasar Wyckoff", "group": "Metode Wyckoff", "d": { "k": [[16, 98, 82, 94, 86, 9], [32, 82, 70, 66, 86, 9], [48, 70, 58, 55, 73, 9], [64, 58, 50, 47, 61, 9], [80, 50, 45, 42, 53, 9], [96, 45, 42, 39, 52, 9], [112, 42, 47, 40, 51, 9], [172, 108, 98, 95, 111, 8], [186, 98, 86, 83, 101, 8], [200, 86, 78, 75, 89, 8], [214, 86, 100, 83, 103, 8], [228, 100, 90, 87, 103, 8], [240, 90, 70, 66, 93, 8], [254, 70, 56, 52, 73, 8], [268, 56, 30, 26, 59, 8]], "z": [{ "r": [140, 6, 1, 138], "c": "gold" }, { "r": [162, 72, 70, 36], "c": "blue" }], "l": [{ "a": [8, 140, 124, 140], "s": 1, "c": "faint" }, { "a": [160, 66, 234, 66], "c": "bear" }, { "a": [160, 110, 234, 110], "c": "bull" }, { "a": [14.4, 140, 14.4, 130], "s": 1, "c": "bear" }, { "a": [16, 140, 16, 130], "s": 1, "c": "bear" }, { "a": [17.6, 140, 17.6, 130], "s": 1, "c": "bear" }, { "a": [30.4, 140, 30.4, 126], "s": 1, "c": "bull" }, { "a": [32, 140, 32, 126], "s": 1, "c": "bull" }, { "a": [33.6, 140, 33.6, 126], "s": 1, "c": "bull" }, { "a": [46.4, 140, 46.4, 122], "s": 1, "c": "bull" }, { "a": [48, 140, 48, 122], "s": 1, "c": "bull" }, { "a": [49.6, 140, 49.6, 122], "s": 1, "c": "bull" }, { "a": [62.4, 140, 62.4, 118], "s": 1, "c": "bull" }, { "a": [64, 140, 64, 118], "s": 1, "c": "bull" }, { "a": [65.6, 140, 65.6, 118], "s": 1, "c": "bull" }, { "a": [78.4, 140, 78.4, 114], "s": 1, "c": "bull" }, { "a": [80, 140, 80, 114], "s": 1, "c": "bull" }, { "a": [81.6, 140, 81.6, 114], "s": 1, "c": "bull" }, { "a": [94.4, 140, 94.4, 110], "s": 1, "c": "bull" }, { "a": [96, 140, 96, 110], "s": 1, "c": "bull" }, { "a": [97.6, 140, 97.6, 110], "s": 1, "c": "bull" }, { "a": [110.4, 140, 110.4, 114], "s": 1, "c": "bear" }, { "a": [112, 140, 112, 114], "s": 1, "c": "bear" }, { "a": [113.6, 140, 113.6, 114], "s": 1, "c": "bear" }, { "a": [156, 72, 156, 108], "s": 1, "c": "blue" }, { "a": [153, 72, 159, 72], "s": 1, "c": "blue" }, { "a": [153, 108, 159, 108], "s": 1, "c": "blue" }], "a": [{ "a": [242, 66, 242, 24], "c": "bull" }], "t": [{ "x": 64, "y": 12, "s": "Effort vs Result", "c": "ink", "z": 9 }, { "x": 108, "y": 30, "s": "Divergensi", "c": "bear", "z": 8 }, { "x": 8, "y": 136, "s": "Vol", "c": "sub", "a": "start", "z": 7.5 }, { "x": 208, "y": 12, "s": "Cause & Effect", "c": "ink", "z": 9 }, { "x": 197, "y": 120, "s": "Cause (range)", "c": "blue", "z": 8.5 }, { "x": 256, "y": 22, "s": "Effect", "c": "bull", "z": 8.5 }] }, "def": "Tiga hukum dasar metode Wyckoff menurut Rub\xE9n Villahermosa (tradingwyckoff.com). (1) Hukum Supply & Demand: harga naik bila permintaan lebih besar dari penawaran, turun bila penawaran lebih besar, dan mendatar bila seimbang; dalam order book, supply adalah limit sell di kolom ASK dan demand adalah limit buy di kolom BID, tetapi hanya order agresif (market order) yang benar-benar menggerakkan harga. (2) Hukum Cause & Effect: setiap gerakan tren (effect) didahului oleh penyebab (cause) yang dibangun selama harga bergerak mendatar; makin besar dan lama cause, makin besar effect-nya. (3) Hukum Effort vs Result: volume adalah effort dan pergerakan harga adalah result; bila keduanya selaras (harmony) tren cenderung berlanjut, bila menyimpang (divergence) tren melemah dan berpotensi berbalik.", "rules": ["Supply & Demand: kenaikan butuh pembeli agresif yang menghabiskan seluruh limit sell di satu level lalu terus membeli di level berikutnya; stop loss short yang tereksekusi juga menjadi market buy.", "Supply & Demand: order limit pasif hanya bisa menghentikan gerakan, tidak bisa menggerakkannya; ketiadaan salah satu pihak (mis. ASK tipis) juga memudahkan harga bergerak.", "Cause & Effect: cause dibangun di fase sideways melalui perpindahan barang dari tangan lemah ke tangan kuat; effect sebanding dengan cause.", "Cause & Effect: Wyckoff mengukur cause dengan hitungan kolom horizontal pada grafik Point & Figure (dari kanan ke kiri), lalu mengalikannya dengan nilai kotak untuk memproyeksikan target.", "Effort vs Result \u2013 Harmony: volume tinggi + gerakan lebar = gerakan asli yang kuat; volume rendah + gerakan kecil = jeda normal.", "Effort vs Result \u2013 Divergence: volume tinggi + gerakan kecil = ada pihak yang menyerap (absorpsi); volume rendah + gerakan lebar = gerakan lemah yang sulit dipertahankan.", "Divergensi kecil cenderung menghasilkan pembalikan kecil, divergensi besar menghasilkan pembalikan besar; hukum ini menilai kualitas gerakan, bukan memprediksi arah sendirian."], "entry": "Gunakan sebagai filter konteks: cari divergence effort vs result di batas range (mis. volume tinggi tanpa kemajuan harga) lalu tunggu konfirmasi struktur Wyckoff seperti spring/UTAD atau SOS/SOW.", "sl": "Di luar ekstrem tempat divergensi muncul (di bawah low spring/test untuk skenario bullish, di atas high upthrust untuk skenario bearish).", "tp": "Proyeksikan dari besar cause: lebar trading range atau hitungan Point & Figure, ditambahkan ke harga LPS/LPSY.", "stats": "Tidak ada statistik baku. tradingwyckoff.com mencatat bahwa tidak semua range adalah proses akumulasi/distribusi, dan peristiwa klimaks kadang membalik harga tanpa persiapan panjang.", "trap": "Mengira harga naik karena 'lebih banyak pembeli daripada penjual' \u2014 jumlah pembeli dan penjual selalu sama; yang menentukan adalah siapa yang agresif dan siapa yang pasif.", "src": "Trading Wyckoff (Rub\xE9n Villahermosa) \u2013 Law of Supply and Demand, Cause and Effect, Effort vs Result", "url": "https://tradingwyckoff.com/en/supply-and-demand/", "kw": "hukum wyckoff 3 hukum dasar supply demand cause effect effort result divergensi harmony point figure tradingwyckoff villahermosa" }, { "id": "wy-phases-ae", "name": "5 Fase & Event Wyckoff (Fase A\u2013E: PS/SC/AR/ST, Spring/UTAD, SOS/SOW, LPS/LPSY)", "bias": "bilateral", "type": "Struktur Fase Wyckoff", "group": "Metode Wyckoff", "d": { "z": [{ "r": [30, 8, 44, 134], "c": "gold" }, { "r": [74, 8, 78, 134], "c": "blue" }, { "r": [152, 8, 34, 134], "c": "bear" }, { "r": [186, 8, 52, 134], "c": "bull" }, { "r": [238, 8, 40, 134], "c": "purple" }], "p": [[4, 18], [14, 38], [24, 56], [36, 76], [50, 110], [62, 76], [72, 104], [84, 80], [96, 102], [108, 78], [120, 100], [132, 80], [144, 100], [164, 126], [176, 94], [196, 70], [210, 82], [226, 62], [244, 44], [258, 52], [274, 20]], "l": [{ "a": [30, 74, 240, 74], "c": "bear" }, { "a": [30, 106, 240, 106], "c": "bull" }], "t": [{ "x": 52, "y": 17, "s": "A", "c": "gold", "z": 9 }, { "x": 113, "y": 17, "s": "B", "c": "blue", "z": 9 }, { "x": 169, "y": 17, "s": "C", "c": "bear", "z": 9 }, { "x": 212, "y": 17, "s": "D", "c": "bull", "z": 9 }, { "x": 258, "y": 17, "s": "E", "c": "purple", "z": 9 }, { "x": 37, "y": 66, "s": "PS", "c": "sub", "z": 8, "a": "start" }, { "x": 50, "y": 122, "s": "SC", "c": "bear", "z": 8 }, { "x": 62, "y": 68, "s": "AR", "c": "sub", "z": 8 }, { "x": 73, "y": 116, "s": "ST", "c": "sub", "z": 8 }, { "x": 164, "y": 138, "s": "Spring", "c": "bull", "z": 8 }, { "x": 198, "y": 62, "s": "SOS", "c": "bull", "z": 8 }, { "x": 212, "y": 94, "s": "LPS", "c": "bull", "z": 8 }, { "x": 262, "y": 66, "s": "Markup", "c": "purple", "z": 8 }] }, "def": "Analisis fase membagi proses akumulasi maupun distribusi menjadi lima fase berulang: A menghentikan tren sebelumnya, B membangun cause, C adalah pengujian (test/shakeout), D adalah tren di dalam range, dan E adalah tren di luar range. Dengan mengenali fase, trader Wyckoff bisa memperkirakan kejadian yang lebih mungkin terjadi berikutnya.", "rules": ["Fase A \u2013 menghentikan tren: PS/PSY (preliminary support/supply), SC/BC (selling/buying climax), AR (automatic rally/reaction), ST (secondary test). Berguna untuk mengelola posisi terbuka, bukan untuk mencari entry baru karena ketidakpastian masih tinggi.", "Fase A terkonfirmasi bila ada volume klimaks pada preliminary stop atau climax, reaksi (AR) yang ukurannya belum pernah terlihat selama tren, lalu range Fase B.", "Fase B \u2013 membangun cause: rangkaian ST di Fase B, UA/UT (upthrust action/upthrust), ST as SOW/mSOW. Idealnya lebih panjang dari Fase A dan C; bila lebih pendek, itu menandakan urgensi dan memperkuat tren berikutnya.", "Fase C \u2013 test: shakeout berupa Spring/Shakeout (akumulasi) atau UTAD (distribusi) untuk mengecek apakah path of least resistance sudah searah. Shakeout tidak selalu menembus ekstrem range; bisa juga berupa LPS/LPSY minor. Bila shakeout gagal, kampanye bisa berubah menjadi re-akumulasi/re-distribusi atau Fase B diperpanjang.", "Fase D \u2013 tren di dalam range: SOS/JAC (jump across the creek) atau SOW, lalu LPS/BUEC (back up to the edge of the creek) atau LPSY. SOS valid bila candle melebar (sekitar 150\u2013200% rata-rata) dengan volume tinggi dan tidak kembali masuk range; BUEC valid bila volume rendah (sekitar 40\u201360% SOS), candle sempit, dan bertahan di luar range.", "Fase E \u2013 tren di luar range: rangkaian impuls dan koreksi SOS/SOW dan LPS/LPSY; hanya cari trade searah tren.", "Change of Character (ChoCh) pertama terjadi di Fase A (AR), ChoCh kedua di transisi Fase D ke E (SOS/SOW)."], "entry": "Akumulasi: beli di spring/test Fase C, atau di LPS/BUEC setelah SOS pada Fase D. Distribusi: jual di UTAD/test atau LPSY.", "sl": "Di bawah low spring/LPS (long) atau di atas high UTAD/LPSY (short).", "tp": "Ujung seberang range, lalu target proyeksi cause (Point & Figure) pada Fase E.", "stats": "Tidak ada statistik baku. Sumber: tradingwyckoff.com, 'Wyckoff Phases and Structures'.", "trap": "Memberi label fase terlalu dini sebelum Fase B terbentuk, atau terpaku pada label alih-alih fungsi tiap event.", "src": "Trading Wyckoff (Rub\xE9n Villahermosa) \u2013 Wyckoff Phases and Structures", "url": "https://tradingwyckoff.com/en/phases-of-a-wyckoff-structure/", "kw": "fase wyckoff fase a b c d e ps psy sc bc ar st spring utad sos jac sow lps buec lpsy choch tradingwyckoff" }, { "id": "wy-redist-vs-acc", "name": "Membedakan Re-Distribusi vs Akumulasi (Stock Control, Durasi Struktur & Path of Least Resistance)", "bias": "bilateral", "type": "Diagnosa Struktur Wyckoff", "group": "Metode Wyckoff", "d": { "p": [[4, 14], [16, 34], [28, 56], [40, 80], [52, 56], [64, 78], [76, 54], [88, 76], [100, 56], [112, 78], [122, 60], [132, 96], [140, 130]], "p2": [[146, 14], [158, 34], [170, 56], [182, 80], [194, 56], [206, 78], [218, 54], [230, 78], [240, 104], [250, 80], [260, 56], [272, 30], [278, 16]], "l": [{ "a": [140, 6, 140, 142], "s": 1, "c": "faint" }, { "a": [38, 52, 126, 52], "c": "bear" }, { "a": [38, 82, 126, 82], "c": "bull" }, { "a": [180, 52, 262, 52], "c": "bear" }, { "a": [180, 82, 262, 82], "c": "bull" }], "a": [{ "a": [124, 66, 136, 110], "c": "bear" }, { "a": [262, 52, 274, 24], "c": "bull" }], "t": [{ "x": 70, "y": 12, "s": "Re-Distribusi", "c": "bear", "z": 9 }, { "x": 210, "y": 12, "s": "Akumulasi", "c": "bull", "z": 9 }, { "x": 70, "y": 46, "s": "Jual di atas", "c": "bear", "z": 7.5 }, { "x": 70, "y": 94, "s": "Beli sebagian", "c": "sub", "z": 7.5 }, { "x": 222, "y": 94, "s": "Spring", "c": "bull", "z": 7.5 }, { "x": 222, "y": 46, "s": "SOS keluar", "c": "bull", "z": 7.5 }, { "x": 6, "y": 24, "s": "Turun", "c": "sub", "z": 7.5, "a": "start" }, { "x": 150, "y": 44, "s": "Turun", "c": "sub", "z": 7.5, "a": "start" }, { "x": 70, "y": 140, "s": "Markdown lanjut", "c": "bear", "z": 7.5 }, { "x": 210, "y": 140, "s": "Markup", "c": "bull", "z": 7.5 }] }, "def": "Re-distribusi adalah range yang datang setelah tren turun dan diikuti tren turun baru; awalnya terlihat sama seperti akumulasi, sehingga membedakan keduanya adalah salah satu tugas tersulit trader Wyckoff. Menurut tradingwyckoff.com, kuncinya ada pada konteks tren sebelumnya, kontrol stok oleh tangan kuat, durasi struktur, karakter volume, dan uji path of least resistance.", "rules": ["Konteks: keduanya diawali tren turun; re-distribusi adalah jeda untuk menambah posisi short menuju target distribusi utama yang belum tercapai, sedangkan akumulasi membalik tren menjadi naik.", "Stock control (re-distribusi): profesional yang sudah short menjual lagi di dekat atas range dan kadang menutup sebagian di dekat dasar range untuk menopang harga agar tidak turun terlalu cepat sebelum posisi short besar terbentuk; secara umum posisi short mereka bertambah selama range.", "Durasi: bila di awal re-distribusi aset masih dikuasai tangan kuat, strukturnya lebih pendek; bila tangan lemah yang menguasai sebagian besar stok, dibutuhkan waktu lebih lama untuk menjual ulang.", "Volatilitas: re-distribusi tetap volatil selama dan di akhir perkembangannya sebelum tren turun berlanjut; akumulasi cenderung menunjukkan volume dan volatilitas yang menurun.", "Ciri distribusi/re-distribusi: uji ke zona bawah tanpa volume, upthrust di atas high, gerakan turun lebih lebar dan lancar daripada gerakan naik, serta lower high dan lower low di tahap akhir.", "Ciri akumulasi: uji ke zona atas tanpa volume, spring di bawah low, gerakan naik lebih lebar dan lancar, serta higher high dan higher low di tahap akhir.", "Path of least resistance: pelaku besar menguji dengan gerakan kecil; ketiadaan volume pada uji ke bawah menunjukkan penjual habis (bullish), sedangkan ketiadaan volume pada uji ke atas menunjukkan pembeli habis (bearish).", "Konfirmasi akhir: tunggu SOS keluar atas range (akumulasi) atau SOW menembus bawah range (re-distribusi) beserta LPS/LPSY-nya."], "entry": "Jangan menebak di tengah range. Akumulasi: beli setelah spring/test atau LPS. Re-distribusi: jual setelah UTAD/upthrust atau LPSY, atau saat SOW menembus dasar range.", "sl": "Akumulasi: di bawah low spring. Re-distribusi: di atas high upthrust atau resistance range.", "tp": "Akumulasi: proyeksi cause ke atas. Re-distribusi: target distribusi utama di bawah.", "stats": "Tidak ada statistik baku. tradingwyckoff.com menyebut pembedaan re-distribusi dan akumulasi sebagai 'one of the most difficult tasks' bagi trader Wyckoff.", "trap": "Menganggap setiap range setelah penurunan sebagai akumulasi dan membeli support, padahal range itu re-distribusi yang akan breakdown.", "src": "Trading Wyckoff (Rub\xE9n Villahermosa) \u2013 Distribution and Redistribution Process", "url": "https://tradingwyckoff.com/en/distribution/", "kw": "re-distribusi redistribusi vs akumulasi stock control durasi struktur path of least resistance tradingwyckoff distribution" }, { "id": "ms-bos", "name": "Break of Structure (BOS / Penembusan Struktur)", "bias": "bilateral", "type": "Kelanjutan", "group": "Struktur Pasar & Likuiditas", "d": { "p": [[8, 124], [40, 92], [62, 106], [100, 64], [124, 80], [164, 40], [188, 56], [226, 22], [268, 44]], "l": [{ "a": [92, 64, 150, 64], "c": "bull" }, { "a": [156, 40, 214, 40], "c": "bull" }], "t": [{ "x": 100, "y": 56, "s": "HH", "c": "bull" }, { "x": 124, "y": 94, "s": "HL", "c": "sub" }, { "x": 164, "y": 32, "s": "HH", "c": "bull" }, { "x": 140, "y": 140, "s": "BOS = close searah tren", "c": "sub" }], "a": [{ "a": [140, 70, 156, 52], "c": "bull" }] }, "def": "Break of structure adalah candle yang ditutup melewati swing terakhir searah tren: di atas swing high terakhir pada tren naik, atau di bawah swing low terakhir pada tren turun. BOS dibaca sebagai konfirmasi bahwa tren masih berjalan.", "rules": ["Tren naik = higher high dan higher low; tren turun = lower high dan lower low.", "Kebanyakan trader hanya menghitung break bila body candle ditutup melewati swing.", "Sumbu yang menembus lalu ditutup kembali biasanya dianggap liquidity sweep.", "Struktur bergantung pada timeframe."], "entry": "Setelah BOS, tunggu pullback ke zona diskon/order block searah tren.", "sl": "Di luar protected low/high terakhir.", "tp": "Swing berikutnya atau likuiditas di depan.", "stats": "Tidak ada statistik baku; sumber: CMC Funded.", "trap": "Menghitung sumbu (wick) sebagai BOS.", "src": "CMC Funded \u2013 Break of Structure (BOS) vs CHoCH", "url": "https://cmcmarketsfunded.com/learn/break-of-structure/", "kw": "bos break of structure" }, { "id": "ms-choch", "name": "Change of Character (CHoCH / MSS \u2013 Perubahan Karakter)", "bias": "bilateral", "type": "Reversal", "group": "Struktur Pasar & Likuiditas", "d": { "p": [[8, 124], [40, 90], [62, 104], [104, 60], [128, 78], [170, 36], [194, 70], [220, 92], [262, 120]], "l": [{ "a": [120, 78, 206, 78], "c": "bear" }, { "a": [162, 36, 200, 36], "c": "faint" }], "t": [{ "x": 128, "y": 92, "s": "HL", "c": "sub" }, { "x": 170, "y": 28, "s": "HH", "c": "bull" }, { "x": 214, "y": 72, "s": "CHoCH", "c": "bear" }, { "x": 150, "y": 140, "s": "Break pertama melawan tren", "c": "sub" }], "a": [{ "a": [222, 98, 252, 118], "c": "bear" }] }, "def": "Change of character adalah break pertama yang melawan tren, melewati swing yang selama ini melindungi tren, misalnya higher low terakhir pada tren naik. CHoCH dibaca sebagai peringatan awal pembalikan.", "rules": ["CHoCH menembus protected swing yang berlawanan arah tren.", "MSS (market structure shift) sering dipakai bergantian, tetapi sebagian sumber membedakan: CHoCH memberi peringatan, MSS mengonfirmasi dengan displacement.", "Body close lebih diutamakan daripada wick."], "entry": "Setelah CHoCH, tunggu pullback ke order block/FVG untuk masuk searah arah baru.", "sl": "Di luar swing ekstrem sebelum CHoCH.", "tp": "Likuiditas berlawanan berikutnya.", "stats": "Tidak ada statistik baku; sumber: CMC Funded dan LiquidityScan.", "trap": "Menganggap CHoCH kecil di timeframe rendah sebagai pembalikan tren besar.", "src": "LiquidityScan \u2013 CHoCH vs MSS", "url": "https://liquidityscan.io/blog/choch-vs-mss-the-real-difference-in-ict", "kw": "choch mss change of character" }, { "id": "ms-sfp", "name": "Swing Failure Pattern (SFP / Pola Kegagalan Swing)", "bias": "bilateral", "type": "Reversal / Likuiditas", "group": "Struktur Pasar & Likuiditas", "d": { "p": [[8, 110], [40, 80], [70, 96], [104, 56], [136, 78], [160, 90], [180, 40], [196, 84], [220, 110], [262, 130]], "l": [{ "a": [90, 56, 200, 56], "c": "bear" }], "t": [{ "x": 104, "y": 48, "s": "Swing High", "c": "sub" }, { "x": 180, "y": 30, "s": "SFP", "c": "bear" }, { "x": 150, "y": 140, "s": "Wick tembus, close kembali di bawah", "c": "sub" }], "a": [{ "a": [206, 92, 244, 122], "c": "bear" }] }, "def": "Swing failure pattern adalah setup pembalikan ketika harga sempat bergerak melewati swing high atau low sebelumnya, menyapu likuiditas di sana, lalu ditutup kembali di dalam range. Close adalah kuncinya: candle yang ditutup melewati level adalah breakout, bukan SFP.", "rules": ["Harga menembus swing high/low sebelumnya dengan wick.", "Candle ditutup kembali di dalam range.", "Menandakan breakout palsu / liquidity grab."], "entry": "Masuk pada close penolakan.", "sl": "Di luar wick sapuan.", "tp": "Kolam likuiditas di sisi berlawanan.", "stats": "Tidak ada statistik baku; sumber: Quantum Algo.", "trap": "Menganggap close di luar level sebagai SFP.", "src": "Quantum Algo \u2013 Swing Failure Pattern (SFP)", "url": "https://www.quantum-algo.com/blog/guides/swing-failure-pattern-sfp-complete-guide/", "kw": "sfp swing failure" }, { "id": "ms-sweep", "name": "Liquidity Sweep / Stop Hunt (Sapuan Likuiditas / Perburuan Stop)", "bias": "bilateral", "type": "Likuiditas", "group": "Struktur Pasar & Likuiditas", "d": { "p": [[8, 116], [36, 90], [60, 100], [90, 60], [116, 78], [142, 58], [166, 80], [186, 40], [198, 76], [220, 100], [262, 124]], "l": [{ "a": [80, 59, 160, 59], "c": "gold" }], "t": [{ "x": 116, "y": 50, "s": "EQH", "c": "gold" }, { "x": 186, "y": 30, "s": "Sweep", "c": "bear" }, { "x": 150, "y": 140, "s": "Stop di atas equal highs tersapu", "c": "sub" }], "a": [{ "a": [204, 84, 246, 118], "c": "bear" }] }, "def": "Liquidity sweep adalah gerakan cepat melewati high atau low yang jelas, yang memicu order stop yang menunggu di sana sebelum harga berbalik masuk ke range sebelumnya. Ciri utamanya adalah penolakan: wick menembus level tetapi gagal ditutup dan bertahan di luarnya.", "rules": ["Likuiditas berkumpul di equal highs/lows, high/low hari/minggu sebelumnya, ekstrem sesi, swing, dan angka bulat.", "Wick melewati level lalu harga kembali.", "Disebut juga stop hunt, stop run, atau liquidity grab."], "entry": "Masuk setelah harga kembali ke dalam range dan menunjukkan penolakan.", "sl": "Di luar ekstrem sapuan.", "tp": "Likuiditas di sisi berlawanan.", "stats": "Tidak ada statistik baku; sumber: TradeHelp.", "trap": "Masuk saat wick baru terbentuk sebelum ada penolakan yang jelas.", "src": "TradeHelp \u2013 Liquidity Sweep", "url": "https://tradehelp.net/articles/liquidity-sweep/", "kw": "liquidity sweep stop hunt" }, { "id": "ms-eqhl", "name": "Equal Highs & Equal Lows (EQH/EQL \u2013 Puncak dan Dasar Setara)", "bias": "bilateral", "type": "Likuiditas", "group": "Struktur Pasar & Likuiditas", "d": { "p": [[8, 120], [40, 56], [66, 84], [100, 54], [126, 86], [160, 55], [186, 88], [214, 57], [236, 30], [262, 76]], "l": [{ "a": [30, 55, 226, 55], "c": "gold" }], "t": [{ "x": 40, "y": 46, "s": "EQH", "c": "gold" }, { "x": 100, "y": 44, "s": "EQH", "c": "gold" }, { "x": 160, "y": 45, "s": "EQH", "c": "gold" }, { "x": 236, "y": 20, "s": "Sweep", "c": "bear" }, { "x": 150, "y": 140, "s": "Buy-side liquidity di atas EQH", "c": "sub" }] }, "def": "Equal highs adalah dua atau lebih high di harga yang sama, yang menandakan likuiditas buy-side yang padat di atasnya. Equal lows adalah dua atau lebih low setara dengan likuiditas sell-side di bawahnya.", "rules": ["EQH = 2+ high di harga sama = BSL padat di atas.", "EQL = 2+ low di harga sama = SSL padat di bawah.", "Makin sering diuji, makin banyak stop; triple EQH/EQL adalah klaster stop terpadat.", "Double top retail = EQH dalam sudut pandang ICT."], "entry": "Tunggu sapuan EQH/EQL lalu masuk searah pembalikan.", "sl": "Di luar ekstrem sapuan.", "tp": "Likuiditas di sisi berlawanan.", "stats": "Tidak ada statistik baku; sumber: LiquiditySweeps.com.", "trap": "Menempatkan stop tepat di atas EQH atau di bawah EQL.", "src": "LiquiditySweeps.com \u2013 ICT Equal Highs & Equal Lows", "url": "https://liquiditysweeps.com/equal-highs-lows/", "kw": "equal highs lows eqh eql" }, { "id": "ms-idm", "name": "Inducement (IDM / Umpan Likuiditas)", "bias": "bilateral", "type": "Likuiditas", "group": "Struktur Pasar & Likuiditas", "d": { "p": [[8, 124], [44, 60], [70, 84], [92, 72], [112, 90], [136, 66], [160, 112], [184, 80], [210, 40], [262, 20]], "z": [{ "r": [140, 102, 44, 20], "c": "bull" }], "l": [{ "a": [60, 72, 126, 72], "c": "gold" }], "t": [{ "x": 92, "y": 62, "s": "IDM", "c": "gold" }, { "x": 160, "y": 136, "s": "POI / OB", "c": "bull" }, { "x": 44, "y": 52, "s": "BOS", "c": "sub" }], "a": [{ "a": [120, 80, 146, 104], "c": "bear" }] }, "def": "Inducement adalah kantong likuiditas \u2014 biasanya swing minor \u2014 yang berada di antara harga saat ini dan point of interest sebenarnya. IDM memancing entri dini yang stop-nya menjadi bahan bakar pengisian order institusi di level utama.", "rules": ["IDM berupa minor swing high/low di depan POI.", "Harga menyapu IDM lalu berlanjut ke POI (order block atau FVG).", "Filter 'IDM first' dipakai agar tidak masuk terlalu dini."], "entry": "Tunggu IDM tersapu lalu masuk di POI.", "sl": "Di luar POI / swing ekstrem.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; sumber: LiquidityScan.", "trap": "Masuk di swing minor (IDM) sebelum likuiditasnya disapu.", "src": "LiquidityScan \u2013 Inducement (IDM) in SMC", "url": "https://liquidityscan.io/blog/what-is-inducement-idm-in-smart-money-concepts", "kw": "inducement idm" }, { "id": "ict-ob-bull", "name": "Bullish Order Block (OB \u2013 Blok Order Bullish)", "bias": "bullish", "type": "Order Block", "group": "Konsep ICT / SMC", "d": { "k": [[30, 70, 86, 66, 90, 9], [52, 86, 100, 82, 104, 9], [74, 100, 84, 80, 104, 9], [96, 84, 96, 78, 110, 12], [118, 90, 56, 52, 94, 12], [140, 56, 40, 36, 60, 12], [164, 44, 60, 40, 64, 9], [186, 60, 76, 56, 80, 9], [208, 76, 92, 72, 100, 9], [230, 90, 66, 62, 94, 9], [252, 66, 40, 36, 70, 9]], "z": [{ "r": [88, 78, 16, 32], "c": "bull" }], "t": [{ "x": 96, "y": 126, "s": "Bullish OB", "c": "bull" }, { "x": 140, "y": 28, "s": "Displacement", "c": "sub" }] }, "def": "Bullish order block adalah candle turun terakhir sebelum reli kuat yang menembus struktur. Zona ini dianggap area tempat posisi besar dibangun, dan harga sering kembali ke sana sebelum melanjutkan naik.", "rules": ["Cari displacement lebih dulu: gerakan cepat yang menembus swing.", "Mundur ke candle berlawanan terakhir sebelum gerakan itu.", "Kotak zona memakai seluruh rentang candle atau hanya body.", "Mean threshold = 50% blok untuk entri lebih presisi."], "entry": "Tunggu harga kembali (mitigasi) ke OB, idealnya dengan shift struktur di timeframe rendah.", "sl": "Di luar sisi jauh OB atau swing.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; sumber: PropTraderz.", "trap": "Menandai OB tanpa displacement atau break of structure.", "src": "PropTraderz \u2013 ICT Order Blocks, Breaker & Mitigation Blocks", "url": "https://www.proptraderz.com/ict-order-block-breaker-block/", "kw": "order block bullish" }, { "id": "ict-ob-bear", "name": "Bearish Order Block (OB \u2013 Blok Order Bearish)", "bias": "bearish", "type": "Order Block", "group": "Konsep ICT / SMC", "d": { "k": [[30, 80, 64, 60, 84, 9], [52, 64, 50, 46, 68, 9], [74, 50, 66, 46, 70, 9], [96, 66, 54, 40, 72, 12], [118, 60, 94, 56, 98, 12], [140, 94, 110, 90, 114, 12], [164, 106, 90, 86, 110, 9], [186, 90, 74, 70, 94, 9], [208, 74, 58, 50, 80, 9], [230, 60, 84, 56, 88, 9], [252, 84, 110, 80, 114, 9]], "z": [{ "r": [88, 40, 16, 32], "c": "bear" }], "t": [{ "x": 96, "y": 30, "s": "Bearish OB", "c": "bear" }, { "x": 140, "y": 130, "s": "Displacement", "c": "sub" }] }, "def": "Bearish order block adalah candle naik terakhir sebelum penurunan kuat yang menembus struktur. Saat harga kembali ke zona ini, penjual diharapkan muncul.", "rules": ["Ada displacement turun yang menembus swing low.", "OB = candle naik terakhir sebelum penurunan.", "Jika harga close menembus blok, OB bisa menjadi breaker."], "entry": "Jual saat harga kembali ke bearish OB.", "sl": "Di atas sisi jauh OB.", "tp": "Likuiditas sell-side berikutnya.", "stats": "Tidak ada statistik baku; sumber: PropTraderz.", "trap": "Menjual di OB yang sudah ditembus body candle.", "src": "PropTraderz \u2013 ICT Order Blocks, Breaker & Mitigation Blocks", "url": "https://www.proptraderz.com/ict-order-block-breaker-block/", "kw": "order block bearish" }, { "id": "ict-breaker", "name": "Breaker Block (Blok Pemutus)", "bias": "bilateral", "type": "Order Block", "group": "Konsep ICT / SMC", "d": { "p": [[8, 70], [40, 104], [70, 60], [100, 120], [130, 70], [150, 48], [176, 76], [200, 92], [226, 60], [262, 34]], "z": [{ "r": [60, 52, 24, 22], "c": "bull" }], "l": [{ "a": [34, 104, 112, 104], "c": "gold" }], "t": [{ "x": 40, "y": 118, "s": "Low", "c": "sub" }, { "x": 100, "y": 134, "s": "Sweep", "c": "bear" }, { "x": 72, "y": 44, "s": "Breaker", "c": "bull" }, { "x": 196, "y": 106, "s": "Retest", "c": "sub" }], "a": [{ "a": [206, 84, 232, 60], "c": "bull" }] }, "def": "Breaker block adalah order block yang gagal setelah liquidity sweep dan berbalik peran. Contoh bullish: harga membuat low, naik ke high, lalu turun menembus low pertama (menyapu likuiditas), lalu berbalik menembus high; candle turun dari leg yang turun dari high itu menjadi bullish breaker yang diharapkan menjadi support.", "rules": ["Breaker = order block gagal setelah sweep.", "Uji body close: jika body candle ditutup melewati batas jauh OB, zona menjadi breaker.", "Breaker diperdagangkan searah arah baru saat harga kembali."], "entry": "Masuk saat harga kembali ke breaker dan bereaksi.", "sl": "Di luar sisi jauh breaker.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; sumber: PropTraderz dan ICT Killzone.", "trap": "Membingungkan breaker dengan mitigation block.", "src": "PropTraderz \u2013 ICT Order Blocks, Breaker & Mitigation Blocks", "url": "https://www.proptraderz.com/ict-order-block-breaker-block/", "kw": "breaker block" }, { "id": "ict-mitigation", "name": "Mitigation Block (Blok Mitigasi)", "bias": "bilateral", "type": "Order Block", "group": "Konsep ICT / SMC", "d": { "p": [[8, 110], [44, 60], [74, 92], [104, 44], [130, 80], [156, 96], [180, 70], [206, 40], [240, 22], [268, 40]], "z": [{ "r": [64, 84, 22, 20], "c": "bull" }], "l": [{ "a": [36, 92, 90, 92], "c": "faint" }], "t": [{ "x": 74, "y": 116, "s": "Low gagal (tanpa sweep)", "c": "sub" }, { "x": 75, "y": 78, "s": "Mitigation", "c": "bull" }, { "x": 156, "y": 110, "s": "Retest", "c": "sub" }] }, "def": "Mitigation block mirip breaker tetapi tanpa sweep: swing terakhir gagal mencapai ekstrem sebelumnya sebelum struktur ditembus ke arah lain. Aturan praktis yang umum: ada sweep = breaker, tanpa sweep = mitigation block; mitigation mempertahankan polaritas aslinya.", "rules": ["Tidak ada sweep terhadap ekstrem sebelumnya.", "Uji body close: jika body tetap di dalam OB, zona tetap mitigation dan diperdagangkan searah arah asli.", "Banyak alat dan pengajar mencampuradukkan keduanya."], "entry": "Masuk saat harga kembali ke mitigation block dan ditolak searah arah asli.", "sl": "Di luar sisi jauh blok.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; sumber: ICT Killzone.", "trap": "Menganggap mitigation block sebagai breaker dan masuk berlawanan arah.", "src": "ICT Killzone \u2013 Breaker vs Mitigation Block", "url": "https://www.ictkillzone.com/ict-breaker-vs-mitigation", "kw": "mitigation block" }, { "id": "ict-rejection", "name": "Rejection Block (Blok Penolakan)", "bias": "bilateral", "type": "Order Block", "group": "Konsep ICT / SMC", "d": { "k": [[30, 60, 76, 56, 80, 9], [54, 76, 90, 72, 94, 9], [78, 90, 104, 86, 108, 9], [104, 100, 92, 86, 140, 12], [128, 90, 70, 66, 94, 9], [152, 70, 56, 52, 74, 9], [176, 56, 72, 52, 76, 9], [200, 72, 88, 68, 96, 9], [224, 90, 70, 66, 94, 9], [250, 70, 46, 42, 74, 9]], "z": [{ "r": [94, 104, 20, 36], "c": "bull" }], "t": [{ "x": 104, "y": 146, "s": "Rejection Block", "c": "bull" }, { "x": 200, "y": 110, "s": "Retest", "c": "sub" }] }, "def": "Rejection block adalah pita antara ujung wick panjang dan body candle, pada swing high atau low. Harga masuk ke rentang itu lalu terdorong keluar sebelum candle ditutup; trader ICT menandai pita tersebut dan mengamati reaksi saat harga kembali.", "rules": ["Wick panjang pada swing low (bullish) atau swing high (bearish).", "Zona dari ujung wick sampai tepi body.", "Tidak ada aturan tunggal panjang wick; banyak trader meminta wick minimal sepanjang body.", "Berbeda dari OB: OB adalah candle yang memulai gerakan, rejection block adalah wick di titik balik."], "entry": "Masuk saat harga kembali ke zona wick dan bereaksi; sebagian memakai 50% wick.", "sl": "Di luar ujung wick.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; sumber: Wildflower dan PropTraderz.", "trap": "Menandai wick panjang di tengah gerakan sebagai rejection block.", "src": "Wildflower \u2013 Rejection Block (ICT)", "url": "https://www.wildflower.money/learn/chart-patterns/rejection-block", "kw": "rejection block" }, { "id": "ict-fvg", "name": "Fair Value Gap (FVG / Imbalance \u2013 Celah Nilai Wajar)", "bias": "bilateral", "type": "Imbalance", "group": "Konsep ICT / SMC", "d": { "k": [[40, 110, 96, 92, 114, 9], [64, 96, 84, 80, 100, 9], [90, 84, 76, 70, 90, 9], [114, 74, 34, 30, 78, 12], [138, 36, 46, 28, 52, 9], [166, 46, 58, 42, 62, 9], [190, 58, 50, 44, 64, 9], [214, 52, 62, 48, 68, 9], [240, 60, 36, 32, 64, 9], [262, 36, 22, 18, 40, 9]], "z": [{ "r": [86, 52, 56, 18], "c": "gold" }], "t": [{ "x": 114, "y": 20, "s": "FVG", "c": "gold" }, { "x": 200, "y": 84, "s": "Retest", "c": "sub" }] }, "def": "Fair value gap adalah pola tiga candle di mana wick candle pertama dan ketiga tidak saling tumpang tindih, meninggalkan rentang harga yang dilewati pasar dalam satu gerakan cepat. Trader menandai rentang itu sebagai zona yang mungkin dikunjungi kembali.", "rules": ["Bullish FVG: low candle 3 berada di atas high candle 1; gap dari high candle 1 ke low candle 3.", "Bearish FVG: high candle 3 berada di bawah low candle 1.", "Diukur dari wick, bukan body.", "Titik tengah gap disebut consequent encroachment."], "entry": "Masuk saat harga kembali ke FVG searah tren.", "sl": "Di luar sisi jauh FVG.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; gap tidak selalu terisi. Sumber: CMC Funded.", "trap": "Menganggap setiap FVG pasti terisi dan menjadi pembalikan.", "src": "CMC Funded \u2013 Fair Value Gap", "url": "https://cmcmarketsfunded.com/learn/fair-value-gap/", "kw": "fvg fair value gap imbalance" }, { "id": "ict-ifvg", "name": "Inverse FVG (IFVG \u2013 Fair Value Gap Terbalik)", "bias": "bilateral", "type": "Imbalance", "group": "Konsep ICT / SMC", "d": { "k": [[30, 60, 74, 56, 78, 9], [52, 74, 88, 70, 92, 9], [74, 80, 70, 64, 86, 9], [96, 72, 112, 68, 116, 12], [118, 114, 104, 98, 118, 9], [142, 104, 90, 86, 108, 9], [166, 90, 70, 66, 94, 9], [190, 72, 62, 58, 78, 9], [214, 62, 80, 58, 86, 9], [238, 80, 100, 76, 104, 9], [260, 100, 116, 96, 120, 9]], "z": [{ "r": [70, 86, 50, 12], "c": "bear" }], "t": [{ "x": 96, "y": 78, "s": "Bullish FVG ditembus", "c": "sub" }, { "x": 214, "y": 100, "s": "IFVG = resistance", "c": "bear" }] }, "def": "Inverse fair value gap adalah FVG yang sudah ditembus oleh close harga, lalu dibaca dengan peran berlawanan: gap bullish yang rusak menjadi resistance, gap bearish yang rusak menjadi support.", "rules": ["Harus ada close melewati sisi jauh gap; wick saja tidak cukup.", "Gap bullish yang ditembus dibaca sebagai resistance.", "Gap bearish yang ditembus dibaca sebagai support."], "entry": "Masuk saat harga kembali ke IFVG dari sisi baru.", "sl": "Di luar sisi jauh IFVG.", "tp": "Likuiditas berikutnya.", "stats": "Uji Kagels Trading pada SPY harian sejak 2001: aturan IFVG tetap menghasilkan rata-rata \u22120,10R per trade; dengan filter tren mendekati nol.", "trap": "Menganggap wick yang menembus gap sebagai IFVG.", "src": "Kagels Trading \u2013 Inverse Fair Value Gap (IFVG)", "url": "https://kagels-trading.com/blog/inverse-fair-value-gap/", "kw": "ifvg inverse fvg" }, { "id": "ict-bpr", "name": "Balanced Price Range (BPR \u2013 Rentang Harga Seimbang)", "bias": "bilateral", "type": "Imbalance", "group": "Konsep ICT / SMC", "d": { "k": [[30, 100, 84, 80, 104, 9], [52, 84, 66, 60, 90, 9], [74, 64, 36, 32, 68, 12], [96, 38, 50, 30, 56, 9], [120, 50, 70, 46, 74, 9], [142, 72, 110, 68, 114, 12], [164, 108, 96, 92, 112, 9], [190, 96, 80, 76, 100, 9], [214, 80, 64, 58, 86, 9], [238, 66, 48, 44, 70, 9], [260, 48, 34, 30, 52, 9]], "z": [{ "r": [70, 56, 30, 14], "c": "purple" }], "t": [{ "x": 120, "y": 48, "s": "BPR (overlap FVG)", "c": "purple", "a": "middle", "z": 8.5 }, { "x": 214, "y": 96, "s": "Reaksi", "c": "sub" }] }, "def": "Balanced price range adalah bagian yang saling tumpang tindih dari FVG bullish dan FVG bearish yang terbentuk berurutan cepat. Harga ditawarkan di kedua arah di sana dan zona ini dihormati dari kedua sisi; setelah harga close kembali ke dalamnya, zona dianggap tidak aktif.", "rules": ["Ada FVG bullish dan FVG bearish yang berdekatan.", "BPR = area overlap keduanya.", "Dihormati dari kedua sisi; nonaktif setelah close kembali ke dalamnya."], "entry": "Masuk saat harga kembali ke BPR searah struktur.", "sl": "Di luar sisi jauh BPR.", "tp": "Likuiditas berikutnya.", "stats": "Tidak ada statistik baku; sumber: Price Action Lover.", "trap": "Memakai BPR yang sudah ditembus close.", "src": "Price Action Lover \u2013 Balanced Price Range (BPR)", "url": "https://priceactionlover.com/learn/concepts/balanced-price-range", "kw": "bpr balanced price range" }, { "id": "ict-ote", "name": "Optimal Trade Entry (OTE 0.62\u20130.79 \u2013 Entri Optimal)", "bias": "bilateral", "type": "Retracement", "group": "Konsep ICT / SMC", "d": { "p": [[10, 130], [40, 116], [120, 30], [160, 70], [186, 92], [210, 104], [250, 40], [274, 22]], "z": [{ "r": [150, 74, 76, 26], "c": "gold" }], "l": [{ "a": [120, 30, 250, 30], "c": "faint" }, { "a": [120, 80, 250, 80], "c": "faint" }], "t": [{ "x": 120, "y": 22, "s": "High", "c": "sub" }, { "x": 226, "y": 90, "s": "OTE 0.62\u20130.79", "c": "gold", "a": "start", "z": 8.5 }, { "x": 236, "y": 76, "s": "0.5 (discount)", "c": "sub", "a": "start", "z": 8 }], "a": [{ "a": [216, 96, 246, 46], "c": "bull" }] }, "def": "Optimal trade entry adalah zona pullback sekitar 62% sampai 79% dari impuls yang sudah selesai, dipakai dalam ajaran ICT sebagai area untuk membeli pullback pada gerakan naik atau menjual pullback pada gerakan turun. Ajaran ICT sering menandai 70,5% sebagai titik tengah.", "rules": ["Tarik Fibonacci dari swing low ke swing high (up) atau sebaliknya.", "Tandai 62% dan 79%; arsir area di antaranya.", "Untuk long, zona berada di bawah 50% (discount); untuk short, di atas 50% (premium).", "Zona adalah lokasi, bukan order; tetap perlu pergeseran struktur."], "entry": "Masuk di zona OTE setelah konfirmasi struktur.", "sl": "Di luar swing awal impuls.", "tp": "Swing high/low impuls lalu ekstensi.", "stats": "Tidak ada win rate terbit yang andal (The Right Trader).", "trap": "Menganggap sentuhan zona OTE sebagai sinyal masuk otomatis.", "src": "The Right Trader \u2013 Optimal Trade Entry (OTE)", "url": "https://therighttrader.com/learn/smart-money-concepts/optimal-trade-entry", "kw": "ote optimal trade entry" }, { "id": "ict-po3", "name": "Power of 3 (AMD: Accumulation\u2013Manipulation\u2013Distribution)", "bias": "bilateral", "type": "Siklus Harian", "group": "Konsep ICT / SMC", "d": { "k": [[30, 80, 76, 66, 90, 9], [52, 76, 82, 68, 92, 9], [74, 82, 74, 64, 92, 9], [96, 74, 80, 66, 90, 9], [124, 82, 100, 76, 124, 12], [150, 98, 70, 66, 102, 9], [174, 70, 50, 46, 74, 9], [198, 50, 36, 32, 54, 9], [222, 36, 26, 22, 40, 9], [248, 26, 20, 16, 30, 9]], "l": [{ "a": [10, 80, 270, 80], "c": "gold" }], "t": [{ "x": 64, "y": 56, "s": "A: Akumulasi", "c": "sub" }, { "x": 124, "y": 138, "s": "M: Manipulasi", "c": "bear" }, { "x": 200, "y": 16, "s": "D: Distribusi", "c": "bull" }, { "x": 262, "y": 74, "s": "Open 00:00 NY", "c": "gold", "a": "end", "z": 8 }] }, "def": "Power of three membaca candle harian, sesi, atau mingguan sebagai tiga fase berurutan: akumulasi (range tenang dekat open), manipulasi (gerakan melawan arah akhir hari yang mengambil likuiditas), dan distribusi (gerakan utama). Pada hari bullish, low cenderung terbentuk lebih awal dan close dekat high.", "rules": ["A = range tenang dekat open.", "M = false move yang menyapu likuiditas.", "D = gerakan utama searah bias.", "Referensi: harga open pukul 00:00 New York."], "entry": "Masuk setelah fase manipulasi berbalik melewati open.", "sl": "Di luar ekstrem manipulasi.", "tp": "Draw on liquidity di sisi searah bias.", "stats": "Tidak ada statistik baku; sumber: DT Academy.", "trap": "Setiap candle harian yang sudah selesai bisa diceritakan sebagai PO3; uji apakah fase manipulasi bisa dikenali saat terjadi.", "src": "DT Academy \u2013 ICT Power of Three (AMD) & Judas Swing", "url": "https://www.thedtterminal.com/academy/ict-power-of-three", "kw": "power of 3 amd" }, { "id": "ict-judas", "name": "Judas Swing (Ayunan Yudas)", "bias": "bilateral", "type": "Manipulasi", "group": "Konsep ICT / SMC", "d": { "k": [[24, 78, 74, 62, 88, 9], [44, 74, 80, 64, 90, 9], [64, 80, 72, 62, 90, 9], [84, 72, 78, 62, 88, 9], [110, 80, 104, 76, 126, 12], [134, 102, 84, 80, 106, 9], [158, 84, 62, 58, 88, 9], [182, 62, 44, 40, 66, 9], [206, 44, 34, 30, 48, 9], [232, 34, 24, 20, 38, 9], [256, 24, 18, 14, 28, 9]], "l": [{ "a": [10, 78, 270, 78], "c": "gold" }, { "a": [10, 92, 130, 92], "c": "bear" }], "t": [{ "x": 262, "y": 72, "s": "Open sesi", "c": "gold", "a": "end", "z": 8 }, { "x": 110, "y": 140, "s": "Judas Swing", "c": "bear" }, { "x": 100, "y": 104, "s": "Low Asia", "c": "bear", "a": "middle", "z": 8 }] }, "def": "Judas swing adalah fase manipulasi di awal sesi: false move menjauhi open tengah malam atau open sesi yang menyapu stop, lalu berbalik. Trader menandai level jelas yang bisa dituju, seperti range Asia.", "rules": ["False move menjauhi open.", "Menyapu likuiditas lalu berbalik.", "Jika harga close melewati level dan terus berjalan, itu run, bukan Judas swing."], "entry": "Masuk setelah harga kembali melewati open/level yang disapu.", "sl": "Di luar ekstrem Judas swing.", "tp": "Draw on liquidity di sisi berlawanan.", "stats": "Tidak ada statistik baku; sumber: DT Academy.", "trap": "Mengira gerakan awal sesi pasti palsu padahal bisa jadi awal tren.", "src": "DT Academy \u2013 ICT Power of Three (AMD) & Judas Swing", "url": "https://www.thedtterminal.com/academy/ict-power-of-three", "kw": "judas swing" }, { "id": "ict-turtle", "name": "Turtle Soup (Sup Penyu)", "bias": "bilateral", "type": "Reversal / Likuiditas", "group": "Konsep ICT / SMC", "d": { "p": [[8, 70], [30, 100], [52, 76], [74, 104], [96, 72], [118, 102], [140, 70], [162, 104], [184, 80], [200, 122], [214, 98], [236, 70], [262, 40]], "l": [{ "a": [20, 102, 210, 102], "c": "bull" }], "t": [{ "x": 200, "y": 136, "s": "Low 20 hari baru", "c": "bear" }, { "x": 120, "y": 114, "s": "Low 20 hari sebelumnya", "c": "bull" }, { "x": 150, "y": 20, "s": "Turtle Soup", "c": "sub" }], "a": [{ "a": [216, 90, 246, 50], "c": "bull" }] }, "def": "Turtle soup adalah setup pembalikan false breakout yang dipublikasikan Laurence Connors dan Linda Raschke dalam Street Smarts (1995), dinamai menyindir kelompok Turtles yang membeli breakout channel 20 hari. Trader SMC kemudian meminjam nama ini untuk peristiwa yang sama dalam bahasa likuiditas.", "rules": ["Aturan beli asli: hari ini mencetak low 20 hari baru, sementara low 20 hari sebelumnya berumur minimal empat sesi.", "Masuk dengan buy stop kembali di atas low sebelumnya, sehingga hanya terpicu jika breakout sudah gagal.", "Stop awal di bawah ekstrem baru; versi Turtle Soup Plus One mengizinkan reclaim satu sesi kemudian."], "entry": "Buy stop kembali di atas low sebelumnya setelah false break.", "sl": "Di bawah ekstrem baru.", "tp": "Sisi berlawanan range.", "stats": "Tidak ada statistik baku yang kami ambil; sumber: LuxAlgo.", "trap": "Melawan breakout yang ternyata nyata.", "src": "LuxAlgo \u2013 Turtle Soup", "url": "https://www.luxalgo.com/library/concept/turtle-soup/", "kw": "turtle soup" }, { "id": "ict-mmbm", "name": "Market Maker Buy Model (MMBM \u2013 Model Beli Market Maker)", "bias": "bullish", "type": "Model Market Maker", "group": "Konsep ICT / SMC", "d": { "p": [[6, 70], [26, 84], [44, 72], [62, 90], [80, 76], [98, 108], [116, 124], [134, 100], [150, 80], [166, 92], [182, 70], [200, 50], [220, 36], [240, 26], [266, 18]], "l": [{ "a": [10, 92, 120, 92], "c": "gold" }, { "a": [150, 22, 270, 22], "c": "bear" }], "t": [{ "x": 62, "y": 104, "s": "Akumulasi", "c": "sub" }, { "x": 116, "y": 138, "s": "Sweep SSL (Judas)", "c": "bear" }, { "x": 166, "y": 106, "s": "FVG retest", "c": "sub" }, { "x": 262, "y": 14, "s": "Target BSL", "c": "bull", "a": "end", "z": 8.5 }] }, "def": "Market maker buy model menggambarkan urutan pengiriman harga: konsolidasi, penurunan manipulatif yang menyapu sell-side liquidity (Judas), lalu ekspansi naik menuju buy-side liquidity. Model ini menjelaskan mengapa harga sering menyapu low sebelum naik.", "rules": ["Fase 1: konsolidasi/akumulasi.", "Fase 2: manipulasi \u2014 Judas menyapu SSL.", "Fase 3: ekspansi menuju target BSL, dengan retrace ke FVG.", "Fase 4: redistribusi atau pembalikan."], "entry": "Masuk di Fase ekspansi pada retrace ke FVG (misalnya 50% CE), bukan saat sweep.", "sl": "Di bawah low sweep Fase 2.", "tp": "Target internal lalu BSL.", "stats": "Tidak ada statistik baku; sumber: ICT Killzone.", "trap": "Masuk saat manipulasi masih berlangsung.", "src": "ICT Killzone \u2013 ICT Market Maker Model", "url": "https://www.ictkillzone.com/ict-market-maker-model", "kw": "mmbm market maker buy model" }, { "id": "ict-mmsm", "name": "Market Maker Sell Model (MMSM \u2013 Model Jual Market Maker)", "bias": "bearish", "type": "Model Market Maker", "group": "Konsep ICT / SMC", "d": { "p": [[6, 78], [26, 64], [44, 76], [62, 58], [80, 72], [98, 40], [116, 24], [134, 48], [150, 68], [166, 56], [182, 78], [200, 98], [220, 112], [240, 122], [266, 130]], "l": [{ "a": [10, 56, 120, 56], "c": "gold" }, { "a": [150, 126, 270, 126], "c": "bull" }], "t": [{ "x": 62, "y": 47, "s": "Akumulasi", "c": "sub" }, { "x": 116, "y": 13, "s": "Sweep BSL (Judas)", "c": "bull" }, { "x": 166, "y": 45, "s": "FVG retest", "c": "sub" }, { "x": 262, "y": 137, "s": "Target SSL", "c": "bear", "a": "end", "z": 8.5 }] }, "def": "Market maker sell model adalah cerminan MMBM: setelah konsolidasi, harga naik manipulatif menyapu buy-side liquidity, lalu berekspansi turun menuju sell-side liquidity.", "rules": ["Konsolidasi awal.", "Manipulasi naik menyapu BSL.", "Ekspansi turun menuju SSL dengan retrace ke FVG."], "entry": "Jual pada retrace ke FVG setelah shift struktur turun.", "sl": "Di atas high sweep.", "tp": "Target SSL.", "stats": "Tidak ada statistik baku; sumber: ICT Killzone.", "trap": "Menjual saat harga masih menyapu high.", "src": "ICT Killzone \u2013 ICT Market Maker Model", "url": "https://www.ictkillzone.com/ict-market-maker-model", "kw": "mmsm market maker sell model" }, { "id": "ict-qm", "name": "Quasimodo (QM / Over & Under \u2013 Pola Quasimodo)", "bias": "bilateral", "type": "Reversal", "group": "Konsep ICT / SMC", "d": { "p": [[8, 120], [40, 90], [64, 104], [100, 56], [124, 80], [160, 30], [190, 96], [216, 60], [240, 80], [268, 124]], "z": [{ "r": [204, 52, 26, 18], "c": "bear" }], "l": [{ "a": [116, 80, 204, 80], "c": "bear" }], "t": [{ "x": 100, "y": 48, "s": "HL", "c": "sub" }, { "x": 160, "y": 22, "s": "HH (Head)", "c": "bear" }, { "x": 190, "y": 110, "s": "LL", "c": "bear" }, { "x": 216, "y": 50, "s": "LH (Shoulder)", "c": "bear" }], "a": [{ "a": [230, 86, 258, 118], "c": "bear" }] }, "def": "Quasimodo, disebut juga QM atau over and under, adalah pola pembalikan yang membutuhkan swing yang ditembus dan ekstrem baru yang gagal. Versi bearish mencetak higher high, lalu lower low, lalu lower high yang tidak mampu merebut kembali head.", "rules": ["Bearish: higher high (over), turun menembus higher low terakhir (under), lalu lower high.", "Bullish: lower low, higher high, lalu higher low yang bertahan di atas head.", "Sinyalnya adalah retest yang gagal, bukan zigzag pertama."], "entry": "Masuk di shoulder atau saat close menembus swing lokal shoulder.", "sl": "Di luar head.", "tp": "Target pertama adalah ekstrem setelah head.", "stats": "Tidak ada tingkat keberhasilan terbit yang andal (The Right Trader).", "trap": "Menganggap tiga puncak setara sebagai QM; QM justru timpang.", "src": "The Right Trader \u2013 Quasimodo Pattern", "url": "https://therighttrader.com/learn/chart-patterns/quasimodo-pattern", "kw": "quasimodo qm over under" }];
const META = { "num": 5, "title": "Kategori 5: Wyckoff, SMC & ICT Market Structure", "summary": "Skema akumulasi dan distribusi Wyckoff, struktur pasar dan likuiditas, serta konsep ICT/SMC seperti order block dan fair value gap.", "intro": "Skema akumulasi dan distribusi Wyckoff, struktur pasar dan likuiditas, serta konsep ICT/SMC seperti order block dan fair value gap.", "bulk": 0 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./e92a511b-bf65-426e-a144-91cb9cc3d477.html", "label": "Candlestick" }, "next": { "href": "./06cc675e-d204-463f-951c-2251206d0ca4.html", "label": "Price Action" } };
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
