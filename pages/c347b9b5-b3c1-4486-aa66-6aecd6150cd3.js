globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "of-absorption-bull", "name": "Bullish Absorption (Absorpsi Bullish di Footprint)", "bias": "bullish", "type": "Order Flow Reversal", "group": "Footprint & Order Flow", "d": { "z": [{ "r": [60, 84, 92, 15], "c": "bull" }, { "r": [60, 100, 92, 15], "c": "bull" }], "t": [{ "x": 83, "y": 31, "s": "12", "c": "ink", "z": 8.5 }, { "x": 129, "y": 31, "s": "40", "c": "ink", "z": 8.5 }, { "x": 83, "y": 47, "s": "30", "c": "ink", "z": 8.5 }, { "x": 129, "y": 47, "s": "85", "c": "ink", "z": 8.5 }, { "x": 83, "y": 63, "s": "60", "c": "ink", "z": 8.5 }, { "x": 129, "y": 63, "s": "120", "c": "ink", "z": 8.5 }, { "x": 83, "y": 79, "s": "140", "c": "ink", "z": 8.5 }, { "x": 129, "y": 79, "s": "210", "c": "ink", "z": 8.5 }, { "x": 83, "y": 95, "s": "310", "c": "ink", "z": 8.5 }, { "x": 129, "y": 95, "s": "260", "c": "bull", "z": 8.5 }, { "x": 83, "y": 111, "s": "420", "c": "ink", "z": 8.5 }, { "x": 129, "y": 111, "s": "90", "c": "bull", "z": 8.5 }, { "x": 83, "y": 127, "s": "15", "c": "ink", "z": 8.5 }, { "x": 129, "y": 127, "s": "20", "c": "ink", "z": 8.5 }, { "x": 83, "y": 16, "s": "Bid", "c": "bear", "z": 8 }, { "x": 129, "y": 16, "s": "Ask", "c": "bull", "z": 8 }, { "x": 200, "y": 100, "s": "Jual agresif besar,", "c": "sub", "a": "start", "z": 8.5 }, { "x": 200, "y": 112, "s": "harga tidak turun", "c": "sub", "a": "start", "z": 8.5 }, { "x": 200, "y": 130, "s": "Pembeli pasif menyerap", "c": "bull", "a": "start", "z": 8.5 }], "a": [{ "a": [210, 116, 250, 76], "c": "bull" }] }, "def": "Absorption terjadi ketika order market agresif bertransaksi melawan likuiditas limit pasif tanpa menghasilkan pergerakan harga yang sepadan. Pada absorpsi bullish di dasar, penjual agresif terus menekan bid, tetapi pembeli pasif menyerap semua penjualan itu sehingga harga tidak turun.", "rules": ["Volume luar biasa besar pada satu level.", "Level itu berada di atau sangat dekat ekstrem candle.", "Sangat satu sisi: penjualan besar di low (atau pembelian besar di high untuk absorpsi bearish).", "Harga TIDAK berlanjut ke arah tekanan tersebut.", "Lebih kuat bila ukuran trade rata-rata juga tinggi, menandakan satu peserta besar."], "entry": "Masuk setelah absorpsi terkonfirmasi, yaitu harga bertahan di atas level yang diserap.", "sl": "Di bawah level absorpsi; jika level jebol, pihak penyerap gagal.", "tp": "Level berikutnya di atas pada peta level.", "stats": "NOROVIEW menekankan keempat syarat harus terpenuhi; tiga syarat hanya menghasilkan candle yang menarik, bukan sinyal. Absorpsi di tengah range tanpa level penting hanya 'dua trader berdebat'.", "trap": "Menyebut absorpsi padahal harga justru bergerak besar searah tekanan.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "absorption absorpsi footprint" }, { "id": "of-absorption-bear", "name": "Bearish Absorption (Absorpsi Bearish di Footprint)", "bias": "bearish", "type": "Order Flow Reversal", "group": "Footprint & Order Flow", "d": { "z": [{ "r": [60, 36, 92, 15], "c": "bear" }, { "r": [60, 52, 92, 15], "c": "bear" }], "t": [{ "x": 83, "y": 31, "s": "20", "c": "ink", "z": 8.5 }, { "x": 129, "y": 31, "s": "15", "c": "ink", "z": 8.5 }, { "x": 83, "y": 47, "s": "90", "c": "bear", "z": 8.5 }, { "x": 129, "y": 47, "s": "410", "c": "ink", "z": 8.5 }, { "x": 83, "y": 63, "s": "250", "c": "bear", "z": 8.5 }, { "x": 129, "y": 63, "s": "320", "c": "ink", "z": 8.5 }, { "x": 83, "y": 79, "s": "200", "c": "ink", "z": 8.5 }, { "x": 129, "y": 79, "s": "130", "c": "ink", "z": 8.5 }, { "x": 83, "y": 95, "s": "110", "c": "ink", "z": 8.5 }, { "x": 129, "y": 95, "s": "70", "c": "ink", "z": 8.5 }, { "x": 83, "y": 111, "s": "60", "c": "ink", "z": 8.5 }, { "x": 129, "y": 111, "s": "30", "c": "ink", "z": 8.5 }, { "x": 83, "y": 127, "s": "40", "c": "ink", "z": 8.5 }, { "x": 129, "y": 127, "s": "12", "c": "ink", "z": 8.5 }, { "x": 83, "y": 16, "s": "Bid", "c": "bear", "z": 8 }, { "x": 129, "y": 16, "s": "Ask", "c": "bull", "z": 8 }, { "x": 200, "y": 40, "s": "Beli agresif besar,", "c": "sub", "a": "start", "z": 8.5 }, { "x": 200, "y": 52, "s": "harga tidak naik", "c": "sub", "a": "start", "z": 8.5 }, { "x": 200, "y": 70, "s": "Penjual pasif menyerap", "c": "bear", "a": "start", "z": 8.5 }], "a": [{ "a": [214, 40, 252, 92], "c": "bear" }] }, "def": "Absorpsi bearish terjadi di puncak: pembeli agresif berulang kali membeli di ask, tetapi penjual pasif menyerap permintaan itu sehingga harga gagal naik.", "rules": ["Volume luar biasa besar di dekat high candle.", "Kolom ask menunjukkan pembelian agresif besar.", "Harga tidak berlanjut naik setelah tekanan beli.", "Terjadi di level resistance atau peta level yang sudah ditentukan."], "entry": "Jual setelah harga gagal bertahan di atas level yang diserap.", "sl": "Di atas level absorpsi.", "tp": "Level berikutnya di bawah.", "stats": "Menurut NOROVIEW, absorpsi di level yang sudah dipetakan adalah bukti tunggal terkuat untuk entry; absorpsi jauh dari level bukan sinyal.", "trap": "Short hanya karena melihat angka ask besar tanpa memastikan harga gagal lanjut.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "bearish absorption absorpsi" }, { "id": "of-exhaustion-sell", "name": "Selling Exhaustion (Kelelahan Penjual)", "bias": "bullish", "type": "Order Flow Kondisi", "group": "Footprint & Order Flow", "d": { "z": [{ "r": [30, 126, 250, 6], "c": "bear" }], "t": [{ "x": 60, "y": 22, "s": "Volume di low baru makin kecil", "c": "sub", "z": 8.5 }, { "x": 150, "y": 142, "s": "Low baru, dorongan melemah", "c": "bear", "z": 8.5 }], "k": [[40, 27.9, 51.7, 24.5, 55.1, 12], [72, 51.7, 75.6, 48.3, 79, 12], [104, 75.6, 96, 72.1, 99.4, 12], [136, 96, 109.6, 92.6, 113, 12], [168, 109.6, 116.4, 106.2, 119.8, 12], [200, 116.4, 113, 109.6, 121.5, 12], [232, 113, 102.8, 99.4, 114.7, 12]] }, "def": "Exhaustion terjadi ketika pihak yang mendorong harga kehabisan tenaga: harga membuat low baru, tetapi volume di setiap low baru makin kecil. Berbeda dengan absorpsi yang berarti 'dilawan', exhaustion berarti 'ditinggalkan'.", "rules": ["Harga membuat low baru (atau high baru untuk buying exhaustion).", "Volume di ekstrem makin rendah dan memudar.", "Delta/CVD sering tidak membuat low baru meski harga membuat low baru.", "Bukan sinyal pembalikan langsung; harga sering mendatar dulu."], "entry": "Berhenti mencari posisi searah gerakan lama; tunggu base dan absorpsi atau pembelian agresif sebelum masuk.", "sl": "Di bawah low exhaustion jika sudah ada konfirmasi pembalikan.", "tp": "Level berikutnya.", "stats": "NOROVIEW: 'Exhaustion = berhenti mencari short. Absorption = mulai mencari long.' Exhaustion adalah setup untuk setup.", "trap": "Membeli exhaustion dengan harapan pembalikan bentuk V.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "exhaustion kelelahan" }, { "id": "of-exhaustion-buy", "name": "Buying Exhaustion (Kelelahan Pembeli)", "bias": "bearish", "type": "Order Flow Kondisi", "group": "Footprint & Order Flow", "d": { "t": [{ "x": 150, "y": 22, "s": "High baru, volume makin kecil", "c": "sub", "z": 8.5 }], "k": [[40, 118.1, 94.3, 90.9, 121.5, 12], [72, 94.3, 70.4, 67, 97.7, 12], [104, 70.4, 50, 46.6, 73.9, 12], [136, 50, 36.4, 33, 53.4, 12], [168, 36.4, 29.6, 26.2, 39.8, 12], [200, 29.6, 33, 24.5, 36.4, 12], [232, 33, 43.2, 29.6, 46.6, 12]] }, "def": "Buying exhaustion adalah cerminan selling exhaustion: harga membuat high baru tetapi volume di setiap high baru makin kecil, menandakan pembeli kehabisan tenaga.", "rules": ["Harga membuat high baru.", "Volume di high baru makin rendah.", "CVD tidak ikut membuat high baru.", "Harga sering bergerak sideways sebelum arah baru jelas."], "entry": "Berhenti mencari posisi long; tunggu tanda penjual agresif atau absorpsi bearish.", "sl": "Di atas high exhaustion jika sudah ada konfirmasi.", "tp": "Level berikutnya di bawah.", "stats": "NOROVIEW: exhaustion memberi kondisi, bukan level; sering butuh waktu dan tidak berarti pembalikan sudah dimulai.", "trap": "Short langsung saat melihat exhaustion.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "buying exhaustion" }, { "id": "of-stacked-imb-bull", "name": "Stacked Buy Imbalance (Tumpukan Imbalance Beli)", "bias": "bullish", "type": "Order Flow Continuation", "group": "Footprint & Order Flow", "d": { "z": [{ "r": [70, 39, 92, 16], "c": "bull" }, { "r": [70, 56, 92, 16], "c": "bull" }, { "r": [70, 73, 92, 16], "c": "bull" }, { "r": [40, 38, 160, 52], "c": "bull" }], "t": [{ "x": 93, "y": 33.5, "s": "10", "c": "ink", "z": 8.5 }, { "x": 139, "y": 33.5, "s": "25", "c": "ink", "z": 8.5 }, { "x": 93, "y": 50.5, "s": "20", "c": "ink", "z": 8.5 }, { "x": 139, "y": 50.5, "s": "60", "c": "bull", "z": 8.5 }, { "x": 93, "y": 67.5, "s": "30", "c": "ink", "z": 8.5 }, { "x": 139, "y": 67.5, "s": "140", "c": "bull", "z": 8.5 }, { "x": 93, "y": 84.5, "s": "45", "c": "ink", "z": 8.5 }, { "x": 139, "y": 84.5, "s": "210", "c": "bull", "z": 8.5 }, { "x": 93, "y": 101.5, "s": "80", "c": "ink", "z": 8.5 }, { "x": 139, "y": 101.5, "s": "90", "c": "ink", "z": 8.5 }, { "x": 93, "y": 118.5, "s": "60", "c": "ink", "z": 8.5 }, { "x": 139, "y": 118.5, "s": "40", "c": "ink", "z": 8.5 }, { "x": 93, "y": 18, "s": "Bid", "c": "bear", "z": 8 }, { "x": 139, "y": 18, "s": "Ask", "c": "bull", "z": 8 }, { "x": 215, "y": 60, "s": "\u22653 imbalance", "c": "bull", "a": "start", "z": 8.5 }, { "x": 215, "y": 72, "s": "diagonal berturut", "c": "bull", "a": "start", "z": 8.5 }], "a": [{ "a": [150, 120, 110, 80], "c": "bull" }] }, "def": "Imbalance footprint membandingkan dua sel secara diagonal: pembelian di satu harga melawan penjualan di harga tepat di bawahnya. Stacked imbalance adalah tiga atau lebih imbalance searah di harga berurutan dalam satu bar, menandai zona di mana order agresif bertemu sangat sedikit lawan.", "rules": ["Bandingkan secara diagonal, bukan dua angka pada baris yang sama.", "Rasio umum awal 3:1 (satu sisi tiga kali sisi lain), ditambah batas volume minimum.", "Minimal tiga level imbalance berturut-turut searah untuk disebut stack.", "Zona stack menjadi support/resistance karena dari sanalah agresivitas berasal."], "entry": "Entry pada break and retest zona stacked imbalance.", "sl": "Di sisi jauh stack.", "tp": "Level berikutnya searah stack.", "stats": "Flow Trade Pro: stack count umum 3 dan rasio 3,0; stacked imbalance tidak selalu bertahan saat retest, banyak yang langsung ditembus.", "trap": "Memperdagangkan satu imbalance tunggal; stacking-lah sinyalnya.", "src": "Flow Trade Pro \u2013 Stacked Imbalances on a Footprint Chart", "url": "https://flowtradepro.com/insights/stacked-imbalances-footprint/", "kw": "stacked imbalance" }, { "id": "of-stacked-imb-bear", "name": "Stacked Sell Imbalance (Tumpukan Imbalance Jual)", "bias": "bearish", "type": "Order Flow Continuation", "group": "Footprint & Order Flow", "d": { "z": [{ "r": [70, 39, 92, 16], "c": "bear" }, { "r": [70, 56, 92, 16], "c": "bear" }, { "r": [70, 73, 92, 16], "c": "bear" }, { "r": [40, 38, 160, 52], "c": "bear" }], "t": [{ "x": 93, "y": 33.5, "s": "25", "c": "ink", "z": 8.5 }, { "x": 139, "y": 33.5, "s": "10", "c": "ink", "z": 8.5 }, { "x": 93, "y": 50.5, "s": "60", "c": "bear", "z": 8.5 }, { "x": 139, "y": 50.5, "s": "20", "c": "ink", "z": 8.5 }, { "x": 93, "y": 67.5, "s": "140", "c": "bear", "z": 8.5 }, { "x": 139, "y": 67.5, "s": "30", "c": "ink", "z": 8.5 }, { "x": 93, "y": 84.5, "s": "210", "c": "bear", "z": 8.5 }, { "x": 139, "y": 84.5, "s": "45", "c": "ink", "z": 8.5 }, { "x": 93, "y": 101.5, "s": "90", "c": "ink", "z": 8.5 }, { "x": 139, "y": 101.5, "s": "80", "c": "ink", "z": 8.5 }, { "x": 93, "y": 118.5, "s": "40", "c": "ink", "z": 8.5 }, { "x": 139, "y": 118.5, "s": "60", "c": "ink", "z": 8.5 }, { "x": 93, "y": 18, "s": "Bid", "c": "bear", "z": 8 }, { "x": 139, "y": 18, "s": "Ask", "c": "bull", "z": 8 }, { "x": 215, "y": 60, "s": "\u22653 imbalance jual", "c": "bear", "a": "start", "z": 8.5 }, { "x": 215, "y": 72, "s": "diagonal berturut", "c": "bear", "a": "start", "z": 8.5 }] }, "def": "Stacked sell imbalance adalah tiga atau lebih imbalance jual diagonal berturut-turut, menandai zona di mana penjual agresif mendominasi.", "rules": ["Perbandingan diagonal penjualan di satu harga dengan pembelian di harga di atasnya.", "Rasio awal 3:1 dengan volume minimum.", "Tiga atau lebih level imbalance jual berturut-turut.", "Zona stack jual sering menjadi resistance saat diuji ulang."], "entry": "Jual saat harga kembali menguji zona stack dari bawah dan ditolak.", "sl": "Di atas sisi jauh stack.", "tp": "Level berikutnya di bawah.", "stats": "Menurut NOROVIEW, zona stacked imbalance menunjukkan dari mana agresivitas berasal dan entry terbaik adalah break-and-retest.", "trap": "Menganggap stack pasti bertahan.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "stacked sell imbalance" }, { "id": "of-unfinished-auction", "name": "Unfinished Auction (Lelang Belum Selesai)", "bias": "bilateral", "type": "Target Order Flow", "group": "Footprint & Order Flow", "d": { "l": [{ "a": [120, 22, 270, 22], "c": "gold" }], "t": [{ "x": 140, "y": 142, "s": "High dengan Bid dan Ask masih aktif", "c": "gold", "z": 8.5 }], "k": [[40, 115.8, 95.4, 91.3, 119.8, 12], [72, 95.4, 71, 66.9, 99.5, 12], [104, 71, 46.5, 42.5, 75, 12], [136, 46.5, 54.7, 38.4, 58.8, 12], [168, 54.7, 75, 50.6, 79.1, 12], [200, 75, 58.8, 54.7, 79.1, 12], [232, 58.8, 30.3, 26.2, 62.8, 12]] }, "def": "Lelang selesai di high bila pembeli habis di atas, dengan level teratas hanya berisi pembelian dan hampir tidak ada respons. Unfinished auction terjadi saat harga berbalik sementara pembeli dan penjual masih aktif di ekstrem; lelang terputus di tengah.", "rules": ["Di ekstrem high atau low, kedua sisi (bid dan ask) masih mencetak transaksi.", "Level ditandai sampai harga kembali diperdagangkan di harga itu.", "Unfinished high yang tertinggal saat pullback dalam tren naik cenderung dikunjungi kembali.", "Gunakan sebagai target, bukan entry."], "entry": "Masuk dari setup sendiri (misalnya stacked imbalance) dan jadikan unfinished auction sebagai target.", "sl": "Di luar swing pullback.", "tp": "Level unfinished auction.", "stats": "Contoh Nordman Analysis: beli di 7.611,25 dengan stop 7.610,25 (risiko 4 tick) dan target pertama unfinished high 7.613,50 (9 tick), sedikit di atas 2:1.", "trap": "Membuka posisi hanya karena ada unfinished auction; kembalinya harga mengakhiri trade, bukan memulainya.", "src": "Nordman Analysis \u2013 What Is an Unfinished Auction on a Footprint Chart?", "url": "https://www.nordman-algorithms.com/blog/what-is-an-unfinished-auction/", "kw": "unfinished auction" }, { "id": "of-iceberg", "name": "Iceberg Order (Order Gunung Es)", "bias": "bilateral", "type": "Likuiditas Tersembunyi", "group": "Tape, Likuiditas & Profil", "d": { "p": [[14, 40], [40, 60], [70, 86], [96, 70], [120, 88], [146, 66], [176, 86], [206, 60], [236, 40], [266, 24]], "l": [{ "a": [20, 91, 260, 91], "s": 1, "c": "blue" }], "z": [{ "r": [20, 84, 240, 14], "c": "blue" }], "t": [{ "x": 140, "y": 80, "s": "Buku order tampil kecil", "c": "blue", "z": 8.5 }, { "x": 140, "y": 112, "s": "Tape: volume jauh lebih besar", "c": "ink", "z": 8.5 }], "a": [{ "a": [200, 56, 232, 30], "c": "bull" }] }, "def": "Iceberg adalah order besar yang hanya menampilkan sebagian kecil ukurannya dan terus terisi ulang setiap kali bagian yang tampil dimakan. Order besar disembunyikan agar pasar tidak mendahului.", "rules": ["Level menampilkan ukuran kecil di order book.", "Volume yang benar-benar diperdagangkan di harga itu jauh lebih besar dari yang pernah ditampilkan.", "Level tidak hilang meski terus dimakan.", "Iceberg terlihat saat live; untuk riwayat gunakan data trade dan heatmap likuiditas."], "entry": "Gunakan sebagai konfirmasi entry di level yang dipertahankan iceberg.", "sl": "Di sisi lain level iceberg.", "tp": "Level berikutnya.", "stats": "NOROVIEW: iceberg adalah salah satu sinyal terkuat karena menyembunyikan order butuh usaha; tidak ada yang menyiapkan iceberg untuk jumlah kecil.", "trap": "Bereaksi pada dinding order yang terlihat tetapi tidak pernah tereksekusi (spoof).", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "iceberg order" }, { "id": "of-trapped-traders", "name": "Trapped Traders (Trader Terjebak)", "bias": "bilateral", "type": "Order Flow Reversal", "group": "Footprint & Order Flow", "d": { "z": [{ "r": [118, 18, 30, 26], "c": "bear" }], "t": [{ "x": 176, "y": 22, "s": "Pembeli breakout terjebak", "c": "bear", "a": "start", "z": 8.5 }], "a": [{ "a": [170, 70, 210, 110], "c": "bear" }], "k": [[40, 117.9, 100.6, 97.2, 121.4, 12], [72, 100.6, 76.5, 73, 104.1, 12], [104, 76.5, 52.3, 48.8, 79.9, 12], [136, 52.3, 35, 24.6, 55.7, 12], [168, 38.5, 62.6, 31.5, 66.1, 12], [200, 62.6, 83.4, 59.2, 86.8, 12], [232, 83.4, 104.1, 79.9, 107.5, 12]] }, "def": "Trapped traders adalah peserta agresif yang masuk di ekstrem lalu terjebak saat harga berbalik melawan mereka. Exit mereka menjadi bahan bakar gerakan ke arah sebaliknya.", "rules": ["Absorpsi menjebak sisi agresif yang diserap.", "Exhaustion menjebak pihak yang membeli atau menjual terakhir di ekstrem.", "Breakout yang gagal menjebak trader breakout.", "Zona volume terjebak tetap aktif sampai harga kembali ke sana."], "entry": "Masuk searah pembalikan setelah jebakan terlihat dan harga kembali melewati level masuk trader terjebak.", "sl": "Di luar ekstrem jebakan.", "tp": "Level berikutnya.", "stats": "NOROVIEW: setiap dari lima peristiwa order flow menciptakan sekelompok peserta yang salah, dan exit mereka menjadi bahan bakar gerakan.", "trap": "Mengabaikan konteks level saat menilai siapa yang terjebak.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "trapped traders terjebak" }, { "id": "of-cvd-div-bull", "name": "Bullish CVD Divergence (Divergensi Bullish CVD)", "bias": "bullish", "type": "Divergensi Order Flow", "group": "Delta & Cumulative Volume Delta", "d": { "p": [[10, 50], [50, 80], [80, 62], [120, 104], [150, 84], [190, 122], [220, 96], [266, 60]], "p2": [[10, 70], [50, 96], [80, 86], [120, 104], [150, 96], [190, 92], [220, 80], [266, 60]], "l": [{ "a": [120, 104, 190, 122], "c": "bear" }, { "a": [120, 104, 190, 92], "c": "bull" }], "t": [{ "x": 30, "y": 40, "s": "Harga", "c": "ink", "a": "start", "z": 8.5 }, { "x": 30, "y": 66, "s": "CVD", "c": "blue", "a": "start", "z": 8.5 }, { "x": 155, "y": 140, "s": "Harga lower low, CVD higher low", "c": "bull", "z": 8.5 }], "a": [{ "a": [226, 90, 256, 64], "c": "bull" }] }, "def": "CVD (Cumulative Volume Delta) adalah jumlah berjalan dari volume beli agresif dikurangi volume jual agresif. Divergensi bullish CVD terjadi saat harga membuat lower low tetapi CVD membuat higher low, menandakan akumulasi tersembunyi.", "rules": ["Harga membuat lower low.", "CVD membuat higher low pada swing yang sama.", "Menunggu konfirmasi harga sebelum entry; divergensi memberi peringatan, breakout memicu.", "Delta mengukur siapa agresor: pembeli market yang mengambil ask atau penjual market yang menekan bid."], "entry": "Masuk setelah harga mengonfirmasi, misalnya menembus swing high terakhir.", "sl": "Di bawah lower low harga.", "tp": "Level resistance berikutnya.", "stats": "Thrive: divergensi delta dan divergensi CVD merujuk konsep yang sama; versi kumulatif (CVD) yang paling sering ditampilkan platform order flow.", "trap": "Masuk hanya karena divergensi tanpa konfirmasi harga.", "src": "Thrive \u2013 CVD Divergence Trading Guide", "url": "https://thrive.fi/blog/trading/delta-divergence-trading", "kw": "cvd divergence divergensi" }, { "id": "of-cvd-div-bear", "name": "Bearish CVD Divergence (Divergensi Bearish CVD)", "bias": "bearish", "type": "Divergensi Order Flow", "group": "Delta & Cumulative Volume Delta", "d": { "p": [[10, 110], [50, 80], [80, 96], [120, 56], [150, 76], [190, 36], [220, 60], [266, 100]], "p2": [[10, 100], [50, 76], [80, 86], [120, 62], [150, 72], [190, 76], [220, 88], [266, 110]], "l": [{ "a": [120, 56, 190, 36], "c": "bull" }, { "a": [120, 62, 190, 76], "c": "bear" }], "t": [{ "x": 30, "y": 122, "s": "Harga", "c": "ink", "a": "start", "z": 8.5 }, { "x": 30, "y": 108, "s": "CVD", "c": "blue", "a": "start", "z": 8.5 }, { "x": 150, "y": 16, "s": "Harga higher high, CVD lower high", "c": "bear", "z": 8.5 }], "a": [{ "a": [226, 66, 256, 96], "c": "bear" }] }, "def": "Divergensi bearish CVD terjadi saat harga membuat higher high tetapi CVD membuat lower high, menandakan distribusi tersembunyi: penjual masuk meski harga naik.", "rules": ["Harga membuat higher high.", "CVD membuat lower high.", "Tunggu konfirmasi harga seperti penembusan swing low terakhir.", "Candle hijau dengan delta negatif berarti harga naik tetapi penjual lebih agresif."], "entry": "Jual setelah harga mengonfirmasi pembalikan.", "sl": "Di atas higher high harga.", "tp": "Level support berikutnya.", "stats": "Thrive menyarankan menunggu konfirmasi harga sebelum entry karena divergensi hanya peringatan.", "trap": "Short terlalu dini saat harga masih membuat high baru.", "src": "Thrive \u2013 CVD Divergence Trading Guide", "url": "https://thrive.fi/blog/trading/delta-divergence-trading", "kw": "bearish cvd divergence" }, { "id": "of-cvd-trend", "name": "CVD Trend Confirmation (Konfirmasi Tren oleh CVD)", "bias": "bilateral", "type": "Konfirmasi Order Flow", "group": "Delta & Cumulative Volume Delta", "d": { "p": [[10, 120], [50, 100], [80, 108], [120, 80], [150, 90], [190, 60], [220, 70], [266, 36]], "p2": [[10, 126], [50, 110], [80, 112], [120, 92], [150, 94], [190, 74], [220, 78], [266, 50]], "t": [{ "x": 30, "y": 112, "s": "Harga", "c": "ink", "a": "start", "z": 8.5 }, { "x": 60, "y": 128, "s": "CVD ikut naik", "c": "blue", "a": "start", "z": 8.5 }] }, "def": "Jika CVD naik bersama harga, pembeli lebih agresif selama periode itu dan tren naik didukung order flow. CVD turun bersama harga menunjukkan penjual lebih agresif.", "rules": ["CVD naik: tekanan beli kumulatif.", "CVD turun: tekanan jual kumulatif.", "CVD datar: seimbang.", "Tren yang didukung CVD searah lebih sehat daripada tren dengan CVD berlawanan."], "entry": "Ikut tren saat pullback selama CVD tetap searah tren.", "sl": "Di bawah swing low pullback (tren naik).", "tp": "Kelanjutan tren.", "stats": "Thrive menggambarkan CVD seperti skor tarik tambang: delta positif menambah skor pembeli, delta negatif menambah skor penjual.", "trap": "Mengabaikan divergensi CVD yang mulai muncul di akhir tren.", "src": "Thrive \u2013 CVD Divergence Trading Guide", "url": "https://thrive.fi/blog/trading/delta-divergence-trading", "kw": "cvd trend konfirmasi" }, { "id": "of-delta-candle", "name": "Candle\u2013Delta Mismatch (Ketidaksesuaian Candle dan Delta)", "bias": "bilateral", "type": "Order Flow", "group": "Delta & Cumulative Volume Delta", "d": { "t": [{ "x": 170, "y": 20, "s": "Candle hijau, delta negatif", "c": "bear", "z": 8.5 }, { "x": 140, "y": 142, "s": "Penjual lebih agresif meski harga naik", "c": "sub", "z": 8.5 }], "k": [[50, 118.3, 91.4, 88.1, 121.6, 16], [90, 91.4, 68, 64.6, 94.8, 16], [130, 68, 41.1, 37.8, 71.3, 16], [170, 41.1, 51.2, 24.4, 54.6, 16], [210, 51.2, 68, 47.9, 71.3, 16]] }, "def": "Delta adalah selisih volume beli dan jual agresif. Candle hijau dengan delta negatif berarti harga naik, tetapi penjual sebenarnya lebih agresif; ketidaksesuaian ini adalah informasi berharga.", "rules": ["Delta positif: lebih banyak pembelian agresif.", "Delta negatif: lebih banyak penjualan agresif.", "Delta mendekati nol: seimbang.", "Candle hijau dengan delta negatif atau candle merah dengan delta positif menandakan ketidaksesuaian."], "entry": "Gunakan sebagai peringatan dan tunggu konfirmasi arah dari struktur harga.", "sl": "Di luar ekstrem candle.", "tp": "Level berikutnya.", "stats": "Thrive: delta memberi tahu siapa yang mengerahkan modal, sesuatu yang tidak ditunjukkan harga.", "trap": "Menganggap warna candle selalu mencerminkan agresivitas.", "src": "Thrive \u2013 CVD Divergence Trading Guide", "url": "https://thrive.fi/blog/trading/delta-divergence-trading", "kw": "delta candle mismatch" }, { "id": "cd-oi-up-funding-up", "name": "OI Naik + Funding Naik (Long Menambah Posisi)", "bias": "bullish", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 110], [60, 96], [110, 80], [160, 66], [210, 50], [266, 34]], "p2": [[10, 124], [90, 118], [170, 110], [266, 100]], "p3": [[10, 136], [90, 132], [170, 126], [266, 120]], "t": [{ "x": 24, "y": 104, "s": "Harga", "c": "ink", "a": "start", "z": 8.5 }, { "x": 24, "y": 120, "s": "OI \u2191", "c": "blue", "a": "start", "z": 8.5 }, { "x": 24, "y": 140, "s": "Funding \u2191", "c": "gold", "a": "start", "z": 8.5 }] }, "def": "Open interest (OI) adalah total kontrak yang masih terbuka. Funding rate adalah pembayaran berkala antara long dan short pada perpetual swap; positif saat perpetual diperdagangkan di atas spot dan long membayar short. OI naik bersama funding naik berarti posisi baru masuk dan long adalah pihak agresor.", "rules": ["OI naik: posisi baru masuk.", "Funding naik: long bersedia membayar untuk bertahan.", "Jika harga juga naik, ini campuran kelanjutan tren yang umum.", "Jika harga mandek sementara OI dan funding terus naik, long terlalu padat dan pullback bisa berubah menjadi likuidasi long."], "entry": "Ikut tren naik selama harga masih naik saat posisi bertambah.", "sl": "Di bawah swing low terakhir.", "tp": "Kelanjutan tren; waspadai tanda kepadatan long.", "stats": "Coinglass: perbedaan terletak pada apakah harga masih naik saat posisi bertambah; setelah reli besar, long yang padat membayar lebih mahal untuk bertahan.", "trap": "Menganggap OI naik dan funding naik selalu bullish, termasuk setelah reli besar.", "src": "Coinglass \u2013 Funding-OI Divergence: Reading the Four Cases", "url": "https://www.coinglass.com/legend/indicators/funding-oi-divergence", "kw": "open interest funding long" }, { "id": "cd-oi-up-funding-down", "name": "OI Naik + Funding Turun/Negatif (Short Menambah Posisi)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 50], [60, 66], [110, 84], [160, 92], [210, 86], [266, 60]], "p2": [[10, 126], [90, 118], [170, 108], [266, 98]], "p3": [[10, 118], [90, 126], [170, 134], [266, 140]], "t": [{ "x": 24, "y": 42, "s": "Harga turun lalu mendatar", "c": "ink", "a": "start", "z": 8.5 }, { "x": 24, "y": 118, "s": "OI \u2191", "c": "blue", "a": "start", "z": 8.5 }, { "x": 200, "y": 130, "s": "Funding \u2193", "c": "gold", "a": "start", "z": 8.5 }], "a": [{ "a": [222, 80, 256, 56], "c": "bull" }] }, "def": "Divergensi funding\u2013OI yang paling diperhatikan: OI naik jelas sementara funding turun atau sudah negatif, berarti posisi baru sebagian besar dibuka oleh short agresif. Jika penurunan yang diharapkan short tidak datang, mereka menjadi pembeli paksa saat harga naik, salah satu prasyarat short squeeze.", "rules": ["OI naik, menandakan posisi baru masuk.", "Funding turun atau negatif: perpetual lebih murah dari spot, short membayar long.", "Di pasar yang turun, ini short searah tren.", "Di pasar datar atau naik perlahan, short menambah posisi melawan gerakan."], "entry": "Tunggu harga naik cukup jauh untuk membuat short rugi dan mulai covering sebelum ikut long.", "sl": "Di bawah area harga tempat short masuk.", "tp": "Zona likuidasi short di atas.", "stats": "Contoh Coinglass: OI BTC perpetual naik dari 300.000 ke 330.000 BTC (+10%) dalam dua hari, funding tertimbang OI turun dari 0,010% ke \u22120,015% per 8 jam, dan harga turun dari $100.000 ke $97.000 lalu mendatar.", "trap": "Menyamakan penumpukan short dengan squeeze yang segera terjadi; short yang padat hanyalah kondisi, harga harus naik dulu.", "src": "Coinglass \u2013 Funding-OI Divergence: Reading the Four Cases", "url": "https://www.coinglass.com/legend/indicators/funding-oi-divergence", "kw": "funding oi divergence short squeeze" }, { "id": "cd-oi-down-funding-up", "name": "OI Turun + Funding Naik (Short Covering)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 110], [60, 90], [110, 70], [160, 56], [210, 50], [266, 52]], "p2": [[10, 104], [90, 112], [170, 122], [266, 132]], "p3": [[10, 140], [90, 136], [170, 130], [266, 124]], "t": [{ "x": 24, "y": 104, "s": "Harga naik lalu melemah", "c": "ink", "a": "start", "z": 8.5 }, { "x": 24, "y": 100, "s": "", "c": "blue" }, { "x": 150, "y": 142, "s": "OI turun, funding naik", "c": "blue", "z": 8.5 }] }, "def": "OI turun sementara premi perpetual naik: short yang membeli kembali biasanya mendorong harga kontrak naik, yaitu short covering. Reli didorong oleh posisi lama yang keluar, dan tanpa long baru cenderung tidak bertahan.", "rules": ["Harga naik tajam.", "OI turun: posisi ditutup.", "Funding naik: premi perpetual naik.", "Reli short squeeze sering memudar setelah pembelian paksa selesai."], "entry": "Jangan mengejar reli; tunggu apakah OI berbalik naik bersama harga sebagai tanda long baru bergabung.", "sl": "Di bawah awal reli.", "tp": "Target jangka pendek.", "stats": "Unfluke: reli harga tajam saat OI turun sering merupakan short squeeze yang memudar setelah pembelian paksa selesai.", "trap": "Menganggap reli short covering sebagai awal tren naik baru.", "src": "Unfluke \u2013 Binance Funding Rate, OI and Long/Short Ratio", "url": "https://unfluke.in/blog/crypto-binance-futures-funding-oi-guide", "kw": "short covering oi turun" }, { "id": "cd-oi-down-funding-down", "name": "OI Turun + Funding Turun (Long Keluar / Deleveraging)", "bias": "bearish", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 36], [60, 52], [110, 74], [160, 92], [210, 104], [266, 112]], "p2": [[10, 104], [90, 112], [170, 122], [266, 130]], "p3": [[10, 118], [90, 124], [170, 132], [266, 140]], "t": [{ "x": 150, "y": 16, "s": "Harga turun, OI & funding turun", "c": "bear", "z": 8.5 }] }, "def": "OI turun dan funding turun: long menutup posisi atau terlikuidasi, ciri khas deleveraging saat penurunan. Setelah OI dan funding sama-sama rendah, leverage sudah dibersihkan; ini berarti kepadatan posisi lebih rendah, bukan berarti harga sudah di dasar.", "rules": ["Harga turun.", "OI turun: posisi ditutup atau dilikuidasi.", "Funding turun.", "OI dan funding rendah menandakan leverage sudah keluar."], "entry": "Tunggu stabilisasi harga dan tanda pembeli sebelum masuk.", "sl": "Di bawah low penurunan.", "tp": "Level pantulan berikutnya.", "stats": "Coinglass: setelah OI dan funding rendah, leverage telah dibersihkan; itu menunjukkan kepadatan lebih rendah, bukan dasar harga.", "trap": "Menganggap deleveraging selesai sebagai sinyal bottom.", "src": "Coinglass \u2013 Funding-OI Divergence: Reading the Four Cases", "url": "https://www.coinglass.com/legend/indicators/funding-oi-divergence", "kw": "deleveraging oi turun funding" }, { "id": "cd-funding-extreme", "name": "Funding Rate Ekstrem (Pendanaan Ekstrem)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 110], [50, 96], [90, 70], [130, 44], [160, 30], [190, 50], [230, 72], [266, 84]], "p3": [[10, 130], [60, 124], [110, 112], [150, 100], [170, 104], [210, 118], [266, 128]], "l": [{ "a": [10, 118, 270, 118], "c": "sub" }], "t": [{ "x": 150, "y": 94, "s": "Funding sangat positif", "c": "gold", "z": 8.5 }, { "x": 160, "y": 20, "s": "Long padat", "c": "bear", "z": 8.5 }], "a": [{ "a": [176, 36, 210, 62], "c": "bear" }] }, "def": "Funding rate ekstrem menunjukkan satu sisi terlalu padat dan bersedia membayar mahal untuk mempertahankan posisi. Funding positif tinggi berarti long membayar short; funding negatif dalam berarti short membayar long.", "rules": ["Funding positif tinggi selama beberapa pembayaran berturut-turut menandakan long padat.", "Funding negatif dalam menandakan short padat.", "Kepadatan bisa bertahan lama; butuh pemicu harga.", "Gunakan funding tertimbang OI lintas bursa bila memungkinkan."], "entry": "Cari tanda kelelahan harga di sisi yang padat sebelum masuk berlawanan.", "sl": "Di luar ekstrem harga.", "tp": "Kembali ke area sebelum kepadatan.", "stats": "Unfluke menyarankan memeriksa apakah OI di high beberapa minggu, funding positif beberapa pembayaran berturut-turut, dan rasio semua akun jauh di atas 1 sebagai tanda posisi padat, lalu mengujinya secara historis.", "trap": "Melawan posisi padat tanpa pemicu harga; kepadatan bisa bertahan.", "src": "Unfluke \u2013 Binance Funding Rate, OI and Long/Short Ratio", "url": "https://unfluke.in/blog/crypto-binance-futures-funding-oi-guide", "kw": "funding rate ekstrem" }, { "id": "cd-liq-magnet", "name": "Liquidation Cluster Magnet (Magnet Klaster Likuidasi)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 90], [50, 76], [90, 84], [130, 66], [170, 74], [200, 52], [220, 30]], "z": [{ "r": [20, 18, 250, 14], "c": "gold" }, { "r": [20, 120, 250, 14], "c": "blue" }], "t": [{ "x": 140, "y": 14, "s": "Klaster likuidasi short (di atas)", "c": "gold", "z": 8 }, { "x": 140, "y": 144, "s": "Klaster likuidasi long (di bawah)", "c": "blue", "z": 8 }], "a": [{ "a": [204, 48, 220, 32], "c": "bull" }] }, "def": "Liquidation heatmap kripto memperkirakan level harga di mana banyak trader berleverage akan dipaksa keluar. Pita terang menandai klaster likuidasi besar, dan harga sering tertarik ke sana karena order paksa itu menambah bahan bakar gerakan.", "rules": ["Pita terang di atas harga sebagian besar likuidasi short; squeeze naik bisa berakselerasi ke sana.", "Pita terang di bawah harga sebagian besar likuidasi long.", "Pita yang hilang setelah disentuh berarti posisi sudah dilikuidasi atau ditutup.", "Pita yang menumpuk berhari-hari menjadi magnet lebih kuat."], "entry": "Jika long dan ada pita likuidasi short besar di atas, gunakan sebagai target profit.", "sl": "Di luar struktur swing.", "tp": "Pita klaster likuidasi.", "stats": "Trading Armour: heatmap adalah estimasi dari perubahan OI, harga pembukaan posisi, dan level leverage umum seperti 10x, 25x, 50x, 100x; jika banyak long dibuka di $95.000, likuidasi long 25x berkumpul sekitar 4% lebih rendah, dekat $91.300.", "trap": "Menganggap magnet sebagai jaminan; berita bisa mendorong harga ke arah lain.", "src": "Trading Armour \u2013 Liquidation Heatmap: How to Read BTC and ETH Liquidation Maps", "url": "https://tradingarmour.in/scalping-guides/crypto-liquidation-heatmap/", "kw": "liquidation heatmap klaster likuidasi" }, { "id": "cd-liq-sweep", "name": "Liquidation Sweep & Reverse (Sapuan Likuidasi dan Pembalikan)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 50], [50, 60], [90, 52], [130, 66], [160, 80], [180, 124], [196, 92], [220, 70], [266, 40]], "z": [{ "r": [20, 104, 250, 16], "c": "blue" }], "t": [{ "x": 120, "y": 116, "s": "Klaster likuidasi long", "c": "blue", "z": 8 }, { "x": 184, "y": 140, "s": "Sapuan + wick", "c": "bear", "z": 8.5 }], "a": [{ "a": [206, 80, 240, 50], "c": "bull" }] }, "def": "Ketika harga berlari cepat ke klaster likuidasi besar lalu mandek dengan wick panjang, order paksa sudah habis. Ini versi kripto dari stop hunt, dan sering diikuti pembalikan.", "rules": ["Harga bergerak cepat ke klaster likuidasi besar.", "Harga mandek dengan wick panjang di dalam atau melewati klaster.", "Pita klaster hilang setelah disentuh.", "Konfirmasi dari order flow atau absorpsi memperkuat setup."], "entry": "Cari setup pembalikan setelah sapuan dan penolakan.", "sl": "Di luar wick sapuan.", "tp": "Kembali ke tengah range atau klaster di sisi berlawanan.", "stats": "Trading Armour: jika stop Anda sendiri berada di dalam pita terang, ubah rencana atau kurangi ukuran karena stop itu kemungkinan tersapu.", "trap": "Masuk sebelum harga menunjukkan penolakan.", "src": "Trading Armour \u2013 Liquidation Heatmap: How to Read BTC and ETH Liquidation Maps", "url": "https://tradingarmour.in/scalping-guides/crypto-liquidation-heatmap/", "kw": "liquidation sweep sapuan" }, { "id": "cd-lsr-crowded", "name": "Long/Short Ratio Ekstrem (Rasio Long/Short Ekstrem)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 104], [50, 92], [90, 70], [130, 48], [170, 36], [200, 56], [230, 76], [266, 90]], "p2": [[10, 132], [60, 126], [110, 116], [160, 104], [200, 112], [266, 124]], "l": [{ "a": [10, 120, 270, 120], "c": "sub" }], "t": [{ "x": 170, "y": 98, "s": "Rasio L/S jauh di atas 1", "c": "blue", "z": 8.5 }, { "x": 170, "y": 26, "s": "Long padat", "c": "bear", "z": 8.5 }] }, "def": "Rasio long/short membandingkan jumlah posisi atau akun long terhadap short. Rasio jauh di atas 1 berarti lebih banyak long; dikombinasikan dengan OI tinggi dan funding positif, ini menandakan posisi long yang padat.", "rules": ["Rasio semua akun jauh di atas 1 menunjukkan dominasi long.", "OI di high beberapa minggu memperkuat tanda kepadatan.", "Funding positif beberapa pembayaran berturut-turut menambah konfirmasi.", "Kepadatan dapat bertahan jika harga terus naik dengan pembelian taker kuat."], "entry": "Gunakan sebagai konteks risiko; tunggu tanda pembalikan harga sebelum melawan kerumunan.", "sl": "Di luar ekstrem harga.", "tp": "Area sebelum kepadatan.", "stats": "Unfluke menyarankan mendefinisikan 'padat' dengan angka, seperti persentil OI dan ambang funding, lalu menghitung hasilnya pada data historis.", "trap": "Menganggap rasio ekstrem sebagai sinyal arah yang berdiri sendiri.", "src": "Unfluke \u2013 Binance Funding Rate, OI and Long/Short Ratio", "url": "https://unfluke.in/blog/crypto-binance-futures-funding-oi-guide", "kw": "long short ratio" }, { "id": "cd-basis-premium", "name": "Futures Basis / Premium (Basis / Premi Futures)", "bias": "bilateral", "type": "Derivatif Kripto", "group": "Derivatif Kripto", "d": { "p": [[10, 100], [60, 90], [110, 74], [160, 60], [210, 46], [266, 36]], "p2": [[10, 92], [60, 80], [110, 60], [160, 42], [210, 28], [266, 18]], "t": [{ "x": 40, "y": 108, "s": "Spot", "c": "ink", "a": "start", "z": 8.5 }, { "x": 40, "y": 84, "s": "Futures", "c": "blue", "a": "start", "z": 8.5 }, { "x": 190, "y": 70, "s": "Premi melebar", "c": "gold", "z": 8.5 }] }, "def": "Basis atau premi adalah selisih harga futures/perpetual terhadap harga spot. Premi positif besar berarti futures diperdagangkan di atas spot dan long lebih agresif; diskon berarti short lebih agresif.", "rules": ["Premi positif: futures di atas spot, long membayar funding pada perpetual.", "Diskon: futures di bawah spot, short membayar funding.", "Premi yang melebar bersama OI naik menunjukkan leverage long bertambah.", "Premi yang menyusut tajam bisa menandakan leverage keluar."], "entry": "Gunakan premi sebagai konteks sentimen bersama OI dan funding.", "sl": "Sesuai struktur harga.", "tp": "Sesuai struktur harga.", "stats": "Coinglass: funding positif ketika perpetual diperdagangkan di atas spot dan long membayar short, menunjukkan sisi mana yang bersedia membayar untuk bertahan.", "trap": "Membaca premi tanpa melihat OI dan harga.", "src": "Coinglass \u2013 Funding-OI Divergence: Reading the Four Cases", "url": "https://www.coinglass.com/legend/indicators/funding-oi-divergence", "kw": "basis premium premi futures" }, { "id": "of-spoofing", "name": "Spoofing Wall (Dinding Order Palsu)", "bias": "bilateral", "type": "Likuiditas Tersembunyi", "group": "Tape, Likuiditas & Profil", "d": { "p": [[14, 120], [44, 104], [74, 110], [104, 90], [134, 80], [164, 64], [184, 50], [214, 70], [244, 90], [266, 104]], "l": [{ "a": [20, 37, 260, 37], "s": 1, "c": "bear" }], "z": [{ "r": [20, 30, 240, 14], "c": "bear" }], "t": [{ "x": 110, "y": 24, "s": "Dinding besar tampil", "c": "bear", "z": 8.5 }, { "x": 214, "y": 40, "s": "Hilang saat harga mendekat", "c": "bear", "z": 8.5 }], "a": [{ "a": [200, 54, 230, 80], "c": "bear" }] }, "def": "Spoof adalah kebalikan iceberg: order besar yang terlihat dipasang di order book, lalu ditarik begitu harga mendekat dan tidak pernah dimaksudkan untuk terisi. Iceberg menyembunyikan ukuran nyata, spoof menampilkan ukuran palsu.", "rules": ["Dinding order besar muncul di order book.", "Dinding hilang saat harga mendekat tanpa transaksi berarti.", "Dinding nyata akan dimakan dan menghasilkan volume transaksi besar.", "Volume adalah pendeteksi kebohongan."], "entry": "Jangan bereaksi pada dinding yang terlihat; tunggu bukti eksekusi.", "sl": "Sesuai struktur harga.", "tp": "Sesuai struktur harga.", "stats": "NOROVIEW: di pasar teregulasi spoofing ilegal dan CFTC telah mengajukan serangkaian tindakan penegakan; di venue tidak teregulasi praktik ini umum.", "trap": "Menganggap dinding order besar selalu nyata.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "spoofing spoof dinding palsu" }, { "id": "of-vpoc-migration", "name": "POC Migration & Virgin POC (Perpindahan POC & POC Perawan)", "bias": "bilateral", "type": "Profil Volume", "group": "Tape, Likuiditas & Profil", "d": { "p": [[230, 70], [244, 90], [256, 104], [270, 112]], "l": [{ "a": [20, 62, 270, 62], "c": "gold" }, { "a": [20, 110, 270, 110], "c": "blue" }], "t": [{ "x": 35, "y": 23, "s": "A", "c": "ink", "z": 8 }, { "x": 35, "y": 35, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 35, "s": "B", "c": "ink", "z": 8 }, { "x": 35, "y": 47, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 47, "s": "B", "c": "ink", "z": 8 }, { "x": 55, "y": 47, "s": "C", "c": "ink", "z": 8 }, { "x": 65, "y": 47, "s": "D", "c": "ink", "z": 8 }, { "x": 35, "y": 59, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 59, "s": "B", "c": "ink", "z": 8 }, { "x": 55, "y": 59, "s": "C", "c": "ink", "z": 8 }, { "x": 65, "y": 59, "s": "D", "c": "ink", "z": 8 }, { "x": 75, "y": 59, "s": "E", "c": "ink", "z": 8 }, { "x": 85, "y": 59, "s": "F", "c": "ink", "z": 8 }, { "x": 35, "y": 71, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 71, "s": "B", "c": "ink", "z": 8 }, { "x": 55, "y": 71, "s": "C", "c": "ink", "z": 8 }, { "x": 65, "y": 71, "s": "D", "c": "ink", "z": 8 }, { "x": 35, "y": 83, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 83, "s": "B", "c": "ink", "z": 8 }, { "x": 35, "y": 95, "s": "A", "c": "ink", "z": 8 }, { "x": 35, "y": 107, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 107, "s": "B", "c": "ink", "z": 8 }, { "x": 35, "y": 119, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 119, "s": "B", "c": "ink", "z": 8 }, { "x": 55, "y": 119, "s": "C", "c": "ink", "z": 8 }, { "x": 35, "y": 131, "s": "A", "c": "ink", "z": 8 }, { "x": 45, "y": 131, "s": "B", "c": "ink", "z": 8 }, { "x": 55, "y": 131, "s": "C", "c": "ink", "z": 8 }, { "x": 65, "y": 131, "s": "D", "c": "ink", "z": 8 }, { "x": 75, "y": 131, "s": "E", "c": "ink", "z": 8 }, { "x": 135, "y": 23, "s": "A", "c": "ink", "z": 8 }, { "x": 135, "y": 35, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 35, "s": "B", "c": "ink", "z": 8 }, { "x": 135, "y": 47, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 47, "s": "B", "c": "ink", "z": 8 }, { "x": 155, "y": 47, "s": "C", "c": "ink", "z": 8 }, { "x": 135, "y": 59, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 59, "s": "B", "c": "ink", "z": 8 }, { "x": 135, "y": 71, "s": "A", "c": "ink", "z": 8 }, { "x": 135, "y": 83, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 83, "s": "B", "c": "ink", "z": 8 }, { "x": 135, "y": 95, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 95, "s": "B", "c": "ink", "z": 8 }, { "x": 155, "y": 95, "s": "C", "c": "ink", "z": 8 }, { "x": 165, "y": 95, "s": "D", "c": "ink", "z": 8 }, { "x": 135, "y": 107, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 107, "s": "B", "c": "ink", "z": 8 }, { "x": 155, "y": 107, "s": "C", "c": "ink", "z": 8 }, { "x": 165, "y": 107, "s": "D", "c": "ink", "z": 8 }, { "x": 175, "y": 107, "s": "E", "c": "ink", "z": 8 }, { "x": 185, "y": 107, "s": "F", "c": "ink", "z": 8 }, { "x": 195, "y": 107, "s": "G", "c": "ink", "z": 8 }, { "x": 135, "y": 119, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 119, "s": "B", "c": "ink", "z": 8 }, { "x": 155, "y": 119, "s": "C", "c": "ink", "z": 8 }, { "x": 165, "y": 119, "s": "D", "c": "ink", "z": 8 }, { "x": 175, "y": 119, "s": "E", "c": "ink", "z": 8 }, { "x": 135, "y": 131, "s": "A", "c": "ink", "z": 8 }, { "x": 145, "y": 131, "s": "B", "c": "ink", "z": 8 }] }, "def": "Point of Control (POC) adalah harga dengan volume atau TPO terbanyak. Perpindahan POC dari satu sesi ke sesi berikutnya menunjukkan pergeseran nilai. Virgin POC (naked POC) adalah POC sesi yang sudah selesai dan belum pernah disentuh kembali oleh harga.", "rules": ["Hanya periode yang sudah selesai yang dihitung; POC sesi berjalan masih bergerak.", "POC berhenti menjadi virgin begitu harga menyentuhnya, bahkan satu tick.", "Virgin POC bisa berada di atas atau di bawah harga.", "Kenaikan POC antar-sesi menunjukkan nilai bergeser naik; penurunan menunjukkan nilai bergeser turun."], "entry": "Gunakan virgin POC sebagai target atau area reaksi saat harga kembali.", "sl": "Di sisi lain level POC.", "tp": "Level struktur berikutnya.", "stats": "Nordman Analysis: virgin POC adalah salah satu level paling banyak dibicarakan dan paling disalahpahami; sebagian trader menganggapnya magnet, sebagian lain menganggapnya tidak berarti.", "trap": "Menganggap virgin POC pasti akan dikunjungi kembali.", "src": "Nordman Analysis \u2013 What Is a Virgin POC?", "url": "https://www.nordman-algorithms.com/what-is-a-virgin-poc/", "kw": "virgin poc naked poc migration" }, { "id": "of-big-trades", "name": "Big Trades / Block Prints (Transaksi Besar)", "bias": "bilateral", "type": "Tape Reading", "group": "Tape, Likuiditas & Profil", "d": { "z": [{ "r": [112, 62, 20, 20], "c": "gold" }, { "r": [184, 40, 20, 20], "c": "gold" }], "t": [{ "x": 140, "y": 130, "s": "Transaksi besar di level kunci", "c": "gold", "z": 8.5 }], "k": [[50, 116.2, 96.6, 92.7, 120.2, 14], [86, 96.6, 76.9, 73, 100.5, 14], [122, 76.9, 88.7, 73, 92.7, 14], [158, 88.7, 65.1, 61.2, 92.7, 14], [194, 65.1, 45.5, 41.6, 69.1, 14], [230, 45.5, 29.8, 25.8, 49.4, 14]] }, "def": "Big trades adalah transaksi berukuran jauh di atas rata-rata yang muncul di tape atau footprint. Jika ukuran trade rata-rata tinggi saat terjadi absorpsi, itu menandakan satu peserta besar, bukan kerumunan.", "rules": ["Ukuran transaksi jauh di atas rata-rata.", "Perhatikan lokasi: di level penting lebih bermakna.", "Amati apakah harga bereaksi searah atau melawan transaksi besar.", "Transaksi besar yang tidak menggerakkan harga bisa menandakan absorpsi."], "entry": "Ikuti arah reaksi harga setelah transaksi besar di level kunci.", "sl": "Di sisi lain level transaksi besar.", "tp": "Level berikutnya.", "stats": "NOROVIEW: absorpsi dengan ukuran trade rata-rata tinggi berarti satu peserta besar; volume sama dari ribuan trade kecil berarti kerumunan, dan kerumunan tidak mempertahankan level.", "trap": "Mengikuti transaksi besar tanpa melihat reaksi harga.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "big trades transaksi besar tape" }, { "id": "of-match-dist", "name": "Mekanisme Order Matching: Market Buy Order vs Limit Sell (Maker) & Counterparty Distribusi", "bias": "bearish", "type": "Mekanisme Order Book", "group": "Wyckoff 2.0 & Mekanisme Order Book", "d": { "z": [{ "r": [62, 24, 33, 10], "c": "bear" }, { "r": [62, 36.5, 29.7, 10], "c": "bear" }, { "r": [62, 49, 25.3, 10], "c": "bear" }, { "r": [62, 61.5, 7.7, 10], "c": "bear" }, { "r": [37.4, 74, 6.6, 10], "c": "bull" }, { "r": [34.1, 86.5, 9.9, 10], "c": "bull" }, { "r": [30.8, 99, 13.2, 10], "c": "bull" }, { "r": [122, 56, 154, 3], "c": "bear" }], "t": [{ "x": 97, "y": 32.2, "s": "60", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 32.2, "s": "106", "c": "ink", "z": 6.5 }, { "x": 93.7, "y": 44.7, "s": "54", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 44.7, "s": "105", "c": "ink", "z": 6.5 }, { "x": 89.3, "y": 57.2, "s": "46", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 57.2, "s": "104", "c": "ink", "z": 6.5 }, { "x": 71.7, "y": 69.7, "s": "14", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 69.7, "s": "103", "c": "ink", "z": 6.5 }, { "x": 35.4, "y": 82.2, "s": "12", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 82.2, "s": "102", "c": "ink", "z": 6.5 }, { "x": 32.1, "y": 94.7, "s": "18", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 94.7, "s": "101", "c": "ink", "z": 6.5 }, { "x": 28.8, "y": 107.2, "s": "24", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 107.2, "s": "100", "c": "ink", "z": 6.5 }, { "x": 28, "y": 13, "s": "BID", "c": "bull", "z": 8 }, { "x": 76, "y": 13, "s": "ASK", "c": "bear", "z": 8 }, { "x": 66, "y": 118, "s": "Dinding", "c": "bear", "a": "start", "z": 7 }, { "x": 66, "y": 127, "s": "Limit Sell", "c": "bear", "a": "start", "z": 7 }, { "x": 66, "y": 136, "s": "(Maker)", "c": "bear", "a": "start", "z": 7 }, { "x": 8, "y": 118, "s": "Market", "c": "bull", "a": "start", "z": 7 }, { "x": 8, "y": 127, "s": "Buy \u2191", "c": "bull", "a": "start", "z": 7 }, { "x": 198, "y": 13, "s": "Harga", "c": "ink", "z": 8 }, { "x": 274, "y": 52, "s": "Resistensi", "c": "bear", "a": "end", "z": 7.5 }, { "x": 208, "y": 30, "s": "UTAD", "c": "bear", "z": 8 }, { "x": 262, "y": 140, "s": "Turun", "c": "bear", "z": 8 }], "p": [[124, 116], [138, 94], [150, 104], [162, 78], [174, 88], [186, 76], [198, 84], [208, 36], [218, 68], [230, 82], [246, 104], [272, 130]], "a": [{ "a": [56, 110, 82, 27], "c": "bull" }], "l": [{ "a": [110, 6, 110, 144], "s": 1, "c": "faint" }] }, "def": "Setiap transaksi mempertemukan order agresif dengan order limit pasif di sisi berlawanan: Market Buy (dan Buy Stop yang berubah menjadi Market Buy) selalu bertemu Sell Limit di kolom ASK. Saat distribusi, pelaku besar ingin menjual dalam jumlah besar tanpa menjatuhkan harga sendiri, jadi mereka butuh pembeli sebagai counterparty. Pada Upthrust/UTAD, harga didorong menembus resistance sehingga Market Buy Order mengalir dari pembeli breakout dan dari stop loss posisi short (buy stop). Semua pembelian agresif itu diserap secara pasif oleh Limit Sell (Maker) milik institusi, yang dengan begitu membangun posisi jual/distribusi besar di harga tinggi.", "rules": ["Aturan matching: Buy Market \u2194 Sell Limit (tercermin di ASK); Buy Stop berubah menjadi Buy Market dan juga tercermin di ASK.", "Order agresif (taker) memulai transaksi dan menggerakkan harga; order limit pasif (maker) menambah likuiditas dan hanya tereksekusi saat harga mencapainya.", "Upthrust menjalankan tiga fungsi: menjangkau stop loss trader yang sudah short, memancing trader kurang informasi untuk membeli, dan mengambil keuntungan dari gerakan itu.", "Counterparty: eksekusi stop posisi jual dan trader yang membuka long sama-sama berupa order beli, dan order beli itu harus bertemu order jual \u2014 yaitu Limit Sell yang dipasang pelaku besar.", "Setelah pembalikan turun pasca-shakeout, stop loss para pembeli yang terjebak ikut tereksekusi dan menambah kekuatan gerakan turun.", "Konfirmasi di chart: penembusan resistance gagal, harga close kembali di dalam range, lalu muncul SOW/LPSY."], "entry": "Jual setelah UTAD/upthrust gagal dan harga kembali masuk range, atau pada LPSY setelah SOW; hindari membeli breakout di atas resistance tanpa melihat reaksi setelahnya.", "sl": "Di atas high UTAD/upthrust.", "tp": "Support bawah range distribusi, lalu target markdown dari proyeksi cause.", "stats": "Tidak ada statistik baku. Sumber: tradingwyckoff.com \u2014 halaman Distribution (bagian Counterparty, Liquidity) dan Order Flow (bagian Order Matching).", "trap": "Menganggap lonjakan beli agresif di atas resistance sebagai kekuatan pembeli, padahal bisa jadi likuiditas yang sedang diserap penjual pasif.", "src": "Trading Wyckoff (Rub\xE9n Villahermosa) \u2013 Wyckoff Distribution: Counterparty & Liquidity", "url": "https://tradingwyckoff.com/en/distribution/", "kw": "market buy order limit sell maker counterparty distribusi upthrust utad order matching ask likuiditas wyckoff 2.0 tradingwyckoff" }, { "id": "of-match-acc", "name": "Mekanisme Order Matching: Market Sell Order vs Limit Buy (Maker) & Counterparty Akumulasi", "bias": "bullish", "type": "Mekanisme Order Book", "group": "Wyckoff 2.0 & Mekanisme Order Book", "d": { "z": [{ "r": [62, 24, 13.2, 10], "c": "bear" }, { "r": [62, 36.5, 9.9, 10], "c": "bear" }, { "r": [62, 49, 6.6, 10], "c": "bear" }, { "r": [36.3, 61.5, 7.7, 10], "c": "bull" }, { "r": [18.7, 74, 25.3, 10], "c": "bull" }, { "r": [14.3, 86.5, 29.7, 10], "c": "bull" }, { "r": [11, 99, 33, 10], "c": "bull" }, { "r": [122, 86, 154, 3], "c": "bull" }], "t": [{ "x": 77.2, "y": 32.2, "s": "24", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 32.2, "s": "106", "c": "ink", "z": 6.5 }, { "x": 73.9, "y": 44.7, "s": "18", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 44.7, "s": "105", "c": "ink", "z": 6.5 }, { "x": 70.6, "y": 57.2, "s": "12", "c": "bear", "a": "start", "z": 6.5 }, { "x": 53, "y": 57.2, "s": "104", "c": "ink", "z": 6.5 }, { "x": 34.3, "y": 69.7, "s": "14", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 69.7, "s": "103", "c": "ink", "z": 6.5 }, { "x": 16.7, "y": 82.2, "s": "46", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 82.2, "s": "102", "c": "ink", "z": 6.5 }, { "x": 12.3, "y": 94.7, "s": "54", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 94.7, "s": "101", "c": "ink", "z": 6.5 }, { "x": 9, "y": 107.2, "s": "60", "c": "bull", "a": "end", "z": 6.5 }, { "x": 53, "y": 107.2, "s": "100", "c": "ink", "z": 6.5 }, { "x": 28, "y": 13, "s": "BID", "c": "bull", "z": 8 }, { "x": 76, "y": 13, "s": "ASK", "c": "bear", "z": 8 }, { "x": 4, "y": 118, "s": "Dinding", "c": "bull", "a": "start", "z": 7 }, { "x": 4, "y": 127, "s": "Limit Buy", "c": "bull", "a": "start", "z": 7 }, { "x": 4, "y": 136, "s": "(Maker)", "c": "bull", "a": "start", "z": 7 }, { "x": 62, "y": 118, "s": "Market", "c": "bear", "a": "start", "z": 7 }, { "x": 62, "y": 127, "s": "Sell \u2193", "c": "bear", "a": "start", "z": 7 }, { "x": 198, "y": 13, "s": "Harga", "c": "ink", "z": 8 }, { "x": 274, "y": 82, "s": "Support", "c": "bull", "a": "end", "z": 7.5 }, { "x": 208, "y": 134, "s": "Spring", "c": "bull", "z": 8 }, { "x": 262, "y": 24, "s": "Naik", "c": "bull", "z": 8 }], "p": [[124, 30], [138, 52], [150, 42], [162, 68], [174, 58], [186, 70], [198, 62], [208, 112], [218, 80], [230, 66], [246, 44], [272, 18]], "a": [{ "a": [56, 28, 30, 100], "c": "bear" }], "l": [{ "a": [110, 6, 110, 144], "s": 1, "c": "faint" }] }, "def": "Market Sell (dan Sell Stop yang berubah menjadi Market Sell) selalu bertemu Buy Limit di kolom BID. Saat akumulasi, pelaku besar ingin membeli dalam jumlah besar, sehingga mereka butuh penjual sebagai counterparty. Pada Spring/Shakeout, harga didorong menembus support sehingga Market Sell Order mengalir dari penjual panik, penjual breakout yang membuka short, dan stop loss posisi long (sell stop). Semua penjualan agresif itu diserap secara pasif oleh Limit Buy (Maker) milik institusi, yang menyelesaikan bagian akhir pembelian akumulasinya sebelum markup.", "rules": ["Aturan matching: Sell Market \u2194 Buy Limit (tercermin di BID); Sell Stop berubah menjadi Sell Market dan juga tercermin di BID.", "Spring memicu tiga sumber likuiditas sekaligus: stop loss posisi long (order jual otomatis), short seller baru yang percaya breakdown asli, dan investor takut yang menjual manual karena panik.", "Counterparty: baik stop posisi long yang tersentuh maupun trader yang masuk short mengeksekusi market sell, dan penjualan itu adalah counterparty yang dibutuhkan pelaku besar untuk mencocokkan pembelian mereka.", "Saat harga berbalik naik kembali ke dalam range, stop loss trader yang short saat breakdown ikut tereksekusi dan menambah kekuatan gerakan naik.", "Spring valid bila harga cepat kembali ke atas support yang ditembus dan close di dalam range; idealnya candle masuk kembali adalah SOSbar.", "Konfirmasi lewat test: volume lebih rendah dari shakeout, rentang candle sempit, dan low bertahan di atas low spring."], "entry": "Beli pada spring berkualitas (penetrasi jelas, pemulihan cepat, candle masuk kembali kuat) dengan Buy Stop di atas high candle pemulihan, atau lebih konservatif pada test setelahnya.", "sl": "Di bawah low spring.", "tp": "Resistance atas range akumulasi, lalu target markup dari proyeksi cause.", "stats": "Tidak ada statistik baku. Sumber: tradingwyckoff.com \u2014 halaman Accumulation (Counterparty, Liquidity) dan Spring/Shakeout.", "trap": "Ikut menjual saat support ditembus tanpa menunggu harga kembali masuk range; atau menganggap volume tinggi pada spring otomatis buruk.", "src": "Trading Wyckoff (Rub\xE9n Villahermosa) \u2013 Wyckoff Accumulation & Spring/Shakeout", "url": "https://tradingwyckoff.com/en/accumulation/", "kw": "market sell order limit buy maker counterparty akumulasi spring shakeout order matching bid likuiditas wyckoff 2.0 tradingwyckoff" }, { "id": "of-initiative-absorption", "name": "Inisiatif (Taker/Market Order) vs Absorpsi (Maker/Limit Order) & Path of Least Resistance", "bias": "bilateral", "type": "Mekanisme Order Book", "group": "Wyckoff 2.0 & Mekanisme Order Book", "d": { "l": [{ "a": [140, 6, 140, 142], "s": 1, "c": "faint" }, { "a": [10, 62, 130, 62], "c": "bear" }, { "a": [150, 62, 272, 62], "c": "bear" }, { "a": [20.4, 142, 20.4, 132], "s": 1, "c": "bull" }, { "a": [22, 142, 22, 132], "s": 1, "c": "bull" }, { "a": [23.6, 142, 23.6, 132], "s": 1, "c": "bull" }, { "a": [38.4, 142, 38.4, 130], "s": 1, "c": "bull" }, { "a": [40, 142, 40, 130], "s": 1, "c": "bull" }, { "a": [41.6, 142, 41.6, 130], "s": 1, "c": "bull" }, { "a": [56.4, 142, 56.4, 128], "s": 1, "c": "bull" }, { "a": [58, 142, 58, 128], "s": 1, "c": "bull" }, { "a": [59.6, 142, 59.6, 128], "s": 1, "c": "bull" }, { "a": [74.4, 142, 74.4, 112], "s": 1, "c": "bull" }, { "a": [76, 142, 76, 112], "s": 1, "c": "bull" }, { "a": [77.6, 142, 77.6, 112], "s": 1, "c": "bull" }, { "a": [92.4, 142, 92.4, 116], "s": 1, "c": "bull" }, { "a": [94, 142, 94, 116], "s": 1, "c": "bull" }, { "a": [95.6, 142, 95.6, 116], "s": 1, "c": "bull" }, { "a": [110.4, 142, 110.4, 120], "s": 1, "c": "bull" }, { "a": [112, 142, 112, 120], "s": 1, "c": "bull" }, { "a": [113.6, 142, 113.6, 120], "s": 1, "c": "bull" }, { "a": [158.4, 142, 158.4, 130], "s": 1, "c": "bull" }, { "a": [160, 142, 160, 130], "s": 1, "c": "bull" }, { "a": [161.6, 142, 161.6, 130], "s": 1, "c": "bull" }, { "a": [176.4, 142, 176.4, 126], "s": 1, "c": "bull" }, { "a": [178, 142, 178, 126], "s": 1, "c": "bull" }, { "a": [179.6, 142, 179.6, 126], "s": 1, "c": "bull" }, { "a": [194.4, 142, 194.4, 120], "s": 1, "c": "bull" }, { "a": [196, 142, 196, 120], "s": 1, "c": "bull" }, { "a": [197.6, 142, 197.6, 120], "s": 1, "c": "bull" }, { "a": [212.4, 142, 212.4, 110], "s": 1, "c": "bear" }, { "a": [214, 142, 214, 110], "s": 1, "c": "bear" }, { "a": [215.6, 142, 215.6, 110], "s": 1, "c": "bear" }, { "a": [230.4, 142, 230.4, 122], "s": 1, "c": "bear" }, { "a": [232, 142, 232, 122], "s": 1, "c": "bear" }, { "a": [233.6, 142, 233.6, 122], "s": 1, "c": "bear" }, { "a": [248.4, 142, 248.4, 126], "s": 1, "c": "bear" }, { "a": [250, 142, 250, 126], "s": 1, "c": "bear" }, { "a": [251.6, 142, 251.6, 126], "s": 1, "c": "bear" }], "k": [[22, 104, 92, 88, 108, 9], [40, 92, 80, 76, 96, 9], [58, 80, 70, 66, 84, 9], [76, 70, 40, 36, 74, 11], [94, 40, 30, 26, 44, 9], [112, 30, 22, 18, 34, 9], [160, 104, 88, 84, 108, 9], [178, 88, 74, 70, 92, 9], [196, 74, 64, 60, 78, 9], [214, 64, 66, 40, 70, 11], [232, 66, 84, 62, 88, 9], [250, 84, 104, 80, 108, 9]], "z": [], "a": [{ "a": [80, 56, 104, 22], "c": "bull" }, { "a": [222, 74, 246, 108], "c": "bear" }], "t": [{ "x": 66, "y": 12, "s": "Inisiatif (Taker)", "c": "bull", "z": 8.5 }, { "x": 206, "y": 12, "s": "Absorpsi (Maker)", "c": "bear", "z": 8.5 }, { "x": 14, "y": 58, "s": "R", "c": "bear", "a": "start", "z": 7.5 }, { "x": 154, "y": 58, "s": "R", "c": "bear", "a": "start", "z": 7.5 }, { "x": 66, "y": 124, "s": "Limit ASK habis", "c": "sub", "z": 7.5 }, { "x": 206, "y": 124, "s": "Limit Sell menyerap", "c": "sub", "z": 7.5 }] }, "def": "Harga hanya bergerak ketika order market agresif (inisiatif/taker) menghabiskan seluruh order limit pasif di suatu level lalu terus menekan ke level berikutnya (imbalance). Sebaliknya, bila order limit pasif (maker) cukup besar untuk menyerap semua order market yang datang, harga tertahan atau berbalik (absorpsi). Ketiadaan salah satu pihak juga memudahkan pergerakan: ASK yang tipis membuat harga mudah naik, BID yang tipis membuat harga mudah turun. Dalam kerangka Wyckoff, pelaku besar baru memulai tren setelah menguji dan memastikan path of least resistance searah posisi mereka.", "rules": ["Order limit pasif hanya bisa menghentikan gerakan, tidak bisa menggerakkannya; yang menggerakkan harga adalah market order atau order yang melalui pencocokan berubah menjadi market order (mis. stop).", "Gerakan naik: pembeli agresif mengambil seluruh sell limit di satu level dan terus membeli; bisa juga karena stop loss short tereksekusi.", "Gerakan turun: penjual agresif mengambil seluruh buy limit di satu level dan terus menekan; bisa juga karena stop loss long tereksekusi.", "Inisiatif/breakout: volume tinggi disertai candle lebar menembus level dan bertahan di luarnya = harmony effort vs result, jalur searah terbuka.", "Absorpsi: volume tinggi tetapi harga tidak maju atau close kembali = divergence; ada maker besar yang menyerap agresor.", "Keterbatasan order flow: program order flow selalu menampilkan agresivitas tanpa bisa membedakan niat di baliknya (entry baru, menutup posisi, stop loss, atau take profit), jadi baca hasil akhirnya lewat price action dan volume.", "Path of least resistance: pelaku besar menguji dengan gerakan ke satu arah; volume rendah pada uji itu menandakan pihak lawan sudah habis."], "entry": "Ikuti inisiatif: masuk searah breakout yang bertahan di luar level dengan volume dan candle lebar. Lawan absorpsi: masuk berlawanan arah setelah harga gagal menembus dan berbalik dari level yang diserap.", "sl": "Inisiatif: di sisi lain level yang ditembus (breakout gagal). Absorpsi: di luar ekstrem sweep/level absorpsi.", "tp": "Level likuiditas atau batas struktur berikutnya searah posisi.", "stats": "Tidak ada statistik baku. Sumber: tradingwyckoff.com \u2014 Law of Supply and Demand (Passive vs Aggressive Orders) dan Order Flow.", "trap": "Menyamakan semua volume di ASK sebagai pembelian dan di BID sebagai penjualan; gerakan turun dengan delta positif bisa terjadi karena absorpsi pasif.", "src": "Trading Wyckoff (Rub\xE9n Villahermosa) \u2013 The Law of Supply and Demand & Order Flow", "url": "https://tradingwyckoff.com/en/supply-and-demand/", "kw": "inisiatif taker market order absorpsi maker limit order imbalance path of least resistance supply demand order book wyckoff 2.0 tradingwyckoff" }];
const META = { "num": "7", "title": "Kategori 7: Orderflow, Footprint & Derivatif Kripto", "summary": "Absorpsi, exhaustion, stacked imbalance, unfinished auction, iceberg, CVD dan divergensinya, serta data derivatif kripto seperti funding rate, open interest, rasio long/short, dan liquidation heatmap.", "intro": "Absorpsi, exhaustion, stacked imbalance, unfinished auction, iceberg, CVD dan divergensinya, serta data derivatif kripto seperti funding rate, open interest, rasio long/short, dan liquidation heatmap.", "bulk": 0 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./06cc675e-d204-463f-951c-2251206d0ca4.html", "label": "Price Action" }, "next": { "href": "./2a155610-375d-4195-8338-5fee1dbc825a.html", "label": "Market Profile & Brooks" } };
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
