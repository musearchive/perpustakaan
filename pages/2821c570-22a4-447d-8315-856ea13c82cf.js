globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "fib-retracement", "name": "Fibonacci Retracement & Golden Pocket (Retracement Fibonacci & Kantong Emas)", "bias": "bilateral", "type": "Fibonacci", "group": "Setup & Alat Fibonacci", "d": { "p": [[14, 124], [80, 30], [120, 62], [150, 84], [176, 74], [210, 44], [266, 16]], "l": [{ "a": [80, 30, 266, 30], "c": "sub" }, { "a": [80, 66, 266, 66], "c": "gold" }, { "a": [80, 76, 266, 76], "c": "gold" }, { "a": [80, 88, 266, 88], "c": "sub" }, { "a": [80, 124, 266, 124], "c": "sub" }], "z": [{ "r": [80, 66, 186, 10], "c": "gold" }], "t": [{ "x": 80, "y": 22, "s": "High", "c": "ink", "a": "start", "z": 8.5 }, { "x": 14, "y": 138, "s": "Low", "c": "ink", "a": "start", "z": 8.5 }, { "x": 262, "y": 62, "s": "0.618", "c": "gold", "a": "end", "z": 8 }, { "x": 262, "y": 86, "s": "0.65", "c": "gold", "a": "end", "z": 8 }, { "x": 200, "y": 100, "s": "Golden pocket", "c": "gold", "z": 8.5 }], "a": [{ "a": [184, 70, 214, 42], "c": "bull" }] }, "def": "Fibonacci retracement mengukur seberapa jauh harga mundur dari sebuah swing. Level umum 23,6%, 38,2%, 50%, 61,8%, dan 78,6%. Golden pocket adalah zona antara 61,8% dan 65%, area pullback yang banyak dipantau untuk masuk searah tren.", "rules": ["Tarik dari awal swing ke akhir swing.", "Dalam tren naik, retracement diukur dari swing low ke swing high.", "Golden pocket berada di antara 0,618 dan 0,65.", "Konfirmasi dengan price action, level struktur, atau indikator lain."], "entry": "Cari sinyal pembalikan di dalam golden pocket searah tren.", "sl": "Di bawah level 78,6% atau swing low.", "tp": "Swing high sebelumnya, lalu ekstensi 1,272/1,618.", "stats": "Level Fibonacci adalah zona probabilitas, bukan jaminan; gunakan bersama konfirmasi.", "trap": "Masuk hanya karena harga menyentuh 0,618 tanpa sinyal konfirmasi.", "src": "The Right Trader \u2013 Golden Pocket: How to Draw and Trade the 0.618 Zone", "url": "https://therighttrader.com/learn/fibonacci-and-drawing-tools/golden-pocket", "kw": "fibonacci retracement golden pocket 0.618", "fib": [["23.6%", "retracement dangkal"], ["38.2%", "retracement umum"], ["50%", "titik tengah"], ["61.8\u201365%", "golden pocket"], ["78.6%", "retracement dalam"]] }, { "id": "fib-extension", "name": "Fibonacci Extension & Projection (Ekstensi & Proyeksi Fibonacci)", "bias": "bilateral", "type": "Fibonacci", "group": "Setup & Alat Fibonacci", "d": { "p": [[14, 124], [70, 50], [110, 86], [160, 40], [200, 24], [230, 44], [266, 14]], "l": [{ "a": [14, 50, 266, 50], "c": "sub" }, { "a": [14, 30, 266, 30], "c": "gold" }, { "a": [14, 16, 266, 16], "c": "gold" }], "t": [{ "x": 20, "y": 138, "s": "A", "c": "ink", "a": "start", "z": 8.5 }, { "x": 70, "y": 42, "s": "B", "c": "ink" }, { "x": 110, "y": 98, "s": "C", "c": "ink" }, { "x": 262, "y": 26, "s": "1.272", "c": "gold", "a": "end", "z": 8 }, { "x": 262, "y": 12, "s": "1.618", "c": "gold", "a": "end", "z": 8 }] }, "def": "Fibonacci extension memproyeksikan target di luar swing awal. Level umum 1,272, 1,618, 2,0, dan 2,618. Proyeksi tiga titik (A-B-C) mengukur panjang gelombang A-B dari titik C.", "rules": ["Gunakan tiga titik: awal swing (A), akhir swing (B), dan akhir koreksi (C).", "Proyeksikan panjang A-B dari C.", "1,272 dan 1,618 adalah target yang paling umum.", "Gabungkan dengan resistance/support lain."], "entry": "Masuk searah tren setelah koreksi C selesai dan harga berbalik.", "sl": "Di bawah titik C.", "tp": "Ekstensi 1,272 lalu 1,618.", "stats": "Ekstensi Fibonacci adalah alat target, bukan sinyal entry.", "trap": "Menahan posisi melewati target ekstensi tanpa rencana.", "src": "The Right Trader \u2013 Fibonacci Extension: How to Draw Levels and Targets", "url": "https://therighttrader.com/learn/fibonacci-and-drawing-tools/fibonacci-extension", "kw": "fibonacci extension projection 1.618", "fib": [["1.272", "target pertama"], ["1.618", "target utama"], ["2.0", "target lanjutan"], ["2.618", "target ekstensi jauh"]] }, { "id": "fib-cluster", "name": "Fibonacci Cluster / Confluence (Klaster / Konfluensi Fibonacci)", "bias": "bilateral", "type": "Fibonacci", "group": "Setup & Alat Fibonacci", "d": { "p": [[14, 120], [60, 40], [100, 80], [150, 30], [190, 76], [220, 60], [266, 20]], "l": [{ "a": [60, 66, 266, 66], "c": "gold" }, { "a": [150, 58, 266, 58], "c": "gold" }, { "a": [14, 70, 266, 70], "c": "blue" }, { "a": [60, 120, 266, 120], "c": "sub" }], "z": [{ "r": [150, 56, 116, 16], "c": "gold" }], "t": [{ "x": 210, "y": 52, "s": "Klaster Fib", "c": "gold", "z": 8.5 }, { "x": 210, "y": 86, "s": "Zona konfluensi", "c": "blue", "z": 8.5 }], "a": [{ "a": [222, 56, 252, 26], "c": "bull" }] }, "def": "Fibonacci cluster adalah area di mana beberapa level Fibonacci dari swing berbeda berkumpul berdekatan. Zona konfluensi ini dianggap lebih penting karena banyak peserta memantau level yang sama.", "rules": ["Tarik retracement/ekstensi dari beberapa swing.", "Cari area di mana dua atau lebih level berdekatan.", "Tambahkan konfluensi dengan support/resistance, garis tren, atau moving average.", "Tunggu reaksi harga di zona."], "entry": "Masuk saat ada sinyal reaksi di zona klaster.", "sl": "Di luar zona klaster.", "tp": "Level struktur berikutnya.", "stats": "Klaster Fibonacci adalah zona konvergensi dengan probabilitas lebih tinggi, tetapi tetap memerlukan konfirmasi.", "trap": "Menganggap klaster pasti menahan harga.", "src": "LuxAlgo Library \u2013 Fib Clusters: Definition & Indicators", "url": "https://www.luxalgo.com/library/concept/fib-clusters/", "kw": "fibonacci cluster confluence klaster" }, { "id": "fib-time-zones", "name": "Fibonacci Time Zones (Zona Waktu Fibonacci)", "bias": "bilateral", "type": "Fibonacci", "group": "Setup & Alat Fibonacci", "d": { "p": [[14, 110], [40, 80], [70, 96], [100, 60], [130, 76], [160, 44], [190, 66], [220, 40], [266, 70]], "l": [{ "a": [40, 10, 40, 140], "c": "gold" }, { "a": [70, 10, 70, 140], "c": "gold" }, { "a": [110, 10, 110, 140], "c": "gold" }, { "a": [170, 10, 170, 140], "c": "gold" }, { "a": [260, 10, 260, 140], "s": 1, "c": "gold" }], "t": [{ "x": 40, "y": 144, "s": "1", "c": "gold" }, { "x": 70, "y": 144, "s": "2", "c": "gold" }, { "x": 110, "y": 144, "s": "3", "c": "gold" }, { "x": 170, "y": 144, "s": "5", "c": "gold" }, { "x": 258, "y": 144, "s": "8", "c": "gold" }] }, "def": "Fibonacci time zones adalah garis vertikal yang ditempatkan pada interval berdasarkan deret Fibonacci (1, 2, 3, 5, 8, 13, 21, ...) dari titik awal yang dipilih. Garis ini menandai waktu potensial terjadinya perubahan harga.", "rules": ["Pilih titik awal yang signifikan, biasanya swing penting.", "Garis vertikal ditempatkan pada interval Fibonacci.", "Perhatikan perubahan harga di sekitar garis waktu.", "Gunakan bersama analisis harga."], "entry": "Tidak untuk entry langsung; gunakan sebagai jendela waktu untuk waspada terhadap perubahan.", "sl": "Sesuai struktur harga.", "tp": "Sesuai struktur harga.", "stats": "StockCharts: zona waktu Fibonacci adalah alat anotasi untuk menandai potensi perubahan berdasarkan waktu.", "trap": "Menganggap garis waktu sebagai sinyal arah.", "src": "StockCharts ChartSchool \u2013 Fibonacci Time Zones", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-annotation-tools/fibonacci-time-zones", "kw": "fibonacci time zones zona waktu" }, { "id": "fib-fan-arcs", "name": "Fibonacci Fan & Fibonacci Arcs (Kipas & Busur Fibonacci)", "bias": "bilateral", "type": "Fibonacci", "group": "Setup & Alat Fibonacci", "d": { "p": [[14, 124], [80, 24], [110, 56], [140, 48], [170, 76], [200, 64], [240, 40], [266, 30]], "l": [{ "a": [14, 124, 266, 20], "s": 1, "c": "gold" }, { "a": [14, 124, 266, 56], "c": "gold" }, { "a": [14, 124, 266, 92], "c": "gold" }], "t": [{ "x": 250, "y": 14, "s": "38.2%", "c": "gold", "a": "end", "z": 8 }, { "x": 250, "y": 52, "s": "50%", "c": "gold", "a": "end", "z": 8 }, { "x": 250, "y": 88, "s": "61.8%", "c": "gold", "a": "end", "z": 8 }] }, "def": "Fibonacci fan menarik garis diagonal dari titik awal swing melalui level retracement 38,2%, 50%, dan 61,8%, membentuk kipas support/resistance dinamis. Fibonacci arcs menggambar busur pada jarak retracement yang sama dari titik akhir swing.", "rules": ["Pilih swing low dan swing high.", "Garis kipas melewati level retracement Fibonacci.", "Harga dapat bereaksi di garis kipas atau busur.", "Garis yang jebol dapat berubah peran."], "entry": "Cari reaksi harga di garis kipas atau busur searah tren.", "sl": "Di sisi lain garis kipas.", "tp": "Garis kipas berikutnya.", "stats": "StockCharts: Fibonacci fan adalah alat anotasi untuk garis tren berbasis rasio Fibonacci.", "trap": "Menggambar kipas dari swing yang tidak signifikan.", "src": "StockCharts ChartSchool \u2013 Fibonacci Fans", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-annotation-tools/fibonacci-fans", "kw": "fibonacci fan arcs kipas busur" }, { "id": "ichi-tk-cross", "name": "TK Cross (Persilangan Tenkan\u2013Kijun)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 116], [50, 100], [90, 84], [130, 70], [170, 56], [210, 42], [266, 28]], "p2": [[10, 112], [50, 104], [90, 92], [130, 76], [170, 62], [210, 48], [266, 36]], "p3": [[10, 124], [60, 116], [120, 102], [180, 84], [266, 64]], "z": [{ "r": [10, 128, 260, 12], "c": "bull" }], "t": [{ "x": 40, "y": 96, "s": "Tenkan", "c": "blue", "a": "start", "z": 8.5 }, { "x": 40, "y": 136, "s": "Kijun", "c": "gold", "a": "start", "z": 8.5 }, { "x": 150, "y": 30, "s": "TK cross bullish", "c": "bull", "z": 8.5 }] }, "def": "TK cross adalah persilangan Tenkan-sen (titik tengah high-low 9 periode) dan Kijun-sen (titik tengah high-low 26 periode). Sinyal ini paling terlihat dan paling mudah disalahgunakan; kualitasnya dinilai dari lokasinya terhadap awan (Kumo).", "rules": ["Tenkan = (HH9 + LL9) / 2; Kijun = (HH26 + LL26) / 2.", "TK cross bullish: Tenkan memotong Kijun ke atas.", "Bullish cross di atas awan = kuat; di dalam awan = netral; di bawah awan = lemah (kebalikannya untuk bearish).", "Konfirmasi dengan Chikou Span yang bebas dari harga."], "entry": "Masuk setelah TK cross kuat terkonfirmasi Chikou.", "sl": "Di bawah Kijun atau sisi lain awan.", "tp": "Level berikutnya atau trailing di Kijun.", "stats": "Ichimoku Academy: nilai setiap TK cross berdasarkan lokasinya dan hanya trading yang kuat dengan konfirmasi Chikou.", "trap": "Trading TK cross di dalam range atau di sisi awan yang salah.", "src": "Ichimoku Academy \u2013 Ichimoku TK Cross Strategy: Strong, Neutral and Weak Signals", "url": "https://ichimoku.academy/en/ichimoku-tk-cross-strategy/", "kw": "tk cross tenkan kijun ichimoku" }, { "id": "ichi-kijun-cross", "name": "Kijun-sen Cross (Harga Memotong Kijun)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 110], [50, 96], [90, 106], [120, 88], [150, 60], [190, 46], [230, 34], [266, 26]], "p3": [[10, 84], [60, 84], [120, 82], [180, 74], [266, 60]], "t": [{ "x": 40, "y": 76, "s": "Kijun", "c": "gold", "a": "start", "z": 8.5 }, { "x": 150, "y": 44, "s": "Harga close di atas Kijun", "c": "bull", "z": 8.5 }], "a": [{ "a": [160, 56, 200, 38], "c": "bull" }] }, "def": "Kijun-sen cross terjadi ketika harga menutup di atas atau di bawah Kijun-sen. Karena Kijun mewakili keseimbangan 26 periode, persilangan ini menandai perubahan keseimbangan jangka menengah.", "rules": ["Harga close menembus Kijun-sen.", "Close di atas Kijun: bias bullish; di bawah: bearish.", "Kijun datar sering menjadi magnet harga.", "Lebih kuat jika searah dengan posisi harga terhadap awan."], "entry": "Masuk searah persilangan setelah close terkonfirmasi.", "sl": "Di sisi lain Kijun.", "tp": "Tepi awan atau level berikutnya.", "stats": "LuxAlgo: Kijun atau Senkou B yang datar dibaca sebagai level yang cenderung menarik harga kembali.", "trap": "Mengabaikan Kijun datar yang sering membuat harga kembali.", "src": "LuxAlgo Library \u2013 Ichimoku Signals: Definition", "url": "https://www.luxalgo.com/library/concept/ichimoku-signals/", "kw": "kijun cross ichimoku" }, { "id": "ichi-kumo-breakout", "name": "Kumo Breakout (Breakout Awan)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 110], [50, 100], [90, 106], [120, 92], [150, 64], [190, 48], [230, 36], [266, 24]], "p2": [[10, 80], [90, 82], [170, 80], [266, 76]], "p3": [[10, 98], [90, 98], [170, 100], [266, 100]], "z": [{ "r": [10, 76, 260, 26], "c": "gold" }], "t": [{ "x": 60, "y": 90, "s": "Kumo", "c": "gold", "z": 8.5 }, { "x": 190, "y": 30, "s": "Close di atas awan", "c": "bull", "z": 8.5 }], "a": [{ "a": [170, 60, 210, 38], "c": "bull" }] }, "def": "Kumo breakout terjadi ketika harga menutup menembus awan Ichimoku. Awan dibentuk oleh Senkou Span A ((Tenkan + Kijun)/2) dan Senkou Span B (titik tengah high-low 52 periode), keduanya digeser 26 periode ke depan.", "rules": ["Harga close di atas awan: breakout bullish; di bawah awan: bearish.", "Awan tebal memberi support/resistance lebih kuat.", "Konfirmasi dengan Chikou yang bebas dari harga dan awan.", "Breakout di dalam awan dianggap netral."], "entry": "Masuk setelah close di luar awan dan konfirmasi.", "sl": "Di sisi lain awan.", "tp": "Kelanjutan tren.", "stats": "LuxAlgo: harga di atas awan adalah konteks bullish, di bawah awan bearish, di dalam awan chop netral tempat sebagian besar sinyal melemah.", "trap": "Masuk saat harga masih berada di dalam awan.", "src": "LuxAlgo Library \u2013 Ichimoku Signals: Definition", "url": "https://www.luxalgo.com/library/concept/ichimoku-signals/", "kw": "kumo breakout awan ichimoku" }, { "id": "ichi-kumo-twist", "name": "Kumo Twist (Pelintiran Awan)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 100], [60, 90], [110, 80], [160, 62], [210, 46], [266, 34]], "p2": [[10, 80], [80, 86], [140, 96], [200, 90], [266, 74]], "p3": [[10, 104], [80, 100], [140, 94], [200, 80], [266, 62]], "t": [{ "x": 140, "y": 116, "s": "Twist: Span A memotong Span B", "c": "gold", "z": 8.5 }, { "x": 230, "y": 56, "s": "Awan berubah warna", "c": "bull", "z": 8.5 }] }, "def": "Kumo twist terjadi ketika Senkou Span A memotong Senkou Span B, sehingga warna awan berubah. Twist yang akan datang pada awan proyeksi 26 bar ke depan menandai potensi jendela perubahan rezim.", "rules": ["Senkou Span A memotong Senkou Span B.", "Warna awan berubah.", "Awan tipis di sekitar twist berarti sedikit support/resistance proyeksi.", "Gunakan sebagai peringatan, bukan sinyal tunggal."], "entry": "Waspadai perubahan tren di sekitar twist; konfirmasi dengan harga dan sinyal lain.", "sl": "Sesuai struktur harga.", "tp": "Sesuai struktur harga.", "stats": "LuxAlgo: twist yang mendekat menandai potensi jendela perubahan rezim, dan awan tipis di sana berarti sedikit support atau resistance proyeksi yang harus dilewati.", "trap": "Menganggap twist sebagai sinyal entry langsung.", "src": "LuxAlgo Library \u2013 Ichimoku Signals: Definition", "url": "https://www.luxalgo.com/library/concept/ichimoku-signals/", "kw": "kumo twist pelintiran awan" }, { "id": "ichi-chikou-cross", "name": "Chikou Span Cross (Konfirmasi Chikou)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 110], [50, 96], [90, 104], [130, 84], [170, 70], [210, 56], [266, 40]], "p2": [[10, 124], [50, 112], [90, 118], [130, 100], [170, 60], [200, 44]], "t": [{ "x": 40, "y": 134, "s": "Harga", "c": "ink", "a": "start", "z": 8.5 }, { "x": 100, "y": 124, "s": "Chikou (digeser 26)", "c": "blue", "a": "start", "z": 8.5 }, { "x": 180, "y": 84, "s": "Chikou bebas di atas harga", "c": "bull", "z": 8.5 }] }, "def": "Chikou Span adalah harga close saat ini yang digeser 26 periode ke belakang. Chikou yang berada bebas di atas harga 26 periode lalu mengonfirmasi kekuatan bullish; di bawah harga mengonfirmasi bearish.", "rules": ["Chikou = close saat ini, digeser 26 bar ke belakang.", "Chikou di atas harga lampau: konfirmasi bullish.", "Chikou di bawah harga lampau: konfirmasi bearish.", "Chikou yang terhalang harga atau awan melemahkan sinyal."], "entry": "Gunakan sebagai konfirmasi untuk sinyal Ichimoku lain.", "sl": "Sesuai struktur harga.", "tp": "Sesuai struktur harga.", "stats": "LuxAlgo: Chikou yang bebas dari harga dihitung sebagai konfirmasi.", "trap": "Mengabaikan Chikou yang masih terhalang harga.", "src": "StockCharts \u2013 Ichimoku's Forgotten Line: The Chikou Span", "url": "https://articles.stockcharts.com/article/stockcharts-insider-ichimokus-forgotten-line-the-chikou-span-and-how-it-can-help-you/", "kw": "chikou span" }, { "id": "ichi-kijun-bounce", "name": "Kijun Bounce (Pantulan di Kijun)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 116], [50, 90], [90, 60], [120, 76], [140, 86], [170, 62], [210, 40], [266, 22]], "p3": [[10, 120], [60, 106], [110, 92], [140, 88], [190, 74], [266, 52]], "t": [{ "x": 40, "y": 132, "s": "Kijun", "c": "gold", "a": "start", "z": 8.5 }, { "x": 140, "y": 100, "s": "Pullback ke Kijun", "c": "bull", "z": 8.5 }], "a": [{ "a": [180, 58, 220, 34], "c": "bull" }] }, "def": "Dalam tren yang sehat, harga sering kembali ke Kijun-sen lalu memantul searah tren. Pantulan ini menjadi peluang entry searah tren dengan risiko yang jelas.", "rules": ["Tren jelas, harga di sisi awan yang sesuai.", "Harga pullback ke Kijun-sen.", "Muncul reaksi atau bar pembalikan di Kijun.", "Kijun yang menanjak mendukung tren naik."], "entry": "Masuk searah tren setelah reaksi di Kijun.", "sl": "Di sisi lain Kijun atau swing pullback.", "tp": "High sebelumnya lalu kelanjutan tren.", "stats": "Kijun adalah garis keseimbangan 26 periode dan sering menjadi area pullback dalam tren.", "trap": "Membeli pantulan Kijun saat tren sudah melemah.", "src": "LuxAlgo Library \u2013 Ichimoku Signals: Definition", "url": "https://www.luxalgo.com/library/concept/ichimoku-signals/", "kw": "kijun bounce pantulan kijun" }, { "id": "ichi-sanyaku", "name": "Sanyaku Koten / Gyakuten (Tiga Peran Bullish / Bearish)", "bias": "bilateral", "type": "Ichimoku", "group": "Ichimoku Kinko Hyo", "d": { "p": [[10, 116], [50, 104], [90, 94], [120, 70], [150, 50], [190, 36], [230, 26], [266, 18]], "p2": [[10, 104], [60, 100], [110, 90], [150, 70], [200, 52], [266, 36]], "p3": [[10, 112], [60, 108], [110, 100], [150, 84], [200, 66], [266, 48]], "z": [{ "r": [10, 118, 260, 20], "c": "gold" }], "t": [{ "x": 60, "y": 128, "s": "Kumo", "c": "gold", "z": 8.5 }, { "x": 200, "y": 16, "s": "3 syarat terpenuhi", "c": "bull", "z": 8.5 }] }, "def": "Sanyaku Koten (tiga peran bullish) adalah kondisi ketika tiga sinyal Ichimoku searah: TK cross bullish, harga di atas awan, dan Chikou di atas harga. Sanyaku Gyakuten adalah kebalikannya untuk kondisi bearish.", "rules": ["TK cross bullish.", "Harga berada di atas Kumo.", "Chikou Span berada di atas harga.", "Urutan kemunculan bisa berbeda; konfirmasi saat ketiganya terpenuhi."], "entry": "Masuk saat ketiga syarat terpenuhi.", "sl": "Di bawah Kijun atau awan.", "tp": "Kelanjutan tren.", "stats": "Ichimoku Academy menempatkan Sanyaku Koten sebagai pelajaran lanjutan setelah TK cross.", "trap": "Masuk sebelum ketiga syarat terpenuhi.", "src": "Ichimoku Academy \u2013 Ichimoku TK Cross Strategy: Strong, Neutral and Weak Signals", "url": "https://ichimoku.academy/en/ichimoku-tk-cross-strategy/", "kw": "sanyaku koten gyakuten" }, { "id": "gann-fan", "name": "Gann Fan / Gann Angles (Kipas Gann / Sudut Gann)", "bias": "bilateral", "type": "Gann", "group": "Gann", "d": { "p": [[14, 124], [50, 96], [80, 104], [110, 70], [140, 82], [170, 52], [200, 64], [240, 36], [266, 44]], "l": [{ "a": [14, 124, 266, 10], "s": 1, "c": "bear" }, { "a": [14, 124, 266, 58], "s": 1, "c": "gold" }, { "a": [14, 124, 266, 100], "s": 1, "c": "bull" }], "t": [{ "x": 250, "y": 16, "s": "2x1", "c": "bear", "a": "end", "z": 8 }, { "x": 250, "y": 54, "s": "1x1", "c": "gold", "a": "end", "z": 8 }, { "x": 250, "y": 96, "s": "1x2", "c": "bull", "a": "end", "z": 8 }] }, "def": "Gann fan adalah sekumpulan garis lurus yang ditarik dari satu swing low atau high utama, masing-masing naik atau turun pada rasio harga terhadap waktu yang tetap. Garis pusat 1x1 bergerak satu unit harga per unit waktu.", "rules": ["Pilih swing low atau high utama.", "Garis 1x1: satu unit harga per unit waktu.", "Di atas 1x1: sudut lebih curam, harga naik lebih cepat dari waktu; di bawah 1x1: lebih landai.", "Sudut tidak berarti apa-apa sebelum harga per bar ditetapkan; ubah skala dan semua garis bergeser."], "entry": "Gunakan garis kipas sebagai kerangka support/resistance dinamis.", "sl": "Di sisi lain garis 1x1.", "tp": "Garis kipas berikutnya.", "stats": "Uji PatternsWizard atas 13.446 kipas: 42,6% sentuhan pertama garis kipas berujung pantulan, dibanding 41,9% untuk garis acak dari pivot yang sama dan 42,4% untuk kipas yang sama pada skala sedikit berbeda \u2014 tidak ada edge yang berguna; gunakan untuk membingkai tren.", "trap": "Menganggap sudut Gann sebagai level ajaib tanpa memperhatikan skala chart.", "src": "PatternsWizard \u2013 Gann Fan: Gann Angles, Chart Scale, How to Draw the Fan", "url": "https://patternswizard.com/gann-fan/", "kw": "gann fan angles 1x1 kipas" }, { "id": "gann-1x1", "name": "Gann 1x1 Trend Line (Garis Tren 1x1 Gann)", "bias": "bilateral", "type": "Gann", "group": "Gann", "d": { "p": [[14, 120], [50, 100], [90, 106], [130, 76], [160, 86], [200, 56], [230, 70], [266, 60]], "l": [{ "a": [14, 120, 266, 30], "s": 1, "c": "gold" }], "t": [{ "x": 200, "y": 30, "s": "1x1", "c": "gold", "z": 8.5 }, { "x": 120, "y": 122, "s": "Harga di atas 1x1 = tren naik", "c": "bull", "z": 8.5 }] }, "def": "Garis 1x1 Gann adalah garis yang bergerak satu unit harga per unit waktu. Selama harga bertahan di atas garis 1x1 yang naik dari swing low, tren dianggap naik; jika harga menembus ke bawah, keseimbangan bergeser.", "rules": ["Tarik dari swing low atau high penting.", "Kemiringan satu unit harga per unit waktu.", "Harga di atas 1x1 naik: tren naik.", "Penembusan 1x1 menandakan perubahan keseimbangan."], "entry": "Beli pantulan di garis 1x1 selama harga bertahan di atasnya.", "sl": "Di bawah garis 1x1.", "tp": "Kelanjutan tren.", "stats": "PatternsWizard: garis 1x1 sepenuhnya bergantung pada harga per bar yang dipilih.", "trap": "Mengabaikan pengaruh skala chart pada kemiringan 1x1.", "src": "PatternsWizard \u2013 Gann Fan: Gann Angles, Chart Scale, How to Draw the Fan", "url": "https://patternswizard.com/gann-fan/", "kw": "gann 1x1" }, { "id": "gann-square9", "name": "Gann Square of 9 (Kotak 9 Gann)", "bias": "bilateral", "type": "Gann", "group": "Gann", "d": { "p": [[14, 110], [50, 80], [80, 92], [110, 60], [140, 72], [170, 44], [200, 56], [240, 30], [266, 40]], "l": [{ "a": [10, 30, 270, 30], "c": "bear" }, { "a": [10, 56, 270, 56], "c": "gold" }, { "a": [10, 80, 270, 80], "c": "gold" }, { "a": [10, 110, 270, 110], "c": "bull" }], "t": [{ "x": 266, "y": 26, "s": "180\xB0", "c": "bear", "a": "end", "z": 8 }, { "x": 266, "y": 52, "s": "90\xB0", "c": "gold", "a": "end", "z": 8 }, { "x": 266, "y": 76, "s": "45\xB0", "c": "gold", "a": "end", "z": 8 }, { "x": 20, "y": 122, "s": "Harga acuan", "c": "bull", "a": "start", "z": 8 }] }, "def": "Square of 9 Gann adalah spiral bilangan bulat dengan angka 1 di tengah, digunakan untuk mengubah satu harga acuan menjadi tangga kandidat support dan resistance. Rumusnya: akar kuadrat harga acuan ditambah A/180 untuk rotasi A derajat, lalu dikuadratkan.", "rules": ["Pilih harga acuan dan skala harga.", "Level 45\xB0: (\u221AP + 0,25)\xB2; 90\xB0: (\u221AP + 0,5)\xB2; 180\xB0: (\u221AP + 1)\xB2; 360\xB0: (\u221AP + 2)\xB2.", "Kurangi alih-alih menambah untuk level di bawah.", "Pilihan skala harga mengubah level."], "entry": "Gunakan level sebagai area reaksi potensial bersama konfirmasi lain.", "sl": "Di luar level berikutnya.", "tp": "Level Square of 9 berikutnya.", "stats": "Contoh ChartLabs: harga acuan 100 memiliki akar 10, sehingga level 45\xB0 = 10,25\xB2 = 105,0625.", "trap": "Mengabaikan pilihan skala, yang bisa membuat level sangat berbeda.", "src": "ChartLabs \u2013 What Is the Gann Square of 9? The Formula and the Scaling", "url": "https://chartlabs.io/guides/gann-square-of-9", "kw": "gann square of 9 kotak 9" }, { "id": "gann-time-price-square", "name": "Squaring Price and Time (Menyamakan Harga dan Waktu)", "bias": "bilateral", "type": "Gann", "group": "Gann", "d": { "p": [[14, 120], [60, 80], [100, 96], [150, 50], [190, 70], [230, 40], [266, 64]], "l": [{ "a": [150, 10, 150, 140], "c": "gold" }, { "a": [14, 50, 270, 50], "c": "gold" }], "z": [{ "r": [140, 40, 20, 20], "c": "gold" }], "t": [{ "x": 150, "y": 144, "s": "Waktu = harga", "c": "gold", "z": 8.5 }, { "x": 230, "y": 20, "s": "Titik kuadrat", "c": "bear", "z": 8.5 }] }, "def": "Gann percaya bahwa ketika harga dan waktu berada dalam keseimbangan, yaitu pergerakan harga setara dengan waktu yang berlalu dalam unit yang dipilih, pasar cenderung berubah arah. Titik ini disebut squaring price and time.", "rules": ["Ukur kenaikan atau penurunan harga dari swing penting.", "Hitung waktu dalam bar sejak swing itu.", "Ketika jumlah unit harga sama dengan jumlah unit waktu, waspadai titik balik.", "Bergantung pada skala harga dan waktu."], "entry": "Waspadai perubahan arah di sekitar titik kuadrat; tunggu konfirmasi harga.", "sl": "Sesuai struktur harga.", "tp": "Sesuai struktur harga.", "stats": "Konsep Gann ini bergantung pada skala, sama seperti sudut Gann.", "trap": "Menganggap titik kuadrat pasti membalikkan harga.", "src": "PatternsWizard \u2013 Gann Fan: Gann Angles, Chart Scale, How to Draw the Fan", "url": "https://patternswizard.com/gann-fan/", "kw": "squaring price time gann" }, { "id": "pf-double-top", "name": "P&F Double Top Breakout (Breakout Puncak Ganda P&F)", "bias": "bullish", "type": "P&F Breakout", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [70, 76, 220, 76], "c": "bull" }], "t": [{ "x": 90, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 90, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 90, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 90, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 90, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 116, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 116, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 116, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 142, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 142, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 142, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 142, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 226, "y": 80, "s": "Breakout", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Double top breakout P&F terjadi ketika kolom X naik melewati high kolom X sebelumnya. Ini sinyal beli dasar pada chart Point & Figure.", "rules": ["Kolom X naik.", "Kolom O turun sebagai koreksi.", "Kolom X berikutnya naik satu kotak di atas high kolom X sebelumnya.", "Semakin banyak kolom yang terlibat, semakin signifikan polanya."], "entry": "Beli saat kolom X menembus high kolom X sebelumnya.", "sl": "Di bawah low kolom O terakhir.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts: double top breakout adalah sinyal beli P&F paling dasar.", "trap": "Membeli sebelum kolom X menembus puncak sebelumnya.", "src": "StockCharts ChartSchool \u2013 P&F Bullish Breakouts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-bullish-breakouts", "kw": "pf double top breakout" }, { "id": "pf-double-bottom", "name": "P&F Double Bottom Breakdown (Breakdown Dasar Ganda P&F)", "bias": "bearish", "type": "P&F Breakdown", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [70, 82, 220, 82], "c": "bear" }], "t": [{ "x": 90, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 90, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 90, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 90, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 90, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 116, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 116, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 116, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 142, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 142, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 142, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 142, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 226, "y": 86, "s": "Breakdown", "c": "bear", "a": "start", "z": 8.5 }] }, "def": "Double bottom breakdown P&F terjadi ketika kolom O turun melewati low kolom O sebelumnya. Harga turun ke level tertentu lalu berbalik karena permintaan melebihi penawaran; jika harga turun lagi ke level itu dan menembusnya, penawaran telah menang.", "rules": ["Kolom O turun.", "Kolom X naik sebagai koreksi.", "Kolom O berikutnya turun satu kotak di bawah low kolom O sebelumnya."], "entry": "Jual saat kolom O menembus low kolom O sebelumnya.", "sl": "Di atas high kolom X terakhir.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts: double bottom mirip double top tetapi terbalik.", "trap": "Menjual sebelum breakdown.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "pf double bottom breakdown" }, { "id": "pf-triple-top", "name": "P&F Triple Top Breakout (Breakout Puncak Tiga P&F)", "bias": "bullish", "type": "P&F Breakout", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [44, 76, 230, 76], "c": "bull" }], "t": [{ "x": 60, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 86, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 112, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 112, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 112, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 138, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 138, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 138, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 164, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 236, "y": 80, "s": "Breakout", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Triple top breakout mirip double top breakout, tetapi harga breakout setelah dua kali mundur dari level yang sama. Ini menunjukkan level harga tersebut adalah area resistance yang lebih signifikan.", "rules": ["Dua kolom X mencapai high yang sama.", "Dua koreksi kolom O.", "Kolom X ketiga menembus high tersebut.", "Resistance yang diuji dua kali lebih signifikan."], "entry": "Beli saat breakout di atas triple top.", "sl": "Di bawah low koreksi terakhir.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts: triple top breakout menunjukkan area resistance yang lebih signifikan.", "trap": "Mengabaikan jumlah pengujian resistance.", "src": "StockCharts ChartSchool \u2013 P&F Bullish Breakouts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-bullish-breakouts", "kw": "pf triple top breakout" }, { "id": "pf-triple-bottom", "name": "P&F Triple Bottom Breakdown (Breakdown Dasar Tiga P&F)", "bias": "bearish", "type": "P&F Breakdown", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [44, 82, 230, 82], "c": "bear" }], "t": [{ "x": 60, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 60, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 60, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 60, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 60, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 86, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 86, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 112, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 112, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 112, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 138, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 138, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 138, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 164, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 164, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 164, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 236, "y": 86, "s": "Breakdown", "c": "bear", "a": "start", "z": 8.5 }] }, "def": "Triple bottom breakdown mirip double bottom breakdown, tetapi harga breakdown setelah dua kali memantul dari level yang sama, menandakan support yang lebih signifikan telah jebol.", "rules": ["Dua kolom O mencapai low yang sama.", "Dua pantulan kolom X.", "Kolom O ketiga menembus low tersebut."], "entry": "Jual saat breakdown di bawah triple bottom.", "sl": "Di atas high pantulan terakhir.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts: level tersebut adalah area support yang lebih signifikan.", "trap": "Menjual sebelum breakdown.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "pf triple bottom breakdown" }, { "id": "pf-bull-catapult", "name": "Bullish Catapult (Katapel Bullish)", "bias": "bullish", "type": "P&F Continuation", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [24, 76, 250, 76], "c": "bull" }], "t": [{ "x": 40, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 66, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 66, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 66, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 92, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 118, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 118, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 118, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 144, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 170, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 170, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 196, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 120, "y": 68, "s": "Triple top", "c": "sub", "z": 8 }, { "x": 214, "y": 40, "s": "Catapult", "c": "bull", "z": 8.5 }] }, "def": "Bullish catapult terbentuk ketika triple top breakout diikuti koreksi yang tidak turun di bawah support, lalu kolom X baru breakout lagi di atas high breakout sebelumnya.", "rules": ["Triple top breakout lebih dulu.", "Koreksi kolom O yang bertahan di atas support.", "Kolom X berikutnya menembus high kolom breakout sebelumnya.", "Konfirmasi kelanjutan tren naik."], "entry": "Beli pada breakout catapult.", "sl": "Di bawah low koreksi.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts menjelaskan bullish catapult sebagai kelanjutan setelah triple top breakout.", "trap": "Membeli saat koreksi sudah menembus support.", "src": "StockCharts ChartSchool \u2013 P&F Catapults", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-catapults", "kw": "bullish catapult" }, { "id": "pf-bear-catapult", "name": "Bearish Catapult (Katapel Bearish)", "bias": "bearish", "type": "P&F Continuation", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [24, 82, 250, 82], "c": "bear" }], "t": [{ "x": 40, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 40, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 40, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 40, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 40, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 66, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 66, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 66, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 92, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 92, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 118, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 118, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 118, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 144, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 144, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 144, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 170, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 170, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 196, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 196, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 120, "y": 96, "s": "Triple bottom", "c": "sub", "z": 8 }, { "x": 214, "y": 116, "s": "Catapult", "c": "bear", "z": 8.5 }] }, "def": "Bearish catapult terbentuk ketika triple bottom breakdown diikuti pantulan yang tidak menembus resistance, lalu kolom O baru breakdown lagi di bawah low breakdown sebelumnya.", "rules": ["Triple bottom breakdown lebih dulu.", "Pantulan kolom X yang tertahan di bawah resistance.", "Kolom O berikutnya menembus low kolom breakdown sebelumnya."], "entry": "Jual pada breakdown catapult.", "sl": "Di atas high pantulan.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts menjelaskan bearish catapult sebagai kelanjutan setelah triple bottom breakdown.", "trap": "Menjual saat pantulan sudah menembus resistance.", "src": "StockCharts ChartSchool \u2013 P&F Catapults", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-catapults", "kw": "bearish catapult" }, { "id": "pf-bull-trap", "name": "P&F Bull Trap (Jebakan Bullish P&F)", "bias": "bearish", "type": "P&F Trap", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [60, 76, 230, 76], "c": "bull" }], "t": [{ "x": 80, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 80, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 80, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 80, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 80, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 106, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 106, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 106, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 132, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 132, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 132, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 132, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 158, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 158, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 158, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 158, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 158, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 150, "y": 30, "s": "Breakout", "c": "bull", "z": 8.5 }, { "x": 190, "y": 130, "s": "Berbalik turun", "c": "bear", "z": 8.5 }] }, "def": "Bull trap P&F terjadi ketika double top breakout (sinyal beli) gagal dan harga berbalik turun hingga memberi sinyal jual. Pembeli breakout terjebak.", "rules": ["Sinyal beli double top breakout.", "Harga gagal melanjutkan naik.", "Kolom O berikutnya turun dan memberi sinyal jual."], "entry": "Jual saat sinyal jual muncul setelah breakout gagal.", "sl": "Di atas high breakout gagal.", "tp": "Target breakdown.", "stats": "StockCharts: bull trap adalah sinyal beli yang gagal dan berbalik menjadi sinyal jual.", "trap": "Tetap bertahan pada posisi beli setelah sinyal jual muncul.", "src": "StockCharts ChartSchool \u2013 P&F Bull & Bear Traps", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-bull-and-bear-traps", "kw": "pf bull trap" }, { "id": "pf-bear-trap", "name": "P&F Bear Trap (Jebakan Bearish P&F)", "bias": "bullish", "type": "P&F Trap", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [60, 82, 230, 82], "c": "bear" }], "t": [{ "x": 80, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 80, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 80, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 80, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 80, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 106, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 106, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 106, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 132, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 132, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 132, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 132, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 158, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 158, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 158, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 158, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 158, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 150, "y": 124, "s": "Breakdown", "c": "bear", "z": 8.5 }, { "x": 190, "y": 30, "s": "Berbalik naik", "c": "bull", "z": 8.5 }] }, "def": "Bear trap P&F terjadi ketika double bottom breakdown (sinyal jual) gagal dan harga berbalik naik hingga memberi sinyal beli.", "rules": ["Sinyal jual double bottom breakdown.", "Harga gagal melanjutkan turun.", "Kolom X berikutnya naik dan memberi sinyal beli."], "entry": "Beli saat sinyal beli muncul setelah breakdown gagal.", "sl": "Di bawah low breakdown gagal.", "tp": "Target breakout.", "stats": "StockCharts: bear trap adalah sinyal jual yang gagal dan berbalik menjadi sinyal beli.", "trap": "Tetap bertahan pada posisi jual setelah sinyal beli muncul.", "src": "StockCharts ChartSchool \u2013 P&F Bull & Bear Traps", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-bull-and-bear-traps", "kw": "pf bear trap" }, { "id": "pf-high-pole", "name": "High Pole Warning (Peringatan Tiang Tinggi)", "bias": "bearish", "type": "P&F Reversal", "group": "Point & Figure (P&F)", "d": { "t": [{ "x": 100, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 52, "s": "X", "c": "bull", "z": 9 }, { "x": 100, "y": 40, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 52, "s": "O", "c": "bear", "z": 9 }, { "x": 150, "y": 20, "s": "Naik \u22653 kotak di atas high", "c": "bull", "a": "start", "z": 8.5 }, { "x": 170, "y": 100, "s": "Kembalikan \u226550%", "c": "bear", "a": "start", "z": 8.5 }] }, "def": "Peringatan high pole diberikan ketika chart naik di atas high sebelumnya setidaknya 3 kotak, lalu berbalik mengembalikan setidaknya 50% dari kenaikan itu. Pembalikan ini menyiratkan bahwa permintaan yang mendorong harga naik telah melemah.", "rules": ["Kolom X naik setidaknya 3 kotak di atas high sebelumnya.", "Kolom O berikutnya berbalik.", "Harga mengembalikan setidaknya 50% dari kenaikan kolom X."], "entry": "Waspada atau kurangi posisi beli; jual jika ada sinyal jual lanjutan.", "sl": "Di atas high kolom X.", "tp": "Level support berikutnya.", "stats": "StockCharts: pembalikan menyiratkan permintaan yang mendorong harga naik telah memberi jalan.", "trap": "Mengabaikan peringatan high pole saat posisi beli.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "high pole" }, { "id": "pf-low-pole", "name": "Low Pole Reversal (Pembalikan Tiang Rendah)", "bias": "bullish", "type": "P&F Reversal", "group": "Point & Figure (P&F)", "d": { "t": [{ "x": 100, "y": 148, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 52, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 150, "y": 134, "s": "Turun \u22653 kotak di bawah low", "c": "bear", "a": "start", "z": 8.5 }, { "x": 170, "y": 50, "s": "Naik \u226550%", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Pembalikan low pole terlihat ketika chart turun di bawah low sebelumnya setidaknya 3 kotak, lalu berbalik naik setidaknya 50% dari penurunan itu. Penawaran yang mendorong harga turun telah diserap dan permintaan mulai menang.", "rules": ["Kolom O turun setidaknya 3 kotak di bawah low sebelumnya.", "Kolom X berikutnya berbalik.", "Harga naik setidaknya 50% dari penurunan kolom O."], "entry": "Cari sinyal beli lanjutan setelah low pole.", "sl": "Di bawah low kolom O.", "tp": "Level resistance berikutnya.", "stats": "StockCharts: pembalikan menyiratkan penawaran yang membuat harga turun telah diserap.", "trap": "Membeli sebelum pemulihan 50%.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "low pole" }, { "id": "pf-triangle", "name": "P&F Triangle Breakout (Breakout Segitiga P&F)", "bias": "bilateral", "type": "P&F Breakout", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [50, 30, 200, 66], "c": "bear" }, { "a": [50, 120, 190, 84], "c": "bull" }], "t": [{ "x": 60, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 60, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 86, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 86, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 112, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 112, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 112, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 112, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 138, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 138, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 164, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 164, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 230, "y": 40, "s": "Breakout", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Segitiga P&F terbentuk ketika penawaran dan permintaan sama-sama mengering; harga tidak naik maupun turun, ditunjukkan oleh dasar yang menaik dan puncak yang menurun. Bullish triangle breakout selesai dengan double top breakout.", "rules": ["Dasar menaik dan puncak menurun.", "Rentang kolom makin menyempit.", "Bullish: selesai dengan double top breakout.", "Bearish: kebuntuan diselesaikan dengan double bottom breakdown."], "entry": "Masuk searah breakout segitiga.", "sl": "Di sisi berlawanan segitiga.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts: segitiga menunjukkan keseimbangan antara pembelian dan penjualan.", "trap": "Masuk sebelum breakout.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "pf triangle" }, { "id": "pf-ascending-triple-top", "name": "Ascending Triple Top Breakout (Breakout Puncak Tiga Menaik)", "bias": "bullish", "type": "P&F Breakout", "group": "Point & Figure (P&F)", "d": { "t": [{ "x": 40, "y": 148, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 66, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 66, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 92, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 118, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 118, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 144, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 170, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 170, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 196, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 52, "s": "X", "c": "bull", "z": 9 }, { "x": 150, "y": 134, "s": "Puncak makin tinggi", "c": "bull", "z": 8.5 }] }, "def": "Ascending triple top breakout adalah rangkaian tiga puncak yang masing-masing lebih tinggi dari puncak sebelumnya. Pola ini terbentuk oleh dua double top breakout berturut-turut, menunjukkan permintaan terus mengalahkan penawaran.", "rules": ["Tiga puncak, masing-masing lebih tinggi.", "Dua double top breakout berturut-turut.", "Menunjukkan tren naik yang sehat."], "entry": "Beli pada double top breakout berikutnya.", "sl": "Di bawah low koreksi terakhir.", "tp": "Kelanjutan tren.", "stats": "StockCharts: permintaan terus mengalahkan penawaran secara berkelanjutan.", "trap": "Menganggap puncak yang makin tinggi sebagai tanda kelelahan tanpa bukti lain.", "src": "StockCharts ChartSchool \u2013 P&F Bullish Breakouts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-bullish-breakouts", "kw": "ascending triple top" }, { "id": "pf-spread-triple-top", "name": "Spread Triple Top Breakout (Breakout Puncak Tiga Tersebar)", "bias": "bullish", "type": "P&F Breakout", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [24, 76, 250, 76], "c": "bull" }], "t": [{ "x": 40, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 40, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 66, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 66, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 66, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 92, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 92, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 118, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 118, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 118, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 144, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 144, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 170, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 170, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 196, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 196, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 140, "y": 68, "s": "Puncak sama tersebar", "c": "sub", "z": 8 }] }, "def": "Spread triple top breakout mirip triple top breakout; bedanya, dua koreksi tidak harus tepat mendahului kolom saat ini. Peringatan ini menyiratkan level harga tersebut adalah area resistance yang signifikan.", "rules": ["Beberapa kolom X mencapai high yang sama, tidak harus berurutan.", "Kolom X terakhir menembus high tersebut.", "Resistance signifikan."], "entry": "Beli saat breakout di atas level puncak.", "sl": "Di bawah low koreksi terakhir.", "tp": "Target vertikal atau horizontal P&F.", "stats": "StockCharts: dua retracement tidak harus langsung mendahului kolom saat ini.", "trap": "Hanya memperhatikan kolom yang berdekatan.", "src": "StockCharts ChartSchool \u2013 P&F Bullish Breakouts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/classic-patterns/p-and-f-bullish-breakouts", "kw": "spread triple top" }, { "id": "pf-signal-reversed", "name": "Bullish / Bearish Signal Reversed (Sinyal Bullish / Bearish Terbalik)", "bias": "bilateral", "type": "P&F Reversal", "group": "Point & Figure (P&F)", "d": { "l": [{ "a": [50, 70, 230, 70], "c": "bull" }], "t": [{ "x": 70, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 70, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 70, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 70, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 70, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 96, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 96, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 96, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 122, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 122, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 122, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 122, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 148, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 148, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 148, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 148, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 148, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 148, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 130, "y": 124, "s": "Sinyal jual", "c": "bear", "z": 8.5 }, { "x": 190, "y": 30, "s": "Sinyal beli", "c": "bull", "z": 8.5 }] }, "def": "Bullish signal reversed terjadi ketika sinyal jual diikuti oleh sinyal beli yang lebih tinggi, menandakan pembalikan naik. Bearish signal reversed adalah kebalikannya.", "rules": ["Sinyal sebelumnya berlawanan dengan sinyal baru.", "Sinyal baru menembus level penting.", "Menunjukkan perubahan kendali."], "entry": "Masuk searah sinyal baru.", "sl": "Di luar ekstrem sinyal sebelumnya.", "tp": "Target P&F.", "stats": "StockCharts mencantumkan bullish signal reversed dan bearish signal reversed dalam daftar peringatan pola P&F.", "trap": "Mengabaikan perubahan sinyal.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "bullish signal reversed bearish signal reversed" }, { "id": "pf-long-tail-down", "name": "Long Tail Down Reversal (Pembalikan Ekor Panjang Turun)", "bias": "bullish", "type": "P&F Reversal", "group": "Point & Figure (P&F)", "d": { "t": [{ "x": 100, "y": 148, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 136, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 124, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 112, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 100, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 88, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 76, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 64, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 52, "s": "O", "c": "bear", "z": 9 }, { "x": 100, "y": 40, "s": "O", "c": "bear", "z": 9 }, { "x": 128, "y": 136, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 124, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 112, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 100, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 88, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 76, "s": "X", "c": "bull", "z": 9 }, { "x": 128, "y": 64, "s": "X", "c": "bull", "z": 9 }, { "x": 160, "y": 134, "s": "Kolom O panjang", "c": "bear", "a": "start", "z": 8.5 }, { "x": 170, "y": 50, "s": "Dibalik kolom X", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Long tail down adalah kolom O yang sangat panjang, diikuti pembalikan kolom X yang signifikan, menandakan penurunan tajam yang berlebihan dan potensi pembalikan naik.", "rules": ["Kolom O panjang (penurunan besar).", "Kolom X berikutnya berbalik naik.", "Menunjukkan potensi dasar."], "entry": "Beli setelah pembalikan terkonfirmasi.", "sl": "Di bawah low kolom O.", "tp": "Level resistance berikutnya.", "stats": "StockCharts mencantumkan long tail down reversal dalam daftar peringatan pola P&F.", "trap": "Membeli saat kolom O masih berlanjut.", "src": "StockCharts ChartSchool \u2013 P&F Pattern Alerts", "url": "https://chartschool.stockcharts.com/table-of-contents/chart-analysis/point-and-figure-charts/p-and-f-scans-and-alerts/p-and-f-pattern-alerts", "kw": "long tail down" }];
const META = { "num": "9A", "title": "Kategori 9A: Fibonacci, Ichimoku, Gann & Point and Figure", "summary": "Setup dan alat Fibonacci (retracement, golden pocket, ekstensi, klaster, zona waktu, kipas), sinyal Ichimoku, sudut dan Square of 9 Gann, serta pola klasik Point & Figure.", "intro": "Setup dan alat Fibonacci (retracement, golden pocket, ekstensi, klaster, zona waktu, kipas), sinyal Ichimoku, sudut dan Square of 9 Gann, serta pola klasik Point & Figure.", "bulk": 0 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./2a155610-375d-4195-8338-5fee1dbc825a.html", "label": "Market Profile & Brooks" }, "next": { "href": "./2f142284-0e59-406a-aa86-68005f9043e2.html", "label": "Indikator Teknikal" } };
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
