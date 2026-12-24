globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "hm-gartley-bull", "name": "Gartley Pattern Bullish (Pola Gartley Bullish)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 112], [90, 30], [130, 80], [170, 50], [215, 88], [262, 40]], "z": [{ "r": [199, 79, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 126, "s": "X", "c": "ink" }, { "x": 90, "y": 23, "s": "A", "c": "ink" }, { "x": 130, "y": 73, "s": "B", "c": "ink" }, { "x": 170, "y": 43, "s": "C", "c": "ink" }, { "x": 215, "y": 102, "s": "D", "c": "ink" }, { "x": 241, "y": 92, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 88, 229, 88], "c": "faint" }] }, "def": "Gartley bullish adalah pola lima titik X-A-B-C-D berbentuk M yang selesai di titik D sebagai area pembalikan naik. Nama ini berasal dari H.M. Gartley dan pola ini kadang disebut Gartley 222 karena muncul di halaman 222 bukunya (1935).", "rules": ["AB \u2248 0.618 retracement XA (titik B).", "BC = 0.382\u20130.886 retracement AB (titik C).", "CD = 1.272\u20131.618 ekstensi BC.", "D \u2248 0.786 retracement XA; D berada di dalam gerakan XA (tidak melewati X).", "Jika harga turun di bawah X sebelum D terbentuk, pola diabaikan."], "entry": "Beli di titik D (zona PRZ 0.786 XA) setelah muncul tanda pembalikan.", "sl": "Di bawah titik X.", "tp": "Retracement 38,2% dan 61,8% dari gerakan AD (atau level C dan A).", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Gartley: break even failure rate 14%, kenaikan rata-rata 36%, berbalik di titik D 90%, peringkat 5 (terburuk) dari 5 pola Fibonacci.", "trap": "Masuk sebelum titik D tercapai, atau menerima pola yang D-nya sudah menembus X.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "gartley 222", "fib": [["B", "0.618 XA"], ["C", "0.382\u20130.886 AB"], ["CD", "1.272\u20131.618 BC"], ["D", "0.786 XA"]] }, { "id": "hm-gartley-bear", "name": "Gartley Pattern Bearish (Pola Gartley Bearish)", "bias": "bearish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 36], [90, 118], [130, 68], [170, 98], [215, 60], [262, 108]], "l": [{ "a": [24, 60, 229, 60], "c": "faint" }], "z": [{ "r": [199, 51, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 25, "s": "X", "c": "ink" }, { "x": 90, "y": 128, "s": "A", "c": "ink" }, { "x": 130, "y": 78, "s": "B", "c": "ink" }, { "x": 170, "y": 108, "s": "C", "c": "ink" }, { "x": 215, "y": 49, "s": "D", "c": "ink" }, { "x": 241, "y": 59, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Gartley bearish adalah cerminan Gartley bullish berbentuk W terbalik: titik D selesai di area pembalikan turun sekitar 0.786 retracement XA. Setelah D, harga diharapkan turun.", "rules": ["AB \u2248 0.618 retracement XA.", "BC = 0.382\u20130.886 retracement AB.", "CD = 1.272\u20131.618 ekstensi BC.", "D \u2248 0.786 retracement XA dan berada di dalam XA (tidak melewati X)."], "entry": "Jual di titik D (PRZ 0.786 XA) setelah muncul tanda pembalikan turun.", "sl": "Di atas titik X.", "tp": "Retracement 38,2% dan 61,8% dari gerakan AD.", "stats": "Statistik Bulkowski (ThePatternSite), Bearish Gartley: break even failure rate 22%, penurunan rata-rata 14%, berbalik di titik D 87%, peringkat 3 dari 5 pola Fibonacci.", "trap": "Menjual terlalu awal sebelum harga mencapai PRZ, atau menahan posisi setelah harga ditutup di atas X.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "gartley bearish", "fib": [["B", "0.618 XA"], ["C", "0.382\u20130.886 AB"], ["CD", "1.272\u20131.618 BC"], ["D", "0.786 XA"]] }, { "id": "hm-bat", "name": "Bat Pattern (Pola Kelelawar)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 116], [92, 28], [128, 72], [172, 44], [222, 94], [264, 44]], "z": [{ "r": [206, 85, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 130, "s": "X", "c": "ink" }, { "x": 92, "y": 21, "s": "A", "c": "ink" }, { "x": 128, "y": 65, "s": "B", "c": "ink" }, { "x": 172, "y": 37, "s": "C", "c": "ink" }, { "x": 222, "y": 108, "s": "D", "c": "ink" }, { "x": 248, "y": 98, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 94, 236, 94], "c": "faint" }] }, "def": "Bat adalah pola harmonik yang ditemukan Scott Carney. Titik B lebih dangkal dibanding Gartley dan titik D selesai lebih dalam, dekat 0.886 retracement XA, tetapi tetap di dalam gerakan XA.", "rules": ["B = 0.382\u20130.50 retracement XA.", "C = 0.382\u20130.886 retracement AB.", "CD = 1.618\u20132.618 ekstensi BC.", "D \u2248 0.886 retracement XA; selesai di dalam XA."], "entry": "Beli (bullish) atau jual (bearish) di titik D dekat 0.886 XA setelah konfirmasi pembalikan.", "sl": "Di bawah/atas titik X.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Bat: break even failure rate 10%, kenaikan rata-rata 44%, berbalik di titik D 91%, peringkat 1 (terbaik) dari 5 pola Fibonacci. Bearish Bat: failure rate 18%, penurunan rata-rata 14%.", "trap": "Memasang order di 0.886 padahal B \u2264 0.382 \u2014 kondisi itu lebih cocok untuk Alternate Bat yang selesai di 1.13.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "bat kelelawar", "fib": [["B", "0.382\u20130.50 XA"], ["C", "0.382\u20130.886 AB"], ["CD", "1.618\u20132.618 BC"], ["D", "0.886 XA"]] }, { "id": "hm-altbat", "name": "Alternate Bat (Bat Alternatif)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 104], [92, 28], [126, 58], [170, 40], [226, 114], [266, 60]], "z": [{ "r": [210, 105, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 118, "s": "X", "c": "ink" }, { "x": 92, "y": 21, "s": "A", "c": "ink" }, { "x": 126, "y": 51, "s": "B", "c": "ink" }, { "x": 170, "y": 33, "s": "C", "c": "ink" }, { "x": 226, "y": 128, "s": "D", "c": "ink" }, { "x": 252, "y": 118, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 114, 240, 114], "c": "faint" }, { "a": [20, 104, 240, 104], "c": "faint" }] }, "def": "Alternate Bat adalah varian Bat dari Scott Carney (2003). Titik B sangat dangkal (0.382 atau kurang dari XA) dan penyelesaian D berada sedikit melewati X, di ekstensi 1.13 XA.", "rules": ["B = 0.382 retracement XA atau kurang.", "C = 0.382\u20130.886 retracement AB.", "Proyeksi BC minimal 2.0.", "D = 1.13 ekstensi XA (melewati X); AB=CD di dalamnya selalu ekstensi, biasanya 1.618 AB=CD."], "entry": "Masuk di titik D sekitar 1.13 XA setelah ada reaksi pembalikan.", "sl": "Sedikit melewati zona PRZ / di luar 1.13 XA.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Tidak ada statistik Bulkowski khusus Alternate Bat; sumber utama adalah HarmonicTrader (Scott Carney).", "trap": "Menyamakan dengan Bat biasa dan masuk di 0.886, padahal harga masih akan turun ke 1.13.", "src": "HarmonicTrader \u2013 Alternate Bat Pattern", "url": "https://harmonictrader.com/harmonic-patterns/alternate-bat-pattern/", "kw": "alternate bat alternatif", "fib": [["B", "\u2264 0.382 XA"], ["C", "0.382\u20130.886 AB"], ["BC", "\u2265 2.0 proyeksi"], ["D", "1.13 XA"]] }, { "id": "hm-butterfly", "name": "Butterfly Pattern (Pola Kupu-Kupu)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 100], [92, 28], [132, 84], [172, 54], [226, 124], [266, 70]], "z": [{ "r": [210, 115, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 114, "s": "X", "c": "ink" }, { "x": 92, "y": 21, "s": "A", "c": "ink" }, { "x": 132, "y": 98, "s": "B", "c": "ink" }, { "x": 172, "y": 47, "s": "C", "c": "ink" }, { "x": 226, "y": 138, "s": "D", "c": "ink" }, { "x": 252, "y": 128, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 124, 240, 124], "c": "faint" }, { "a": [20, 100, 240, 100], "c": "faint" }] }, "def": "Butterfly adalah pola harmonik ekstensi: titik B dalam (sekitar 0.786 XA) dan titik D selesai melewati X, di ekstensi 1.272 atau 1.618 XA. Karena D melewati X, stop tidak bisa ditempatkan di X.", "rules": ["B \u2248 0.786 retracement XA.", "C = 0.382\u20130.886 retracement AB.", "CD = 1.618\u20132.618 ekstensi BC.", "D = 1.272 atau 1.618 ekstensi XA (melewati X)."], "entry": "Masuk di titik D pada PRZ setelah tanda pembalikan.", "sl": "Sedikit melewati titik D.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Butterfly: break even failure rate 11%, kenaikan rata-rata 40%, peringkat 2 dari 5 pola Fibonacci. Bearish Butterfly: failure rate 27%, berbalik di titik D 86%.", "trap": "Memasang stop di X seperti Gartley, padahal D Butterfly berada di bawah X.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "butterfly kupu", "fib": [["B", "0.786 XA"], ["C", "0.382\u20130.886 AB"], ["CD", "1.618\u20132.618 BC"], ["D", "1.272 / 1.618 XA"]] }, { "id": "hm-crab", "name": "Crab Pattern (Pola Kepiting)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 96], [92, 28], [130, 64], [172, 42], [228, 128], [266, 76]], "z": [{ "r": [212, 119, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 110, "s": "X", "c": "ink" }, { "x": 92, "y": 21, "s": "A", "c": "ink" }, { "x": 130, "y": 57, "s": "B", "c": "ink" }, { "x": 172, "y": 35, "s": "C", "c": "ink" }, { "x": 228, "y": 142, "s": "D", "c": "ink" }, { "x": 254, "y": 132, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 128, 242, 128], "c": "faint" }, { "a": [20, 96, 242, 96], "c": "faint" }] }, "def": "Crab adalah pola ekstensi ekstrem dari Scott Carney. Titik D berada jauh melewati X pada proyeksi 1.618 XA, dengan proyeksi BC yang ekstrem. Carney menyebutnya pola harmonik paling presisi, tetapi tidak ada angka keberhasilan yang terverifikasi.", "rules": ["B = 0.618 retracement XA atau kurang (0.382\u20130.618).", "C = 0.382\u20130.886 retracement AB.", "Proyeksi BC ekstrem, biasanya 2.618, 3.14, atau 3.618 (rentang 2.24\u20133.618).", "D = 1.618 proyeksi XA sebagai batas penentu; PRZ dibentuk oleh 1.618 XA, proyeksi BC ekstrem, dan AB=CD alternatif."], "entry": "Masuk di titik D pada PRZ 1.618 XA setelah reaksi pembalikan.", "sl": "Sedikit melewati titik D.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Crab: break even failure rate 7%, kenaikan rata-rata 39%, berbalik di titik D 92%. Bearish Crab: failure rate 20%, penurunan rata-rata 14%, peringkat 1 dari 5 pola Fibonacci.", "trap": "Aksi harga di PRZ Crab biasanya tajam dan volatil; masuk tanpa konfirmasi berisiko.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "crab kepiting", "fib": [["B", "0.382\u20130.618 XA"], ["C", "0.382\u20130.886 AB"], ["BC", "2.24\u20133.618"], ["D", "1.618 XA"]] }, { "id": "hm-deepcrab", "name": "Deep Crab Pattern (Pola Kepiting Dalam)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 100], [92, 26], [134, 92], [174, 56], [228, 130], [266, 78]], "z": [{ "r": [212, 121, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 114, "s": "X", "c": "ink" }, { "x": 92, "y": 19, "s": "A", "c": "ink" }, { "x": 134, "y": 106, "s": "B", "c": "ink" }, { "x": 174, "y": 49, "s": "C", "c": "ink" }, { "x": 228, "y": 144, "s": "D", "c": "ink" }, { "x": 254, "y": 134, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 130, 242, 130], "c": "faint" }, { "a": [20, 100, 242, 100], "c": "faint" }] }, "def": "Deep Crab adalah pengembangan Crab dari Scott Carney (2001). Bedanya ada di titik B yang harus berada di retracement 0.886 XA, sedangkan D tetap di proyeksi 1.618 XA.", "rules": ["B = 0.886 retracement XA; sering sedikit melewati 0.886 tetapi tidak boleh melewati X.", "C = 0.382\u20130.886 retracement AB.", "Proyeksi BC ekstrem minimal 2.24 (2.24, 2.618, 3.14, 3.618).", "D = 1.618 proyeksi XA; AB=CD lebih penting di Deep Crab, sering 1.27 AB=CD."], "entry": "Masuk di titik D pada PRZ 1.618 XA.", "sl": "Stop kecil sedikit melewati titik D / batas PRZ.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Tidak ada statistik Bulkowski khusus Deep Crab; aturan dari HarmonicTrader.", "trap": "Menerima B yang sudah melewati X sebagai Deep Crab.", "src": "HarmonicTrader \u2013 Deep Crab Pattern", "url": "https://harmonictrader.com/harmonic-patterns/deep-crab-pattern/", "kw": "deep crab", "fib": [["B", "0.886 XA"], ["C", "0.382\u20130.886 AB"], ["BC", "\u2265 2.24"], ["D", "1.618 XA"]] }, { "id": "hm-cypher", "name": "Cypher Pattern (Pola Cypher)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[30, 112], [86, 36], [120, 76], [176, 18], [226, 92], [266, 40]], "z": [{ "r": [210, 83, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 126, "s": "X", "c": "ink" }, { "x": 86, "y": 29, "s": "A", "c": "ink" }, { "x": 120, "y": 69, "s": "B", "c": "ink" }, { "x": 176, "y": 11, "s": "C", "c": "ink" }, { "x": 226, "y": 106, "s": "D", "c": "ink" }, { "x": 252, "y": 96, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 92, 240, 92], "c": "faint" }] }, "def": "Cypher adalah pola harmonik lima titik yang khas karena titik C menembus melewati titik A. Titik D kemudian diukur sebagai retracement 0.786 dari gerakan X ke C, bukan dari XA.", "rules": ["B = 0.382\u20130.618 retracement XA.", "C = 1.272\u20131.414 ekstensi XA (C lebih tinggi dari A).", "D = 0.786 retracement XC (bukan XA)."], "entry": "Masuk di titik D pada 0.786 XC setelah konfirmasi pembalikan.", "sl": "Di bawah titik X.", "tp": "Retracement 38,2% dan 61,8% dari CD, atau level C.", "stats": "Tidak ada statistik Bulkowski untuk Cypher.", "trap": "Mengukur D dari XA seperti Gartley, padahal Cypher memakai XC.", "src": "EBC \u2013 Harmonic Patterns & Fibonacci Ratios", "url": "https://www.ebc.com/forex/harmonic-patterns", "kw": "cypher", "fib": [["B", "0.382\u20130.618 XA"], ["C", "1.272\u20131.414 XA"], ["D", "0.786 XC"]] }, { "id": "hm-shark", "name": "Shark Pattern (Pola Hiu 0-X-A-B-C)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[10, 70], [36, 104], [84, 44], [124, 118], [190, 22], [246, 100]], "z": [{ "r": [230, 91, 40, 18], "c": "bull" }], "t": [{ "x": 36, "y": 118, "s": "X", "c": "ink" }, { "x": 84, "y": 37, "s": "A", "c": "ink" }, { "x": 124, "y": 132, "s": "B", "c": "ink" }, { "x": 190, "y": 15, "s": "C", "c": "ink" }, { "x": 246, "y": 114, "s": "D", "c": "ink" }, { "x": 272, "y": 104, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }, { "x": 10, "y": 64, "s": "0", "c": "ink" }], "l": [{ "a": [30, 100, 260, 100], "c": "faint" }, { "a": [4, 70, 60, 70], "c": "faint" }] }, "def": "Shark adalah pola harmonik dari Scott Carney (dirilis 2011) yang berada di luar kerangka M dan W biasa. Pola ini merupakan struktur utama yang mendahului formasi 5-0 dan selesai di zona 0.886 retracement hingga 1.13 ekstensi.", "rules": ["Dilabeli 0-X-A-B-C.", "B menembus X dan berada di ekstensi 1.13\u20131.618 XA.", "C selesai di ekstensi dalam 1.618\u20132.24 AB.", "Penyelesaian harus mencakup minimal level 0.886, di zona 0.886\u20131.13 terhadap kaki 0-X."], "entry": "Masuk di titik penyelesaian C (dipetakan sebagai D pada sebagian platform) setelah reaksi.", "sl": "Sedikit melewati zona 1.13.", "tp": "Target terbatas; Shark biasanya memberi reaksi tajam namun berumur pendek.", "stats": "Tidak ada statistik Bulkowski untuk Shark harmonik (halaman 'Shark-32' di ThePatternSite adalah pola berbeda).", "trap": "Menganggap Shark sama dengan 5-0; Shark mendahului 5-0 tetapi aturan penyelesaiannya berbeda.", "src": "Harmonics Pro Trader \u2013 Shark Pattern", "url": "https://harmonicsprotrader.com/theoretical-framework/harmonics-theory/shark-pattern/", "kw": "shark hiu 5-0", "fib": [["B", "1.13\u20131.618 XA"], ["C", "1.618\u20132.24 AB"], ["C akhir", "0.886\u20131.13 dari 0X"]] }, { "id": "hm-50", "name": "5-0 Pattern (Pola 5-0)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[12, 70], [40, 100], [86, 44], [126, 118], [196, 22], [236, 72], [272, 30]], "z": [{ "r": [220, 63, 40, 18], "c": "bull" }], "t": [{ "x": 40, "y": 114, "s": "X", "c": "ink" }, { "x": 86, "y": 37, "s": "A", "c": "ink" }, { "x": 126, "y": 132, "s": "B", "c": "ink" }, { "x": 196, "y": 15, "s": "C", "c": "ink" }, { "x": 236, "y": 65, "s": "D", "c": "ink" }, { "x": 262, "y": 76, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [34, 72, 250, 72], "c": "faint" }] }, "def": "Pola 5-0 ditemukan Scott Carney dan dirilis dalam Harmonic Trading Volume Two. Pola ini menandai pullback pertama setelah pembalikan tren besar dan ditentukan oleh retracement 50% kaki BC serta pengukuran Reciprocal AB=CD.", "rules": ["B melewati X pada ekstensi 1.13\u20131.618 XA.", "C melewati A pada ekstensi 1.618\u20132.24 AB; C di atas 2.24 membatalkan pola.", "D = retracement 0.50 dari kaki BC.", "Reciprocal AB=CD: CD kira-kira sama panjang dengan AB; keduanya membentuk PRZ."], "entry": "Masuk di titik D pada 0.50 BC setelah reaksi.", "sl": "Di retracement 0.618 BC.", "tp": "Level ekstrem C lalu kelanjutan tren baru.", "stats": "Tidak ada statistik Bulkowski untuk 5-0.", "trap": "Masuk sebelum harga mencapai zona 50%, atau memakai pola saat C terlalu ekstrem.", "src": "PatternsWizard \u2013 5-0 Harmonic Pattern", "url": "https://patternswizard.com/5-0-harmonic-pattern/", "kw": "5-0 five zero", "fib": [["B", "1.13\u20131.618 XA"], ["C", "1.618\u20132.24 AB"], ["D", "0.50 BC"], ["AB=CD", "resiprokal"]] }, { "id": "hm-abcd", "name": "Classic AB=CD (Pola AB=CD Klasik)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[16, 40], [70, 112], [120, 66], [190, 124], [262, 62]], "t": [{ "x": 70, "y": 126, "s": "A" }, { "x": 120, "y": 58, "s": "B" }, { "x": 190, "y": 138, "s": "C" }, { "x": 16, "y": 32, "s": "Start", "c": "faint" }, { "x": 140, "y": 20, "s": "AB = CD", "c": "sub" }, { "x": 262, "y": 54, "s": "D", "c": "ink" }], "z": [{ "r": [174, 115, 40, 18], "c": "bull" }], "l": [{ "a": [60, 112, 205, 112], "c": "faint" }, { "a": [110, 66, 205, 66], "c": "faint" }] }, "def": "AB=CD adalah struktur harmonik paling dasar tanpa titik X: dua kaki AB dan CD dengan satu pullback BC. Pada versi klasik, CD kira-kira sama panjang dengan AB.", "rules": ["BC retrace 61,8% dari AB.", "CD = 1.618 ekstensi BC, sehingga CD \u2248 AB.", "Pasangan BC\u2013CD lain: 38,2%\u2194261,8%, 50%\u2194200%, 78,6%\u2194127,2%, 88,6%\u2194\u2248113%."], "entry": "Masuk di titik D setelah tanda pembalikan.", "sl": "Sedikit melewati titik D.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish AB=CD: break even failure rate 12%, kenaikan rata-rata 38%. Bearish AB=CD: failure rate 26%, penurunan rata-rata 13%.", "trap": "Memasangkan retracement BC 61,8% dengan ekstensi CD 127,2% \u2014 pasangan itu tidak menghasilkan AB = CD.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "abcd ab=cd", "fib": [["BC", "0.618 AB"], ["CD", "1.618 BC"], ["CD", "\u2248 AB"]] }, { "id": "hm-alt-abcd", "name": "Alternate AB=CD (AB=CD Alternatif 1.272 / 1.618)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[16, 40], [70, 112], [120, 66], [210, 136], [262, 70]], "t": [{ "x": 70, "y": 126, "s": "A" }, { "x": 120, "y": 58, "s": "B" }, { "x": 210, "y": 136, "s": "C" }, { "x": 262, "y": 62, "s": "D" }, { "x": 140, "y": 20, "s": "Alternate AB=CD", "c": "sub" }], "z": [{ "r": [194, 127, 40, 18], "c": "bull" }], "l": [{ "a": [60, 112, 225, 112], "c": "faint" }] }, "def": "Alternate AB=CD dipakai ketika titik penyelesaian AB=CD yang sama panjang tertembus. Carney memakai kelipatan 1.27 atau 1.618 dari kaki AB yang diproyeksikan dari titik C untuk mencari titik pembalikan lain.", "rules": ["Kalikan panjang AB dengan 1.27 atau 1.618 dan proyeksikan dari C.", "Hitungan ini sebaiknya bertemu dengan proyeksi Fibonacci lain, biasanya 1.618 atau 2.24 dari kaki BC.", "AB=CD pada Gartley biasanya sama panjang, sedangkan Bat memakai 1.27 AB=CD alternatif."], "entry": "Masuk di titik D alternatif setelah reaksi pembalikan.", "sl": "Sedikit melewati titik D.", "tp": "Retracement 38,2% dan 61,8% dari AD.", "stats": "Tidak ada statistik Bulkowski khusus Alternate AB=CD.", "trap": "Menggunakan proyeksi alternatif sendirian tanpa konfluensi Fibonacci lain.", "src": "HarmonicTrader \u2013 Alternate AB=CD Pattern", "url": "https://harmonictrader.com/harmonic-patterns/alternate-abcd-pattern/", "kw": "alternate abcd", "fib": [["CD", "1.27 / 1.618 \xD7 AB"], ["BC proj.", "1.618 / 2.24"]] }, { "id": "hm-recip-abcd", "name": "Reciprocal AB=CD (AB=CD Resiprokal)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[16, 118], [64, 40], [116, 104], [170, 26], [214, 66], [268, 24]], "t": [{ "x": 64, "y": 32, "s": "A" }, { "x": 116, "y": 118, "s": "B" }, { "x": 170, "y": 18, "s": "C" }, { "x": 214, "y": 80, "s": "D" }, { "x": 140, "y": 140, "s": "Reciprocal AB=CD: CD \u2248 AB (kerangka 5-0)", "c": "sub" }], "z": [{ "r": [198, 57, 40, 18], "c": "bull" }], "l": [{ "a": [106, 104, 230, 104], "c": "faint" }] }, "def": "Reciprocal AB=CD adalah pengukuran yang dipakai untuk menentukan penyelesaian pola 5-0. Setelah struktur Shark/5-0 selesai di C, harga mundur sehingga kaki CD kira-kira sama panjang dengan AB, bertepatan dengan retracement 50% BC.", "rules": ["Muncul dalam kerangka 5-0 setelah struktur mirip Shark.", "CD kira-kira sama panjang dengan AB (resiprokal).", "Berimpit dengan retracement 0.50 kaki BC untuk membentuk PRZ."], "entry": "Masuk di titik D saat zona 50% BC dan reciprocal AB=CD bertemu.", "sl": "Di retracement 0.618 BC.", "tp": "Level C lalu kelanjutan tren baru.", "stats": "Tidak ada statistik khusus; lihat HarmonicTrader 5-0.", "trap": "Memakai reciprocal AB=CD di luar konteks struktur 5-0.", "src": "HarmonicTrader \u2013 5-0 Pattern", "url": "https://harmonictrader.com/harmonic-patterns/5-0/", "kw": "reciprocal abcd", "fib": [["CD", "\u2248 AB"], ["D", "0.50 BC"]] }, { "id": "hm-three-drives", "name": "Three Drives Pattern (Pola Tiga Dorongan)", "bias": "bearish", "type": "Reversal Harmonik", "group": "Harmonik Inti (Core Harmonics)", "d": { "p": [[10, 124], [56, 60], [84, 92], [132, 40], [160, 74], [212, 22], [266, 70]], "t": [{ "x": 56, "y": 52, "s": "1" }, { "x": 132, "y": 32, "s": "2" }, { "x": 212, "y": 14, "s": "3" }, { "x": 84, "y": 104, "s": "A" }, { "x": 160, "y": 86, "s": "B" }, { "x": 140, "y": 140, "s": "Three Drives: drive 2 & 3 = 1.272 ekstensi koreksi", "c": "sub" }], "z": [{ "r": [196, 13, 40, 18], "c": "bear" }] }, "def": "Three Drives adalah pola pembalikan tanpa titik X yang terdiri dari tiga dorongan dan dua pullback. Setiap pullback mundur dengan rasio tertentu dan dorongan berikutnya merupakan ekstensi dari pullback sebelumnya.", "rules": ["Pullback A dan B masing-masing retrace 61,8% dari dorongan sebelumnya.", "Dorongan 2 dan 3 merupakan ekstensi 127,2% dari pullback sebelumnya.", "Banyak trader menerima pullback 61,8\u201378,6% dan ekstensi 127,2\u2013161,8%."], "entry": "Masuk di akhir dorongan ke-3 setelah tanda pembalikan.", "sl": "Melewati ekstensi 161,8% dari koreksi B.", "tp": "Retracement 38,2% dan 61,8% dari keseluruhan pola (awal dorongan 1 ke akhir dorongan 3).", "stats": "Tidak ada statistik Bulkowski untuk Three Drives.", "trap": "Masuk pada dorongan kedua karena bentuknya mirip, padahal pola baru selesai di dorongan ketiga.", "src": "BabyPips \u2013 Harmonic Patterns Cheat Sheet", "url": "https://www.babypips.com/learn/forex/summary-of-harmonic-price-patterns", "kw": "three drives tiga dorongan", "fib": [["Pullback", "0.618 dorongan"], ["Dorongan", "1.272 pullback"]] }, { "id": "hm-anti-gartley", "name": "Anti-Gartley (Anti Gartley)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 104], [92, 26], [140, 84], [184, 10], [232, 118], [266, 66]], "z": [{ "r": [216, 109, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 118, "s": "X", "c": "ink" }, { "x": 92, "y": 19, "s": "A", "c": "ink" }, { "x": 140, "y": 98, "s": "B", "c": "ink" }, { "x": 184, "y": 3, "s": "C", "c": "ink" }, { "x": 232, "y": 132, "s": "D", "c": "ink" }, { "x": 258, "y": 122, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 118, 246, 118], "c": "faint" }, { "a": [20, 104, 246, 104], "c": "faint" }] }, "def": "Anti-Gartley adalah pasangan resiprokal dari Gartley: rasio induk dibalik sehingga retracement menjadi ekstensi dan sebaliknya. Titik C menembus A dan titik D selesai melewati titik awal X, sehingga sering dibaca sebagai struktur kelanjutan atau awal tren.", "rules": ["Rasio induk diganti dengan resiprokalnya.", "B anti-Gartley berada sekitar 0.618\u20130.786 XA.", "D mendekati ekstensi 1.272 XA (resiprokal dari 0.786).", "Tabel rasio anti-pattern berbeda antar platform; perlakukan sebagai salah satu implementasi."], "entry": "Trading reaksi di titik D, bukan sekadar saat harga tiba.", "sl": "Sedikit melewati zona PRZ.", "tp": "Retracement dari gerakan AD.", "stats": "Tidak ada statistik terbit yang andal untuk anti-pattern.", "trap": "Mencampur tabel rasio dari platform berbeda dalam satu analisis.", "src": "LuxAlgo \u2013 Anti-patterns", "url": "https://www.luxalgo.com/library/concept/anti-patterns/", "kw": "anti gartley", "fib": [["B", "\u2248 0.618\u20130.786 XA"], ["D", "\u2248 1.272 XA"]] }, { "id": "hm-anti-bat", "name": "Anti-Bat (Anti Kelelawar)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 102], [92, 26], [132, 66], [180, 12], [230, 114], [266, 62]], "z": [{ "r": [214, 105, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 116, "s": "X", "c": "ink" }, { "x": 92, "y": 19, "s": "A", "c": "ink" }, { "x": 132, "y": 59, "s": "B", "c": "ink" }, { "x": 180, "y": 5, "s": "C", "c": "ink" }, { "x": 230, "y": 128, "s": "D", "c": "ink" }, { "x": 256, "y": 118, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 114, 244, 114], "c": "faint" }, { "a": [20, 102, 244, 102], "c": "faint" }] }, "def": "Anti-Bat adalah pola harmonik lima titik yang selesai saat D mencapai ekstensi sekitar 113% dari XA, sehingga D diperdagangkan melewati X. Angka 1.13 adalah resiprokal dari 0.886 pada Bat.", "rules": ["B = 0.382\u20130.618 retracement XA.", "C = 1.13\u20131.618 ekstensi AB, sehingga C melewati A.", "D = 1.13 ekstensi XA, melewati X.", "Proyeksi BC 1.618\u20132.618 sebaiknya berada dekat harga 1.13; close melewati 1.272 XA membatalkan penyelesaian 1.13."], "entry": "Masuk di titik D setelah penolakan di zona 1.13 XA.", "sl": "Di luar 1.272 XA.", "tp": "Retracement dari AD.", "stats": "Tidak ada angka keberhasilan terbit yang andal (The Right Trader).", "trap": "Menyamakan dengan Alternate Bat: Alternate Bat juga selesai di 1.13 tetapi titik C tetap di dalam kaki AB.", "src": "The Right Trader \u2013 Anti-Bat Pattern", "url": "https://therighttrader.com/learn/harmonic-patterns/anti-bat-pattern", "kw": "anti bat", "fib": [["B", "0.382\u20130.618 XA"], ["C", "1.13\u20131.618 AB"], ["D", "1.13 XA"], ["BC", "1.618\u20132.618"]] }, { "id": "hm-anti-butterfly", "name": "Anti-Butterfly (Anti Kupu-Kupu)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 112], [92, 30], [140, 92], [186, 14], [230, 86], [266, 40]], "z": [{ "r": [214, 77, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 126, "s": "X", "c": "ink" }, { "x": 92, "y": 23, "s": "A", "c": "ink" }, { "x": 140, "y": 106, "s": "B", "c": "ink" }, { "x": 186, "y": 7, "s": "C", "c": "ink" }, { "x": 230, "y": 100, "s": "D", "c": "ink" }, { "x": 256, "y": 90, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 86, 244, 86], "c": "faint" }] }, "def": "Anti-Butterfly adalah kebalikan Butterfly. Karena Butterfly induk merupakan pola ekstensi, versi anti-nya menyelesaikan D di dalam gerakan XA, sekitar 0.786, dengan ekspansi pada kaki C.", "rules": ["Konstruksi: balik rasio pola induk.", "Ekspansi terjadi di kaki C.", "D selesai di dalam XA sekitar 0.786 (LuxAlgo)."], "entry": "Trading reaksi di titik D.", "sl": "Di bawah titik X.", "tp": "Retracement dari AD.", "stats": "Tidak ada statistik terbit yang andal; rasio anti-pattern bervariasi antar sumber.", "trap": "Menganggap anti-pattern selalu reversal berlawanan tren padahal sering berperan sebagai kelanjutan.", "src": "LuxAlgo \u2013 Anti-patterns", "url": "https://www.luxalgo.com/library/concept/anti-patterns/", "kw": "anti butterfly", "fib": [["D", "\u2248 0.786 XA (di dalam XA)"]] }, { "id": "hm-anti-crab", "name": "Anti-Crab (Anti Kepiting)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 112], [92, 30], [144, 96], [190, 12], [230, 80], [266, 36]], "z": [{ "r": [214, 71, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 126, "s": "X", "c": "ink" }, { "x": 92, "y": 23, "s": "A", "c": "ink" }, { "x": 144, "y": 110, "s": "B", "c": "ink" }, { "x": 190, "y": 5, "s": "C", "c": "ink" }, { "x": 230, "y": 73, "s": "D", "c": "ink" }, { "x": 256, "y": 84, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 80, 244, 80], "c": "faint" }] }, "def": "Anti-Crab adalah resiprokal Crab. Ekspansi lebar menuju C diikuti penyelesaian dangkal di dalam gerakan XA, memberi sinyal pembalikan setelah harga bergerak berlebihan.", "rules": ["Konstruksi: balik rasio Crab induk; Crab induk selesai di 1.618 XA sehingga versi anti menyelesaikan di dalam XA.", "Ekspansi besar pada kaki C.", "Tabel angka spesifik berbeda antar implementasi; tidak ada tabel baku yang kami temukan."], "entry": "Trading reaksi di titik D.", "sl": "Di bawah titik X.", "tp": "Retracement dari AD.", "stats": "Tidak ada statistik terbit yang andal.", "trap": "Memaksakan angka rasio tanpa menetapkan satu tabel aturan sejak awal.", "src": "TRharmonic \u2013 Anti Harmonic Patterns", "url": "https://trharmonic.com/anti-harmonic-patterns", "kw": "anti crab", "fib": [["D", "di dalam XA (kebalikan 1.618)"]] }, { "id": "hm-anti-shark", "name": "Anti-Shark (Anti Hiu)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[10, 70], [36, 104], [84, 44], [126, 84], [186, 30], [240, 116], [272, 70]], "z": [{ "r": [224, 107, 40, 18], "c": "bull" }], "t": [{ "x": 36, "y": 118, "s": "X", "c": "ink" }, { "x": 84, "y": 37, "s": "A", "c": "ink" }, { "x": 126, "y": 98, "s": "B", "c": "ink" }, { "x": 186, "y": 23, "s": "C", "c": "ink" }, { "x": 240, "y": 130, "s": "D", "c": "ink" }, { "x": 266, "y": 120, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }, { "x": 10, "y": 64, "s": "0", "c": "ink" }], "l": [{ "a": [30, 116, 254, 116], "c": "faint" }] }, "def": "Anti-Shark adalah resiprokal Shark. Karena Shark klasik sudah melebar, versi anti-nya berbalik menjadi bagian tengah yang lebih retrace lalu selesai sedikit melewati titik awal dan berbalik tajam dari zona tersebut.", "rules": ["Konstruksi: balik geometri Shark induk.", "Bagian tengah lebih retrace dibanding Shark.", "Penyelesaian sedikit melewati titik awal; angka rasio baku tidak dicantumkan oleh sumber yang kami temukan."], "entry": "Trading reaksi di zona penyelesaian.", "sl": "Sedikit melewati zona PRZ.", "tp": "Retracement dari gerakan terakhir.", "stats": "Tidak ada statistik terbit yang andal.", "trap": "Membingungkan Anti-Shark dengan Shark atau 5-0.", "src": "TRharmonic \u2013 Anti Harmonic Patterns", "url": "https://trharmonic.com/anti-harmonic-patterns", "kw": "anti shark", "fib": [["Rasio", "tidak dibakukan sumber"]] }, { "id": "hm-nenstar", "name": "Nen Star (Pola Nen Star)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 112], [90, 34], [128, 70], [180, 16], [232, 124], [266, 74]], "z": [{ "r": [216, 115, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 126, "s": "X", "c": "ink" }, { "x": 90, "y": 27, "s": "A", "c": "ink" }, { "x": 128, "y": 63, "s": "B", "c": "ink" }, { "x": 180, "y": 9, "s": "C", "c": "ink" }, { "x": 232, "y": 138, "s": "D", "c": "ink" }, { "x": 258, "y": 128, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 124, 246, 124], "c": "faint" }, { "a": [20, 112, 246, 112], "c": "faint" }] }, "def": "Nen Star adalah pola harmonik eksotis lima titik XABCD. Titik C menembus A dan titik D berlabuh dekat ekstensi 1.272 XA.", "rules": ["B = 0.382\u20130.786 retracement XA (sumber lain menyebut 0.382\u20130.618).", "C = 1.13\u20131.414 ekstensi AB, melewati A.", "D = 1.272\u20132.0 dari BC.", "D berlabuh pada 1.272 ekstensi XA."], "entry": "Masuk di titik D setelah bukti pembalikan.", "sl": "Close tegas melewati ekstrem D yang ditoleransi.", "tp": "T1 0.382 dan T2 0.618 dari kaki CD; sebagian trader memakai level B lalu A.", "stats": "Tidak ada statistik baku; pola eksotis didefinisikan komunitas dan rentangnya berbeda antar sumber.", "trap": "Mengabaikan bahwa C harus melewati A.", "src": "LuxAlgo \u2013 Exotic Harmonics (Nen Star, Swans)", "url": "https://www.luxalgo.com/library/indicator/exotic-harmonics/", "kw": "nen star", "fib": [["B", "0.382\u20130.786 XA"], ["C", "1.13\u20131.414 AB"], ["D", "1.272\u20132.0 BC"], ["D", "1.272 XA"]] }, { "id": "hm-white-swan", "name": "White Swan (Angsa Putih)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 118], [90, 30], [128, 66], [186, 120], [230, 80], [266, 34]], "z": [{ "r": [214, 71, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 132, "s": "X", "c": "ink" }, { "x": 90, "y": 23, "s": "A", "c": "ink" }, { "x": 128, "y": 59, "s": "B", "c": "ink" }, { "x": 186, "y": 134, "s": "C", "c": "ink" }, { "x": 230, "y": 73, "s": "D", "c": "ink" }, { "x": 256, "y": 84, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 80, 244, 80], "c": "faint" }] }, "def": "White Swan adalah pola harmonik eksotis lima titik. Pola ini memasangkan ekstensi BC yang dalam dengan penyelesaian di dalam gerakan XA.", "rules": ["B = 0.382\u20130.724 retracement XA.", "C = 2.0\u20134.237 dari AB.", "D = 0.5\u20130.886 dari BC.", "D = 0.236\u20130.886 dari XA."], "entry": "Masuk di titik D swing low dengan konfirmasi.", "sl": "Close tegas melewati ekstrem D yang ditoleransi.", "tp": "T1 0.382 dan T2 0.618 dari kaki CD.", "stats": "Tidak ada statistik baku; rentang rasio berbeda antar sumber.", "trap": "Memakai klaim akurasi tinggi dari situs promosi tanpa pengujian sendiri.", "src": "LuxAlgo \u2013 Exotic Harmonics (Nen Star, Swans)", "url": "https://www.luxalgo.com/library/indicator/exotic-harmonics/", "kw": "white swan angsa", "fib": [["B", "0.382\u20130.724 XA"], ["C", "2.0\u20134.237 AB"], ["D", "0.5\u20130.886 BC"], ["D", "0.236\u20130.886 XA"]] }, { "id": "hm-black-swan", "name": "Black Swan (Angsa Hitam)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 92], [90, 30], [140, 122], [184, 92], [236, 132], [268, 84]], "z": [{ "r": [220, 123, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 106, "s": "X", "c": "ink" }, { "x": 90, "y": 23, "s": "A", "c": "ink" }, { "x": 140, "y": 136, "s": "B", "c": "ink" }, { "x": 184, "y": 106, "s": "C", "c": "ink" }, { "x": 236, "y": 146, "s": "D", "c": "ink" }, { "x": 262, "y": 136, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 132, 250, 132], "c": "faint" }, { "a": [20, 92, 250, 92], "c": "faint" }] }, "def": "Black Swan adalah pola harmonik eksotis yang umumnya disajikan sebagai kebalikan White Swan: titik B melewati X dan titik D berada jauh melewati kaki XA.", "rules": ["B = 1.382\u20132.618 dari XA (melewati X).", "C = 0.236\u20130.5 dari AB.", "D = 1.128\u20132.0 dari BC.", "D = 1.128\u20132.618 dari XA."], "entry": "Masuk di titik D dengan konfirmasi pembalikan.", "sl": "Close tegas melewati ekstrem D yang ditoleransi.", "tp": "T1 0.382 dan T2 0.618 dari kaki CD.", "stats": "Tidak ada statistik baku; rentang rasio berbeda antar sumber.", "trap": "Menyamakan arah White Swan dan Black Swan hanya dari namanya; periksa struktur rasionya.", "src": "LuxAlgo \u2013 Exotic Harmonics (Nen Star, Swans)", "url": "https://www.luxalgo.com/library/indicator/exotic-harmonics/", "kw": "black swan angsa", "fib": [["B", "1.382\u20132.618 XA"], ["C", "0.236\u20130.5 AB"], ["D", "1.128\u20132.0 BC"], ["D", "1.128\u20132.618 XA"]] }, { "id": "hm-dragon", "name": "Dragon Pattern (Pola Naga)", "bias": "bullish", "type": "Reversal Harmonik", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[30, 104], [92, 28], [132, 68], [184, 112], [228, 100], [266, 52]], "z": [{ "r": [212, 91, 40, 18], "c": "bull" }], "t": [{ "x": 30, "y": 118, "s": "X", "c": "ink" }, { "x": 92, "y": 21, "s": "A", "c": "ink" }, { "x": 132, "y": 61, "s": "B", "c": "ink" }, { "x": 184, "y": 126, "s": "C", "c": "ink" }, { "x": 228, "y": 114, "s": "D", "c": "ink" }, { "x": 254, "y": 104, "s": "PRZ", "c": "bull", "a": "start", "z": 8.5 }], "l": [{ "a": [24, 100, 242, 100], "c": "faint" }, { "a": [20, 104, 242, 104], "c": "faint" }] }, "def": "Dragon adalah pola harmonik lima titik yang menggabungkan elemen Crab dan Bat. Titik D berada di area 0.886\u20131.13 dari XA.", "rules": ["AB = 38,2\u201361,8% dari XA.", "BC = 0.882\u20131.13 dari AB.", "CD = 0.382\u20130.882 dari BC.", "D harus mencapai 88,6\u2013113% dari XA."], "entry": "Masuk di titik D dengan konfirmasi candle pembalikan atau divergensi.", "sl": "Di bawah swing low terbaru (bullish) / di atas swing high (bearish).", "tp": "TP1 38,2%, TP2 61,8%, TP3 100% dari AD.", "stats": "Tidak ada statistik baku; klaim akurasi di sumber tidak terverifikasi.", "trap": "Mengabaikan syarat D di 0.886\u20131.13 XA.", "src": "ONTRD \u2013 Dragon Harmonic Pattern", "url": "https://ontrd.com/2025/04/07/dragon-harmonic-pattern/", "kw": "dragon naga", "fib": [["AB", "0.382\u20130.618 XA"], ["BC", "0.882\u20131.13 AB"], ["CD", "0.382\u20130.882 BC"], ["D", "0.886\u20131.13 XA"]] }, { "id": "hm-wolfe-bull", "name": "Wolfe Wave Bullish (Gelombang Wolfe Bullish)", "bias": "bullish", "type": "Reversal Geometris", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[20, 40], [62, 104], [104, 62], [146, 90], [196, 124], [268, 30]], "l": [{ "a": [20, 40, 150, 72], "c": "bear" }, { "a": [62, 104, 230, 116], "c": "bull" }, { "a": [20, 40, 146, 90], "c": "gold" }], "t": [{ "x": 20, "y": 32, "s": "1" }, { "x": 62, "y": 118, "s": "2" }, { "x": 104, "y": 54, "s": "3" }, { "x": 146, "y": 104, "s": "4" }, { "x": 196, "y": 138, "s": "5" }] }, "def": "Wolfe Wave adalah pola kanal geometris lima titik dari Bill Wolfe, bukan pola berbasis rasio Fibonacci. Titik 1, 3, 5 bertipe pivot sama dan titik 2, 4 bertipe kebalikannya; target diproyeksikan dari garis 1\u20134.", "rules": ["Lima titik ayunan 1-2-3-4-5.", "Garis 1\u20133 dan garis 2\u20134 memiliki kemiringan searah dan membentuk kanal.", "Titik 5 adalah pemicu, biasanya muncul dekat garis 2\u20134.", "Target: perpanjangan garis 1\u20134 (EPA)."], "entry": "Beli di titik 5 setelah konfirmasi.", "sl": "Di luar titik 5, di luar kanal.", "tp": "Garis 1\u20134 yang diperpanjang (EPA); sebagian profit di perpanjangan garis 2\u20134.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Wolfe Wave: break even failure rate 15%, kenaikan rata-rata 35%, mencapai target garis EPA 47%, peringkat 34 dari 39.", "trap": "Menggambar Wolfe Wave pada kanal yang tidak konvergen atau titik yang tidak simetris waktunya.", "src": "FxMath \u2013 Harmonic Patterns Reference", "url": "https://hunter.fxmath.com/doc/patterns", "kw": "wolfe wave", "fib": [["Target", "perpanjangan garis 1\u20134 (EPA)"]] }, { "id": "hm-wolfe-bear", "name": "Wolfe Wave Bearish (Gelombang Wolfe Bearish)", "bias": "bearish", "type": "Reversal Geometris", "group": "Harmonik Lanjutan & Eksotis", "d": { "p": [[20, 108], [62, 44], [104, 86], [146, 58], [196, 24], [268, 118]], "l": [{ "a": [20, 108, 150, 76], "c": "bear" }, { "a": [62, 44, 230, 32], "c": "bull" }, { "a": [20, 108, 146, 58], "c": "gold" }], "t": [{ "x": 20, "y": 119, "s": "1" }, { "x": 62, "y": 33, "s": "2" }, { "x": 104, "y": 97, "s": "3" }, { "x": 146, "y": 47, "s": "4" }, { "x": 196, "y": 13, "s": "5" }] }, "def": "Wolfe Wave bearish adalah cerminan versi bullish: titik 1, 3, 5 adalah swing high dan titik 5 menembus garis kanal atas sebelum harga turun menuju garis target 1\u20134.", "rules": ["Lima titik ayunan; 1, 3, 5 adalah high.", "Garis 1\u20133 dan 2\u20134 searah dan membentuk kanal.", "Jual di titik 5; target pada perpanjangan garis 1\u20134 (EPA)."], "entry": "Jual di titik 5 setelah konfirmasi.", "sl": "Di atas titik 5, di luar kanal.", "tp": "Garis EPA (perpanjangan 1\u20134).", "stats": "Statistik Bulkowski (ThePatternSite), Bearish Wolfe Wave: break even failure rate 30%, mencapai target garis EPA 37%, peringkat 35 dari 36.", "trap": "Masuk sebelum titik 5 terbentuk atau target EPA yang terlalu jauh.", "src": "FxMath \u2013 Harmonic Patterns Reference", "url": "https://hunter.fxmath.com/doc/patterns", "kw": "wolfe wave", "fib": [["Target", "perpanjangan garis 1\u20134 (EPA)"]] }];
const META = { "num": 2, "title": "Kategori 2: Harmonic Pattern (XABCD & Fibonacci)", "summary": "Pola harmonik XABCD dari Gartley, Bat, Butterfly, Crab, hingga pola anti dan eksotis, lengkap dengan rasio Fibonacci dan zona PRZ.", "intro": "Pola harmonik XABCD dari Gartley, Bat, Butterfly, Crab, hingga pola anti dan eksotis, lengkap dengan rasio Fibonacci dan zona PRZ.", "bulk": 8 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./69a8c139-77ca-4240-9477-f56db117081f.html", "label": "Elliott Wave" }, "next": { "href": "./c8f01d0c-4125-484f-ad6a-c335897b4144.html", "label": "Chart Pattern" } };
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
