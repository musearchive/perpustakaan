globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "cs-hammer", "name": "Hammer (Palu)", "bias": "bullish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 22, 36, 18, 40, 9], [39.2, 36, 50, 32, 54, 9], [58.4, 50, 64, 46, 68, 9], [77.6, 64, 78, 60, 82, 9], [96.8, 78, 92, 74, 96, 9], [140, 96, 90, 86, 136, 12], [162, 92, 81.6, 77.6, 96, 9], [183.2, 81.6, 71.2, 67.2, 85.6, 9], [204.4, 71.2, 60.8, 56.8, 75.2, 9], [225.6, 60.8, 50.4, 46.4, 64.8, 9], [246.8, 50.4, 40, 36, 54.4, 9]], "t": [{ "x": 140, "y": 146, "s": "Hammer", "c": "bull" }], "a": [{ "a": [200, 80, 236, 52], "c": "bull" }] }, "def": "Hammer adalah candle tunggal dengan body kecil di bagian atas dan ekor bawah panjang, muncul setelah tren turun. Ekor panjang menunjukkan harga sempat ditekan turun tetapi pembeli mendorongnya kembali naik.", "rules": ["Satu candle; tren sebelumnya menurun.", "Ekor bawah minimal dua atau tiga kali tinggi body.", "Sedikit atau tanpa ekor atas."], "entry": "Beli setelah harga breakout di atas high hammer (konfirmasi).", "sl": "Di bawah low ekor hammer.", "tp": "Resistance berikutnya atau proyeksi tinggi candle.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 60% dari waktu, peringkat frekuensi 36, peringkat kinerja keseluruhan 65 dari 103, target tercapai terbaik 88% (bull market, breakout naik).", "trap": "Membeli hammer di tengah tren turun tanpa support atau konfirmasi.", "src": "ThePatternSite \u2013 Hammer", "url": "https://thepatternsite.com/Hammer.html", "kw": "hammer palu" }, { "id": "cs-inv-hammer", "name": "Inverted Hammer (Palu Terbalik)", "bias": "bullish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 22, 36, 18, 40, 9], [39.2, 36, 50, 32, 54, 9], [58.4, 50, 64, 46, 68, 9], [77.6, 64, 78, 60, 82, 9], [96.8, 78, 92, 74, 96, 9], [140, 96, 90, 52, 100, 12], [166, 84, 74.4, 70.4, 88, 9], [186.4, 74.4, 64.8, 60.8, 78.4, 9], [206.8, 64.8, 55.2, 51.2, 68.8, 9], [227.2, 55.2, 45.6, 41.6, 59.2, 9], [247.6, 45.6, 36, 32, 49.6, 9]], "t": [{ "x": 140, "y": 118, "s": "Inv. Hammer", "c": "bull" }] }, "def": "Inverted hammer memiliki body kecil di bagian bawah dan ekor atas panjang, muncul setelah tren turun. Secara teori menandakan pembalikan naik, tetapi hasil uji Bulkowski menunjukkan candle ini lebih sering menjadi kelanjutan bearish.", "rules": ["Satu candle; tren sebelumnya menurun.", "Body kecil di bagian bawah rentang candle.", "Ekor atas panjang, sedikit atau tanpa ekor bawah."], "entry": "Tunggu konfirmasi candle naik berikutnya sebelum membeli.", "sl": "Di bawah low inverted hammer.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bearish 65% dari waktu, peringkat frekuensi 61, peringkat kinerja keseluruhan 6 dari 103.", "trap": "Menganggap inverted hammer pasti bullish tanpa konfirmasi.", "src": "ThePatternSite \u2013 Inverted Hammer", "url": "https://thepatternsite.com/HammerInv.html", "kw": "inverted hammer" }, { "id": "cs-hanging", "name": "Hanging Man (Pria Tergantung)", "bias": "bearish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 122, 108, 104, 126, 9], [39.2, 108, 94, 90, 112, 9], [58.4, 94, 80, 76, 98, 9], [77.6, 80, 66, 62, 84, 9], [96.8, 66, 52, 48, 70, 9], [140, 48, 54, 44, 96, 12], [162, 60, 72, 56, 76, 9], [183.2, 72, 84, 68, 88, 9], [204.4, 84, 96, 80, 100, 9], [225.6, 96, 108, 92, 112, 9], [246.8, 108, 120, 104, 124, 9]], "t": [{ "x": 140, "y": 110, "s": "Hanging Man", "c": "bear" }] }, "def": "Hanging man berbentuk seperti hammer tetapi muncul setelah tren naik. Secara teori merupakan sinyal pembalikan turun, namun uji Bulkowski menunjukkan lebih sering menjadi kelanjutan bullish.", "rules": ["Satu candle; tren sebelumnya menaik.", "Body kecil di bagian atas, ekor bawah panjang.", "Sedikit atau tanpa ekor atas."], "entry": "Tunggu konfirmasi candle turun setelahnya sebelum menjual.", "sl": "Di atas high hanging man.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bullish 59% dari waktu, peringkat frekuensi 16, peringkat kinerja keseluruhan 87 dari 103.", "trap": "Menjual hanya karena melihat bentuk hanging man tanpa konfirmasi.", "src": "ThePatternSite \u2013 Hanging Man", "url": "https://thepatternsite.com/HangingMan.html", "kw": "hanging man" }, { "id": "cs-shooting", "name": "Shooting Star (Bintang Jatuh)", "bias": "bearish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 122, 108, 104, 126, 9], [39.2, 108, 94, 90, 112, 9], [58.4, 94, 80, 76, 98, 9], [77.6, 80, 66, 62, 84, 9], [96.8, 66, 52, 48, 70, 9], [140, 52, 58, 14, 62, 12], [162, 64, 76, 60, 80, 9], [183.2, 76, 88, 72, 92, 9], [204.4, 88, 100, 84, 104, 9], [225.6, 100, 112, 96, 116, 9], [246.8, 112, 124, 108, 128, 9]], "t": [{ "x": 140, "y": 80, "s": "Shooting Star", "c": "bear" }] }, "def": "Shooting star adalah candle body kecil dengan ekor atas panjang yang muncul setelah tren naik. Ekor atas menunjukkan harga sempat naik tinggi tetapi ditolak penjual.", "rules": ["Satu candle; tren sebelumnya menaik.", "Body kecil (tetapi bukan doji), sedikit atau tanpa ekor bawah.", "Ekor atas minimal dua kali tinggi body."], "entry": "Jual setelah konfirmasi turun atau breakout di bawah low shooting star.", "sl": "Di atas high ekor shooting star.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 59% dari waktu, peringkat frekuensi 37, peringkat kinerja keseluruhan 55 dari 103, target tercapai terbaik 84%.", "trap": "Menjual shooting star yang muncul di tengah tren naik kuat tanpa resistance.", "src": "ThePatternSite \u2013 Shooting Star", "url": "https://thepatternsite.com/ShootingStar.html", "kw": "shooting star" }, { "id": "cs-dragonfly", "name": "Dragonfly Doji (Doji Capung)", "bias": "bullish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 22, 36, 18, 40, 9], [39.2, 36, 50, 32, 54, 9], [58.4, 50, 64, 46, 68, 9], [77.6, 64, 78, 60, 82, 9], [96.8, 78, 92, 74, 96, 9], [140, 98, 98, 94, 138, 12], [162, 94, 83.2, 79.2, 98, 9], [183.2, 83.2, 72.4, 68.4, 87.2, 9], [204.4, 72.4, 61.6, 57.6, 76.4, 9], [225.6, 61.6, 50.8, 46.8, 65.6, 9], [246.8, 50.8, 40, 36, 54.8, 9]], "t": [{ "x": 140, "y": 86, "s": "Dragonfly", "c": "bull" }] }, "def": "Dragonfly doji memiliki open dan close yang hampir sama di dekat high, dengan ekor bawah panjang. Setelah tren turun, bentuk ini menunjukkan penolakan harga rendah.", "rules": ["Open \u2248 close di dekat high candle.", "Ekor bawah panjang.", "Hampir tanpa ekor atas."], "entry": "Beli setelah konfirmasi candle naik.", "sl": "Di bawah low ekor.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal 50% dari waktu, peringkat frekuensi 44, peringkat kinerja keseluruhan 98 dari 103.", "trap": "Mengandalkan doji saja; tingkat reversal-nya sekitar acak.", "src": "ThePatternSite \u2013 Dragonfly Doji", "url": "https://thepatternsite.com/Dragonfly.html", "kw": "dragonfly doji" }, { "id": "cs-gravestone", "name": "Gravestone Doji (Doji Batu Nisan)", "bias": "bearish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 122, 108, 104, 126, 9], [39.2, 108, 94, 90, 112, 9], [58.4, 94, 80, 76, 98, 9], [77.6, 80, 66, 62, 84, 9], [96.8, 66, 52, 48, 70, 9], [140, 48, 48, 10, 52, 12], [162, 56, 68.8, 52, 72.8, 9], [183.2, 68.8, 81.6, 64.8, 85.6, 9], [204.4, 81.6, 94.4, 77.6, 98.4, 9], [225.6, 94.4, 107.2, 90.4, 111.2, 9], [246.8, 107.2, 120, 103.2, 124, 9]], "t": [{ "x": 140, "y": 66, "s": "Gravestone", "c": "bear" }] }, "def": "Gravestone doji memiliki open dan close hampir sama di dekat low, dengan ekor atas panjang. Setelah tren naik, bentuk ini menunjukkan penolakan harga tinggi.", "rules": ["Open \u2248 close di dekat low candle.", "Ekor atas panjang.", "Hampir tanpa ekor bawah."], "entry": "Jual setelah konfirmasi candle turun.", "sl": "Di atas high ekor.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 51% dari waktu, peringkat frekuensi 42, peringkat kinerja keseluruhan 77 dari 103.", "trap": "Menganggap gravestone pasti pembalikan.", "src": "ThePatternSite \u2013 Gravestone Doji", "url": "https://thepatternsite.com/Gravestone.html", "kw": "gravestone doji" }, { "id": "cs-longleg", "name": "Long-Legged Doji (Doji Kaki Panjang)", "bias": "bilateral", "type": "Indecision", "group": "Satu Candle", "d": { "k": [[20, 122, 108, 104, 126, 9], [39.2, 108, 94, 90, 112, 9], [58.4, 94, 80, 76, 98, 9], [77.6, 80, 66, 62, 84, 9], [96.8, 66, 52, 48, 70, 9], [140, 50, 54, 12, 96, 12]], "t": [{ "x": 140, "y": 112, "s": "Long-Legged Doji", "c": "sub" }] }, "def": "Long-legged doji memiliki open dan close yang hampir sama di tengah, dengan ekor atas dan bawah yang panjang. Candle ini menunjukkan keraguan pasar karena harga bergerak jauh ke dua arah.", "rules": ["Open \u2248 close.", "Ekor atas dan bawah panjang.", "Menunjukkan ketidakpastian."], "entry": "Tunggu candle berikutnya untuk menentukan arah.", "sl": "Di luar high atau low doji sesuai arah trade.", "tp": "Level support/resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 51% dari waktu, peringkat frekuensi 41, peringkat kinerja keseluruhan 37 dari 103.", "trap": "Mengambil posisi sebelum arah berikutnya jelas.", "src": "ThePatternSite \u2013 Long-Legged Doji", "url": "https://thepatternsite.com/LongLegDoji.html", "kw": "long legged doji" }, { "id": "cs-spinning", "name": "Spinning Top (Gasing)", "bias": "bilateral", "type": "Indecision", "group": "Satu Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [118, 64, 58, 36, 86, 12]], "t": [{ "x": 118, "y": 102, "s": "Spinning Top", "c": "sub" }] }, "def": "Spinning top memiliki body kecil dengan ekor atas dan bawah yang terlihat. Candle ini menandakan keseimbangan sementara antara pembeli dan penjual.", "rules": ["Body kecil.", "Ekor atas dan bawah ada.", "Sering menandakan jeda tren."], "entry": "Tunggu konfirmasi arah dari candle berikutnya.", "sl": "Di luar rentang spinning top sesuai arah.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite), White Spinning Top: reversal 50% dari waktu, peringkat frekuensi 2, peringkat kinerja keseluruhan 69 dari 103.", "trap": "Menganggap spinning top sebagai sinyal arah.", "src": "ThePatternSite \u2013 Spinning Top", "url": "https://thepatternsite.com/SpinTopWhite.html", "kw": "spinning top" }, { "id": "cs-marubozu-bull", "name": "Bullish Marubozu (Marubozu Bullish)", "bias": "bullish", "type": "Momentum / Continuation", "group": "Satu Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 104, 40, 40, 104, 14], [146, 44, 39.2, 35.2, 48, 9], [170.4, 39.2, 34.4, 30.4, 43.2, 9], [194.8, 34.4, 29.6, 25.6, 38.4, 9], [219.2, 29.6, 24.8, 20.8, 33.6, 9], [243.6, 24.8, 20, 16, 28.8, 9]], "t": [{ "x": 120, "y": 122, "s": "Marubozu", "c": "bull" }] }, "def": "Bullish marubozu adalah candle naik bertubuh panjang tanpa ekor atau hampir tanpa ekor. Candle ini menunjukkan pembeli menguasai penuh dari open hingga close.", "rules": ["Body panjang berwarna naik.", "Tidak ada atau hampir tidak ada ekor.", "Menunjukkan momentum beli kuat."], "entry": "Ikuti momentum searah candle setelah pullback kecil.", "sl": "Di bawah low marubozu.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite), White Marubozu: kelanjutan 56% dari waktu, peringkat frekuensi 27, peringkat kinerja keseluruhan 71 dari 103.", "trap": "Mengejar harga di puncak candle panjang.", "src": "ThePatternSite \u2013 White Marubozu", "url": "https://thepatternsite.com/WhiteMarubozu.html", "kw": "marubozu" }, { "id": "cs-marubozu-bear", "name": "Bearish Marubozu (Marubozu Bearish)", "bias": "bearish", "type": "Momentum / Continuation", "group": "Satu Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 40, 106, 40, 106, 14], [146, 104, 109.2, 100, 113.2, 9], [170.4, 109.2, 114.4, 105.2, 118.4, 9], [194.8, 114.4, 119.6, 110.4, 123.6, 9], [219.2, 119.6, 124.8, 115.6, 128.8, 9], [243.6, 124.8, 130, 120.8, 134, 9]], "t": [{ "x": 120, "y": 26, "s": "Marubozu", "c": "bear" }] }, "def": "Bearish marubozu adalah candle turun bertubuh panjang tanpa ekor. Candle ini menunjukkan penjual menguasai penuh sepanjang sesi.", "rules": ["Body panjang berwarna turun.", "Tidak ada atau hampir tidak ada ekor.", "Menunjukkan momentum jual kuat."], "entry": "Ikuti momentum turun setelah pullback kecil.", "sl": "Di atas high marubozu.", "tp": "Kelanjutan tren turun.", "stats": "Statistik Bulkowski (ThePatternSite), Black Marubozu: kelanjutan 53% dari waktu, peringkat frekuensi 30, peringkat kinerja keseluruhan 57 dari 103.", "trap": "Menjual setelah candle panjang ketika harga sudah jauh.", "src": "ThePatternSite \u2013 Black Marubozu", "url": "https://thepatternsite.com/BlackMarubozu.html", "kw": "marubozu" }, { "id": "cs-belt-bull", "name": "Bullish Belt Hold (Sabuk Bullish)", "bias": "bullish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 108, 50, 50, 108, 14], [146, 52, 46, 42, 56, 9], [170.4, 46, 40, 36, 50, 9], [194.8, 40, 34, 30, 44, 9], [219.2, 34, 28, 24, 38, 9], [243.6, 28, 22, 18, 32, 9]], "t": [{ "x": 120, "y": 126, "s": "Belt Hold", "c": "bull" }] }, "def": "Bullish belt hold adalah candle naik panjang yang dibuka di atau dekat low-nya tanpa ekor bawah, muncul dalam tren turun. Harga langsung terdorong naik sejak pembukaan.", "rules": ["Tren sebelumnya menurun.", "Candle naik panjang.", "Open di atau dekat low, tanpa ekor bawah berarti."], "entry": "Beli setelah konfirmasi.", "sl": "Di bawah low belt hold.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 71% dari waktu, peringkat frekuensi 22, peringkat kinerja keseluruhan 62 dari 103.", "trap": "Masuk tanpa melihat level support.", "src": "ThePatternSite \u2013 Bullish Belt Hold", "url": "https://thepatternsite.com/BeltHoldBull.html", "kw": "belt hold" }, { "id": "cs-belt-bear", "name": "Bearish Belt Hold (Sabuk Bearish)", "bias": "bearish", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 40, 100, 40, 100, 14], [146, 98, 104, 94, 108, 9], [170.4, 104, 110, 100, 114, 9], [194.8, 110, 116, 106, 120, 9], [219.2, 116, 122, 112, 126, 9], [243.6, 122, 128, 118, 132, 9]], "t": [{ "x": 120, "y": 26, "s": "Belt Hold", "c": "bear" }] }, "def": "Bearish belt hold adalah candle turun panjang yang dibuka di atau dekat high-nya, muncul dalam tren naik. Harga langsung ditekan turun sejak pembukaan.", "rules": ["Tren sebelumnya menaik.", "Candle turun panjang.", "Open di atau dekat high."], "entry": "Jual setelah konfirmasi.", "sl": "Di atas high belt hold.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 68% dari waktu, peringkat frekuensi 19, peringkat kinerja keseluruhan 63 dari 103.", "trap": "Menjual tanpa konfirmasi.", "src": "ThePatternSite \u2013 Bearish Belt Hold", "url": "https://thepatternsite.com/BeltHoldBear.html", "kw": "belt hold" }, { "id": "cs-pinbar", "name": "Pin Bar (Price Action)", "bias": "bilateral", "type": "Reversal", "group": "Satu Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [124, 100, 94, 90, 140, 12], [152, 90, 80, 76, 94, 9], [175.2, 80, 70, 66, 84, 9], [198.4, 70, 60, 56, 74, 9], [221.6, 60, 50, 46, 64, 9], [244.8, 50, 40, 36, 54, 9]], "l": [{ "a": [10, 118, 270, 118], "c": "bull" }], "t": [{ "x": 124, "y": 84, "s": "Pin Bar", "c": "bull" }, { "x": 262, "y": 112, "s": "Support", "c": "bull", "a": "end", "z": 8.5 }] }, "def": "Pin bar adalah satu bar dengan ekor (tail) panjang dan body kecil. Ekor menunjukkan area harga yang ditolak; bullish pin bar berekor bawah panjang, bearish pin bar berekor atas panjang.", "rules": ["Satu bar dengan ekor panjang dan body kecil.", "Pin bar harus sudah ditutup sebelum dipakai sebagai sinyal.", "Lebih kuat bila muncul di level support/resistance penting."], "entry": "Masuk setelah pin bar ditutup, searah penolakan ekor.", "sl": "Di luar ujung ekor pin bar.", "tp": "Level struktur berikutnya.", "stats": "Tidak ada statistik Bulkowski khusus pin bar; definisi dari Nial Fuller (PriceAction.com).", "trap": "Trading pin bar di tengah range tanpa level penting.", "src": "PriceAction.com (Nial Fuller) \u2013 Pin Bar", "url": "https://priceaction.com/price-action-university/strategies/pin-bar/", "kw": "pin bar" }, { "id": "cs-bull-engulf", "name": "Bullish Engulfing (Bullish Menelan)", "bias": "bullish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 88, 104, 84, 108, 11], [142, 110, 76, 72, 114, 13], [168, 74, 66, 62, 78, 9], [188, 66, 58, 54, 70, 9], [208, 58, 50, 46, 62, 9], [228, 50, 42, 38, 54, 9], [248, 42, 34, 30, 46, 9]], "t": [{ "x": 134, "y": 132, "s": "Bullish Engulfing", "c": "bull" }] }, "def": "Bullish engulfing terdiri dari candle turun yang diikuti candle naik lebih tinggi yang body-nya menelan body candle sebelumnya. Pola ini muncul setelah tren turun.", "rules": ["Dua candle; tren sebelumnya menurun.", "Candle pertama turun, diikuti candle naik yang lebih tinggi.", "Body candle naik menutup di atas open candle sebelumnya dan dibuka di bawah close-nya; abaikan ekor."], "entry": "Beli setelah pola selesai atau saat breakout di atas high candle penelan.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 63% dari waktu, peringkat frekuensi 12, peringkat kinerja keseluruhan 84 dari 103.", "trap": "Mengabaikan konteks tren; engulfing di tengah range kurang bermakna.", "src": "ThePatternSite \u2013 Bullish Engulfing", "url": "https://thepatternsite.com/BullEngulfing.html", "kw": "engulfing menelan" }, { "id": "cs-bear-engulf", "name": "Bearish Engulfing (Bearish Menelan)", "bias": "bearish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [122, 56, 42, 38, 60, 11], [142, 36, 70, 32, 74, 13], [168, 72, 81.6, 68, 85.6, 9], [188, 81.6, 91.2, 77.6, 95.2, 9], [208, 91.2, 100.8, 87.2, 104.8, 9], [228, 100.8, 110.4, 96.8, 114.4, 9], [248, 110.4, 120, 106.4, 124, 9]], "t": [{ "x": 134, "y": 92, "s": "Bearish Engulfing", "c": "bear" }] }, "def": "Bearish engulfing terdiri dari candle naik yang diikuti candle turun lebih besar yang menelan body-nya. Pola ini muncul setelah tren naik dan menandakan penjual mengambil alih.", "rules": ["Dua candle; tren sebelumnya menaik.", "Candle pertama naik, diikuti candle turun yang lebih besar.", "Body candle turun menelan body candle sebelumnya."], "entry": "Jual setelah pola selesai atau saat breakdown.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 79% dari waktu, peringkat frekuensi 11, peringkat kinerja keseluruhan 91 dari 103.", "trap": "Menjual saat candle penelan muncul jauh dari resistance.", "src": "ThePatternSite \u2013 Bearish Engulfing", "url": "https://thepatternsite.com/BearEngulfing.html", "kw": "engulfing menelan" }, { "id": "cs-piercing", "name": "Piercing Line (Garis Penembus)", "bias": "bullish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 84, 112, 80, 116, 12], [142, 118, 92, 88, 122, 12], [168, 88, 78.4, 74.4, 92, 9], [188, 78.4, 68.8, 64.8, 82.4, 9], [208, 68.8, 59.2, 55.2, 72.8, 9], [228, 59.2, 49.6, 45.6, 63.2, 9], [248, 49.6, 40, 36, 53.6, 9]], "t": [{ "x": 134, "y": 136, "s": "Piercing Line", "c": "bull" }] }, "def": "Piercing line muncul setelah tren turun: candle turun panjang diikuti candle naik yang dibuka di bawah low sebelumnya lalu ditutup di atas titik tengah body candle pertama.", "rules": ["Dua candle; tren sebelumnya menurun.", "Candle kedua dibuka di bawah low candle pertama.", "Candle kedua ditutup di atas tengah body candle pertama tetapi di bawah open-nya."], "entry": "Beli setelah konfirmasi.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 64% dari waktu, peringkat frekuensi 40, peringkat kinerja keseluruhan 13 dari 103.", "trap": "Menyamakan piercing dengan engulfing; piercing tidak menutup di atas open candle pertama.", "src": "ThePatternSite \u2013 Piercing Pattern", "url": "https://thepatternsite.com/Piercing.html", "kw": "piercing" }, { "id": "cs-darkcloud", "name": "Dark Cloud Cover (Selubung Awan Gelap)", "bias": "bearish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [122, 62, 36, 32, 66, 12], [142, 30, 54, 26, 58, 12], [168, 58, 69.6, 54, 73.6, 9], [188, 69.6, 81.2, 65.6, 85.2, 9], [208, 81.2, 92.8, 77.2, 96.8, 9], [228, 92.8, 104.4, 88.8, 108.4, 9], [248, 104.4, 116, 100.4, 120, 9]], "t": [{ "x": 134, "y": 82, "s": "Dark Cloud Cover", "c": "bear" }] }, "def": "Dark cloud cover muncul setelah tren naik: candle naik diikuti candle turun yang dibuka di atas high sebelumnya lalu ditutup masuk ke bawah titik tengah body candle pertama.", "rules": ["Dua candle; tren sebelumnya menaik.", "Candle kedua dibuka di atas high candle pertama.", "Candle kedua ditutup di bawah tengah body candle pertama."], "entry": "Jual setelah konfirmasi.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 60% dari waktu, peringkat frekuensi 46, peringkat kinerja keseluruhan 22 dari 103.", "trap": "Menganggap penetrasi dangkal sebagai dark cloud cover.", "src": "ThePatternSite \u2013 Dark Cloud Cover", "url": "https://thepatternsite.com/DarkCloudCover.html", "kw": "dark cloud" }, { "id": "cs-bull-harami", "name": "Bullish Harami (Harami Bullish)", "bias": "bullish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 82, 114, 78, 118, 14], [142, 106, 92, 88, 110, 9], [168, 90, 80, 76, 94, 9], [188, 80, 70, 66, 84, 9], [208, 70, 60, 56, 74, 9], [228, 60, 50, 46, 64, 9], [248, 50, 40, 36, 54, 9]], "t": [{ "x": 134, "y": 134, "s": "Bullish Harami", "c": "bull" }] }, "def": "Bullish harami terdiri dari candle turun panjang yang diikuti candle kecil yang berada di dalam body candle pertama. Pola ini menunjukkan momentum turun mulai melemah.", "rules": ["Dua candle; tren sebelumnya menurun.", "Candle pertama turun panjang.", "Candle kedua kecil dan berada di dalam body candle pertama."], "entry": "Beli setelah breakout di atas high candle pertama.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 53% dari waktu, peringkat frekuensi 25, peringkat kinerja keseluruhan 38 dari 103.", "trap": "Masuk sebelum ada konfirmasi breakout.", "src": "ThePatternSite \u2013 Bullish Harami", "url": "https://thepatternsite.com/HaramiBull.html", "kw": "harami" }, { "id": "cs-bear-harami", "name": "Bearish Harami (Harami Bearish)", "bias": "bearish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [122, 66, 34, 30, 70, 14], [142, 44, 56, 40, 60, 9], [168, 58, 69.6, 54, 73.6, 9], [188, 69.6, 81.2, 65.6, 85.2, 9], [208, 81.2, 92.8, 77.2, 96.8, 9], [228, 92.8, 104.4, 88.8, 108.4, 9], [248, 104.4, 116, 100.4, 120, 9]], "t": [{ "x": 134, "y": 86, "s": "Bearish Harami", "c": "bear" }] }, "def": "Bearish harami terdiri dari candle naik panjang diikuti candle kecil di dalam body-nya, muncul setelah tren naik. Pola ini menandakan momentum naik mulai mereda.", "rules": ["Dua candle; tren sebelumnya menaik.", "Candle pertama naik panjang.", "Candle kedua kecil dan berada di dalam body candle pertama."], "entry": "Jual setelah breakdown di bawah low candle pertama.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bullish 53% dari waktu, peringkat frekuensi 26, peringkat kinerja keseluruhan 72 dari 103.", "trap": "Menganggap harami sebagai sinyal pembalikan pasti.", "src": "ThePatternSite \u2013 Bearish Harami", "url": "https://thepatternsite.com/HaramiBear.html", "kw": "harami" }, { "id": "cs-harami-cross", "name": "Harami Cross (Harami Silang)", "bias": "bilateral", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 82, 114, 78, 118, 14], [142, 100, 100, 90, 110, 11], [168, 92, 81.6, 77.6, 96, 9], [188, 81.6, 71.2, 67.2, 85.6, 9], [208, 71.2, 60.8, 56.8, 75.2, 9], [228, 60.8, 50.4, 46.4, 64.8, 9], [248, 50.4, 40, 36, 54.4, 9]], "t": [{ "x": 134, "y": 134, "s": "Harami Cross", "c": "bull" }] }, "def": "Harami cross adalah harami yang candle keduanya berupa doji di dalam body candle pertama. Doji memperkuat kesan bahwa momentum sebelumnya sedang berhenti.", "rules": ["Candle pertama panjang.", "Candle kedua doji yang berada di dalam body candle pertama.", "Ada versi bullish (setelah tren turun) dan bearish (setelah tren naik)."], "entry": "Tunggu konfirmasi breakout dari rentang candle pertama.", "sl": "Di luar sisi berlawanan pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Harami Cross: hasil uji kelanjutan bearish 55% dari waktu; Bearish Harami Cross: kelanjutan bullish 57%. Hasil uji berbeda dari teori.", "trap": "Menganggap harami cross sebagai pembalikan pasti.", "src": "ThePatternSite \u2013 Bullish Harami Cross", "url": "https://thepatternsite.com/HaramiCrossBull.html", "kw": "harami cross" }, { "id": "cs-tweezer-top", "name": "Tweezer Top (Puncak Pinset)", "bias": "bearish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [122, 60, 40, 18, 64, 11], [142, 42, 62, 18, 66, 11], [168, 66, 76.8, 62, 80.8, 9], [188, 76.8, 87.6, 72.8, 91.6, 9], [208, 87.6, 98.4, 83.6, 102.4, 9], [228, 98.4, 109.2, 94.4, 113.2, 9], [248, 109.2, 120, 105.2, 124, 9]], "l": [{ "a": [110, 18, 156, 18], "c": "bear" }], "t": [{ "x": 134, "y": 84, "s": "Tweezer Top", "c": "bear" }] }, "def": "Tweezer top adalah dua candle berurutan dengan high yang hampir sama setelah tren naik. Level high yang sama menunjukkan resistance yang bertahan.", "rules": ["Dua candle dengan high hampir sama.", "Muncul setelah tren naik.", "Candle pertama biasanya naik, kedua turun."], "entry": "Jual setelah breakdown di bawah low pola.", "sl": "Di atas high kembar.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bullish 56% dari waktu, peringkat frekuensi 35, peringkat kinerja keseluruhan 81 dari 103.", "trap": "Menganggap dua high sama pasti menjadi puncak.", "src": "ThePatternSite \u2013 Tweezers Top", "url": "https://thepatternsite.com/TweezersTop.html", "kw": "tweezer pinset" }, { "id": "cs-tweezer-bottom", "name": "Tweezer Bottom (Dasar Pinset)", "bias": "bullish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 86, 108, 82, 130, 11], [142, 106, 86, 82, 130, 11], [168, 84, 74.4, 70.4, 88, 9], [188, 74.4, 64.8, 60.8, 78.4, 9], [208, 64.8, 55.2, 51.2, 68.8, 9], [228, 55.2, 45.6, 41.6, 59.2, 9], [248, 45.6, 36, 32, 49.6, 9]], "l": [{ "a": [110, 130, 156, 130], "c": "bull" }], "t": [{ "x": 134, "y": 72, "s": "Tweezer Bottom", "c": "bull" }] }, "def": "Tweezer bottom adalah dua candle berurutan dengan low yang hampir sama setelah tren turun. Level low yang sama menunjukkan support yang bertahan.", "rules": ["Dua candle dengan low hampir sama.", "Muncul setelah tren turun."], "entry": "Beli setelah breakout di atas high pola.", "sl": "Di bawah low kembar.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bearish 52% dari waktu, peringkat frekuensi 39, peringkat kinerja keseluruhan 44 dari 103.", "trap": "Membeli hanya karena dua low sama tanpa konfirmasi.", "src": "ThePatternSite \u2013 Tweezers Bottom", "url": "https://thepatternsite.com/TweezersBottom.html", "kw": "tweezer pinset" }, { "id": "cs-kicking-bull", "name": "Bullish Kicking (Tendangan Bullish)", "bias": "bullish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 92, 112, 92, 112, 12], [144, 66, 44, 44, 66, 12], [170, 46, 41.2, 37.2, 50, 9], [189.6, 41.2, 36.4, 32.4, 45.2, 9], [209.2, 36.4, 31.6, 27.6, 40.4, 9], [228.8, 31.6, 26.8, 22.8, 35.6, 9], [248.4, 26.8, 22, 18, 30.8, 9]], "t": [{ "x": 134, "y": 132, "s": "Kicking (gap naik)", "c": "bull" }] }, "def": "Bullish kicking terdiri dari marubozu turun diikuti gap naik lalu marubozu naik. Gap di antara keduanya menunjukkan perubahan sentimen yang tajam.", "rules": ["Dua marubozu berlawanan arah.", "Ada gap naik di antara keduanya.", "Muncul setelah tren turun."], "entry": "Beli setelah pola selesai.", "sl": "Di bawah low marubozu naik.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 53% dari waktu, peringkat frekuensi 100, peringkat kinerja keseluruhan 96 dari 103. Pola ini langka.", "trap": "Mengabaikan bahwa pola ini jarang dan hasil ujinya mendekati acak.", "src": "ThePatternSite \u2013 Bullish Kicking", "url": "https://thepatternsite.com/KickingBull.html", "kw": "kicking" }, { "id": "cs-kicking-bear", "name": "Bearish Kicking (Tendangan Bearish)", "bias": "bearish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [122, 56, 36, 36, 56, 12], [144, 84, 106, 84, 106, 12], [170, 104, 109.2, 100, 113.2, 9], [189.6, 109.2, 114.4, 105.2, 118.4, 9], [209.2, 114.4, 119.6, 110.4, 123.6, 9], [228.8, 119.6, 124.8, 115.6, 128.8, 9], [248.4, 124.8, 130, 120.8, 134, 9]], "t": [{ "x": 134, "y": 20, "s": "Kicking (gap turun)", "c": "bear" }] }, "def": "Bearish kicking terdiri dari marubozu naik diikuti gap turun lalu marubozu turun. Pola ini menunjukkan perubahan sentimen tajam ke arah turun.", "rules": ["Dua marubozu berlawanan arah.", "Ada gap turun di antara keduanya.", "Muncul setelah tren naik."], "entry": "Jual setelah pola selesai.", "sl": "Di atas high marubozu turun.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 54% dari waktu, peringkat frekuensi 102, peringkat kinerja keseluruhan 102 dari 103.", "trap": "Mengandalkan pola langka ini tanpa konfirmasi.", "src": "ThePatternSite \u2013 Bearish Kicking", "url": "https://thepatternsite.com/KickingBear.html", "kw": "kicking" }, { "id": "cs-matching-low", "name": "Matching Low (Dasar Sama)", "bias": "bullish", "type": "Reversal", "group": "Dua Candle", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [122, 88, 112, 84, 116, 12], [142, 100, 112, 96, 116, 12], [168, 100, 89.2, 85.2, 104, 9], [188, 89.2, 78.4, 74.4, 93.2, 9], [208, 78.4, 67.6, 63.6, 82.4, 9], [228, 67.6, 56.8, 52.8, 71.6, 9], [248, 56.8, 46, 42, 60.8, 9]], "l": [{ "a": [110, 112, 156, 112], "c": "bull" }], "t": [{ "x": 134, "y": 134, "s": "Matching Low", "c": "bull" }] }, "def": "Matching low adalah dua candle turun berurutan dengan harga close yang sama setelah tren turun. Close yang sama menunjukkan support.", "rules": ["Dua candle turun.", "Close kedua candle sama atau hampir sama.", "Muncul setelah tren turun."], "entry": "Beli setelah breakout ke atas.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bearish 61% dari waktu, peringkat frekuensi 58, peringkat kinerja keseluruhan 8 dari 103.", "trap": "Menganggap matching low pasti berbalik naik.", "src": "ThePatternSite \u2013 Matching Low", "url": "https://thepatternsite.com/MatchingLow.html", "kw": "matching low" }, { "id": "cs-inside-bar", "name": "Inside Bar (Bar Dalam)", "bias": "bilateral", "type": "Konsolidasi / Breakout", "group": "Dua Candle", "d": { "k": [[40, 110, 80, 70, 118, 12], [66, 80, 56, 48, 86, 12], [92, 56, 40, 30, 62, 16], [118, 46, 52, 38, 56, 10], [146, 50, 34, 28, 54, 12], [172, 34, 26, 20, 40, 12]], "l": [{ "a": [76, 30, 136, 30], "c": "faint" }, { "a": [76, 62, 136, 62], "c": "faint" }], "t": [{ "x": 118, "y": 74, "s": "Inside Bar", "c": "sub" }, { "x": 92, "y": 20, "s": "Mother Bar", "c": "sub" }] }, "def": "Inside bar adalah bar yang seluruh rentangnya berada di dalam rentang bar sebelumnya (mother bar). Pola ini menunjukkan jeda atau konsolidasi sebelum breakout.", "rules": ["High lebih rendah dan low lebih tinggi dari bar sebelumnya.", "Tidak ada syarat tren sebelumnya; tren naik 53% dari waktu.", "Bar terakhir tidak boleh berupa doji empat harga."], "entry": "Masuk saat breakout dari rentang mother bar searah tren.", "sl": "Di sisi berlawanan mother bar.", "tp": "Proyeksi rentang mother bar.", "stats": "Statistik Bulkowski (ThePatternSite), Inside Days: break even failure rate 32% (breakout naik), kenaikan rata-rata 10%, mencapai target 80%, peringkat 10/23.", "trap": "Trading kedua arah breakout tanpa melihat tren.", "src": "ThePatternSite \u2013 Inside Days", "url": "https://thepatternsite.com/InsideDays.html", "kw": "inside bar" }, { "id": "cs-outside-bar", "name": "Outside Bar (Bar Luar / Mother Bar Breakout)", "bias": "bilateral", "type": "Volatilitas", "group": "Dua Candle", "d": { "k": [[40, 100, 80, 74, 106, 12], [66, 80, 64, 58, 86, 12], [92, 64, 56, 48, 70, 11], [118, 60, 40, 22, 86, 16], [146, 42, 30, 24, 48, 12], [172, 30, 22, 16, 36, 12]], "t": [{ "x": 118, "y": 104, "s": "Outside Bar", "c": "sub" }] }, "def": "Outside bar adalah bar yang rentangnya menutupi seluruh rentang bar sebelumnya, dengan high lebih tinggi dan low lebih rendah. Pola ini menunjukkan peningkatan volatilitas.", "rules": ["High lebih tinggi dan low lebih rendah dari bar sebelumnya.", "Tidak ada syarat tren sebelumnya.", "Bar pertama tidak boleh berupa doji empat harga."], "entry": "Ikuti arah close outside bar atau breakout lanjutannya.", "sl": "Di sisi berlawanan outside bar.", "tp": "Proyeksi rentang outside bar.", "stats": "Statistik Bulkowski (ThePatternSite), Outside Days: break even failure rate 32% (breakout naik), kenaikan rata-rata 10%, mencapai target 82%, peringkat 6/23.", "trap": "Salah membaca outside bar sebagai pembalikan pasti.", "src": "ThePatternSite \u2013 Outside Days", "url": "https://thepatternsite.com/OutsideDays.html", "kw": "outside bar" }, { "id": "cs-morning", "name": "Morning Star (Bintang Pagi)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 86, 112, 82, 116, 12], [140, 120, 122, 116, 128, 9], [160, 116, 90, 86, 120, 12], [186, 86, 74.5, 70.5, 90, 9], [206.5, 74.5, 63, 59, 78.5, 9], [227, 63, 51.5, 47.5, 67, 9], [247.5, 51.5, 40, 36, 55.5, 9]], "t": [{ "x": 140, "y": 142, "s": "Morning Star", "c": "bull" }] }, "def": "Morning star adalah pola tiga candle setelah tren turun: candle turun panjang, candle body kecil yang gap di bawahnya, lalu candle naik panjang yang ditutup masuk ke dalam body candle pertama.", "rules": ["Tiga candle; tren sebelumnya menurun.", "Candle pertama turun panjang.", "Candle kedua body kecil, body-nya gap di bawah body sebelumnya.", "Candle ketiga naik panjang dan ditutup minimal di tengah body candle pertama."], "entry": "Beli setelah candle ketiga ditutup.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 78% dari waktu, peringkat frekuensi 66, peringkat kinerja keseluruhan 12 dari 103.", "trap": "Masuk sebelum candle ketiga selesai.", "src": "ThePatternSite \u2013 Morning Star", "url": "https://thepatternsite.com/MorningStar.html", "kw": "morning star bintang pagi" }, { "id": "cs-evening", "name": "Evening Star (Bintang Senja)", "bias": "bearish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 62, 36, 32, 66, 12], [140, 26, 24, 20, 32, 9], [160, 32, 58, 28, 62, 12], [186, 62, 75.5, 58, 79.5, 9], [206.5, 75.5, 89, 71.5, 93, 9], [227, 89, 102.5, 85, 106.5, 9], [247.5, 102.5, 116, 98.5, 120, 9]], "t": [{ "x": 140, "y": 12, "s": "Evening Star", "c": "bear" }] }, "def": "Evening star adalah pola tiga candle setelah tren naik: candle naik panjang, candle body kecil yang gap di atasnya, lalu candle turun panjang yang ditutup masuk ke body candle pertama.", "rules": ["Tiga candle; tren sebelumnya menaik.", "Candle pertama naik panjang.", "Candle kedua body kecil dengan gap di atas.", "Candle ketiga turun panjang dan ditutup jauh ke dalam body candle pertama."], "entry": "Jual setelah candle ketiga ditutup.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 72% dari waktu, peringkat frekuensi 71, peringkat kinerja keseluruhan 4 dari 103.", "trap": "Menjual sebelum candle ketiga mengonfirmasi.", "src": "ThePatternSite \u2013 Evening Star", "url": "https://thepatternsite.com/EveningStar.html", "kw": "evening star" }, { "id": "cs-morning-doji", "name": "Morning Doji Star (Bintang Doji Pagi)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 86, 112, 82, 116, 12], [140, 122, 122, 116, 128, 10], [160, 116, 90, 86, 120, 12], [186, 86, 74.5, 70.5, 90, 9], [206.5, 74.5, 63, 59, 78.5, 9], [227, 63, 51.5, 47.5, 67, 9], [247.5, 51.5, 40, 36, 55.5, 9]], "t": [{ "x": 140, "y": 142, "s": "Morning Doji Star", "c": "bull" }] }, "def": "Morning doji star mirip morning star, tetapi candle tengahnya adalah doji. Doji menandakan keraguan setelah tekanan jual, lalu candle ketiga mengonfirmasi pembalikan.", "rules": ["Candle pertama turun panjang.", "Candle kedua doji yang gap di bawah.", "Candle ketiga naik panjang menutup ke dalam body candle pertama."], "entry": "Beli setelah candle ketiga ditutup.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 76% dari waktu, peringkat frekuensi 78, peringkat kinerja keseluruhan 25 dari 103.", "trap": "Mengabaikan syarat gap pada doji.", "src": "ThePatternSite \u2013 Morning Doji Star", "url": "https://thepatternsite.com/MorningDojiStar.html", "kw": "morning doji star" }, { "id": "cs-evening-doji", "name": "Evening Doji Star (Bintang Doji Senja)", "bias": "bearish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 62, 36, 32, 66, 12], [140, 24, 24, 18, 30, 10], [160, 32, 58, 28, 62, 12], [186, 62, 75.5, 58, 79.5, 9], [206.5, 75.5, 89, 71.5, 93, 9], [227, 89, 102.5, 85, 106.5, 9], [247.5, 102.5, 116, 98.5, 120, 9]], "t": [{ "x": 140, "y": 12, "s": "Evening Doji Star", "c": "bear" }] }, "def": "Evening doji star mirip evening star dengan doji sebagai candle tengah. Doji di puncak menunjukkan momentum naik berhenti sebelum candle turun mengonfirmasi.", "rules": ["Candle pertama naik panjang.", "Candle kedua doji yang gap di atas.", "Candle ketiga turun panjang menutup ke dalam body candle pertama."], "entry": "Jual setelah candle ketiga ditutup.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 71% dari waktu, peringkat frekuensi 81, peringkat kinerja keseluruhan 30 dari 103.", "trap": "Menjual hanya karena ada doji tanpa candle ketiga.", "src": "ThePatternSite \u2013 Evening Doji Star", "url": "https://thepatternsite.com/EveningDojiStar.html", "kw": "evening doji star" }, { "id": "cs-3ws", "name": "Three White Soldiers (Tiga Prajurit Putih)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 45.3, 18, 49.3, 9], [52, 45.3, 68.7, 41.3, 72.7, 9], [84, 68.7, 92, 64.7, 96, 9], [96, 104, 80, 76, 108, 12], [116, 84, 60, 56, 88, 12], [136, 64, 40, 36, 68, 12], [162, 42, 37, 33, 46, 9], [185.5, 37, 32, 28, 41, 9], [209, 32, 27, 23, 36, 9], [232.5, 27, 22, 18, 31, 9]], "t": [{ "x": 116, "y": 124, "s": "Three White Soldiers", "c": "bull" }] }, "def": "Three white soldiers adalah tiga candle naik panjang berturut-turut setelah tren turun, masing-masing ditutup lebih tinggi dari sebelumnya. Pola ini menunjukkan pembeli mengambil kendali.", "rules": ["Tiga candle naik panjang berturut-turut.", "Setiap candle ditutup lebih tinggi.", "Muncul setelah tren turun."], "entry": "Beli setelah candle ketiga, sebaiknya pada pullback.", "sl": "Di bawah low candle pertama.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 82% dari waktu, peringkat frekuensi 67, peringkat kinerja keseluruhan 32 dari 103.", "trap": "Mengejar beli setelah tiga candle panjang saat harga sudah jenuh.", "src": "ThePatternSite \u2013 Three White Soldiers", "url": "https://thepatternsite.com/ThreeWhiteSoldiers.html", "kw": "three white soldiers" }, { "id": "cs-3bc", "name": "Three Black Crows (Tiga Gagak Hitam)", "bias": "bearish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 98.7, 94.7, 126, 9], [52, 98.7, 75.3, 71.3, 102.7, 9], [84, 75.3, 52, 48, 79.3, 9], [96, 40, 64, 36, 68, 12], [116, 60, 84, 56, 88, 12], [136, 80, 104, 76, 108, 12], [162, 104, 110.5, 100, 114.5, 9], [185.5, 110.5, 117, 106.5, 121, 9], [209, 117, 123.5, 113, 127.5, 9], [232.5, 123.5, 130, 119.5, 134, 9]], "t": [{ "x": 116, "y": 26, "s": "Three Black Crows", "c": "bear" }] }, "def": "Three black crows adalah tiga candle turun panjang berturut-turut setelah tren naik, masing-masing ditutup lebih rendah. Pola ini menunjukkan penjual mengambil kendali.", "rules": ["Tiga candle turun panjang berturut-turut.", "Setiap candle ditutup lebih rendah.", "Muncul setelah tren naik."], "entry": "Jual setelah candle ketiga, sebaiknya pada pullback.", "sl": "Di atas high candle pertama.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 78% dari waktu, peringkat frekuensi 60, peringkat kinerja keseluruhan 3 dari 103.", "trap": "Menjual setelah penurunan panjang saat harga sudah oversold.", "src": "ThePatternSite \u2013 Three Black Crows", "url": "https://thepatternsite.com/ThreeBlackCrows.html", "kw": "three black crows" }, { "id": "cs-3iu", "name": "Three Inside Up (Tiga Dalam Naik)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 84, 114, 80, 118, 14], [140, 106, 94, 90, 110, 9], [160, 96, 70, 66, 100, 12], [186, 68, 60, 56, 72, 9], [206.5, 60, 52, 48, 64, 9], [227, 52, 44, 40, 56, 9], [247.5, 44, 36, 32, 48, 9]], "t": [{ "x": 140, "y": 134, "s": "Three Inside Up", "c": "bull" }] }, "def": "Three inside up adalah bullish harami yang dikonfirmasi oleh candle ketiga yang ditutup di atas high candle pertama. Pola ini mengubah harami menjadi sinyal pembalikan yang lebih jelas.", "rules": ["Dua candle pertama membentuk bullish harami.", "Candle ketiga naik dan ditutup di atas candle pertama."], "entry": "Beli setelah candle ketiga ditutup.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 65% dari waktu, peringkat frekuensi 31, peringkat kinerja keseluruhan 20 dari 103.", "trap": "Masuk pada harami sebelum candle ketiga mengonfirmasi.", "src": "ThePatternSite \u2013 Three Inside Up", "url": "https://thepatternsite.com/ThreeInsideUp.html", "kw": "three inside up" }, { "id": "cs-3id", "name": "Three Inside Down (Tiga Dalam Turun)", "bias": "bearish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 64, 34, 30, 68, 14], [140, 42, 54, 38, 58, 9], [160, 52, 80, 48, 84, 12], [186, 82, 91.5, 78, 95.5, 9], [206.5, 91.5, 101, 87.5, 105, 9], [227, 101, 110.5, 97, 114.5, 9], [247.5, 110.5, 120, 106.5, 124, 9]], "t": [{ "x": 140, "y": 100, "s": "Three Inside Down", "c": "bear" }] }, "def": "Three inside down adalah bearish harami yang dikonfirmasi candle ketiga yang ditutup di bawah low candle pertama.", "rules": ["Dua candle pertama membentuk bearish harami.", "Candle ketiga turun dan ditutup di bawah candle pertama."], "entry": "Jual setelah candle ketiga ditutup.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 60% dari waktu, peringkat frekuensi 33, peringkat kinerja keseluruhan 56 dari 103.", "trap": "Menjual sebelum konfirmasi.", "src": "ThePatternSite \u2013 Three Inside Down", "url": "https://thepatternsite.com/ThreeInsideDown.html", "kw": "three inside down" }, { "id": "cs-3ou", "name": "Three Outside Up (Tiga Luar Naik)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 88, 106, 84, 110, 11], [140, 112, 76, 72, 116, 13], [160, 78, 58, 54, 82, 12], [186, 56, 49.5, 45.5, 60, 9], [206.5, 49.5, 43, 39, 53.5, 9], [227, 43, 36.5, 32.5, 47, 9], [247.5, 36.5, 30, 26, 40.5, 9]], "t": [{ "x": 140, "y": 134, "s": "Three Outside Up", "c": "bull" }] }, "def": "Three outside up adalah bullish engulfing yang diikuti candle ketiga yang ditutup lebih tinggi. Candle ketiga mengonfirmasi pembalikan.", "rules": ["Dua candle pertama membentuk bullish engulfing.", "Candle ketiga ditutup lebih tinggi dari candle kedua."], "entry": "Beli setelah candle ketiga ditutup.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 75% dari waktu, peringkat frekuensi 24, peringkat kinerja keseluruhan 34 dari 103.", "trap": "Masuk terlambat setelah candle ketiga yang sudah panjang.", "src": "ThePatternSite \u2013 Three Outside Up", "url": "https://thepatternsite.com/ThreeOutsideUp.html", "kw": "three outside up" }, { "id": "cs-3od", "name": "Three Outside Down (Tiga Luar Turun)", "bias": "bearish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 60, 42, 38, 64, 11], [140, 36, 72, 32, 76, 13], [160, 70, 90, 66, 94, 12], [186, 92, 100, 88, 104, 9], [206.5, 100, 108, 96, 112, 9], [227, 108, 116, 104, 120, 9], [247.5, 116, 124, 112, 128, 9]], "t": [{ "x": 140, "y": 22, "s": "Three Outside Down", "c": "bear" }] }, "def": "Three outside down adalah bearish engulfing yang diikuti candle ketiga yang ditutup lebih rendah, mengonfirmasi pembalikan turun.", "rules": ["Dua candle pertama membentuk bearish engulfing.", "Candle ketiga ditutup lebih rendah dari candle kedua."], "entry": "Jual setelah candle ketiga ditutup.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 69% dari waktu, peringkat frekuensi 21, peringkat kinerja keseluruhan 39 dari 103.", "trap": "Menjual terlambat setelah candle ketiga panjang.", "src": "ThePatternSite \u2013 Three Outside Down", "url": "https://thepatternsite.com/ThreeOutsideDown.html", "kw": "three outside down" }, { "id": "cs-abb", "name": "Abandoned Baby Bullish (Bayi Terbengkalai Bullish)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 39.5, 18, 43.5, 9], [44, 39.5, 57, 35.5, 61, 9], [68, 57, 74.5, 53, 78.5, 9], [92, 74.5, 92, 70.5, 96, 9], [120, 86, 112, 82, 116, 12], [142, 126, 126, 122, 132, 10], [164, 112, 90, 86, 116, 12], [190, 86, 75, 71, 90, 9], [209.5, 75, 64, 60, 79, 9], [229, 64, 53, 49, 68, 9], [248.5, 53, 42, 38, 57, 9]], "t": [{ "x": 142, "y": 112, "s": "Doji pulau", "c": "bull" }] }, "def": "Abandoned baby bullish adalah pola tiga candle: candle turun, doji yang terpisah gap di bawahnya, lalu candle naik yang gap di atas doji. Doji tampak seperti pulau yang ditinggalkan.", "rules": ["Candle pertama turun.", "Candle kedua doji dengan gap dari candle pertama dan ketiga.", "Candle ketiga naik."], "entry": "Beli setelah candle ketiga.", "sl": "Di bawah low doji.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 70% dari waktu, peringkat frekuensi 92, peringkat kinerja keseluruhan 9 dari 103.", "trap": "Pola sangat langka; jangan dipaksakan pada doji tanpa gap.", "src": "ThePatternSite \u2013 Bullish Abandoned Baby", "url": "https://thepatternsite.com/AbandonBabyBull.html", "kw": "abandoned baby" }, { "id": "cs-abbear", "name": "Abandoned Baby Bearish (Bayi Terbengkalai Bearish)", "bias": "bearish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 104.5, 100.5, 126, 9], [44, 104.5, 87, 83, 108.5, 9], [68, 87, 69.5, 65.5, 91, 9], [92, 69.5, 52, 48, 73.5, 9], [120, 62, 36, 32, 66, 12], [142, 20, 20, 14, 26, 10], [164, 36, 58, 32, 62, 12], [190, 62, 75.5, 58, 79.5, 9], [209.5, 75.5, 89, 71.5, 93, 9], [229, 89, 102.5, 85, 106.5, 9], [248.5, 102.5, 116, 98.5, 120, 9]], "t": [{ "x": 142, "y": 40, "s": "Doji pulau", "c": "bear" }] }, "def": "Abandoned baby bearish adalah kebalikannya: candle naik, doji yang gap di atasnya, lalu candle turun yang gap di bawah doji.", "rules": ["Candle pertama naik.", "Candle kedua doji dengan gap di kedua sisi.", "Candle ketiga turun."], "entry": "Jual setelah candle ketiga.", "sl": "Di atas high doji.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 69% dari waktu, peringkat frekuensi 96, peringkat kinerja keseluruhan 64 dari 103.", "trap": "Menganggap doji tanpa gap sebagai abandoned baby.", "src": "ThePatternSite \u2013 Bearish Abandoned Baby", "url": "https://thepatternsite.com/AbandonBaby.html", "kw": "abandoned baby" }, { "id": "cs-r3m", "name": "Rising Three Methods (Tiga Metode Naik)", "bias": "bullish", "type": "Continuation", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 87, 83, 126, 9], [68, 87, 52, 48, 91, 9], [76, 96, 40, 36, 100, 14], [96, 46, 58, 42, 62, 9], [112, 56, 68, 52, 72, 9], [128, 66, 76, 62, 80, 9], [150, 72, 26, 22, 76, 14], [176, 30, 20, 16, 34, 12]], "t": [{ "x": 112, "y": 98, "s": "Rising Three Methods", "c": "bull" }] }, "def": "Rising three methods adalah pola kelanjutan: candle naik panjang, diikuti beberapa candle kecil yang turun di dalam rentangnya, lalu candle naik panjang yang ditutup di atas close candle pertama.", "rules": ["Candle pertama naik panjang dalam tren naik.", "Beberapa candle kecil bergerak turun di dalam rentang candle pertama.", "Candle terakhir naik panjang dan ditutup di atas close candle pertama."], "entry": "Beli saat candle terakhir mengonfirmasi.", "sl": "Di bawah low pola.", "tp": "Kelanjutan tren naik.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 74% dari waktu, peringkat frekuensi 88, peringkat kinerja keseluruhan 94 dari 103.", "trap": "Menganggap koreksi kecil di tengah pola sebagai pembalikan.", "src": "ThePatternSite \u2013 Rising Three Methods", "url": "https://thepatternsite.com/Rising3Methods.html", "kw": "rising three methods" }, { "id": "cs-f3m", "name": "Falling Three Methods (Tiga Metode Turun)", "bias": "bearish", "type": "Continuation", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 57, 18, 61, 9], [68, 57, 92, 53, 96, 9], [76, 44, 100, 40, 104, 14], [96, 94, 82, 78, 98, 9], [112, 84, 72, 68, 88, 9], [128, 74, 64, 60, 78, 9], [150, 68, 114, 64, 118, 14], [176, 112, 124, 108, 128, 12]], "t": [{ "x": 112, "y": 50, "s": "Falling Three Methods", "c": "bear" }] }, "def": "Falling three methods adalah pola kelanjutan turun: candle turun panjang, beberapa candle kecil naik di dalam rentangnya, lalu candle turun panjang yang ditutup di bawah close candle pertama.", "rules": ["Candle pertama turun panjang dalam tren turun.", "Beberapa candle kecil naik di dalam rentang candle pertama.", "Candle terakhir turun panjang ditutup di bawah close candle pertama."], "entry": "Jual saat candle terakhir mengonfirmasi.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren turun.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 71% dari waktu, peringkat frekuensi 91, peringkat kinerja keseluruhan 89 dari 103.", "trap": "Menutup posisi jual terlalu cepat saat candle kecil naik.", "src": "ThePatternSite \u2013 Falling Three Methods", "url": "https://thepatternsite.com/Falling3Methods.html", "kw": "falling three methods" }, { "id": "cs-mathold", "name": "Mat Hold (Pola Mat Hold)", "bias": "bullish", "type": "Continuation", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 87, 83, 126, 9], [68, 87, 52, 48, 91, 9], [76, 96, 38, 34, 100, 14], [98, 30, 44, 26, 48, 9], [114, 42, 54, 38, 58, 9], [130, 52, 62, 48, 66, 9], [152, 60, 24, 20, 64, 14], [176, 28, 18, 14, 32, 12]], "t": [{ "x": 114, "y": 88, "s": "Mat Hold", "c": "bull" }] }, "def": "Mat hold mirip rising three methods, tetapi candle kedua biasanya gap naik dan koreksi kecilnya lebih dangkal. Pola ini merupakan kelanjutan tren naik.", "rules": ["Candle pertama naik panjang.", "Candle kedua sering gap naik.", "Koreksi kecil tetap berada di bagian atas pola.", "Candle terakhir naik menembus high sebelumnya."], "entry": "Beli saat candle terakhir breakout.", "sl": "Di bawah low koreksi.", "tp": "Kelanjutan tren naik.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 78% dari waktu, peringkat frekuensi 93, peringkat kinerja keseluruhan 86 dari 103.", "trap": "Membedakan mat hold dari rising three methods secara keliru.", "src": "ThePatternSite \u2013 Mat Hold", "url": "https://thepatternsite.com/MatHold.html", "kw": "mat hold" }, { "id": "cs-tasuki-up", "name": "Upside Tasuki Gap (Celah Tasuki Naik)", "bias": "bullish", "type": "Continuation", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 122, 87, 83, 126, 9], [68, 87, 52, 48, 91, 9], [76, 100, 60, 56, 104, 12], [100, 46, 24, 20, 50, 12], [120, 30, 44, 26, 48, 10], [144, 42, 20, 16, 46, 12], [168, 24, 16, 12, 28, 12]], "t": [{ "x": 112, "y": 70, "s": "Tasuki Gap", "c": "bull" }] }, "def": "Upside tasuki gap terdiri dari candle naik, candle naik lain yang gap di atasnya, lalu candle turun yang dibuka di dalam body candle kedua dan ditutup di dalam gap tanpa menutupnya sepenuhnya.", "rules": ["Tren naik.", "Gap naik antara dua candle naik.", "Candle ketiga turun masuk ke gap tetapi tidak menutupnya."], "entry": "Beli jika gap tetap terbuka.", "sl": "Di bawah batas bawah gap.", "tp": "Kelanjutan tren naik.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 57% dari waktu, peringkat frekuensi 74, peringkat kinerja keseluruhan 5 dari 103.", "trap": "Menganggap gap yang tertutup penuh sebagai tasuki.", "src": "ThePatternSite \u2013 Upside Tasuki Gap", "url": "https://thepatternsite.com/UpsideTasukiGap.html", "kw": "tasuki gap" }, { "id": "cs-tasuki-down", "name": "Downside Tasuki Gap (Celah Tasuki Turun)", "bias": "bearish", "type": "Continuation", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 57, 18, 61, 9], [68, 57, 92, 53, 96, 9], [76, 40, 80, 36, 84, 12], [100, 94, 116, 90, 120, 12], [120, 110, 96, 92, 114, 10], [144, 98, 122, 94, 126, 12], [168, 120, 130, 116, 134, 12]], "t": [{ "x": 112, "y": 70, "s": "Tasuki Gap", "c": "bear" }] }, "def": "Downside tasuki gap adalah kebalikan upside tasuki gap: gap turun diikuti candle naik yang masuk ke gap tanpa menutupnya.", "rules": ["Tren turun.", "Gap turun antara dua candle turun.", "Candle ketiga naik masuk ke gap tetapi tidak menutupnya."], "entry": "Jual jika gap tetap terbuka.", "sl": "Di atas batas atas gap.", "tp": "Kelanjutan tren turun.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji reversal bullish 54% dari waktu, peringkat frekuensi 68, peringkat kinerja keseluruhan 23 dari 103. Hasil uji berbeda dari teori kelanjutan.", "trap": "Menganggap pola ini pasti melanjutkan penurunan.", "src": "ThePatternSite \u2013 Downside Tasuki Gap", "url": "https://thepatternsite.com/DownsideTasukiGap.html", "kw": "tasuki gap" }, { "id": "cs-sandwich", "name": "Stick Sandwich (Roti Lapis)", "bias": "bullish", "type": "Reversal", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 45.3, 18, 49.3, 9], [52, 45.3, 68.7, 41.3, 72.7, 9], [84, 68.7, 92, 64.7, 96, 9], [100, 86, 112, 82, 116, 12], [120, 104, 92, 88, 108, 12], [140, 96, 112, 92, 116, 12], [166, 100, 87.5, 83.5, 104, 9], [188.5, 87.5, 75, 71, 91.5, 9], [211, 75, 62.5, 58.5, 79, 9], [233.5, 62.5, 50, 46, 66.5, 9]], "l": [{ "a": [90, 112, 152, 112], "c": "bull" }], "t": [{ "x": 120, "y": 134, "s": "Stick Sandwich", "c": "bull" }] }, "def": "Stick sandwich terdiri dari candle turun, candle naik, lalu candle turun lagi yang ditutup di level close yang sama dengan candle pertama. Dua close yang sama membentuk support.", "rules": ["Candle pertama dan ketiga turun dengan close sama.", "Candle tengah naik.", "Muncul setelah tren turun."], "entry": "Beli setelah konfirmasi naik.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): hasil uji kelanjutan bearish 62% dari waktu, peringkat frekuensi 59, peringkat kinerja keseluruhan 14 dari 103.", "trap": "Menganggap support dua close sama pasti bertahan.", "src": "ThePatternSite \u2013 Stick Sandwich", "url": "https://thepatternsite.com/StickSandwich.html", "kw": "stick sandwich" }, { "id": "cs-fakey", "name": "Fakey Setup (Inside Bar False Breakout)", "bias": "bilateral", "type": "Reversal / Likuiditas", "group": "Tiga Candle & Kompleks", "d": { "k": [[20, 22, 45.3, 18, 49.3, 9], [52, 45.3, 68.7, 41.3, 72.7, 9], [84, 68.7, 92, 64.7, 96, 9], [96, 92, 104, 76, 112, 16], [118, 100, 96, 84, 106, 9], [140, 98, 112, 90, 124, 11], [162, 108, 86, 80, 112, 12], [186, 84, 66, 60, 88, 12]], "l": [{ "a": [80, 76, 150, 76], "c": "bull" }], "t": [{ "x": 120, "y": 140, "s": "Inside bar + false break", "c": "bull" }] }, "def": "Fakey adalah false breakout dari pola inside bar: harga awalnya menembus keluar dari inside bar lalu cepat berbalik dan ditutup kembali di dalam rentang mother bar atau inside bar. Pola ini sering dikaitkan dengan perburuan stop.", "rules": ["Selalu dimulai dengan pola inside bar.", "Harga breakout dari inside bar lalu berbalik dan close kembali di dalam rentang.", "Bar false break bisa berupa pin bar atau pola dua bar."], "entry": "Masuk berlawanan arah false break setelah harga kembali ke dalam rentang.", "sl": "Di luar ekstrem false break.", "tp": "Sisi berlawanan mother bar lalu level struktur berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite), Bullish Fakey: break even failure rate 47%, kenaikan rata-rata 22%; Bearish Fakey: break even failure rate 56%, penurunan rata-rata 8%.", "trap": "Masuk sebelum harga benar-benar kembali ke dalam rentang mother bar.", "src": "PriceAction.com (Nial Fuller) \u2013 Fakey", "url": "https://priceaction.com/price-action-university/strategies/fakey/", "kw": "fakey inside bar false breakout" }];
const META = { "num": 4, "title": "Kategori 4: Pola Candlestick Lengkap", "summary": "Pola candlestick satu, dua, dan tiga candle beserta setup price action, disertai hasil uji statistik Bulkowski.", "intro": "Pola candlestick satu, dua, dan tiga candle beserta setup price action, disertai hasil uji statistik Bulkowski.", "bulk": 45 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./c8f01d0c-4125-484f-ad6a-c335897b4144.html", "label": "Chart Pattern" }, "next": { "href": "./57e07e93-7899-41ab-8e2c-1edd9dcc6118.html", "label": "Wyckoff & SMC" } };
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
