globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "mp-normal-day", "name": "Normal Day (Hari Normal)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "l": [{ "a": [60, 30, 230, 30], "c": "blue" }, { "a": [60, 122, 230, 122], "c": "blue" }], "t": [{ "x": 86, "y": 20.5, "s": "A", "c": "ink", "z": 8 }, { "x": 86, "y": 31.6, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 31.6, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 42.7, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 42.7, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 42.7, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 42.7, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 53.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 53.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 53.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 53.8, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 53.8, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 53.8, "s": "F", "c": "ink", "z": 8 }, { "x": 86, "y": 64.9, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 64.9, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 64.9, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 64.9, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 64.9, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 64.9, "s": "F", "c": "ink", "z": 8 }, { "x": 158, "y": 64.9, "s": "G", "c": "ink", "z": 8 }, { "x": 170, "y": 64.9, "s": "H", "c": "ink", "z": 8 }, { "x": 86, "y": 76, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 76, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 76, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 76, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 76, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 76, "s": "F", "c": "ink", "z": 8 }, { "x": 158, "y": 76, "s": "G", "c": "ink", "z": 8 }, { "x": 170, "y": 76, "s": "H", "c": "ink", "z": 8 }, { "x": 182, "y": 76, "s": "I", "c": "ink", "z": 8 }, { "x": 86, "y": 87.1, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 87.1, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 87.1, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 87.1, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 87.1, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 87.1, "s": "F", "c": "ink", "z": 8 }, { "x": 158, "y": 87.1, "s": "G", "c": "ink", "z": 8 }, { "x": 170, "y": 87.1, "s": "H", "c": "ink", "z": 8 }, { "x": 86, "y": 98.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 98.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 98.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 98.2, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 98.2, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 98.2, "s": "F", "c": "ink", "z": 8 }, { "x": 86, "y": 109.3, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 109.3, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 109.3, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 109.3, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 120.4, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 120.4, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 131.5, "s": "A", "c": "ink", "z": 8 }, { "x": 236, "y": 34, "s": "IB high", "c": "blue", "a": "start", "z": 8 }, { "x": 236, "y": 126, "s": "IB low", "c": "blue", "a": "start", "z": 8 }, { "x": 140, "y": 80, "s": "", "c": "ink" }] }, "def": "Normal day memiliki initial balance lebar yang menahan sebagian besar atau seluruh range sesi, dan harga berotasi dua arah di dalamnya. Profil berbentuk lonceng dengan point of control sebagai pusat nilai sesi.", "rules": ["Initial balance lebar (range jam pertama, periode A dan B).", "Tidak ada atau minim range extension di luar IB.", "Harga berotasi dua arah di dalam IB.", "Close di dalam IB."], "entry": "Trading rotasi antara tepi atas dan bawah IB.", "sl": "Di luar tepi IB.", "tp": "Sisi berlawanan IB atau POC.", "stats": "The Two Traders: IB sempit menyisakan lebih banyak ruang bagi satu sisi untuk mengambil alih dibanding IB lebar.", "trap": "Mengejar breakout di hari normal yang cenderung kembali ke dalam range.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "normal day market profile" }, { "id": "mp-normal-variation", "name": "Normal Variation Day (Hari Variasi Normal)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "l": [{ "a": [60, 76, 230, 76], "c": "blue" }, { "a": [60, 128, 230, 128], "c": "blue" }], "t": [{ "x": 86, "y": 20.2, "s": "A", "c": "ink", "z": 8 }, { "x": 86, "y": 30.8, "s": "A", "c": "ink", "z": 8 }, { "x": 86, "y": 41.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 41.2, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 51.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 51.8, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 62.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 62.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 62.2, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 72.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 72.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 72.8, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 83.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 83.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 83.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 83.2, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 93.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 93.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 93.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 93.8, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 93.8, "s": "E", "c": "ink", "z": 8 }, { "x": 86, "y": 104.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 104.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 104.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 104.2, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 104.2, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 104.2, "s": "F", "c": "ink", "z": 8 }, { "x": 86, "y": 114.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 114.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 114.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 114.8, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 114.8, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 114.8, "s": "F", "c": "ink", "z": 8 }, { "x": 86, "y": 125.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 125.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 125.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 125.2, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 125.2, "s": "E", "c": "ink", "z": 8 }, { "x": 86, "y": 135.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 135.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 135.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 135.8, "s": "D", "c": "ink", "z": 8 }, { "x": 236, "y": 80, "s": "IB high", "c": "blue", "a": "start", "z": 8 }, { "x": 236, "y": 130, "s": "IB low", "c": "blue", "a": "start", "z": 8 }, { "x": 150, "y": 20, "s": "Range extension", "c": "bull", "z": 8.5 }], "a": [{ "a": [200, 70, 200, 30], "c": "bull" }] }, "def": "Normal variation day memiliki IB lebih sempit, lalu salah satu sisi memperluas range di kemudian hari, sering kira-kira selebar IB lagi. Value area biasanya bergeser ke arah extension.", "rules": ["IB lebih sempit dari normal day.", "Range extension pada satu sisi IB.", "Extension sering sekitar satu kali lebar IB, meski sumber berbeda soal jumlah pastinya.", "Value area biasanya bergeser ke arah extension."], "entry": "Hormati arah baru setelah extension terkonfirmasi.", "sl": "Kembali ke dalam IB.", "tp": "Kelanjutan extension.", "stats": "The Two Traders: extension satu sisi mengarah pada normal variation atau trend day.", "trap": "Melawan arah extension.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "normal variation day" }, { "id": "mp-trend-day", "name": "Trend Day (Hari Tren)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "t": [{ "x": 116, "y": 20.2, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 20.2, "s": "B", "c": "ink", "z": 8 }, { "x": 140, "y": 20.2, "s": "C", "c": "ink", "z": 8 }, { "x": 116, "y": 30.8, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 30.8, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 41.2, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 41.2, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 51.8, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 51.8, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 62.2, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 62.2, "s": "B", "c": "ink", "z": 8 }, { "x": 140, "y": 62.2, "s": "C", "c": "ink", "z": 8 }, { "x": 116, "y": 72.8, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 72.8, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 83.2, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 83.2, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 93.8, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 93.8, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 104.2, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 104.2, "s": "B", "c": "ink", "z": 8 }, { "x": 140, "y": 104.2, "s": "C", "c": "ink", "z": 8 }, { "x": 116, "y": 114.8, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 114.8, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 125.2, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 125.2, "s": "B", "c": "ink", "z": 8 }, { "x": 116, "y": 135.8, "s": "A", "c": "ink", "z": 8 }, { "x": 128, "y": 135.8, "s": "B", "c": "ink", "z": 8 }, { "x": 140, "y": 135.8, "s": "C", "c": "ink", "z": 8 }, { "x": 60, "y": 20, "s": "Open dekat low", "c": "bull", "a": "start", "z": 8.5 }, { "x": 60, "y": 136, "s": "", "c": "ink" }], "a": [{ "a": [70, 124, 70, 24], "c": "bull" }] }, "def": "Trend day: harga dibuka dekat satu ekstrem dan terus bergerak satu arah, dengan sedikit perdagangan kembali ke harga sebelumnya. Profil panjang dan tipis, dan close berada dekat high atau low.", "rules": ["Open dekat salah satu ekstrem.", "Pergerakan satu arah yang terus-menerus.", "Sedikit perdagangan kembali ke harga sebelumnya.", "Profil panjang dan tipis; close dekat ekstrem."], "entry": "Trading pullback searah tren; jangan melawan.", "sl": "Di bawah pullback terakhir.", "tp": "Kelanjutan tren hingga close.", "stats": "The Two Traders: melawan trend day adalah kesalahan paling mahal dalam trading profil.", "trap": "Fade ekstrem trend day.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "trend day" }, { "id": "mp-double-distribution", "name": "Double Distribution Trend Day (Hari Tren Distribusi Ganda)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "z": [{ "r": [84, 66, 20, 20], "c": "gold" }], "t": [{ "x": 96, "y": 20.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 20.2, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 30.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 30.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 30.8, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 41.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 41.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 41.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 41.2, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 51.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 51.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 51.8, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 51.8, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 62.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 62.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 62.2, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 72.8, "s": "A", "c": "ink", "z": 8 }, { "x": 96, "y": 83.2, "s": "A", "c": "ink", "z": 8 }, { "x": 96, "y": 93.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 93.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 93.8, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 104.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 104.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 104.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 104.2, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 104.2, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 114.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 114.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 114.8, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 114.8, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 114.8, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 125.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 125.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 125.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 125.2, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 135.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 135.8, "s": "B", "c": "ink", "z": 8 }, { "x": 200, "y": 76, "s": "Single prints", "c": "gold", "a": "start", "z": 8.5 }] }, "def": "Double distribution trend day dimulai dengan IB kecil dan periode balance, lalu gerakan tajam ke area baru tempat balance kedua terbentuk. Kedua distribusi biasanya dipisahkan single prints, harga tipis yang dilewati pasar dengan cepat.", "rules": ["IB kecil.", "Periode balance awal.", "Gerakan tajam ke area baru.", "Balance kedua terbentuk; dipisahkan single prints."], "entry": "Trading searah perpindahan ke distribusi baru setelah balance kedua terbentuk.", "sl": "Kembali melewati single prints.", "tp": "Ekstrem distribusi baru.", "stats": "The Two Traders: dua distribusi biasanya dipisahkan single prints.", "trap": "Menganggap pullback ke single prints sebagai pembalikan penuh.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "double distribution" }, { "id": "mp-neutral-day", "name": "Neutral Day (Hari Netral)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "l": [{ "a": [60, 44, 240, 44], "c": "blue" }, { "a": [60, 108, 240, 108], "c": "blue" }], "t": [{ "x": 86, "y": 20.2, "s": "A", "c": "ink", "z": 8 }, { "x": 86, "y": 30.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 30.8, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 41.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 41.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 41.2, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 51.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 51.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 51.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 51.8, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 62.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 62.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 62.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 62.2, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 62.2, "s": "E", "c": "ink", "z": 8 }, { "x": 86, "y": 72.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 72.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 72.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 72.8, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 72.8, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 72.8, "s": "F", "c": "ink", "z": 8 }, { "x": 86, "y": 83.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 83.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 83.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 83.2, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 83.2, "s": "E", "c": "ink", "z": 8 }, { "x": 146, "y": 83.2, "s": "F", "c": "ink", "z": 8 }, { "x": 86, "y": 93.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 93.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 93.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 93.8, "s": "D", "c": "ink", "z": 8 }, { "x": 134, "y": 93.8, "s": "E", "c": "ink", "z": 8 }, { "x": 86, "y": 104.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 104.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 104.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 104.2, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 114.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 114.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 114.8, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 125.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 125.2, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 135.8, "s": "A", "c": "ink", "z": 8 }, { "x": 244, "y": 48, "s": "IB high", "c": "blue", "a": "start", "z": 8 }, { "x": 244, "y": 112, "s": "IB low", "c": "blue", "a": "start", "z": 8 }, { "x": 140, "y": 140, "s": "Extension dua sisi", "c": "gold", "z": 8.5 }] }, "def": "Neutral day: harga memperluas range melewati IB high dan IB low, sehingga kedua sisi aktif dan tidak ada yang menang mutlak. Jika sesi ditutup dekat tengah, disebut neutral centre day.", "rules": ["Range extension di atas IB high dan di bawah IB low.", "Kedua sisi aktif.", "Close dekat tengah untuk neutral centre day.", "Menunjukkan pertarungan dua arah."], "entry": "Trading rotasi dari ekstrem kembali ke tengah.", "sl": "Di luar ekstrem hari.", "tp": "Tengah range.", "stats": "The Two Traders: extension dua sisi mengarah pada neutral day.", "trap": "Menganggap breakout satu sisi sebagai awal tren.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "neutral day" }, { "id": "mp-neutral-extreme", "name": "Neutral Extreme Day (Hari Netral Ekstrem)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "l": [{ "a": [60, 50, 240, 50], "c": "blue" }, { "a": [60, 104, 240, 104], "c": "blue" }], "t": [{ "x": 86, "y": 20.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 20.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 20.2, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 30.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 30.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 30.8, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 30.8, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 41.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 41.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 41.2, "s": "C", "c": "ink", "z": 8 }, { "x": 122, "y": 41.2, "s": "D", "c": "ink", "z": 8 }, { "x": 86, "y": 51.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 51.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 51.8, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 62.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 62.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 62.2, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 72.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 72.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 72.8, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 83.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 83.2, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 83.2, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 93.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 93.8, "s": "B", "c": "ink", "z": 8 }, { "x": 110, "y": 93.8, "s": "C", "c": "ink", "z": 8 }, { "x": 86, "y": 104.2, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 104.2, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 114.8, "s": "A", "c": "ink", "z": 8 }, { "x": 98, "y": 114.8, "s": "B", "c": "ink", "z": 8 }, { "x": 86, "y": 125.2, "s": "A", "c": "ink", "z": 8 }, { "x": 86, "y": 135.8, "s": "A", "c": "ink", "z": 8 }, { "x": 244, "y": 54, "s": "IB high", "c": "blue", "a": "start", "z": 8 }, { "x": 244, "y": 108, "s": "IB low", "c": "blue", "a": "start", "z": 8 }, { "x": 150, "y": 16, "s": "Close dekat ekstrem", "c": "bull", "z": 8.5 }] }, "def": "Neutral extreme day adalah neutral day yang ditutup dekat salah satu ekstrem, menunjukkan satu sisi menang di akhir sesi.", "rules": ["Range extension di kedua sisi IB.", "Close dekat salah satu ekstrem.", "Satu sisi menang terlambat.", "Dapat memberi petunjuk arah sesi berikutnya."], "entry": "Perhatikan arah close untuk bias sesi berikutnya.", "sl": "Kembali ke tengah range.", "tp": "Ekstrem close.", "stats": "The Two Traders: neutral extreme day menunjukkan satu sisi menang di akhir sesi.", "trap": "Mengabaikan posisi close saat menilai neutral day.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "neutral extreme" }, { "id": "mp-nontrend-day", "name": "Non-Trend Day (Hari Tanpa Tren)", "bias": "bilateral", "type": "Day Type", "group": "Market Profile: Jenis Hari (Day Types)", "d": { "t": [{ "x": 96, "y": 34, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 34, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 48, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 48, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 48, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 48, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 62, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 62, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 62, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 62, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 62, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 62, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 76, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 76, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 76, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 76, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 76, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 76, "s": "F", "c": "ink", "z": 8 }, { "x": 168, "y": 76, "s": "G", "c": "ink", "z": 8 }, { "x": 96, "y": 90, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 90, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 90, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 90, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 90, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 90, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 104, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 104, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 104, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 104, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 118, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 118, "s": "B", "c": "ink", "z": 8 }, { "x": 140, "y": 140, "s": "Range sempit, partisipasi rendah", "c": "sub", "z": 8.5 }] }, "def": "Non-trend day memiliki range sempit, tanpa extension berarti, dan partisipasi rendah, sering sebelum rilis besar atau pada hari libur yang sepi. Level-levelnya kurang berarti.", "rules": ["Range sempit.", "Tidak ada extension berarti.", "Partisipasi rendah.", "Sering sebelum rilis besar atau hari libur."], "entry": "Hindari trading agresif; tunggu ekspansi.", "sl": "Di luar range sempit.", "tp": "Tepi range.", "stats": "The Two Traders: level non-trend day kurang berbobot.", "trap": "Memberi bobot besar pada level hari tanpa tren.", "src": "The Two Traders \u2013 Market Profile Day Types Explained", "url": "https://thetwotraders.com/market-profile-day-types/", "kw": "non-trend day" }, { "id": "mp-open-drive", "name": "Open Drive (Pembukaan Mendorong)", "bias": "bilateral", "type": "Open Type", "group": "Market Profile: Jenis Pembukaan (Open Types)", "d": { "p": [[20, 110], [50, 92], [80, 76], [110, 60], [140, 48], [180, 36], [220, 26], [266, 18]], "l": [{ "a": [14, 110, 270, 110], "c": "gold" }], "t": [{ "x": 40, "y": 124, "s": "Open", "c": "gold", "z": 8.5 }, { "x": 170, "y": 70, "s": "Menjauh tegas dari open", "c": "bull", "z": 8.5 }], "a": [{ "a": [200, 44, 240, 24], "c": "bull" }] }, "def": "Open drive: harga bergerak tegas menjauh dari harga pembukaan dengan retrace awal yang terbatas. Amati apakah inisiatif itu berlanjut atau kembali ke harga pembukaan.", "rules": ["Harga bergerak tegas dari open.", "Retrace awal terbatas.", "Harga tidak kembali ke open di awal sesi.", "Menunjukkan keyakinan satu sisi."], "entry": "Ikut arah drive pada pullback kecil yang tidak kembali ke open.", "sl": "Kembali melewati harga open.", "tp": "Kelanjutan arah drive.", "stats": "Riset AMT Balance atas 4.662 sesi ES (2008\u20132026): Open Drive 17% sesi, tingkat kelanjutan tertinggi 62,5%, rata-rata range sesi 22,4 poin.", "trap": "Melawan open drive yang kuat.", "src": "AMT Balance \u2013 Market Profile Opening Types: Examples & ES Research", "url": "https://amtbalance.com/opening-types", "kw": "open drive" }, { "id": "mp-open-test-drive", "name": "Open Test Drive (Pembukaan Uji lalu Mendorong)", "bias": "bilateral", "type": "Open Type", "group": "Market Profile: Jenis Pembukaan (Open Types)", "d": { "p": [[20, 70], [50, 92], [80, 104], [110, 84], [140, 62], [180, 44], [220, 30], [266, 20]], "l": [{ "a": [14, 70, 270, 70], "c": "gold" }], "t": [{ "x": 30, "y": 60, "s": "Open", "c": "gold", "z": 8.5 }, { "x": 84, "y": 120, "s": "Uji ke bawah gagal", "c": "bear", "z": 8.5 }, { "x": 190, "y": 66, "s": "Drive naik", "c": "bull", "z": 8.5 }], "a": [{ "a": [200, 40, 240, 22], "c": "bull" }] }, "def": "Open test drive: uji awal ke satu arah ditolak, diikuti drive ke arah sebaliknya. Misalnya probe ke bawah gagal bertahan, lalu gerakan naik berkembang.", "rules": ["Harga menguji satu arah dari open.", "Uji gagal bertahan.", "Drive ke arah berlawanan setelah uji.", "Urutan: uji dulu, lalu drive."], "entry": "Masuk searah drive setelah uji gagal.", "sl": "Di luar ekstrem uji.", "tp": "Kelanjutan arah drive.", "stats": "Riset AMT Balance (4.662 sesi ES): Open Test Drive 22% sesi, tingkat kelanjutan 55,8%, rata-rata range 18,7 poin.", "trap": "Menganggap uji awal sebagai arah sebenarnya.", "src": "AMT Balance \u2013 Market Profile Opening Types: Examples & ES Research", "url": "https://amtbalance.com/opening-types", "kw": "open test drive" }, { "id": "mp-open-rejection-reverse", "name": "Open Rejection Reverse (Pembukaan Ditolak lalu Berbalik)", "bias": "bilateral", "type": "Open Type", "group": "Market Profile: Jenis Pembukaan (Open Types)", "d": { "p": [[20, 80], [50, 56], [80, 40], [110, 58], [140, 82], [180, 100], [220, 116], [266, 128]], "l": [{ "a": [14, 80, 270, 80], "c": "gold" }], "t": [{ "x": 30, "y": 94, "s": "Open", "c": "gold", "z": 8.5 }, { "x": 84, "y": 28, "s": "Upaya naik ditolak", "c": "bull", "z": 8.5 }, { "x": 200, "y": 94, "s": "Berbalik turun", "c": "bear", "z": 8.5 }], "a": [{ "a": [200, 104, 240, 124], "c": "bear" }] }, "def": "Open rejection reverse: upaya awal ke satu arah gagal dan harga berbalik kembali melewati area pembukaan. Misalnya upaya naik ditolak lalu penjual membawa harga lebih rendah.", "rules": ["Upaya awal ke satu arah dari open.", "Upaya itu gagal.", "Harga berbalik melewati area open.", "Fokus pada kegagalan upaya awal dan respons setelahnya."], "entry": "Masuk searah pembalikan setelah harga melewati open.", "sl": "Di luar ekstrem upaya awal.", "tp": "Level berikutnya searah pembalikan.", "stats": "Riset AMT Balance (4.662 sesi ES): Open Rejection Reverse 12% sesi, tingkat kelanjutan 51,2%, rata-rata range 19,1 poin.", "trap": "Membedakan OTD dan ORR hanya dari apakah candle melewati open, bukan dari urutannya.", "src": "AMT Balance \u2013 Market Profile Opening Types: Examples & ES Research", "url": "https://amtbalance.com/opening-types", "kw": "open rejection reverse" }, { "id": "mp-open-auction", "name": "Open Auction (Pembukaan Lelang)", "bias": "bilateral", "type": "Open Type", "group": "Market Profile: Jenis Pembukaan (Open Types)", "d": { "p": [[20, 76], [44, 60], [68, 86], [92, 64], [116, 90], [140, 62], [164, 84], [188, 66], [212, 88], [236, 64], [266, 78]], "l": [{ "a": [14, 76, 270, 76], "c": "gold" }], "t": [{ "x": 30, "y": 70, "s": "Open", "c": "gold", "a": "start", "z": 8.5 }, { "x": 150, "y": 112, "s": "Bolak-balik di sekitar open", "c": "sub", "z": 8.5 }] }, "def": "Open auction: harga bergerak bolak-balik di sekitar open tanpa drive awal yang bertahan. Rotasi awal ini tidak menjamin sesi akan berada dalam range.", "rules": ["Harga berputar di sekitar open.", "Tidak ada drive awal yang bertahan.", "Menunjukkan pasar yang seimbang di awal.", "Jenis pembukaan paling umum."], "entry": "Trading rotasi di dalam range awal sampai ada breakout yang jelas.", "sl": "Di luar range awal.", "tp": "Sisi berlawanan range.", "stats": "Riset AMT Balance (4.662 sesi ES): Open Auction 49% sesi, tingkat kelanjutan 50,1%, rata-rata range 14,3 poin; jenis berkeyakinan tinggi OD dan ORR bersama hanya 29% sesi.", "trap": "Memaksakan arah pada pembukaan yang masih berotasi.", "src": "AMT Balance \u2013 Market Profile Opening Types: Examples & ES Research", "url": "https://amtbalance.com/opening-types", "kw": "open auction" }, { "id": "mp-poor-high", "name": "Poor High (Puncak Buruk / Rata)", "bias": "bearish", "type": "Struktur Profil", "group": "Market Profile: Struktur & Level", "d": { "z": [{ "r": [84, 10, 42, 13], "c": "bear" }], "t": [{ "x": 96, "y": 21, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 21, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 21, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 33, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 33, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 33, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 45, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 45, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 45, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 45, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 57, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 57, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 57, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 57, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 57, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 69, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 69, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 69, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 69, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 69, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 69, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 81, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 81, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 81, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 81, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 81, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 81, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 93, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 93, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 93, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 93, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 93, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 105, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 105, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 105, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 105, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 117, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 117, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 117, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 129, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 129, "s": "B", "c": "ink", "z": 8 }, { "x": 170, "y": 20, "s": "Puncak rata: 3 TPO", "c": "bear", "a": "start", "z": 8.5 }] }, "def": "Poor high adalah puncak profil yang rata: dua atau lebih TPO berdampingan di puncak tanpa excess. Puncak rata bukan resistance kuat, melainkan rak order stop yang terlihat jelas, sehingga sering menjadi magnet.", "rules": ["Dua atau lebih TPO di harga puncak.", "Tidak ada ekor jual (selling tail) di atas.", "Stop short seller dan order pembeli breakout menumpuk tepat di atasnya.", "Jika dikunjungi lagi di sesi berikutnya, peluang ditembus lebih besar (repair)."], "entry": "Jangan short tepat di bawah poor high; tunggu sapuan atau breakout terkonfirmasi.", "sl": "Di atas poor high setelah sapuan.", "tp": "Poor high sebagai target bila harga mendekat dari bawah.", "stats": "NOROVIEW: puncak rata adalah rak order stop yang terlihat jelas; likuiditas adalah yang diburu pasar.", "trap": "Menganggap triple top rata sebagai resistance kuat.", "src": "NOROVIEW \u2013 Absorption, Exhaustion, Icebergs, Imbalance and Traps", "url": "https://noroview.com/blog/absorption-exhaustion-icebergs-imbalance/", "kw": "poor high puncak rata" }, { "id": "mp-poor-low", "name": "Poor Low (Dasar Buruk / Rata)", "bias": "bullish", "type": "Struktur Profil", "group": "Market Profile: Struktur & Level", "d": { "z": [{ "r": [84, 120, 42, 13], "c": "bull" }], "t": [{ "x": 96, "y": 21, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 21, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 33, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 33, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 33, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 45, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 45, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 45, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 45, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 57, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 57, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 57, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 57, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 57, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 69, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 69, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 69, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 69, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 69, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 69, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 81, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 81, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 81, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 81, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 81, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 81, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 93, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 93, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 93, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 93, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 93, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 105, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 105, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 105, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 105, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 117, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 117, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 117, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 129, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 129, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 129, "s": "C", "c": "ink", "z": 8 }, { "x": 170, "y": 132, "s": "Dasar rata: 3 TPO", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Poor low adalah dasar profil yang rata tanpa excess. Shadow Trader menyebut dua indikasi: harga seharusnya memantul dari poor low karena banyak short terjebak di lokasi buruk, tetapi jika poor low dikunjungi lagi pada sesi berikutnya, peluang besar level itu jebol dan harga turun lebih jauh (repair).", "rules": ["Dua atau lebih TPO di harga dasar.", "Tidak ada ekor beli (buying tail).", "Pantulan awal mungkin terjadi karena short terjebak.", "Kunjungan ulang di sesi berikutnya cenderung menembus untuk memperbaiki struktur."], "entry": "Beli pantulan awal dengan target cepat, atau tunggu repair jika level diuji ulang.", "sl": "Di bawah poor low.", "tp": "Kembali ke POC sesi.", "stats": "Shadow Trader: repair hanya terjadi pada sesi RTH; aktivitas overnight yang menembus struktur RTH yang buruk tidak memperbaiki struktur itu.", "trap": "Menganggap pantulan dari poor low sebagai dasar yang permanen.", "src": "Shadow Trader \u2013 Poor Low (Glossary)", "url": "https://www.shadowtrader.net/glossary/poor-low/", "kw": "poor low dasar rata repair" }, { "id": "mp-buying-tail", "name": "Buying Tail / Excess Low (Ekor Beli)", "bias": "bullish", "type": "Struktur Profil", "group": "Market Profile: Struktur & Level", "d": { "t": [{ "x": 96, "y": 21, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 21, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 33, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 33, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 33, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 45, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 45, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 45, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 45, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 45, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 57, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 57, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 57, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 57, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 57, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 57, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 69, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 69, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 69, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 69, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 69, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 69, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 81, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 81, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 81, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 81, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 81, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 93, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 93, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 93, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 93, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 105, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 105, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 117, "s": "A", "c": "bull", "z": 8 }, { "x": 96, "y": 129, "s": "A", "c": "bull", "z": 8 }, { "x": 160, "y": 124, "s": "Ekor beli \u22652 single print", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Buying tail muncul di dasar profil dan disebut ekor karena memiliki minimal dua single print. Ekor beli menandakan akhir lelang turun; tidak adanya ekor beli menandakan lelang turun yang belum selesai.", "rules": ["Berada di dasar profil.", "Minimal dua single print berturut-turut.", "Menunjukkan penolakan harga rendah oleh pembeli.", "Excess biasanya menandai akhir satu lelang dan awal lelang lain."], "entry": "Beli saat harga kembali menguji area di atas ekor dan bertahan.", "sl": "Di bawah ujung ekor.", "tp": "POC atau VAH.", "stats": "QuantVue: tidak adanya excess sering menjadi tanda bahwa lelang ke arah itu belum selesai, dan zona tersebut berpeluang besar dikunjungi kembali.", "trap": "Menganggap satu single print sebagai ekor.", "src": "QuantVue \u2013 Understanding Market Profile Excess", "url": "https://www.quantvue.io/post/understanding-market-profile-excess", "kw": "buying tail ekor beli excess" }, { "id": "mp-selling-tail", "name": "Selling Tail / Excess High (Ekor Jual)", "bias": "bearish", "type": "Struktur Profil", "group": "Market Profile: Struktur & Level", "d": { "t": [{ "x": 96, "y": 21, "s": "A", "c": "bear", "z": 8 }, { "x": 96, "y": 33, "s": "A", "c": "bear", "z": 8 }, { "x": 96, "y": 45, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 45, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 57, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 57, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 57, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 57, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 69, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 69, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 69, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 69, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 69, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 81, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 81, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 81, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 81, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 81, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 81, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 93, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 93, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 93, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 93, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 93, "s": "E", "c": "ink", "z": 8 }, { "x": 156, "y": 93, "s": "F", "c": "ink", "z": 8 }, { "x": 96, "y": 105, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 105, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 105, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 105, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 105, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 117, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 117, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 117, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 129, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 129, "s": "B", "c": "ink", "z": 8 }, { "x": 160, "y": 22, "s": "Ekor jual \u22652 single print", "c": "bear", "a": "start", "z": 8.5 }] }, "def": "Selling tail adalah kebalikan buying tail: minimal dua single print di puncak profil, menandakan akhir lelang naik karena penjual menolak harga tinggi.", "rules": ["Berada di puncak profil.", "Minimal dua single print berturut-turut.", "Menunjukkan penolakan harga tinggi.", "Menandai akhir lelang naik."], "entry": "Jual saat harga kembali menguji area di bawah ekor dan ditolak.", "sl": "Di atas ujung ekor.", "tp": "POC atau VAL.", "stats": "QuantVue: excess biasanya menyoroti akhir satu lelang dan awal lelang lainnya.", "trap": "Short sebelum harga menunjukkan penolakan ulang.", "src": "QuantVue \u2013 Understanding Market Profile Excess", "url": "https://www.quantvue.io/post/understanding-market-profile-excess", "kw": "selling tail ekor jual excess" }, { "id": "mp-single-prints", "name": "Single Prints (Cetakan Tunggal)", "bias": "bilateral", "type": "Struktur Profil", "group": "Market Profile: Struktur & Level", "d": { "t": [{ "x": 96, "y": 20.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 20.2, "s": "B", "c": "ink", "z": 8 }, { "x": 96, "y": 30.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 30.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 30.8, "s": "C", "c": "ink", "z": 8 }, { "x": 96, "y": 41.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 41.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 41.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 41.2, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 41.2, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 51.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 51.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 51.8, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 51.8, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 51.8, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 62.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 62.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 62.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 62.2, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 72.8, "s": "A", "c": "gold", "z": 8 }, { "x": 96, "y": 83.2, "s": "A", "c": "gold", "z": 8 }, { "x": 96, "y": 93.8, "s": "A", "c": "gold", "z": 8 }, { "x": 96, "y": 104.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 104.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 104.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 104.2, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 114.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 114.8, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 114.8, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 114.8, "s": "D", "c": "ink", "z": 8 }, { "x": 144, "y": 114.8, "s": "E", "c": "ink", "z": 8 }, { "x": 96, "y": 125.2, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 125.2, "s": "B", "c": "ink", "z": 8 }, { "x": 120, "y": 125.2, "s": "C", "c": "ink", "z": 8 }, { "x": 132, "y": 125.2, "s": "D", "c": "ink", "z": 8 }, { "x": 96, "y": 135.8, "s": "A", "c": "ink", "z": 8 }, { "x": 108, "y": 135.8, "s": "B", "c": "ink", "z": 8 }, { "x": 150, "y": 76, "s": "Single prints", "c": "gold", "a": "start", "z": 8.5 }] }, "def": "Single prints adalah level harga yang hanya memiliki satu TPO, biasanya terbentuk saat harga bergerak cepat ke satu arah. Single prints memisahkan dua distribusi dan sering menjadi area support/resistance saat diuji ulang.", "rules": ["Level dengan satu TPO saja.", "Terbentuk saat gerakan cepat.", "Memisahkan dua area balance.", "Ujung area single prints sering menjadi batas reaksi."], "entry": "Trading reaksi di tepi area single prints searah distribusi baru.", "sl": "Di sisi lain area single prints.", "tp": "Distribusi berikutnya.", "stats": "Single prints sering muncul di antara dua distribusi pada double distribution trend day (The Two Traders).", "trap": "Menganggap single prints sebagai kekosongan yang pasti terisi.", "src": "The Right Trader \u2013 Single Prints: Market Profile Gaps and How to Trade", "url": "https://therighttrader.com/learn/volume-and-order-flow/single-prints", "kw": "single prints" }, { "id": "mp-initial-balance", "name": "Initial Balance & Range Extension (Keseimbangan Awal & Perluasan Range)", "bias": "bilateral", "type": "Level Profil", "group": "Market Profile: Struktur & Level", "d": { "l": [{ "a": [24, 56, 270, 56], "c": "blue" }, { "a": [24, 118, 270, 118], "c": "blue" }, { "a": [120, 26, 270, 26], "c": "gold" }], "z": [{ "r": [24, 56, 96, 62], "c": "blue" }], "t": [{ "x": 72, "y": 50, "s": "IB (jam pertama)", "c": "blue", "z": 8.5 }, { "x": 196, "y": 20, "s": "Ekstensi 100% IB", "c": "gold", "z": 8.5 }], "k": [[40, 113.2, 96.5, 88.1, 121.6, 14], [78, 96.5, 113.2, 93.1, 116.6, 14], [116, 113.2, 88.1, 79.7, 114.9, 14], [154, 88.1, 62.9, 57.9, 91.4, 14], [192, 62.9, 46.2, 39.5, 66.3, 14], [230, 46.2, 29.4, 24.4, 49.5, 14]] }, "def": "Initial balance (IB) adalah range harga dari high ke low yang diperdagangkan selama jam pertama sesi reguler, sama dengan dua periode TPO 30 menit, A dan B. Range extension adalah perdagangan di luar IB high atau IB low setelah jam pertama.", "rules": ["IB = jam pertama sesi reguler.", "IB high dan IB low adalah harga tertinggi dan terendah selama IB.", "Range extension menandakan peserta di luar kerangka waktu harian mulai aktif.", "Gerakan bisa diukur dalam kelipatan range IB: 50%, 100%, 200%."], "entry": "Trading breakout IB searah extension jika diterima di luar IB.", "sl": "Kembali ke dalam IB.", "tp": "Ekstensi 100% IB.", "stats": "The Private Banker: level ekstensi IB adalah ukuran seberapa jauh sesi berjalan relatif terhadap range pembukaannya, titik referensi, bukan target harga.", "trap": "Menganggap ekstensi IB sebagai target pasti.", "src": "The Private Banker \u2013 What Is the Initial Balance?", "url": "https://leprivatebanker.com/what-is-the-initial-balance/", "kw": "initial balance range extension" }, { "id": "mp-80-rule", "name": "80% Rule (Aturan 80% Value Area)", "bias": "bilateral", "type": "Setup Profil", "group": "Market Profile: Struktur & Level", "d": { "p": [[14, 124], [40, 116], [66, 104], [90, 84], [116, 70], [140, 60], [170, 50], [200, 40], [230, 34], [266, 30]], "l": [{ "a": [20, 34, 270, 34], "c": "bear" }, { "a": [20, 98, 270, 98], "c": "bull" }], "z": [{ "r": [20, 34, 250, 64], "c": "gold" }], "t": [{ "x": 274, "y": 30, "s": "", "c": "ink" }, { "x": 40, "y": 30, "s": "VAH kemarin", "c": "bear", "a": "start", "z": 8 }, { "x": 40, "y": 94, "s": "VAL kemarin", "c": "bull", "a": "start", "z": 8.5 }, { "x": 44, "y": 136, "s": "Open di bawah VAL", "c": "sub", "a": "start", "z": 8.5 }], "a": [{ "a": [150, 58, 210, 40], "c": "bull" }] }, "def": "Aturan 80% Market Profile: jika sesi dibuka di luar value area hari sebelumnya, kembali masuk ke dalamnya, dan bertahan di sana selama dua periode 30 menit berturut-turut, harga kemungkinan besar akan berjalan hingga sisi lain value area tersebut.", "rules": ["Sesi hari ini dibuka di bawah VAL kemarin (atau di atas VAH untuk versi short).", "Harga kembali masuk melewati VAL.", "Dua periode TPO 30 menit berturut-turut diperdagangkan di dalam value area sebelumnya.", "Value area standar mencakup 70% TPO; versi klasik memakai profil RTH."], "entry": "Beli setelah dua periode diterima di dalam value area.", "sl": "Kembali ke bawah VAL.", "tp": "VAH kemarin; POC bisa menjadi pemberhentian.", "stats": "UseQuantAI: nama aturan menjanjikan hit rate 80%, tetapi tidak ada studi teraudit yang menunjukkannya dan catatan forum yang ada lebih rendah. Filter Dalton: lokasi open, lebar value area, dan arah tren besar; lewati jika dua dari tiga berlawanan.", "trap": "Trading aturan ini pada trend day atau tepat sebelum rilis berita terjadwal.", "src": "UseQuantAI \u2013 80% Rule Market Profile: The Value Area Trade", "url": "https://usequantai.com/blog/80-percent-rule-market-profile/", "kw": "80 rule value area" }, { "id": "mp-value-area-rotation", "name": "Value Area & POC Rotation (Rotasi Value Area & POC)", "bias": "bilateral", "type": "Level Profil", "group": "Market Profile: Struktur & Level", "d": { "l": [{ "a": [50, 24, 240, 24], "c": "bear" }, { "a": [50, 130, 240, 130], "c": "bull" }, { "a": [50, 76, 240, 76], "c": "gold" }], "t": [{ "x": 76, "y": 21.5, "s": "A", "c": "ink", "z": 8 }, { "x": 76, "y": 34.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 34.5, "s": "B", "c": "ink", "z": 8 }, { "x": 76, "y": 47.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 47.5, "s": "B", "c": "ink", "z": 8 }, { "x": 100, "y": 47.5, "s": "C", "c": "ink", "z": 8 }, { "x": 112, "y": 47.5, "s": "D", "c": "ink", "z": 8 }, { "x": 76, "y": 60.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 60.5, "s": "B", "c": "ink", "z": 8 }, { "x": 100, "y": 60.5, "s": "C", "c": "ink", "z": 8 }, { "x": 112, "y": 60.5, "s": "D", "c": "ink", "z": 8 }, { "x": 124, "y": 60.5, "s": "E", "c": "ink", "z": 8 }, { "x": 136, "y": 60.5, "s": "F", "c": "ink", "z": 8 }, { "x": 148, "y": 60.5, "s": "G", "c": "ink", "z": 8 }, { "x": 76, "y": 73.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 73.5, "s": "B", "c": "ink", "z": 8 }, { "x": 100, "y": 73.5, "s": "C", "c": "ink", "z": 8 }, { "x": 112, "y": 73.5, "s": "D", "c": "ink", "z": 8 }, { "x": 124, "y": 73.5, "s": "E", "c": "ink", "z": 8 }, { "x": 136, "y": 73.5, "s": "F", "c": "ink", "z": 8 }, { "x": 148, "y": 73.5, "s": "G", "c": "ink", "z": 8 }, { "x": 160, "y": 73.5, "s": "H", "c": "ink", "z": 8 }, { "x": 172, "y": 73.5, "s": "I", "c": "ink", "z": 8 }, { "x": 76, "y": 86.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 86.5, "s": "B", "c": "ink", "z": 8 }, { "x": 100, "y": 86.5, "s": "C", "c": "ink", "z": 8 }, { "x": 112, "y": 86.5, "s": "D", "c": "ink", "z": 8 }, { "x": 124, "y": 86.5, "s": "E", "c": "ink", "z": 8 }, { "x": 136, "y": 86.5, "s": "F", "c": "ink", "z": 8 }, { "x": 148, "y": 86.5, "s": "G", "c": "ink", "z": 8 }, { "x": 76, "y": 99.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 99.5, "s": "B", "c": "ink", "z": 8 }, { "x": 100, "y": 99.5, "s": "C", "c": "ink", "z": 8 }, { "x": 112, "y": 99.5, "s": "D", "c": "ink", "z": 8 }, { "x": 76, "y": 112.5, "s": "A", "c": "ink", "z": 8 }, { "x": 88, "y": 112.5, "s": "B", "c": "ink", "z": 8 }, { "x": 76, "y": 125.5, "s": "A", "c": "ink", "z": 8 }, { "x": 244, "y": 28, "s": "VAH", "c": "bear", "a": "start", "z": 8.5 }, { "x": 244, "y": 80, "s": "POC", "c": "gold", "a": "start", "z": 8.5 }, { "x": 244, "y": 134, "s": "VAL", "c": "bull", "a": "start", "z": 8.5 }] }, "def": "Point of control adalah harga dengan TPO terbanyak. Value area dibangun keluar dari POC hingga mencakup sekitar 70% TPO sesi; batas atasnya VAH dan batas bawahnya VAL. Di pasar seimbang, harga cenderung berotasi antara VAH dan VAL.", "rules": ["POC = harga dengan TPO terbanyak.", "Value area tumbuh dari POC hingga memuat sekitar 70% TPO.", "70% dipilih untuk mendekati satu standar deviasi distribusi lonceng (sekitar 68%).", "Value area TPO menghitung waktu; value area volume profile menghitung kontrak."], "entry": "Beli dekat VAL dan jual dekat VAH saat pasar seimbang.", "sl": "Di luar value area.", "tp": "POC lalu sisi berlawanan value area.", "stats": "UseQuantAI: 70% adalah konvensi untuk mendekati satu standar deviasi (sekitar 68%), dan sebagian platform memakai 68%.", "trap": "Melakukan fade VAH/VAL pada hari tren.", "src": "UseQuantAI \u2013 80% Rule Market Profile: The Value Area Trade", "url": "https://usequantai.com/blog/80-percent-rule-market-profile/", "kw": "value area poc vah val rotasi" }, { "id": "mp-profile-shapes", "name": "Bentuk Profil P, b, D (Profil P / b / D)", "bias": "bilateral", "type": "Bentuk Profil", "group": "Market Profile: Struktur & Level", "d": { "t": [{ "x": 24.5, "y": 24, "s": "A", "c": "ink", "z": 8 }, { "x": 33.5, "y": 24, "s": "B", "c": "ink", "z": 8 }, { "x": 42.5, "y": 24, "s": "C", "c": "ink", "z": 8 }, { "x": 24.5, "y": 38, "s": "A", "c": "ink", "z": 8 }, { "x": 33.5, "y": 38, "s": "B", "c": "ink", "z": 8 }, { "x": 42.5, "y": 38, "s": "C", "c": "ink", "z": 8 }, { "x": 51.5, "y": 38, "s": "D", "c": "ink", "z": 8 }, { "x": 60.5, "y": 38, "s": "E", "c": "ink", "z": 8 }, { "x": 24.5, "y": 52, "s": "A", "c": "ink", "z": 8 }, { "x": 33.5, "y": 52, "s": "B", "c": "ink", "z": 8 }, { "x": 42.5, "y": 52, "s": "C", "c": "ink", "z": 8 }, { "x": 51.5, "y": 52, "s": "D", "c": "ink", "z": 8 }, { "x": 60.5, "y": 52, "s": "E", "c": "ink", "z": 8 }, { "x": 69.5, "y": 52, "s": "F", "c": "ink", "z": 8 }, { "x": 24.5, "y": 66, "s": "A", "c": "ink", "z": 8 }, { "x": 33.5, "y": 66, "s": "B", "c": "ink", "z": 8 }, { "x": 42.5, "y": 66, "s": "C", "c": "ink", "z": 8 }, { "x": 51.5, "y": 66, "s": "D", "c": "ink", "z": 8 }, { "x": 60.5, "y": 66, "s": "E", "c": "ink", "z": 8 }, { "x": 24.5, "y": 80, "s": "A", "c": "ink", "z": 8 }, { "x": 33.5, "y": 80, "s": "B", "c": "ink", "z": 8 }, { "x": 42.5, "y": 80, "s": "C", "c": "ink", "z": 8 }, { "x": 24.5, "y": 94, "s": "A", "c": "ink", "z": 8 }, { "x": 24.5, "y": 108, "s": "A", "c": "ink", "z": 8 }, { "x": 24.5, "y": 122, "s": "A", "c": "ink", "z": 8 }, { "x": 114.5, "y": 24, "s": "A", "c": "ink", "z": 8 }, { "x": 114.5, "y": 38, "s": "A", "c": "ink", "z": 8 }, { "x": 114.5, "y": 52, "s": "A", "c": "ink", "z": 8 }, { "x": 114.5, "y": 66, "s": "A", "c": "ink", "z": 8 }, { "x": 123.5, "y": 66, "s": "B", "c": "ink", "z": 8 }, { "x": 132.5, "y": 66, "s": "C", "c": "ink", "z": 8 }, { "x": 114.5, "y": 80, "s": "A", "c": "ink", "z": 8 }, { "x": 123.5, "y": 80, "s": "B", "c": "ink", "z": 8 }, { "x": 132.5, "y": 80, "s": "C", "c": "ink", "z": 8 }, { "x": 141.5, "y": 80, "s": "D", "c": "ink", "z": 8 }, { "x": 150.5, "y": 80, "s": "E", "c": "ink", "z": 8 }, { "x": 114.5, "y": 94, "s": "A", "c": "ink", "z": 8 }, { "x": 123.5, "y": 94, "s": "B", "c": "ink", "z": 8 }, { "x": 132.5, "y": 94, "s": "C", "c": "ink", "z": 8 }, { "x": 141.5, "y": 94, "s": "D", "c": "ink", "z": 8 }, { "x": 150.5, "y": 94, "s": "E", "c": "ink", "z": 8 }, { "x": 159.5, "y": 94, "s": "F", "c": "ink", "z": 8 }, { "x": 114.5, "y": 108, "s": "A", "c": "ink", "z": 8 }, { "x": 123.5, "y": 108, "s": "B", "c": "ink", "z": 8 }, { "x": 132.5, "y": 108, "s": "C", "c": "ink", "z": 8 }, { "x": 141.5, "y": 108, "s": "D", "c": "ink", "z": 8 }, { "x": 150.5, "y": 108, "s": "E", "c": "ink", "z": 8 }, { "x": 114.5, "y": 122, "s": "A", "c": "ink", "z": 8 }, { "x": 123.5, "y": 122, "s": "B", "c": "ink", "z": 8 }, { "x": 132.5, "y": 122, "s": "C", "c": "ink", "z": 8 }, { "x": 204.5, "y": 24, "s": "A", "c": "ink", "z": 8 }, { "x": 204.5, "y": 38, "s": "A", "c": "ink", "z": 8 }, { "x": 213.5, "y": 38, "s": "B", "c": "ink", "z": 8 }, { "x": 222.5, "y": 38, "s": "C", "c": "ink", "z": 8 }, { "x": 204.5, "y": 52, "s": "A", "c": "ink", "z": 8 }, { "x": 213.5, "y": 52, "s": "B", "c": "ink", "z": 8 }, { "x": 222.5, "y": 52, "s": "C", "c": "ink", "z": 8 }, { "x": 231.5, "y": 52, "s": "D", "c": "ink", "z": 8 }, { "x": 240.5, "y": 52, "s": "E", "c": "ink", "z": 8 }, { "x": 204.5, "y": 66, "s": "A", "c": "ink", "z": 8 }, { "x": 213.5, "y": 66, "s": "B", "c": "ink", "z": 8 }, { "x": 222.5, "y": 66, "s": "C", "c": "ink", "z": 8 }, { "x": 231.5, "y": 66, "s": "D", "c": "ink", "z": 8 }, { "x": 240.5, "y": 66, "s": "E", "c": "ink", "z": 8 }, { "x": 249.5, "y": 66, "s": "F", "c": "ink", "z": 8 }, { "x": 204.5, "y": 80, "s": "A", "c": "ink", "z": 8 }, { "x": 213.5, "y": 80, "s": "B", "c": "ink", "z": 8 }, { "x": 222.5, "y": 80, "s": "C", "c": "ink", "z": 8 }, { "x": 231.5, "y": 80, "s": "D", "c": "ink", "z": 8 }, { "x": 240.5, "y": 80, "s": "E", "c": "ink", "z": 8 }, { "x": 249.5, "y": 80, "s": "F", "c": "ink", "z": 8 }, { "x": 204.5, "y": 94, "s": "A", "c": "ink", "z": 8 }, { "x": 213.5, "y": 94, "s": "B", "c": "ink", "z": 8 }, { "x": 222.5, "y": 94, "s": "C", "c": "ink", "z": 8 }, { "x": 231.5, "y": 94, "s": "D", "c": "ink", "z": 8 }, { "x": 240.5, "y": 94, "s": "E", "c": "ink", "z": 8 }, { "x": 204.5, "y": 108, "s": "A", "c": "ink", "z": 8 }, { "x": 213.5, "y": 108, "s": "B", "c": "ink", "z": 8 }, { "x": 222.5, "y": 108, "s": "C", "c": "ink", "z": 8 }, { "x": 204.5, "y": 122, "s": "A", "c": "ink", "z": 8 }, { "x": 48, "y": 142, "s": "P", "c": "bull", "z": 10 }, { "x": 136, "y": 142, "s": "b", "c": "bear", "z": 10 }, { "x": 226, "y": 142, "s": "D", "c": "gold", "z": 10 }] }, "def": "Bentuk profil menggambarkan siapa yang mengendalikan sesi: profil P (lebih lebar di atas) sering terkait short covering atau akumulasi, profil b (lebih lebar di bawah) terkait long liquidation atau distribusi, dan profil D berbentuk lonceng menandakan keseimbangan.", "rules": ["Profil D: seimbang, rotasi dua arah.", "Profil P: volume/TPO menumpuk di bagian atas.", "Profil b: volume/TPO menumpuk di bagian bawah.", "Tangkai tipis pada P atau b menunjukkan gerakan cepat sebelum balance."], "entry": "Sesuaikan bias dengan bentuk profil dan konteks tren.", "sl": "Di luar ekstrem profil.", "tp": "Area nilai profil.", "stats": "Bentuk profil adalah pembacaan konteks, bukan sinyal entry tunggal.", "trap": "Menilai bentuk profil tanpa melihat lokasi open dan tren yang lebih besar.", "src": "FNOTrader \u2013 Market Profile Open Types, P/b/D Shapes and Day Types", "url": "https://www.fnotrader.com/blog/market-profile-open-types-shapes-day-types", "kw": "profil p b d shape" }, { "id": "ab-high2", "name": "High 2 Buy Setup (Setup Beli High 2)", "bias": "bullish", "type": "Pullback Searah Tren", "group": "Al Brooks Price Action", "d": { "t": [{ "x": 140, "y": 112, "s": "H1", "c": "gold", "z": 8.5 }, { "x": 196, "y": 124, "s": "H2", "c": "bull", "z": 8.5 }], "a": [{ "a": [226, 50, 256, 26], "c": "bull" }], "k": [[24, 120, 102.9, 100.1, 122.9, 12], [51.8, 102.9, 83, 80.1, 105.8, 12], [79.6, 83, 63, 60.2, 85.8, 12], [107.3, 63, 45.9, 43.1, 65.9, 12], [135.1, 48.8, 60.2, 45.9, 63, 12], [162.9, 60.2, 54.5, 50.2, 68.7, 12], [190.7, 57.3, 68.7, 54.5, 71.6, 12], [218.4, 68.7, 63, 60.2, 77.3, 12], [246.2, 63, 43.1, 40.2, 65.9, 12], [274, 43.1, 26, 23.1, 45.9, 12]] }, "def": "Dalam tren naik, High 2 adalah upaya kedua harga bergerak di atas high bar sebelumnya selama pullback. Al Brooks menganggapnya setup beli searah tren yang andal karena pullback dua kaki sering berakhir di sana.", "rules": ["Konteks tren naik atau always-in long.", "Pullback dengan dua kaki turun.", "H1: bar pertama yang high-nya ditembus ke atas selama pullback.", "H2: bar berikutnya yang high-nya ditembus ke atas setelah H1 gagal atau pullback berlanjut.", "Entry buy stop satu tick di atas high bar sinyal H2."], "entry": "Buy stop satu tick di atas high bar sinyal H2.", "sl": "Di bawah low pullback atau low bar sinyal.", "tp": "High tren sebelumnya atau measured move.", "stats": "Menurut ringkasan Al Brooks, pullback dua kaki (ABC) adalah bentuk pullback yang paling umum dalam tren.", "trap": "Mengambil H2 di tengah trading range tanpa konteks tren.", "src": "Trasignal \u2013 The Real Al Brooks 2nd Entry Setup Explained", "url": "https://trasignal.com/blog/learn/al-brooks-2nd-entry-setup/", "kw": "high 2 h2 second entry al brooks" }, { "id": "ab-low2", "name": "Low 2 Sell Setup (Setup Jual Low 2)", "bias": "bearish", "type": "Pullback Searah Tren", "group": "Al Brooks Price Action", "d": { "t": [{ "x": 140, "y": 40, "s": "L1", "c": "gold", "z": 8.5 }, { "x": 196, "y": 30, "s": "L2", "c": "bear", "z": 8.5 }], "a": [{ "a": [226, 100, 256, 126], "c": "bear" }], "k": [[24, 26, 43.1, 23.1, 45.9, 12], [51.8, 43.1, 63, 40.2, 65.9, 12], [79.6, 63, 83, 60.2, 85.8, 12], [107.3, 83, 100.1, 80.1, 102.9, 12], [135.1, 97.2, 85.8, 83, 100.1, 12], [162.9, 85.8, 91.5, 77.3, 94.4, 12], [190.7, 88.7, 77.3, 74.4, 91.5, 12], [218.4, 77.3, 83, 68.7, 85.8, 12], [246.2, 83, 102.9, 80.1, 105.8, 12], [274, 102.9, 120, 100.1, 122.9, 12]] }, "def": "Low 2 adalah cerminan High 2 dalam tren turun: upaya kedua harga bergerak di bawah low bar sebelumnya selama pullback naik, setup jual searah tren.", "rules": ["Konteks tren turun atau always-in short.", "Pullback naik dengan dua kaki.", "L1: bar pertama yang low-nya ditembus ke bawah selama pullback.", "L2: upaya kedua setelah L1.", "Entry sell stop satu tick di bawah low bar sinyal L2."], "entry": "Sell stop satu tick di bawah low bar sinyal L2.", "sl": "Di atas high pullback atau high bar sinyal.", "tp": "Low tren sebelumnya atau measured move.", "stats": "Konsep Al Brooks: hitungan H/L membantu menemukan entry searah tren pada pullback.", "trap": "Menjual L2 saat tren sudah berubah menjadi trading range.", "src": "AK Order Flow \u2013 Al Brooks Price Action Concepts", "url": "https://akorderflow.com/courses/price-action/al-brooks-concepts/", "kw": "low 2 l2 al brooks" }, { "id": "ab-wedge-bull-flag", "name": "Wedge Bull Flag (Bendera Bullish Baji)", "bias": "bullish", "type": "Pullback Searah Tren", "group": "Al Brooks Price Action", "d": { "p": [[10, 120], [50, 40], [80, 60], [110, 50], [140, 74], [170, 64], [200, 88], [230, 60], [266, 30]], "l": [{ "a": [80, 60, 200, 88], "c": "bear" }, { "a": [110, 50, 230, 64], "c": "bear" }], "t": [{ "x": 80, "y": 52, "s": "1", "c": "ink" }, { "x": 140, "y": 88, "s": "2", "c": "ink" }, { "x": 200, "y": 102, "s": "3", "c": "ink" }], "a": [{ "a": [236, 54, 262, 28], "c": "bull" }] }, "def": "Wedge bull flag adalah pullback dalam tren naik dengan tiga dorongan turun. Setelah dorongan ketiga, pembeli sering masuk kembali searah tren.", "rules": ["Tren naik sebelumnya.", "Pullback dengan tiga dorongan turun.", "Garis yang menghubungkan dorongan membentuk baji atau channel turun.", "Sinyal beli saat bar berbalik naik setelah dorongan ketiga."], "entry": "Buy stop di atas high bar sinyal setelah dorongan ketiga.", "sl": "Di bawah low dorongan ketiga.", "tp": "High tren sebelumnya atau measured move.", "stats": "Al Brooks memandang wedge flag sebagai trade searah tren setelah tiga dorongan.", "trap": "Membeli dorongan pertama atau kedua sebelum tiga dorongan selesai.", "src": "AK Order Flow \u2013 Al Brooks Price Action Concepts", "url": "https://akorderflow.com/courses/price-action/al-brooks-concepts/", "kw": "wedge bull flag baji" }, { "id": "ab-wedge-bear-flag", "name": "Wedge Bear Flag (Bendera Bearish Baji)", "bias": "bearish", "type": "Pullback Searah Tren", "group": "Al Brooks Price Action", "d": { "p": [[10, 28], [50, 108], [80, 88], [110, 98], [140, 74], [170, 84], [200, 60], [230, 88], [266, 118]], "l": [{ "a": [80, 88, 200, 60], "c": "bull" }, { "a": [110, 98, 230, 84], "c": "bull" }], "t": [{ "x": 80, "y": 100, "s": "1", "c": "ink" }, { "x": 140, "y": 62, "s": "2", "c": "ink" }, { "x": 200, "y": 48, "s": "3", "c": "ink" }], "a": [{ "a": [236, 94, 262, 120], "c": "bear" }] }, "def": "Wedge bear flag adalah pullback dalam tren turun dengan tiga dorongan naik; setelah dorongan ketiga, penjual sering kembali menekan harga.", "rules": ["Tren turun sebelumnya.", "Pullback dengan tiga dorongan naik.", "Sinyal jual saat bar berbalik turun setelah dorongan ketiga."], "entry": "Sell stop di bawah low bar sinyal setelah dorongan ketiga.", "sl": "Di atas high dorongan ketiga.", "tp": "Low tren sebelumnya atau measured move.", "stats": "Al Brooks: wedge flag adalah trade searah tren setelah tiga dorongan.", "trap": "Menjual sebelum dorongan ketiga.", "src": "AK Order Flow \u2013 Al Brooks Price Action Concepts", "url": "https://akorderflow.com/courses/price-action/al-brooks-concepts/", "kw": "wedge bear flag" }, { "id": "ab-wedge-reversal", "name": "Wedge Reversal / Three Pushes (Pembalikan Baji / Tiga Dorongan)", "bias": "bilateral", "type": "Reversal", "group": "Al Brooks Price Action", "d": { "p": [[10, 124], [50, 90], [76, 100], [110, 62], [136, 74], [170, 40], [196, 52], [226, 30], [266, 80]], "l": [{ "a": [50, 90, 196, 52], "c": "bull" }, { "a": [110, 62, 226, 30], "c": "bull" }], "t": [{ "x": 110, "y": 52, "s": "1", "c": "ink" }, { "x": 170, "y": 30, "s": "2", "c": "ink" }, { "x": 226, "y": 20, "s": "3", "c": "ink" }], "a": [{ "a": [236, 40, 262, 74], "c": "bear" }] }, "def": "Wedge reversal terjadi setelah tiga dorongan searah tren yang makin melemah, sering dengan momentum berkurang, lalu harga berbalik. Berbeda dengan wedge flag, pola ini muncul di akhir tren sebagai tanda kelelahan.", "rules": ["Tiga dorongan searah tren.", "Setiap dorongan sering lebih lemah atau disertai divergensi momentum.", "Garis tren channel membentuk baji.", "Konfirmasi saat harga menembus garis tren atau swing lawan."], "entry": "Masuk searah pembalikan setelah konfirmasi.", "sl": "Di luar ekstrem dorongan ketiga.", "tp": "Awal channel atau measured move.", "stats": "Al Brooks: wedge reversal menunjukkan kelelahan setelah tiga dorongan.", "trap": "Melawan tren sebelum ada konfirmasi pembalikan.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "wedge reversal three pushes" }, { "id": "ab-final-flag", "name": "Final Flag (Bendera Terakhir)", "bias": "bilateral", "type": "Reversal", "group": "Al Brooks Price Action", "d": { "p": [[10, 124], [50, 90], [80, 64], [110, 44], [130, 58], [146, 46], [162, 60], [178, 48], [196, 30], [214, 56], [240, 84], [266, 110]], "z": [{ "r": [124, 42, 60, 24], "c": "gold" }], "t": [{ "x": 154, "y": 36, "s": "Final flag", "c": "gold", "z": 8.5 }, { "x": 200, "y": 20, "s": "Breakout gagal", "c": "bear", "z": 8.5 }], "a": [{ "a": [220, 66, 250, 100], "c": "bear" }] }, "def": "Final flag adalah konsolidasi kecil di akhir tren yang tampak seperti flag kelanjutan, tetapi breakout searah tren gagal dan harga berbalik. Pola ini sering menjadi tanda akhir tren.", "rules": ["Tren yang sudah berjalan lama atau klimaks.", "Konsolidasi kecil searah flag.", "Breakout searah tren gagal bertahan.", "Harga berbalik menembus sisi lain flag."], "entry": "Masuk searah pembalikan setelah breakout flag gagal.", "sl": "Di luar ekstrem setelah flag.", "tp": "Awal tren atau measured move.", "stats": "LuxAlgo: final flag adalah pola akhir tren dalam kerangka price action Al Brooks.", "trap": "Menganggap setiap flag sebagai kelanjutan tanpa melihat usia tren.", "src": "LuxAlgo Library \u2013 Final Flag: Definition & Indicators", "url": "https://www.luxalgo.com/library/concept/final-flag/", "kw": "final flag bendera terakhir" }, { "id": "ab-breakout-pullback", "name": "Breakout Pullback (Pullback Setelah Breakout)", "bias": "bilateral", "type": "Breakout", "group": "Al Brooks Price Action", "d": { "p": [[10, 100], [40, 80], [70, 96], [100, 82], [130, 94], [160, 50], [180, 34], [200, 56], [220, 62], [240, 40], [266, 20]], "l": [{ "a": [20, 78, 170, 78], "c": "bull" }], "t": [{ "x": 80, "y": 72, "s": "Resistance", "c": "sub", "z": 8.5 }, { "x": 212, "y": 76, "s": "Breakout pullback", "c": "bull", "z": 8.5 }], "a": [{ "a": [244, 36, 264, 18], "c": "bull" }] }, "def": "Breakout pullback adalah pullback yang terjadi dalam beberapa bar setelah breakout, memberi kesempatan masuk searah breakout dengan risiko lebih kecil.", "rules": ["Breakout menembus level penting.", "Pullback dalam beberapa bar setelah breakout.", "Pullback tidak kembali jauh ke dalam range lama.", "Entry saat harga kembali searah breakout."], "entry": "Masuk saat harga berbalik searah breakout setelah pullback.", "sl": "Di bawah low pullback (breakout naik).", "tp": "Measured move dari tinggi range.", "stats": "Al Brooks membahas breakout pullback bersama failed breakout dan breakout test dalam bukunya tentang trading range.", "trap": "Masuk saat pullback sudah kembali jauh ke dalam range.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "breakout pullback" }, { "id": "ab-failed-breakout", "name": "Failed Breakout (Breakout Gagal)", "bias": "bilateral", "type": "Reversal", "group": "Al Brooks Price Action", "d": { "p": [[10, 100], [40, 80], [70, 96], [100, 82], [130, 94], [160, 56], [180, 40], [200, 70], [220, 96], [240, 110], [266, 124]], "l": [{ "a": [20, 78, 210, 78], "c": "bull" }], "t": [{ "x": 180, "y": 30, "s": "Breakout", "c": "bull", "z": 8.5 }, { "x": 220, "y": 128, "s": "Gagal, kembali ke range", "c": "bear", "z": 8.5 }], "a": [{ "a": [226, 100, 252, 120], "c": "bear" }] }, "def": "Failed breakout terjadi ketika harga menembus level tetapi tidak mampu bertahan dan kembali ke dalam range. Trader breakout yang terjebak menjadi bahan bakar gerakan ke arah sebaliknya.", "rules": ["Harga menembus support atau resistance.", "Breakout gagal bertahan dalam beberapa bar.", "Harga close kembali di dalam range.", "Sering terjadi di trading range."], "entry": "Masuk berlawanan arah breakout setelah kegagalan terkonfirmasi.", "sl": "Di luar ekstrem breakout gagal.", "tp": "Sisi berlawanan range.", "stats": "Sebagian besar breakout di trading range gagal menurut kerangka Al Brooks; breakout gagal sering menjadi peluang fade.", "trap": "Mengejar breakout tanpa menunggu konfirmasi penerimaan harga.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "failed breakout breakout gagal" }, { "id": "ab-ii", "name": "ii Pattern (Dua Inside Bar Berturut-turut)", "bias": "bilateral", "type": "Breakout Mode", "group": "Al Brooks Price Action", "d": { "t": [{ "x": 176, "y": 124, "s": "i", "c": "gold", "z": 9 }, { "x": 210, "y": 124, "s": "i", "c": "gold", "z": 9 }], "a": [{ "a": [230, 40, 256, 20], "c": "bull" }], "k": [[40, 120, 100.1, 97.2, 122.9, 13], [74, 100.1, 77.3, 71.6, 102.9, 13], [108, 83, 57.3, 45.9, 91.5, 13], [142, 74.4, 65.9, 54.5, 80.1, 13], [176, 71.6, 64.4, 58.7, 75.8, 13], [210, 63, 40.2, 37.4, 65.9, 13], [244, 40.2, 26, 23.1, 43.1, 13]] }, "def": "ii adalah dua inside bar berturut-turut: bar kedua berada di dalam range bar pertama, dan bar pertama berada di dalam range bar sebelumnya. Pola ini menunjukkan kompresi dan mode breakout.", "rules": ["Tiga bar: bar acuan, inside bar pertama, inside bar kedua.", "Setiap inside bar memiliki high lebih rendah dan low lebih tinggi dari bar sebelumnya.", "Menandakan keraguan dan kompresi.", "Breakout bisa ke salah satu arah."], "entry": "Pasang order stop di kedua sisi pola dan ikut arah breakout yang sesuai konteks.", "sl": "Di sisi berlawanan pola.", "tp": "Measured move dari tinggi pola.", "stats": "Pola ii mirip Shark-32 Bulkowski (dua inside day berturut-turut).", "trap": "Menganggap ii memberi arah sebelum breakout.", "src": "The Right Trader \u2013 Double Inside Bar (ii) Pattern", "url": "https://therighttrader.com/learn/price-action/double-inside-bar", "kw": "ii inside bar double inside bar" }, { "id": "ab-barbwire", "name": "Barbwire (Kawat Berduri)", "bias": "bilateral", "type": "Trading Range", "group": "Al Brooks Price Action", "d": { "t": [{ "x": 140, "y": 140, "s": "Bar kecil tumpang tindih, banyak doji", "c": "sub", "z": 8.5 }], "k": [[40, 59.6, 93.1, 39.5, 106.5, 12], [68, 86.4, 52.9, 32.8, 99.8, 12], [96, 59.6, 86.4, 39.5, 113.2, 12], [124, 79.7, 59.6, 36.1, 93.1, 12], [152, 66.3, 93.1, 42.8, 109.9, 12], [180, 86.4, 56.2, 39.5, 96.5, 12], [208, 62.9, 83.1, 36.1, 103.2, 12], [236, 79.7, 62.9, 42.8, 93.1, 12]] }, "def": "Barbwire adalah trading range sempit yang terdiri dari tiga bar atau lebih yang sebagian besar saling tumpang tindih, sering dengan doji. Al Brooks menyarankan untuk tidak trading jika tidak bisa membacanya.", "rules": ["Tiga bar atau lebih.", "Sebagian besar bar saling tumpang tindih.", "Banyak doji atau bar kecil.", "Breakout sering gagal."], "entry": "Tunggu breakout yang jelas dan follow-through, atau trading di tepi range dengan hati-hati.", "sl": "Di luar range barbwire.", "tp": "Sisi berlawanan range.", "stats": "Al Brooks: barbwire \u2014 jika tidak bisa membacanya, jangan trading.", "trap": "Trading di tengah barbwire.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "barbwire kawat berduri" }, { "id": "ab-spike-channel", "name": "Spike and Channel (Lonjakan dan Kanal)", "bias": "bilateral", "type": "Tren", "group": "Al Brooks Price Action", "d": { "p": [[10, 124], [40, 110], [60, 70], [76, 36], [96, 50], [116, 40], [136, 58], [156, 48], [176, 66], [196, 56], [216, 74], [240, 90], [266, 110]], "l": [{ "a": [76, 36, 216, 74], "c": "bull" }, { "a": [96, 50, 240, 90], "c": "bull" }], "t": [{ "x": 50, "y": 60, "s": "Spike", "c": "bull", "a": "start", "z": 8.5 }, { "x": 160, "y": 30, "s": "Channel", "c": "sub", "z": 8.5 }] }, "def": "Spike and channel adalah tren yang dimulai dengan lonjakan kuat (breakout), lalu berlanjut dalam channel yang lebih landai. Channel sering berakhir dengan breakout garis tren channel dan uji ulang ekstrem.", "rules": ["Spike: beberapa bar tren kuat dengan sedikit overlap.", "Channel: kelanjutan lebih lambat dengan pullback.", "Channel sering berakhir setelah breakout garis tren dan uji ekstrem channel.", "Setelah channel, harga sering masuk trading range."], "entry": "Masuk searah tren pada pullback di channel.", "sl": "Di bawah garis channel atau swing low.", "tp": "Uji ekstrem channel.", "stats": "LuxAlgo: spike and channel adalah pola tren dalam kerangka price action Al Brooks.", "trap": "Mengharapkan channel berlanjut selamanya.", "src": "LuxAlgo Library \u2013 Spike and Channel: Definition & Indicators", "url": "https://www.luxalgo.com/library/concept/spike-and-channel/", "kw": "spike and channel" }, { "id": "ab-micro-channel", "name": "Micro Channel (Kanal Mikro)", "bias": "bilateral", "type": "Tren Kuat", "group": "Al Brooks Price Action", "d": { "l": [{ "a": [40, 124, 210, 30], "c": "bull" }], "t": [{ "x": 140, "y": 140, "s": "Low tiap bar tidak menembus low bar sebelumnya", "c": "bull", "z": 8 }], "a": [{ "a": [220, 40, 250, 20], "c": "bull" }], "k": [[40, 121.6, 107.5, 106.1, 123, 12], [68, 107.5, 90.6, 89.2, 108.9, 12], [96, 90.6, 75.1, 73.7, 92, 12], [124, 75.1, 59.6, 58.2, 76.5, 12], [152, 59.6, 45.6, 44.1, 61, 12], [180, 45.6, 31.5, 30.1, 47, 12], [208, 34.3, 42.7, 28.7, 45.6, 12], [236, 42.7, 25.9, 23, 44.1, 12]] }, "def": "Micro channel adalah rangkaian bar di mana low setiap bar tidak menembus low bar sebelumnya (tren naik) atau high setiap bar tidak menembus high bar sebelumnya (tren turun). Ini menandakan tren yang sangat kuat.", "rules": ["Beberapa bar berturut-turut.", "Tren naik: low setiap bar \u2265 low bar sebelumnya.", "Tren turun: high setiap bar \u2264 high bar sebelumnya.", "Pullback pertama setelah micro channel sering gagal."], "entry": "Masuk searah tren pada pullback pertama setelah micro channel.", "sl": "Di bawah awal micro channel.", "tp": "Kelanjutan tren.", "stats": "Al Brooks membahas micro channel sebagai tanda tren kuat dalam Trading Price Action Trends.", "trap": "Melawan micro channel yang kuat.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "micro channel kanal mikro" }, { "id": "ab-major-trend-reversal", "name": "Major Trend Reversal (Pembalikan Tren Mayor / MTR)", "bias": "bilateral", "type": "Reversal", "group": "Al Brooks Price Action", "d": { "p": [[10, 120], [40, 100], [64, 80], [90, 60], [110, 76], [130, 92], [150, 70], [170, 40], [186, 26], [206, 56], [226, 80], [246, 100], [266, 120]], "l": [{ "a": [40, 100, 150, 70], "s": 1, "c": "bull" }, { "a": [130, 92, 230, 92], "c": "bear" }], "t": [{ "x": 100, "y": 104, "s": "Garis tren jebol", "c": "bull", "z": 8 }, { "x": 186, "y": 18, "s": "Uji high", "c": "bear", "z": 8.5 }], "a": [{ "a": [232, 86, 256, 112], "c": "bear" }] }, "def": "Major trend reversal terjadi ketika tren yang sudah mapan menembus garis trennya, lalu harga menguji kembali ekstrem tren (higher high, lower high, atau double top) dan gagal, kemudian berbalik.", "rules": ["Tren yang sudah berjalan cukup lama.", "Harga menembus garis tren utama.", "Uji ulang ekstrem tren: higher high, lower high, atau double top/bottom.", "Sinyal pembalikan setelah uji gagal."], "entry": "Masuk searah pembalikan setelah sinyal di uji ekstrem.", "sl": "Di luar ekstrem uji.", "tp": "Measured move atau awal tren.", "stats": "Al Brooks membahas major trend reversal sebagai salah satu pola pembalikan utama.", "trap": "Menganggap penembusan garis tren saja sebagai pembalikan tanpa uji ekstrem.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "major trend reversal mtr" }, { "id": "ab-expanding-triangle", "name": "Expanding Triangle (Segitiga Melebar)", "bias": "bilateral", "type": "Reversal / Trading Range", "group": "Al Brooks Price Action", "d": { "p": [[10, 76], [50, 60], [90, 90], [130, 44], [170, 106], [210, 30], [250, 120]], "l": [{ "a": [50, 60, 210, 30], "c": "bear" }, { "a": [90, 90, 250, 120], "c": "bull" }], "t": [{ "x": 130, "y": 20, "s": "High makin tinggi", "c": "bear", "z": 8.5 }, { "x": 170, "y": 134, "s": "Low makin rendah", "c": "bull", "z": 8.5 }] }, "def": "Expanding triangle memiliki high yang makin tinggi dan low yang makin rendah, menunjukkan kedua sisi semakin agresif. Pola ini sering menjadi trading range yang melebar dan dapat mendahului pembalikan.", "rules": ["Minimal lima titik ayunan.", "High makin tinggi.", "Low makin rendah.", "Sering berakhir dengan pembalikan dari ekstrem terakhir."], "entry": "Trading pembalikan di ekstrem pola setelah sinyal.", "sl": "Di luar ekstrem terakhir.", "tp": "Sisi berlawanan pola.", "stats": "Al Brooks membahas expanding triangle dalam Trading Price Action Reversals.", "trap": "Trading di tengah pola yang melebar.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "expanding triangle segitiga melebar" }, { "id": "ab-double-top-bear-flag", "name": "Double Top Bear Flag (Bendera Bearish Double Top)", "bias": "bearish", "type": "Pullback Searah Tren", "group": "Al Brooks Price Action", "d": { "p": [[10, 24], [50, 100], [80, 70], [110, 96], [140, 68], [170, 110], [210, 124], [266, 136]], "l": [{ "a": [60, 70, 160, 70], "c": "bear" }], "t": [{ "x": 80, "y": 60, "s": "Top 1", "c": "bear", "z": 8.5 }, { "x": 140, "y": 58, "s": "Top 2", "c": "bear", "z": 8.5 }], "a": [{ "a": [180, 112, 220, 128], "c": "bear" }] }, "def": "Double top bear flag adalah pullback dalam tren turun yang membentuk dua puncak di level yang mirip, lalu harga melanjutkan turun.", "rules": ["Tren turun sebelumnya.", "Pullback naik.", "Dua puncak di level mirip.", "Lanjutan turun setelah puncak kedua gagal."], "entry": "Sell stop di bawah low bar sinyal setelah puncak kedua.", "sl": "Di atas puncak kedua.", "tp": "Low tren sebelumnya.", "stats": "Al Brooks menganggap double top/bottom sebagai flag dalam tren.", "trap": "Menganggap double top bear flag sebagai pembalikan naik.", "src": "AK Order Flow \u2013 Al Brooks Price Action Concepts", "url": "https://akorderflow.com/courses/price-action/al-brooks-concepts/", "kw": "double top bear flag" }, { "id": "ab-double-bottom-bull-flag", "name": "Double Bottom Bull Flag (Bendera Bullish Double Bottom)", "bias": "bullish", "type": "Pullback Searah Tren", "group": "Al Brooks Price Action", "d": { "p": [[10, 124], [50, 48], [80, 78], [110, 52], [140, 80], [170, 40], [210, 26], [266, 14]], "l": [{ "a": [60, 80, 160, 80], "c": "bull" }], "t": [{ "x": 80, "y": 92, "s": "Bottom 1", "c": "bull", "z": 8.5 }, { "x": 140, "y": 92, "s": "Bottom 2", "c": "bull", "z": 8.5 }], "a": [{ "a": [180, 38, 220, 22], "c": "bull" }] }, "def": "Double bottom bull flag adalah pullback dalam tren naik yang membentuk dua dasar di level mirip, lalu harga melanjutkan naik.", "rules": ["Tren naik sebelumnya.", "Pullback turun.", "Dua dasar di level mirip.", "Lanjutan naik setelah dasar kedua bertahan."], "entry": "Buy stop di atas high bar sinyal setelah dasar kedua.", "sl": "Di bawah dasar kedua.", "tp": "High tren sebelumnya.", "stats": "Al Brooks menganggap double bottom sebagai flag dalam tren naik.", "trap": "Menganggap double bottom bull flag sebagai pembalikan turun.", "src": "AK Order Flow \u2013 Al Brooks Price Action Concepts", "url": "https://akorderflow.com/courses/price-action/al-brooks-concepts/", "kw": "double bottom bull flag" }, { "id": "ab-climactic-reversal", "name": "Climactic Reversal (Pembalikan Klimaks)", "bias": "bilateral", "type": "Reversal", "group": "Al Brooks Price Action", "d": { "t": [{ "x": 156, "y": 20, "s": "Bar klimaks besar", "c": "bull", "z": 8.5 }], "a": [{ "a": [210, 70, 246, 104], "c": "bear" }], "k": [[36, 122.3, 107, 104.8, 124.5, 13], [66, 107, 89.4, 87.2, 109.2, 13], [96, 89.4, 69.7, 67.5, 91.6, 13], [126, 69.7, 47.8, 45.6, 71.9, 13], [156, 47.8, 25.9, 21.5, 50, 13], [186, 30.2, 50, 23.7, 52.2, 13], [216, 50, 65.3, 47.8, 67.5, 13], [246, 65.3, 78.5, 63.1, 80.7, 13]] }, "def": "Climactic reversal terjadi setelah gerakan yang sangat curam dengan bar-bar besar searah tren, lalu harga berbalik tajam. Klimaks menunjukkan tren tidak berkelanjutan dan sering diikuti trading range atau pembalikan.", "rules": ["Gerakan curam dengan bar tren besar berturut-turut.", "Bar klimaks sering lebih besar dari bar sebelumnya.", "Harga berbalik dengan bar kuat ke arah berlawanan.", "Sering diikuti trading range."], "entry": "Tunggu bar pembalikan dan konfirmasi sebelum masuk berlawanan.", "sl": "Di luar ekstrem klimaks.", "tp": "Awal gerakan klimaks.", "stats": "Al Brooks: klimaks sering mengakhiri tren dan membawa pasar ke trading range.", "trap": "Melawan klimaks sebelum ada tanda pembalikan.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "climactic reversal klimaks" }, { "id": "ab-always-in", "name": "Always In Long / Short (Selalu Dalam Posisi)", "bias": "bilateral", "type": "Konteks Tren", "group": "Al Brooks Price Action", "d": { "t": [{ "x": 140, "y": 140, "s": "Always-in long: beli pullback", "c": "bull", "z": 8.5 }], "k": [[40, 119.2, 97.6, 94.6, 122.3, 14], [76, 97.6, 76.1, 73, 100.7, 14], [112, 76.1, 54.5, 51.4, 79.2, 14], [148, 54.5, 66.8, 51.4, 69.9, 14], [184, 66.8, 45.3, 42.2, 69.9, 14], [220, 45.3, 26.8, 23.7, 48.4, 14]] }, "def": "Always in adalah konsep Al Brooks: jika harus selalu berada di pasar, ke arah mana Anda akan berposisi? Always-in long berarti konteks mendukung posisi beli; always-in short mendukung posisi jual.", "rules": ["Breakout kuat dengan follow-through dapat mengubah arah always-in.", "Always-in long: cari setup beli pada pullback.", "Always-in short: cari setup jual pada pullback.", "Perubahan always-in biasanya butuh breakout dan follow-through yang jelas."], "entry": "Trading searah always-in pada pullback.", "sl": "Di luar swing terakhir.", "tp": "Kelanjutan tren.", "stats": "Konsep always-in membantu trader memilih sisi pasar yang lebih aman untuk setup.", "trap": "Melawan arah always-in tanpa bukti pembalikan.", "src": "Synapse Trading \u2013 Trading Price Action: Trends Summary (Al Brooks)", "url": "https://synapsetrading.com/trading-price-action-trends-summary/", "kw": "always in" }];
const META = { "num": "8", "title": "Kategori 8: Market Profile (TPO) & Al Brooks Price Action", "summary": "Jenis hari dan jenis pembukaan Market Profile, struktur profil seperti poor high/low, ekor, single prints, initial balance dan aturan 80%, serta setup price action Al Brooks seperti High 2, Low 2, wedge, final flag, dan MTR.", "intro": "Jenis hari dan jenis pembukaan Market Profile, struktur profil seperti poor high/low, ekor, single prints, initial balance dan aturan 80%, serta setup price action Al Brooks seperti High 2, Low 2, wedge, final flag, dan MTR.", "bulk": 1 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./c347b9b5-b3c1-4486-aa66-6aecd6150cd3.html", "label": "Orderflow & Derivatif" }, "next": { "href": "./2821c570-22a4-447d-8315-856ea13c82cf.html", "label": "Fibonacci, Ichimoku, Gann & P&F" } };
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
