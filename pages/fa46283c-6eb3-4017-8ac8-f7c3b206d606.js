globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "cb-longwhiteday", "name": "Long White Day (Hari Putih Panjang)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 120.2, 107.1, 103.2, 124.1, 11], [107, 107.1, 99.2, 95.3, 111, 11], [129, 99.2, 91.4, 87.4, 103.2, 11], [151, 94, 41.5, 37.6, 97.9, 11], [173, 41.5, 33.7, 29.7, 45.5, 11], [195, 33.7, 25.8, 21.9, 37.6, 11]] }, "def": "Long white day adalah candle putih yang sangat tinggi dibanding candle-candle sebelumnya. Candle ini menunjukkan tekanan beli yang kuat sepanjang sesi.", "rules": ["Satu candle putih (close di atas open) yang tinggi.", "Body minimal tiga kali tinggi body rata-rata candle 2\u20133 minggu terakhir.", "Bayangan lebih pendek dari body."], "entry": "Ikuti arah breakout candle; tunggu konfirmasi close berikutnya.", "sl": "Di bawah low candle atau di sisi berlawanan breakout.", "tp": "Kelanjutan gerakan atau resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 58% dari waktu, peringkat frekuensi 10, peringkat kinerja keseluruhan 53 dari 103, pergerakan 10 hari terbaik -6.21% (bear market, breakout turun), target tercapai terbaik 60% (bear market, breakout turun).", "trap": "Menganggap satu candle besar pasti melanjutkan tren tanpa melihat konteks.", "src": "ThePatternSite \u2013 Long White Day", "url": "https://thepatternsite.com/LongWhiteDay.html", "kw": "long white day candle putih panjang" }, { "id": "cb-longblack", "name": "Long Black Day (Hari Hitam Panjang)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 26.1, 39.5, 22, 43.5, 11], [107, 39.5, 47.5, 35.5, 51.5, 11], [129, 47.5, 55.6, 43.5, 59.6, 11], [151, 52.9, 106.5, 48.9, 110.5, 11], [173, 106.5, 113.2, 102.5, 117.2, 11], [195, 113.2, 119.9, 109.2, 124, 11]] }, "def": "Long black day adalah candle hitam yang sangat tinggi dibanding candle sebelumnya, menandakan tekanan jual yang kuat sepanjang sesi.", "rules": ["Satu candle hitam (close di bawah open) yang tinggi.", "Body tiga kali tinggi body rata-rata candle terakhir.", "Bayangan lebih pendek dari body."], "entry": "Ikuti arah breakout candle; tunggu konfirmasi.", "sl": "Di atas high candle atau di sisi berlawanan breakout.", "tp": "Kelanjutan gerakan atau support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 53% dari waktu, peringkat frekuensi 9, peringkat kinerja keseluruhan 19 dari 103, pergerakan 10 hari terbaik 6.3% (bear market, breakout naik), target tercapai terbaik 62% (bull market, breakout naik).", "trap": "Menjual setelah candle panjang tepat di support kuat.", "src": "ThePatternSite \u2013 Long Black Day", "url": "https://thepatternsite.com/LongBlack.html", "kw": "long black day" }, { "id": "cb-whitecandle", "name": "White Candle (Candle Putih Biasa)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 111, 95.3, 87.4, 116.3, 11], [129, 95.3, 84.8, 76.9, 103.2, 11], [151, 84.8, 48.1, 40.2, 90, 11], [173, 48.1, 37.6, 29.7, 56, 11]] }, "def": "White candle adalah candle putih berukuran rata-rata. Bulkowski mengujinya sebagai pola satu candle dan hasilnya hampir acak.", "rules": ["Candle putih berukuran rata-rata.", "Bayangan lebih pendek dari body."], "entry": "Jangan dipakai sendiri; gunakan sebagai konteks bersama pola lain.", "sl": "Di sisi berlawanan arah trade.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 51% dari waktu, peringkat frekuensi 4, peringkat kinerja keseluruhan 68 dari 103, pergerakan 10 hari terbaik -4.82% (bear market, breakout turun), target tercapai terbaik 81% (bull market, breakout naik).", "trap": "Mengambil keputusan hanya dari warna satu candle.", "src": "ThePatternSite \u2013 White Candle", "url": "https://thepatternsite.com/WhiteCandle.html", "kw": "" }, { "id": "cb-blkcandle", "name": "Black Candle (Candle Hitam Biasa)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 35, 50.7, 29.7, 58.6, 11], [129, 50.7, 61.2, 42.8, 69.1, 11], [151, 61.2, 97.9, 56, 105.8, 11], [173, 97.9, 108.4, 90, 116.3, 11]] }, "def": "Black candle adalah candle hitam berukuran rata-rata. Hasil uji Bulkowski menunjukkan perilakunya hampir acak.", "rules": ["Candle hitam berukuran rata-rata.", "Bayangan lebih pendek dari tinggi body."], "entry": "Jangan dipakai sendiri; gunakan bersama konteks tren dan level.", "sl": "Di sisi berlawanan arah trade.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 52% dari waktu, peringkat frekuensi 3, peringkat kinerja keseluruhan 82 dari 103, pergerakan 10 hari terbaik -6% (bear market, breakout turun), target tercapai terbaik 84% (bear market, breakout turun).", "trap": "Mengambil keputusan hanya dari warna satu candle.", "src": "ThePatternSite \u2013 Black Candle", "url": "https://thepatternsite.com/BlkCandle.html", "kw": "" }, { "id": "cb-shortwhitecandle", "name": "Short White Candle (Candle Putih Pendek)", "bias": "bilateral", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 107.8, 83.6, 77.5, 113.8, 11], [129, 83.6, 65.4, 59.4, 89.6, 11], [151, 65.4, 50.3, 47.3, 68.5, 11], [173, 50.3, 38.2, 32.2, 56.4, 11]] }, "def": "Short white candle adalah candle putih pendek dengan bayangan pendek. Ini menunjukkan gerakan harga yang terbatas dalam satu sesi.", "rules": ["Candle putih pendek.", "Bayangan atas dan bawah lebih pendek dari body."], "entry": "Tunggu breakout dari rentang candle.", "sl": "Di sisi berlawanan rentang.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal 52% dari waktu, peringkat frekuensi 54, peringkat kinerja keseluruhan 85 dari 103, pergerakan 10 hari terbaik -2.62% (bear market, breakout turun), target tercapai terbaik 95% (bull market, breakout naik).", "trap": "Menganggap candle pendek sebagai sinyal arah.", "src": "ThePatternSite \u2013 Short White Candle", "url": "https://thepatternsite.com/ShortWhiteCandle.html", "kw": "" }, { "id": "cb-blkcandleshort", "name": "Short Black Candle (Candle Hitam Pendek)", "bias": "bilateral", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 38.2, 62.4, 32.2, 68.5, 11], [129, 62.4, 80.6, 56.4, 86.6, 11], [151, 80.6, 95.7, 77.5, 98.7, 11], [173, 95.7, 107.8, 89.6, 113.8, 11]] }, "def": "Short black candle adalah candle hitam pendek dengan bayangan pendek, menandakan sesi dengan rentang sempit.", "rules": ["Candle hitam pendek.", "Bayangan atas dan bawah lebih pendek dari tinggi body."], "entry": "Tunggu breakout dari rentang candle.", "sl": "Di sisi berlawanan rentang.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal 52% dari waktu, peringkat frekuensi 50, peringkat kinerja keseluruhan 66 dari 103, pergerakan 10 hari terbaik 3.61% (bear market, breakout naik), target tercapai terbaik 95% (breakout naik).", "trap": "Menganggap candle pendek sebagai sinyal arah.", "src": "ThePatternSite \u2013 Short Black Candle", "url": "https://thepatternsite.com/BlkCandleShort.html", "kw": "" }, { "id": "cb-closingwhitemarubozu", "name": "Closing White Marubozu (Marubozu Putih Penutup)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 28, 46.6, 23.3, 51.3, 11], [118, 46.6, 65.2, 41.9, 69.9, 11], [140, 65.2, 83.9, 60.6, 88.5, 11], [162, 83.9, 102.5, 79.2, 107.2, 11], [184, 111.8, 59, 59, 122.7, 11]] }, "def": "Closing white marubozu adalah candle putih tinggi yang ditutup tepat di harga tertinggi, dengan bayangan bawah tetapi tanpa bayangan atas.", "rules": ["Candle putih tinggi.", "Ada bayangan bawah tetapi tidak ada bayangan atas (close di high)."], "entry": "Ikuti breakout sesuai hasil uji; perhatikan tren sebelumnya.", "sl": "Di bawah low candle.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 55% dari waktu, peringkat frekuensi 15, peringkat kinerja keseluruhan 70 dari 103, pergerakan 10 hari terbaik -5.36% (bear market, breakout turun), target tercapai terbaik 73% (bear market, breakout turun).", "trap": "Mengabaikan level support/resistance di sekitar candle.", "src": "ThePatternSite \u2013 Closing White Marubozu", "url": "https://thepatternsite.com/ClosingWhiteMarubozu.html", "kw": "" }, { "id": "cb-closeblkmarubozu", "name": "Closing Black Marubozu (Marubozu Hitam Penutup)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 118, 99.4, 94.7, 122.7, 11], [118, 99.4, 80.8, 76.1, 104.1, 11], [140, 80.8, 62.1, 57.5, 85.4, 11], [162, 62.1, 43.5, 38.8, 66.8, 11], [184, 34.2, 87, 23.3, 87, 11]] }, "def": "Closing black marubozu adalah candle hitam tinggi yang ditutup tepat di harga terendah, dengan bayangan atas tetapi tanpa bayangan bawah.", "rules": ["Candle hitam tinggi.", "Ada bayangan atas tetapi tidak ada bayangan bawah (close di low)."], "entry": "Ikuti breakout sesuai hasil uji; perhatikan tren sebelumnya.", "sl": "Di atas high candle.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 52% dari waktu, peringkat frekuensi 18, peringkat kinerja keseluruhan 43 dari 103, pergerakan 10 hari terbaik 5.82% (bear market, breakout naik), target tercapai terbaik 76% (bull market, breakout naik).", "trap": "Mengabaikan konteks tren.", "src": "ThePatternSite \u2013 Closing Black Marubozu", "url": "https://thepatternsite.com/CloseBlkMarubozu.html", "kw": "" }, { "id": "cb-openwhitemarubozu", "name": "Opening White Marubozu (Marubozu Putih Pembuka)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 29.4, 49.9, 24.3, 55, 11], [118, 49.9, 70.4, 44.8, 75.6, 11], [140, 70.4, 91, 65.3, 96.1, 11], [162, 91, 111.5, 85.8, 116.6, 11], [184, 121.7, 63.6, 51.6, 121.7, 11]] }, "def": "Opening white marubozu adalah candle putih tinggi yang dibuka di harga terendah, dengan bayangan atas tetapi tanpa bayangan bawah.", "rules": ["Candle putih tinggi.", "Ada bayangan atas tetapi tidak ada bayangan bawah (open di low)."], "entry": "Ikuti breakout sesuai hasil uji.", "sl": "Di bawah low candle.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 54% dari waktu, peringkat frekuensi 7, peringkat kinerja keseluruhan 75 dari 103, pergerakan 10 hari terbaik -4.37% (bear market, breakout turun), target tercapai terbaik 71% (bear market, breakout turun).", "trap": "Mengabaikan konteks tren.", "src": "ThePatternSite \u2013 Opening White Marubozu", "url": "https://thepatternsite.com/OpenWhiteMarubozu.html", "kw": "" }, { "id": "cb-openblkmaru", "name": "Opening Black Marubozu (Marubozu Hitam Pembuka)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 116.6, 96.1, 91, 121.7, 11], [118, 96.1, 75.6, 70.4, 101.2, 11], [140, 75.6, 55, 49.9, 80.7, 11], [162, 55, 34.5, 29.4, 60.2, 11], [184, 24.3, 82.4, 24.3, 94.4, 11]] }, "def": "Opening black marubozu adalah candle hitam tinggi yang dibuka di harga tertinggi, tanpa bayangan atas tetapi dengan bayangan bawah.", "rules": ["Candle hitam tinggi.", "Tidak ada bayangan atas tetapi ada bayangan bawah (open di high)."], "entry": "Ikuti breakout sesuai hasil uji.", "sl": "Di atas high candle.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 52% dari waktu, peringkat frekuensi 5, peringkat kinerja keseluruhan 58 dari 103, pergerakan 10 hari terbaik 4.63% (bear market, breakout naik), target tercapai terbaik 75% (bull market, breakout naik).", "trap": "Mengabaikan konteks tren.", "src": "ThePatternSite \u2013 Opening Black Marubozu", "url": "https://thepatternsite.com/OpenBlkMaru.html", "kw": "" }, { "id": "cb-takuriline", "name": "Takuri Line (Garis Takuri)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 24.9, 39.5, 21.3, 43.2, 11], [118, 39.5, 54.1, 35.9, 57.8, 11], [140, 54.1, 68.7, 50.5, 72.4, 11], [162, 68.7, 83.3, 65.1, 87, 11], [184, 85.8, 82.1, 80.9, 124.7, 11]] }, "def": "Takuri line adalah candle berbody kecil dengan bayangan bawah sangat panjang, mirip hammer tetapi bayangan bawahnya lebih panjang. Biasanya muncul setelah tren turun.", "rules": ["Body kecil.", "Bayangan bawah minimal tiga kali tinggi body.", "Sedikit atau tanpa bayangan atas."], "entry": "Beli setelah konfirmasi close di atas high takuri.", "sl": "Di bawah low bayangan.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 66% dari waktu, peringkat frekuensi 28, peringkat kinerja keseluruhan 47 dari 103, pergerakan 10 hari terbaik -4.45% (bear market, breakout turun), target tercapai terbaik 82% (bull market, breakout naik).", "trap": "Membeli tanpa konfirmasi di tengah tren turun.", "src": "ThePatternSite \u2013 Takuri Line", "url": "https://thepatternsite.com/TakuriLine.html", "kw": "" }, { "id": "cb-highwave", "name": "High Wave (Gelombang Tinggi)", "bias": "bilateral", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 114.1, 96.2, 92.7, 117.7, 11], [129, 96.2, 78.4, 74.8, 99.8, 11], [151, 76.6, 69.4, 24.7, 121.3, 11], [173, 69.4, 74.8, 64.1, 80.2, 11]] }, "def": "High wave adalah candle dengan body kecil dan bayangan atas serta bawah yang tinggi. Candle ini menunjukkan kebimbangan karena harga bergerak jauh ke dua arah.", "rules": ["Bayangan atas dan bawah tinggi.", "Body kecil tetapi bukan doji (open dan close berbeda lebih dari beberapa sen)."], "entry": "Tunggu breakout dari rentang candle.", "sl": "Di sisi berlawanan rentang.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal 51% dari waktu, peringkat frekuensi 17, peringkat kinerja keseluruhan 67 dari 103, pergerakan 10 hari terbaik -3.38% (bear market, breakout turun), target tercapai terbaik 77% (bull market, breakout naik).", "trap": "Menganggap high wave sebagai sinyal arah yang pasti.", "src": "ThePatternSite \u2013 High Wave", "url": "https://thepatternsite.com/HighWave.html", "kw": "" }, { "id": "cb-rickshawman", "name": "Rickshaw Man (Pria Penarik Becak)", "bias": "bilateral", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 105.8, 89.4, 86.1, 109.1, 11], [129, 89.4, 73, 69.7, 92.7, 11], [151, 72.2, 73, 23.8, 122.2, 11], [173, 73, 66.4, 61.5, 76.3, 11]] }, "def": "Rickshaw man adalah doji berkaki panjang dengan body di tengah dan bayangan atas-bawah yang sangat tinggi, menandakan ketidakpastian pasar.", "rules": ["Open dan close dalam jarak beberapa sen (doji).", "Bayangan atas dan bawah sangat tinggi.", "Body berada di dekat tengah candle."], "entry": "Tunggu konfirmasi arah setelah doji.", "sl": "Di sisi berlawanan rentang.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan 51% dari waktu, peringkat frekuensi 55, peringkat kinerja keseluruhan 35 dari 103, pergerakan 10 hari terbaik 4.22% (bear market, breakout naik), target tercapai terbaik 71% (bull market, breakout naik).", "trap": "Masuk sebelum arah berikutnya jelas.", "src": "ThePatternSite \u2013 Rickshaw Man", "url": "https://thepatternsite.com/RickshawMan.html", "kw": "" }, { "id": "cb-northerndoji", "name": "Northern Doji (Doji Utara)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 118.2, 99.8, 95.2, 122.8, 11], [118, 99.8, 81.4, 76.8, 104.4, 11], [140, 81.4, 63, 58.4, 86, 11], [162, 63, 44.6, 40.1, 67.6, 11], [184, 37, 36.2, 23.2, 47.7, 11]] }, "def": "Northern doji adalah doji yang muncul dalam tren naik. Namanya merujuk pada posisinya di 'utara' atau di atas dalam tren naik.", "rules": ["Doji: open dan close dalam jarak beberapa sen.", "Muncul dalam tren naik."], "entry": "Tunggu konfirmasi; hasil uji menunjukkan cenderung kelanjutan bullish.", "sl": "Di bawah low doji.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 51% dari waktu, peringkat frekuensi 6, peringkat kinerja keseluruhan 83 dari 103, pergerakan 10 hari terbaik 3.17% (bull market, breakout naik), target tercapai terbaik 88% (bull market, breakout naik).", "trap": "Menganggap setiap doji di tren naik sebagai sinyal jual.", "src": "ThePatternSite \u2013 Northern Doji", "url": "https://thepatternsite.com/NorthernDoji.html", "kw": "" }, { "id": "cb-southerndoji", "name": "Southern Doji (Doji Selatan)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 29.2, 49.4, 24.1, 54.5, 11], [118, 49.4, 69.6, 44.3, 74.7, 11], [140, 69.6, 89.9, 64.6, 94.9, 11], [162, 89.9, 110.1, 84.8, 115.1, 11], [184, 108.4, 109.2, 94.9, 121.9, 11]] }, "def": "Southern doji adalah doji yang muncul dalam tren turun. Hasil uji Bulkowski menunjukkan sedikit kecenderungan reversal bullish.", "rules": ["Doji: open dan close dalam jarak beberapa sen.", "Muncul dalam tren turun."], "entry": "Tunggu konfirmasi candle naik.", "sl": "Di bawah low doji.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 52% dari waktu, peringkat frekuensi 8, peringkat kinerja keseluruhan 78 dari 103, pergerakan 10 hari terbaik 3.51% (bear market, breakout naik), target tercapai terbaik 90% (bull market, breakout naik).", "trap": "Membeli hanya karena muncul doji.", "src": "ThePatternSite \u2013 Southern Doji", "url": "https://thepatternsite.com/SouthernDoji.html", "kw": "" }, { "id": "cb-gappingupdoji", "name": "Gapping Up Doji (Doji Gap Naik)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 119.9, 103.8, 99.8, 124, 11], [118, 103.8, 87.8, 83.7, 107.9, 11], [140, 87.8, 71.7, 67.6, 91.8, 11], [162, 71.7, 55.6, 51.5, 75.7, 11], [184, 31.4, 30.8, 22, 39.5, 11]] }, "def": "Gapping up doji adalah doji yang muncul setelah gap naik dalam tren naik, termasuk celah pada bayangan. Hasil uji menunjukkan sedikit kecenderungan reversal bearish.", "rules": ["Dalam tren naik, harga gap naik termasuk bayangannya.", "Terbentuk candle doji."], "entry": "Tunggu konfirmasi turun sebelum bertindak.", "sl": "Di atas high doji.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 57% dari waktu, peringkat frekuensi 49, peringkat kinerja keseluruhan 92 dari 103, pergerakan 10 hari terbaik 2.35% (bull market, breakout naik), target tercapai terbaik 93% (bull market, breakout turun).", "trap": "Menjual hanya karena doji setelah gap.", "src": "ThePatternSite \u2013 Gapping Up Doji", "url": "https://thepatternsite.com/GappingUpDoji.html", "kw": "" }, { "id": "cb-gappingdowndoji", "name": "Gapping Down Doji (Doji Gap Turun)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[96, 27, 44.2, 22.6, 48.5, 11], [118, 44.2, 61.5, 39.9, 65.8, 11], [140, 61.5, 78.8, 57.2, 83.1, 11], [162, 78.8, 96, 74.4, 100.3, 11], [184, 113.3, 114, 104.7, 123.4, 11]] }, "def": "Gapping down doji adalah doji yang muncul setelah gap turun dalam tren turun. Hasil uji menunjukkan sedikit kecenderungan reversal bullish.", "rules": ["Dalam tren turun, harga gap turun.", "Terbentuk candle doji."], "entry": "Tunggu konfirmasi naik.", "sl": "Di bawah low doji.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 56% dari waktu, peringkat frekuensi 57, peringkat kinerja keseluruhan 88 dari 103, pergerakan 10 hari terbaik 2.52% (bull market, breakout naik), target tercapai terbaik 95% (bull market, breakout naik).", "trap": "Membeli hanya karena doji setelah gap.", "src": "ThePatternSite \u2013 Gapping Down Doji", "url": "https://thepatternsite.com/GappingDownDoji.html", "kw": "" }, { "id": "cb-abovestomach", "name": "Above the Stomach (Di Atas Perut)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 25.4, 40.6, 21.6, 44.5, 11], [107, 40.6, 55.9, 36.8, 59.7, 11], [129, 55.9, 71.1, 52.1, 74.9, 11], [151, 71.1, 86.3, 67.3, 90.1, 11], [173, 83.8, 121.8, 81.2, 124.4, 11], [195, 116.8, 96.5, 93.9, 119.3, 11]] }, "def": "Above the stomach adalah pola dua candle dalam tren turun: candle hitam diikuti candle putih yang open dan close di atau di atas titik tengah body candle hitam. Ini kerabat piercing line yang lebih dangkal.", "rules": ["Dua candle dalam tren turun.", "Candle pertama hitam, kedua putih.", "Candle putih open dan close di atau di atas titik tengah body candle hitam."], "entry": "Beli setelah konfirmasi naik.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 66% dari waktu, peringkat frekuensi 32, peringkat kinerja keseluruhan 31 dari 103, pergerakan 10 hari terbaik -4.86% (bear market, breakout turun), target tercapai terbaik 61% (bull market, breakout naik).", "trap": "Menyamakan pola ini dengan piercing line yang menembus lebih dalam.", "src": "ThePatternSite \u2013 Above The Stomach", "url": "https://thepatternsite.com/AboveStomach.html", "kw": "" }, { "id": "cb-belowstomach", "name": "Below the Stomach (Di Bawah Perut)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 120.8, 105.9, 102.2, 124.5, 11], [107, 105.9, 91, 87.3, 109.6, 11], [129, 91, 76.1, 72.4, 94.7, 11], [151, 76.1, 61.2, 57.5, 79.8, 11], [173, 61.2, 23.9, 21.5, 63.7, 11], [195, 28.9, 48.8, 26.4, 51.3, 11]] }, "def": "Below the stomach adalah pola dua candle: candle putih tinggi diikuti candle yang berada di bawah titik tengah body candle putih. Ini kerabat dark cloud cover yang lebih dangkal.", "rules": ["Candle putih tinggi diikuti candle yang body-nya berada di bawah titik tengah body candle putih.", "Gambar sumber menunjukkan candle kedua hitam, tetapi pedoman tidak mewajibkannya."], "entry": "Jual setelah konfirmasi turun.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 60% dari waktu, peringkat frekuensi 38, peringkat kinerja keseluruhan 59 dari 103, pergerakan 10 hari terbaik 4.81% (bear market, breakout naik), target tercapai terbaik 60% (bull market, breakout naik).", "trap": "Menjual sebelum ada konfirmasi.", "src": "ThePatternSite \u2013 Below The Stomach", "url": "https://thepatternsite.com/BelowStomach.html", "kw": "" }, { "id": "cb-homingpigeon", "name": "Homing Pigeon (Merpati Pulang)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 25.4, 40.6, 21.6, 44.5, 11], [107, 40.6, 55.9, 36.8, 59.7, 11], [129, 55.9, 71.1, 52.1, 74.9, 11], [151, 71.1, 86.3, 67.3, 90.1, 11], [173, 81.2, 121.8, 78.7, 124.4, 11], [195, 96.5, 111.7, 93.9, 114.2, 11]] }, "def": "Homing pigeon adalah pola dua candle hitam dalam tren turun, di mana candle kedua kecil dan berada di dalam body candle pertama. Secara teori bullish, tetapi hasil uji Bulkowski menunjukkan lebih sering kelanjutan bearish.", "rules": ["Dua candle dalam tren turun.", "Hari pertama body hitam tinggi.", "Hari kedua body hitam kecil yang berada di dalam body hari pertama."], "entry": "Tunggu konfirmasi arah breakout.", "sl": "Di luar rentang pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 56% dari waktu, peringkat frekuensi 34, peringkat kinerja keseluruhan 21 dari 103, pergerakan 10 hari terbaik 4.76% (bear market, breakout naik), target tercapai terbaik 68% (bull market, breakout naik).", "trap": "Menganggap pola ini pasti bullish sesuai label buku teks.", "src": "ThePatternSite \u2013 Homing Pigeon", "url": "https://thepatternsite.com/HomingPigeon.html", "kw": "" }, { "id": "cb-haramicrossbear", "name": "Bearish Harami Cross (Harami Silang Bearish)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 120.8, 105.9, 102.2, 124.5, 11], [107, 105.9, 91, 87.3, 109.6, 11], [129, 91, 76.1, 72.4, 94.7, 11], [151, 76.1, 61.2, 57.5, 79.8, 11], [173, 63.7, 23.9, 21.5, 66.2, 11], [195, 43.8, 43.2, 35.1, 52.5, 11]] }, "def": "Bearish harami cross adalah candle putih tinggi dalam tren naik diikuti doji yang berada di dalam rentang candle tersebut. Hasil uji Bulkowski menunjukkan lebih sering kelanjutan bullish.", "rules": ["Candle putih tinggi dalam tren naik.", "Hari berikutnya muncul doji yang berada di dalam rentang candle putih, termasuk bayangan."], "entry": "Tunggu konfirmasi arah breakout dari rentang.", "sl": "Di luar rentang candle pertama.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 57% dari waktu, peringkat frekuensi 45, peringkat kinerja keseluruhan 80 dari 103, pergerakan 10 hari terbaik -3.13% (bear market, breakout turun), target tercapai terbaik 69% (bull market, breakout naik).", "trap": "Menjual hanya karena muncul harami cross.", "src": "ThePatternSite \u2013 Bearish Harami Cross", "url": "https://thepatternsite.com/HaramiCrossBear.html", "kw": "" }, { "id": "cb-meetinglinesbull", "name": "Bullish Meeting Lines (Garis Bertemu Bullish)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 24.5, 38.5, 21, 42, 11], [107, 38.5, 52.6, 35, 56.1, 11], [129, 52.6, 66.6, 49, 70.1, 11], [151, 66.6, 80.6, 63.1, 84.1, 11], [173, 75.9, 111, 73.6, 113.3, 11], [195, 122.7, 109.8, 107.5, 125, 11]] }, "def": "Bullish meeting lines adalah candle hitam tinggi diikuti candle putih tinggi dalam tren turun, dengan close kedua candle yang berdekatan.", "rules": ["Candle hitam tinggi diikuti candle putih tinggi dalam tren turun.", "Close kedua candle berdekatan."], "entry": "Beli setelah konfirmasi naik.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 56% dari waktu, peringkat frekuensi 72, peringkat kinerja keseluruhan 18 dari 103, pergerakan 10 hari terbaik 5.08% (bear market, breakout naik), target tercapai terbaik 66% (bull market, breakout naik).", "trap": "Masuk tanpa konfirmasi.", "src": "ThePatternSite \u2013 Bullish Meeting Lines", "url": "https://thepatternsite.com/MeetingLinesBull.html", "kw": "" }, { "id": "cb-meetinglinesbear", "name": "Bearish Meeting Lines (Garis Bertemu Bearish)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 121.7, 107.9, 104.5, 125.1, 11], [107, 107.9, 94.2, 90.8, 111.4, 11], [129, 94.2, 80.4, 77, 97.6, 11], [151, 80.4, 66.7, 63.3, 83.9, 11], [173, 69, 34.6, 32.3, 71.3, 11], [195, 23.2, 35.8, 20.9, 38.1, 11]] }, "def": "Bearish meeting lines adalah candle putih tinggi dalam tren naik diikuti candle hitam tinggi, dengan close kedua candle yang berdekatan. Hasil uji menunjukkan sedikit kecenderungan kelanjutan bullish.", "rules": ["Candle putih tinggi dalam tren naik.", "Berikutnya candle hitam tinggi.", "Close kedua candle berdekatan."], "entry": "Tunggu konfirmasi arah.", "sl": "Di luar ekstrem pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 51% dari waktu, peringkat frekuensi 63, peringkat kinerja keseluruhan 16 dari 103, pergerakan 10 hari terbaik 7.16% (bear market, breakout naik), target tercapai terbaik 60% (bull market, breakout naik).", "trap": "Menganggap pola ini pasti bearish.", "src": "ThePatternSite \u2013 Bearish Meeting Lines", "url": "https://thepatternsite.com/MeetingLinesBear.html", "kw": "" }, { "id": "cb-separatelinesbull", "name": "Bullish Separating Lines (Garis Memisah Bullish)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 120.6, 105.4, 101.5, 124.4, 11], [107, 105.4, 90.1, 86.3, 109.2, 11], [129, 90.1, 74.9, 71.1, 93.9, 11], [151, 74.9, 59.7, 55.9, 78.7, 11], [173, 26.7, 59.7, 24.2, 62.2, 11], [195, 59.7, 24.2, 21.6, 62.2, 11]] }, "def": "Bullish separating lines adalah candle hitam tinggi dalam tren naik diikuti candle putih tinggi dengan harga open yang sama. Pola ini biasanya dibaca sebagai kelanjutan tren naik.", "rules": ["Candle hitam tinggi dalam tren naik diikuti candle putih tinggi.", "Kedua candle memiliki harga open yang sama."], "entry": "Beli jika tren naik berlanjut setelah pola.", "sl": "Di bawah low pola.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 72% dari waktu, peringkat frekuensi 76, peringkat kinerja keseluruhan 36 dari 103, pergerakan 10 hari terbaik -8.05% (bear market, breakout turun), target tercapai terbaik 63% (bull market, breakout naik).", "trap": "Mengabaikan level resistance di atas.", "src": "ThePatternSite \u2013 Bullish Separating Lines", "url": "https://thepatternsite.com/SeparateLinesBull.html", "kw": "" }, { "id": "cb-separatelinesbear", "name": "Bearish Separating Lines (Garis Memisah Bearish)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 25.9, 41.8, 22, 45.8, 11], [107, 41.8, 57.8, 37.9, 61.7, 11], [129, 57.8, 73.7, 53.8, 77.6, 11], [151, 73.7, 89.6, 69.7, 93.6, 11], [173, 118.7, 84.3, 81.6, 121.4, 11], [195, 84.3, 121.4, 81.6, 124, 11]] }, "def": "Bearish separating lines adalah candle putih tinggi dalam tren turun diikuti candle hitam tinggi dengan harga open yang mirip. Pola ini biasanya dibaca sebagai kelanjutan tren turun.", "rules": ["Candle putih tinggi dalam tren turun diikuti candle hitam tinggi.", "Harga open kedua candle mirip."], "entry": "Jual jika tren turun berlanjut.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 63% dari waktu, peringkat frekuensi 82, peringkat kinerja keseluruhan 40 dari 103, pergerakan 10 hari terbaik 8.36% (bear market, breakout naik), target tercapai terbaik 67% (bull market, breakout naik).", "trap": "Mengabaikan support di bawah.", "src": "ThePatternSite \u2013 Bearish Separating Lines", "url": "https://thepatternsite.com/SeparateLinesBear.html", "kw": "" }, { "id": "cb-lastengulfbottom", "name": "Last Engulfing Bottom (Penelanan Terakhir di Dasar)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 25.2, 40.1, 21.5, 43.8, 11], [107, 40.1, 55, 36.4, 58.7, 11], [129, 55, 69.9, 51.3, 73.6, 11], [151, 69.9, 84.8, 66.2, 88.5, 11], [173, 114.6, 92.3, 89.8, 117.1, 11], [195, 84.8, 122.1, 82.3, 124.5, 11]] }, "def": "Last engulfing bottom adalah candle putih dalam tren turun yang ditelan oleh candle hitam berikutnya. Meski namanya 'bottom', hasil uji Bulkowski menunjukkan lebih sering kelanjutan bearish.", "rules": ["Candle putih dalam tren turun.", "Berikutnya candle hitam yang menelan body candle putih (body di atas puncak dan di bawah dasar body putih).", "Bayangan diabaikan."], "entry": "Ikuti arah hasil uji atau tunggu konfirmasi.", "sl": "Di atas high pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 65% dari waktu, peringkat frekuensi 13, peringkat kinerja keseluruhan 48 dari 103, pergerakan 10 hari terbaik 4.85% (bear market, breakout naik), target tercapai terbaik 70% (bull market, breakout naik).", "trap": "Menganggap kata 'bottom' berarti pembalikan naik.", "src": "ThePatternSite \u2013 Last Engulfing Bottom", "url": "https://thepatternsite.com/LastEngulfBottom.html", "kw": "" }, { "id": "cb-lastengulftop", "name": "Last Engulfing Top (Penelanan Terakhir di Puncak)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 121.1, 106.5, 102.8, 124.7, 11], [107, 106.5, 91.9, 88.2, 110.1, 11], [129, 91.9, 77.3, 73.6, 95.5, 11], [151, 77.3, 62.7, 59, 80.9, 11], [173, 31, 52.9, 28.6, 55.4, 11], [195, 60.2, 23.7, 21.3, 62.7, 11]] }, "def": "Last engulfing top adalah candle hitam yang ditelan oleh candle putih berikutnya. Meski namanya 'top', hasil uji Bulkowski menunjukkan lebih sering kelanjutan bullish.", "rules": ["Candle hitam diikuti candle putih yang menutupi body candle hitam.", "Body candle putih berada di atas puncak dan di bawah dasar body candle sebelumnya."], "entry": "Ikuti arah hasil uji atau tunggu konfirmasi.", "sl": "Di bawah low pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 68% dari waktu, peringkat frekuensi 14, peringkat kinerja keseluruhan 79 dari 103, pergerakan 10 hari terbaik -4.42% (bear market, breakout turun), target tercapai terbaik 67% (bull market, breakout naik).", "trap": "Menganggap kata 'top' berarti pembalikan turun.", "src": "ThePatternSite \u2013 Last Engulfing Top", "url": "https://thepatternsite.com/LastEngulfTop.html", "kw": "" }, { "id": "cb-onneck", "name": "On Neck (Di Leher)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 24.3, 38.1, 20.9, 41.5, 11], [107, 38.1, 51.8, 34.6, 55.2, 11], [129, 51.8, 65.6, 48.4, 69, 11], [151, 65.6, 79.3, 62.1, 82.7, 11], [173, 74.7, 111.4, 72.4, 113.7, 11], [195, 122.8, 113.7, 111.4, 125.1, 11]] }, "def": "On neck adalah candle hitam tinggi dalam tren turun diikuti candle putih yang close di atau dekat low hari sebelumnya. Pola ini biasanya dibaca sebagai kelanjutan bearish.", "rules": ["Candle hitam tinggi dalam tren turun.", "Berikutnya candle putih dengan close yang sama atau hampir sama dengan low hari sebelumnya."], "entry": "Jual jika tren turun berlanjut setelah pola.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren turun.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 56% dari waktu, peringkat frekuensi 70, peringkat kinerja keseluruhan 33 dari 103, pergerakan 10 hari terbaik 8.32% (bear market, breakout naik), target tercapai terbaik 64% (bear market, breakout naik).", "trap": "Menganggap candle putih kecil sebagai pembalikan.", "src": "ThePatternSite \u2013 On Neck", "url": "https://thepatternsite.com/OnNeck.html", "kw": "" }, { "id": "cb-inneck", "name": "In Neck (Di Dalam Leher)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 24.3, 38.1, 20.9, 41.5, 11], [107, 38.1, 51.8, 34.6, 55.2, 11], [129, 51.8, 65.6, 48.4, 69, 11], [151, 65.6, 79.3, 62.1, 82.7, 11], [173, 74.7, 111.4, 72.4, 113.7, 11], [195, 122.8, 109.1, 106.8, 125.1, 11]] }, "def": "In neck adalah candle hitam tinggi dalam tren turun diikuti candle putih yang open di bawah low sebelumnya dan close sedikit masuk ke body candle hitam.", "rules": ["Candle hitam tinggi dalam tren turun.", "Candle putih open di bawah low hari hitam, tetapi close sedikit masuk ke body candle hitam."], "entry": "Jual jika tren turun berlanjut.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren turun.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 53% dari waktu, peringkat frekuensi 62, peringkat kinerja keseluruhan 17 dari 103, pergerakan 10 hari terbaik 6.34% (bear market, breakout naik), target tercapai terbaik 61% (bull market, breakout naik).", "trap": "Menyamakan in neck dengan piercing line.", "src": "ThePatternSite \u2013 In Neck", "url": "https://thepatternsite.com/InNeck.html", "kw": "" }, { "id": "cb-thrusting", "name": "Thrusting (Tusukan)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 24.2, 37.8, 20.8, 41.2, 11], [107, 37.8, 51.4, 34.4, 54.8, 11], [129, 51.4, 65.1, 48, 68.5, 11], [151, 65.1, 78.7, 61.7, 82.1, 11], [173, 74.1, 112.7, 71.9, 115, 11], [195, 122.9, 98, 95.7, 125.2, 11]] }, "def": "Thrusting adalah candle hitam dalam tren turun diikuti candle putih yang open di bawah low sebelumnya dan close mendekati tetapi masih di bawah titik tengah body candle hitam. Hasil uji menunjukkan sedikit kecenderungan reversal bullish.", "rules": ["Candle hitam dalam tren turun.", "Candle putih open di bawah low sebelumnya tetapi close dekat dan di bawah titik tengah body candle hitam."], "entry": "Tunggu konfirmasi.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 57% dari waktu, peringkat frekuensi 56, peringkat kinerja keseluruhan 15 dari 103, pergerakan 10 hari terbaik -5.92% (bear market, breakout turun), target tercapai terbaik 65% (bull market, breakout naik).", "trap": "Menyamakan thrusting dengan piercing line yang close di atas titik tengah.", "src": "ThePatternSite \u2013 Thrusting", "url": "https://thepatternsite.com/Thrusting.html", "kw": "" }, { "id": "cb-dojistarbull", "name": "Bullish Doji Star (Bintang Doji Bullish)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 24.3, 38.1, 20.9, 41.5, 11], [107, 38.1, 51.8, 34.6, 55.2, 11], [129, 51.8, 65.6, 48.4, 69, 11], [151, 65.6, 79.3, 62.1, 82.7, 11], [173, 74.7, 111.4, 72.4, 113.7, 11], [195, 120.5, 120, 114.8, 125.1, 11]] }, "def": "Bullish doji star adalah candle hitam tinggi diikuti doji yang gap di bawah body-nya, dalam tren turun. Hasil uji Bulkowski menunjukkan lebih sering kelanjutan bearish.", "rules": ["Candle hitam tinggi di hari pertama.", "Doji berikutnya gap di bawah body candle sebelumnya.", "Bayangan doji tidak terlalu panjang."], "entry": "Tunggu konfirmasi arah.", "sl": "Di luar ekstrem pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 64% dari waktu, peringkat frekuensi 53, peringkat kinerja keseluruhan 49 dari 103, pergerakan 10 hari terbaik 5.46% (bear market, breakout naik), target tercapai terbaik 59% (bull market, breakout naik).", "trap": "Menganggap doji star pasti membalikkan tren.", "src": "ThePatternSite \u2013 Bullish Doji Star", "url": "https://thepatternsite.com/DojiStarBull.html", "kw": "" }, { "id": "cb-dojistarbear", "name": "Bearish Doji Star (Bintang Doji Bearish)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 121.9, 108.4, 105, 125.3, 11], [107, 108.4, 94.9, 91.5, 111.8, 11], [129, 94.9, 81.4, 78.1, 98.3, 11], [151, 81.4, 67.9, 64.6, 84.8, 11], [173, 70.2, 34.2, 32, 72.4, 11], [195, 25.2, 25.8, 20.7, 30.9, 11]] }, "def": "Bearish doji star adalah candle putih panjang dalam tren naik diikuti doji yang gap naik. Hasil uji Bulkowski menunjukkan lebih sering kelanjutan bullish.", "rules": ["Dua candle dalam tren naik; candle pertama putih panjang.", "Hari berikutnya harga gap naik dan body tetap di atas body sebelumnya.", "Terbentuk doji dengan bayangan relatif pendek."], "entry": "Tunggu konfirmasi arah.", "sl": "Di luar ekstrem pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 69% dari waktu, peringkat frekuensi 43, peringkat kinerja keseluruhan 51 dari 103, pergerakan 10 hari terbaik -5.77% (bear market, breakout turun), target tercapai terbaik 55% (bear market, breakout naik).", "trap": "Menjual hanya karena doji star.", "src": "ThePatternSite \u2013 Bearish Doji Star", "url": "https://thepatternsite.com/DojiStarBear.html", "kw": "" }, { "id": "cb-shootingstar2", "name": "2-Line Shooting Star (Shooting Star Dua Garis)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[85, 122.8, 110.5, 107.4, 125.8, 11], [107, 110.5, 98.1, 95.1, 113.5, 11], [129, 98.1, 85.8, 82.7, 101.2, 11], [151, 85.8, 73.5, 70.4, 88.9, 11], [173, 73.5, 50.9, 48.9, 75.6, 11], [195, 44.8, 41.7, 20.2, 45.8, 11]] }, "def": "Shooting star dua garis adalah varian shooting star yang terdiri dari dua candle: candle putih diikuti candle kecil dengan bayangan atas panjang yang terpisah gap. Hasil uji menunjukkan lebih sering kelanjutan bullish.", "rules": ["Dua candle dalam tren naik.", "Candle pertama putih, diikuti candle berbody kecil dengan bayangan atas minimal tiga kali tinggi body.", "Tidak ada atau sangat kecil bayangan bawah; ada gap antara body kedua candle.", "Candle kedua boleh warna apa saja."], "entry": "Tunggu konfirmasi arah.", "sl": "Di atas high bayangan.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 61% dari waktu, peringkat frekuensi 51, peringkat kinerja keseluruhan 52 dari 103, pergerakan 10 hari terbaik -4.93% (bear market, breakout turun), target tercapai terbaik 52% (bull market, breakout naik).", "trap": "Menjual hanya karena bentuk shooting star.", "src": "ThePatternSite \u2013 2 Line Shooting Star", "url": "https://thepatternsite.com/ShootingStar2.html", "kw": "" }, { "id": "cb-risingwindow", "name": "Rising Window (Jendela Naik)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[74, 122.1, 108.8, 105.5, 125.4, 11], [96, 108.8, 95.6, 92.3, 112.1, 11], [118, 95.6, 82.4, 79.1, 98.9, 11], [140, 82.4, 69.1, 65.8, 85.7, 11], [162, 66.9, 55.9, 53.7, 69.1, 11], [184, 40.5, 29.4, 27.2, 42.7, 11], [206, 29.4, 22.8, 20.6, 32.7, 11]] }, "def": "Rising window adalah sebutan Jepang untuk gap naik: high hari sebelumnya berada di bawah low hari ini sehingga tersisa 'jendela' di chart. Biasanya dibaca sebagai kelanjutan bullish.", "rules": ["High kemarin berada di bawah low hari ini.", "Terbentuk celah (gap) naik di antara dua candle."], "entry": "Ikuti arah tren naik; gap bisa menjadi support.", "sl": "Di bawah dasar gap.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 75% dari waktu, peringkat frekuensi 20, peringkat kinerja keseluruhan 42 dari 103.", "trap": "Menganggap semua gap pasti tertutup segera.", "src": "ThePatternSite \u2013 Rising Window", "url": "https://thepatternsite.com/RisingWindow.html", "kw": "" }, { "id": "cb-fallingwindow", "name": "Falling Window (Jendela Turun)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[74, 24.5, 38.5, 21, 42, 11], [96, 38.5, 52.6, 35, 56.1, 11], [118, 52.6, 66.6, 49, 70.1, 11], [140, 66.6, 80.6, 63.1, 84.1, 11], [162, 78.3, 89.9, 75.9, 92.3, 11], [184, 106.3, 115.6, 104, 118, 11], [206, 115.6, 122.7, 113.3, 125, 11]] }, "def": "Falling window adalah sebutan Jepang untuk gap turun: low hari sebelumnya berada di atas high hari ini. Biasanya dibaca sebagai kelanjutan bearish.", "rules": ["Low kemarin berada di atas high hari ini.", "Terbentuk celah (gap) turun di antara dua candle."], "entry": "Ikuti arah tren turun; gap bisa menjadi resistance.", "sl": "Di atas puncak gap.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 67% dari waktu, peringkat frekuensi 23, peringkat kinerja keseluruhan 7 dari 103.", "trap": "Menganggap semua gap pasti tertutup segera.", "src": "ThePatternSite \u2013 Falling Window", "url": "https://thepatternsite.com/FallingWindow.html", "kw": "" }, { "id": "cb-twocrows", "name": "Two Crows (Dua Gagak)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 121.3, 107, 103.4, 124.8, 11], [96, 107, 92.7, 89.1, 110.5, 11], [118, 92.7, 78.4, 74.8, 96.2, 11], [140, 78.4, 64.1, 60.5, 81.9, 11], [162, 68.8, 35.5, 33.1, 71.2, 11], [184, 23.5, 30.7, 21.2, 33.1, 11], [206, 27.1, 47.4, 24.7, 49.8, 11]] }, "def": "Two crows adalah candle putih tinggi dalam tren naik, diikuti candle hitam yang gap naik, lalu candle hitam lain yang open di dalam body candle kedua dan close di dalam body candle pertama.", "rules": ["Candle putih tinggi dalam tren naik.", "Candle hitam berikutnya memiliki body yang gap di atas body candle pertama.", "Hari terakhir candle hitam lain yang open di dalam body candle sebelumnya dan close di dalam body candle pertama."], "entry": "Jual setelah konfirmasi turun.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 54% dari waktu, peringkat frekuensi 64, peringkat kinerja keseluruhan 61 dari 103, pergerakan 10 hari terbaik -4.84% (bear market, breakout turun), target tercapai terbaik 54% (bear market, breakout turun).", "trap": "Menjual sebelum pola selesai.", "src": "ThePatternSite \u2013 Two Crows", "url": "https://thepatternsite.com/TwoCrows.html", "kw": "" }, { "id": "cb-upgaptwocrows", "name": "Upside Gap Two Crows (Dua Gagak Gap Naik)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 120.8, 105.9, 102.2, 124.5, 11], [96, 105.9, 91, 87.3, 109.6, 11], [118, 91, 76.1, 72.4, 94.7, 11], [140, 76.1, 61.2, 57.5, 79.8, 11], [162, 66.2, 36.4, 33.9, 68.7, 11], [184, 23.9, 30.1, 21.5, 32.6, 11], [206, 26.4, 33.9, 23.9, 35.1, 11]] }, "def": "Upside gap two crows mirip two crows, tetapi candle hitam terakhir menelan body candle tengah dan close-nya tetap di atas close candle pertama. Hasil uji Bulkowski menunjukkan lebih sering kelanjutan bullish.", "rules": ["Candle putih tinggi dalam tren naik.", "Candle hitam dengan body gap di atas body candle sebelumnya.", "Candle hitam terakhir menelan body hari tengah dan close tetap di atas close candle pertama."], "entry": "Tunggu konfirmasi arah.", "sl": "Di atas high pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 60% dari waktu, peringkat frekuensi 75, peringkat kinerja keseluruhan 74 dari 103, pergerakan 10 hari terbaik -5.50% (bear market, breakout turun), target tercapai terbaik 45% (bear market, breakout turun).", "trap": "Menganggap pola ini pasti bearish.", "src": "ThePatternSite \u2013 Upside Gap Two Crows", "url": "https://thepatternsite.com/UpGapTwoCrows.html", "kw": "" }, { "id": "cb-threelinestrikebull", "name": "Bullish Three-Line Strike (Pukulan Tiga Garis Bullish)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[63, 120.7, 105.6, 101.9, 124.5, 11], [85, 105.6, 90.6, 86.8, 109.4, 11], [107, 90.6, 75.5, 71.7, 94.3, 11], [129, 75.5, 60.4, 56.7, 79.3, 11], [151, 68, 52.9, 50.4, 70.5, 11], [173, 55.4, 40.4, 37.9, 57.9, 11], [195, 42.9, 27.8, 25.3, 45.4, 11], [217, 24, 73, 21.5, 75.5, 11]] }, "def": "Bullish three-line strike adalah tiga candle putih yang naik diikuti candle hitam tinggi yang menghapus kenaikan tiga hari itu. Meski namanya bullish, hasil uji Bulkowski menunjukkan lebih sering reversal bearish, dan pola ini berperingkat 2 dari 103.", "rules": ["Tiga candle putih dengan close yang semakin tinggi.", "Candle hitam tinggi open lebih tinggi tetapi close di bawah open candle pertama."], "entry": "Ikuti hasil uji dengan konfirmasi, atau tunggu arah breakout.", "sl": "Di luar ekstrem pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 65% dari waktu, peringkat frekuensi 95, peringkat kinerja keseluruhan 2 dari 103, pergerakan 10 hari terbaik 16.91% (bear market, breakout naik), target tercapai terbaik 50% (bear market, breakout turun).", "trap": "Menganggap nama 'bullish' sebagai arah sinyal.", "src": "ThePatternSite \u2013 Bullish Three-Line Strike", "url": "https://thepatternsite.com/ThreeLineStrikeBull.html", "kw": "" }, { "id": "cb-threelinestrikebear", "name": "Bearish Three-Line Strike (Pukulan Tiga Garis Bearish)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[63, 25.5, 40.9, 21.7, 44.8, 11], [85, 40.9, 56.3, 37.1, 60.2, 11], [107, 56.3, 71.7, 52.5, 75.6, 11], [129, 71.7, 87.1, 67.9, 91, 11], [151, 76.8, 92.2, 74.3, 94.8, 11], [173, 89.7, 105.1, 87.1, 107.6, 11], [195, 102.5, 117.9, 99.9, 120.5, 11], [217, 121.7, 71.7, 69.2, 124.3, 11]] }, "def": "Bearish three-line strike adalah tiga candle hitam menurun diikuti candle putih tinggi yang menutupi sebagian besar penurunan itu. Meski namanya bearish, hasil uji Bulkowski menunjukkan reversal bullish 84% dan pola ini berperingkat 1 (terbaik) dari 103.", "rules": ["Tiga candle hitam dengan low yang semakin rendah.", "Candle putih tinggi open di bawah close sebelumnya dan close di atas open hari pertama.", "Candle terakhir mencakup sebagian besar gerakan tiga hari sebelumnya."], "entry": "Beli setelah konfirmasi mengikuti hasil uji.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 84% dari waktu, peringkat frekuensi 94, peringkat kinerja keseluruhan 1 dari 103, pergerakan 10 hari terbaik -8.81% (bull market, breakout turun), target tercapai terbaik 80% (bull market, breakout turun).", "trap": "Menganggap nama 'bearish' sebagai arah sinyal.", "src": "ThePatternSite \u2013 Bearish Three-Line Strike", "url": "https://thepatternsite.com/ThreeLineStrikeBear.html", "kw": "" }, { "id": "cb-identical3crows", "name": "Identical Three Crows (Tiga Gagak Identik)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 120.6, 105.4, 101.5, 124.4, 11], [96, 105.4, 90.1, 86.3, 109.2, 11], [118, 90.1, 74.9, 71.1, 93.9, 11], [140, 74.9, 59.7, 55.9, 78.7, 11], [162, 24.2, 47, 21.6, 49.5, 11], [184, 47, 69.8, 44.5, 72.4, 11], [206, 69.8, 92.7, 67.3, 95.2, 11]] }, "def": "Identical three crows adalah tiga candle hitam tinggi di mana dua candle terakhir dibuka di dekat close candle sebelumnya. Hasil uji Bulkowski menyebutnya reversal bearish 79%, tetapi pergerakan terbaik yang tercatat adalah naik.", "rules": ["Tiga candle hitam tinggi.", "Dua candle terakhir open di dekat close candle sebelumnya."], "entry": "Jual setelah konfirmasi turun.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 79% dari waktu, peringkat frekuensi 83, peringkat kinerja keseluruhan 24 dari 103, pergerakan 10 hari terbaik 10.03% (bear market, breakout naik), target tercapai terbaik 63% (bear market, breakout naik).", "trap": "Mengabaikan konteks tren sebelum pola.", "src": "ThePatternSite \u2013 Identical Three Crows", "url": "https://thepatternsite.com/Identical3Crows.html", "kw": "" }, { "id": "cb-advanceblock", "name": "Advance Block (Blok Kemajuan)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 121.8, 108.2, 104.8, 125.2, 11], [96, 108.2, 94.6, 91.2, 111.6, 11], [118, 94.6, 80.9, 77.5, 98, 11], [140, 80.9, 67.3, 63.9, 84.3, 11], [162, 69.6, 44.6, 42.4, 71.9, 11], [184, 56, 37.8, 31, 58.2, 11], [206, 44.6, 34.4, 20.8, 46.9, 11]] }, "def": "Advance block adalah tiga candle putih dalam tren naik yang body-nya mengecil dan bayangan atasnya memanjang, tanda momentum naik melemah. Hasil uji menunjukkan lebih sering kelanjutan bullish.", "rules": ["Tiga candle putih dalam tren naik.", "Setiap candle open di dalam body candle sebelumnya.", "Bayangan semakin tinggi pada dua candle terakhir."], "entry": "Tunggu konfirmasi arah.", "sl": "Di bawah low pola.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 64% dari waktu, peringkat frekuensi 65, peringkat kinerja keseluruhan 54 dari 103, pergerakan 10 hari terbaik -4.76% (bear market, breakout turun), target tercapai terbaik 53% (bull market, breakout naik).", "trap": "Menjual hanya karena bayangan memanjang.", "src": "ThePatternSite \u2013 Advance Block", "url": "https://thepatternsite.com/AdvanceBlock.html", "kw": "" }, { "id": "cb-deliberation", "name": "Deliberation (Pertimbangan)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 121.7, 107.9, 104.5, 125.1, 11], [96, 107.9, 94.2, 90.8, 111.4, 11], [118, 94.2, 80.4, 77, 97.6, 11], [140, 80.4, 66.7, 63.3, 83.9, 11], [162, 71.3, 48.4, 46.1, 73.6, 11], [184, 53, 30, 27.7, 55.2, 11], [206, 30, 24.3, 20.9, 32.3, 11]] }, "def": "Deliberation adalah tiga candle putih naik di mana candle ketiga kecil, menandakan keraguan di akhir kenaikan. Hasil uji Bulkowski menunjukkan kelanjutan bullish 77%.", "rules": ["Tiga candle putih dalam tren naik.", "Dua candle pertama berbody tinggi, candle ketiga berbody kecil yang open dekat close hari kedua.", "Setiap candle open dan close lebih tinggi dari sebelumnya."], "entry": "Ikuti hasil uji dengan konfirmasi tren.", "sl": "Di bawah low pola.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 77% dari waktu, peringkat frekuensi 48, peringkat kinerja keseluruhan 93 dari 103, pergerakan 10 hari terbaik -6.72% (bear market, breakout turun), target tercapai terbaik 36% (bull market, breakout naik).", "trap": "Menganggap candle kecil terakhir pasti awal pembalikan.", "src": "ThePatternSite \u2013 Deliberation", "url": "https://thepatternsite.com/Deliberation.html", "kw": "" }, { "id": "cb-tristarbull", "name": "Bullish Tri-Star (Tiga Bintang Bullish)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 27.3, 45, 22.8, 49.4, 11], [96, 45, 62.7, 40.5, 67.1, 11], [118, 62.7, 80.4, 58.2, 84.8, 11], [140, 80.4, 98.1, 75.9, 102.5, 11], [162, 101, 100.3, 93.7, 108.4, 11], [184, 115.8, 115, 109.9, 123.2, 11], [206, 102.5, 101.8, 95.1, 109.9, 11]] }, "def": "Bullish tri-star adalah tiga doji setelah tren turun, dengan doji tengah berada di bawah dua lainnya. Pola ini sangat langka.", "rules": ["Tiga candle doji setelah tren turun.", "Doji tengah memiliki body di bawah dua doji lainnya."], "entry": "Beli setelah konfirmasi naik.", "sl": "Di bawah low doji tengah.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 60% dari waktu, peringkat frekuensi 79, peringkat kinerja keseluruhan 28 dari 103, pergerakan 10 hari terbaik 5.11% (bear market, breakout naik), target tercapai terbaik 77% (bear market, breakout naik).", "trap": "Masuk sebelum konfirmasi.", "src": "ThePatternSite \u2013 Bullish Tri-Star", "url": "https://thepatternsite.com/TriStarBull.html", "kw": "" }, { "id": "cb-tristarbear", "name": "Bearish Tri-Star (Tiga Bintang Bearish)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 118.9, 101.4, 97, 123.3, 11], [96, 101.4, 83.9, 79.6, 105.8, 11], [118, 83.9, 66.4, 62.1, 88.3, 11], [140, 66.4, 49, 44.6, 70.8, 11], [162, 46, 45.3, 38.8, 53.3, 11], [184, 30, 29.3, 22.7, 37.3, 11], [206, 44.6, 43.9, 37.3, 51.9, 11]] }, "def": "Bearish tri-star adalah tiga doji dengan doji tengah berada di atas dua lainnya, biasanya setelah tren naik. Pola ini sangat langka.", "rules": ["Tiga candle doji.", "Doji tengah memiliki body di atas dua doji lainnya."], "entry": "Jual setelah konfirmasi turun.", "sl": "Di atas high doji tengah.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 52% dari waktu, peringkat frekuensi 77, peringkat kinerja keseluruhan 76 dari 103, pergerakan 10 hari terbaik -4.29% (bear market, breakout turun), target tercapai terbaik 72% (bear market, breakout turun).", "trap": "Masuk sebelum konfirmasi.", "src": "ThePatternSite \u2013 Bearish Tri-Star", "url": "https://thepatternsite.com/TriStarBear.html", "kw": "" }, { "id": "cb-downgap3methods", "name": "Downside Gap Three Methods (Tiga Metode Gap Turun)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 24.3, 38.1, 20.9, 41.5, 11], [96, 38.1, 51.8, 34.6, 55.2, 11], [118, 51.8, 65.6, 48.4, 69, 11], [140, 65.6, 79.3, 62.1, 82.7, 11], [162, 70.1, 95.3, 67.8, 97.6, 11], [184, 106.8, 122.8, 104.5, 125.1, 11], [206, 118.3, 79.3, 77, 120.5, 11]] }, "def": "Downside gap three methods adalah dua candle hitam yang dipisahkan gap turun, lalu candle putih yang menutup gap tersebut. Hasil uji menunjukkan reversal bullish 62%.", "rules": ["Dua candle hitam panjang dalam tren turun.", "Ada gap di antara keduanya (bayangan tidak saling tumpang tindih).", "Hari terakhir candle putih yang open di dalam body hari sebelumnya dan close di dalam body hari pertama, menutup gap."], "entry": "Beli setelah konfirmasi.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 62% dari waktu, peringkat frekuensi 84, peringkat kinerja keseluruhan 26 dari 103, pergerakan 10 hari terbaik -5.02% (bear market, breakout turun), target tercapai terbaik 56% (bear market, breakout turun).", "trap": "Menganggap gap tertutup selalu berarti pembalikan.", "src": "ThePatternSite \u2013 Downside Gap 3 Methods", "url": "https://thepatternsite.com/DownGap3Methods.html", "kw": "" }, { "id": "cb-upgap3methods", "name": "Upside Gap Three Methods (Tiga Metode Gap Naik)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 121.7, 107.9, 104.5, 125.1, 11], [96, 107.9, 94.2, 90.8, 111.4, 11], [118, 94.2, 80.4, 77, 97.6, 11], [140, 80.4, 66.7, 63.3, 83.9, 11], [162, 75.9, 50.7, 48.4, 78.2, 11], [184, 39.2, 23.2, 20.9, 41.5, 11], [206, 27.7, 66.7, 25.5, 69, 11]] }, "def": "Upside gap three methods adalah dua candle putih yang dipisahkan gap naik, lalu candle hitam yang mengisi gap tersebut. Hasil uji menunjukkan reversal bearish 59%.", "rules": ["Dua candle putih tinggi dalam tren naik.", "Ada gap di antara keduanya, termasuk di antara bayangan.", "Hari terakhir candle hitam yang mengisi gap dua hari pertama."], "entry": "Jual setelah konfirmasi.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 59% dari waktu, peringkat frekuensi 85, peringkat kinerja keseluruhan 27 dari 103, pergerakan 10 hari terbaik 4.92% (bull market, breakout naik), target tercapai terbaik 39% (bull market, breakout naik).", "trap": "Menganggap gap terisi selalu berarti pembalikan.", "src": "ThePatternSite \u2013 Upside Gap Three Methods", "url": "https://thepatternsite.com/UpGap3Methods.html", "kw": "" }, { "id": "cb-sidebysidewhitelinesbull", "name": "Bullish Side-by-Side White Lines (Garis Putih Berdampingan Bullish)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 120.9, 106.2, 102.5, 124.6, 11], [96, 106.2, 91.4, 87.8, 109.9, 11], [118, 91.4, 76.7, 73, 95.1, 11], [140, 76.7, 61.9, 58.2, 80.4, 11], [162, 69.3, 47.2, 44.7, 71.8, 11], [184, 37.4, 25.1, 22.6, 39.8, 11], [206, 36.1, 23.8, 21.4, 38.6, 11]] }, "def": "Bullish side-by-side white lines adalah candle putih diikuti dua candle putih berdampingan yang berada di atasnya setelah gap naik. Biasanya dibaca sebagai kelanjutan tren naik.", "rules": ["Tiga candle putih dalam tren naik.", "Dua candle terakhir memiliki body berukuran mirip, open di dekat harga yang sama, dan di atas puncak body candle putih pertama."], "entry": "Beli jika tren naik berlanjut.", "sl": "Di bawah low dua candle terakhir.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 66% dari waktu, peringkat frekuensi 73, peringkat kinerja keseluruhan 46 dari 103, pergerakan 10 hari terbaik -6.07% (bear market, breakout turun), target tercapai terbaik 61% (bear market, breakout turun).", "trap": "Mengabaikan resistance di atas.", "src": "ThePatternSite \u2013 Bullish Side by Side White Lines", "url": "https://thepatternsite.com/SidebySideWhiteLinesBull.html", "kw": "" }, { "id": "cb-sidebysidewhitelinesbear", "name": "Bearish Side-by-Side White Lines (Garis Putih Berdampingan Bearish)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 26.2, 42.5, 22.1, 46.6, 11], [96, 42.5, 58.8, 38.4, 62.8, 11], [118, 58.8, 75, 54.7, 79.1, 11], [140, 75, 91.3, 71, 95.4, 11], [162, 80.5, 107.6, 77.7, 110.3, 11], [184, 121.1, 110.3, 107.6, 123.9, 11], [206, 119.8, 108.9, 106.2, 122.5, 11]] }, "def": "Bearish side-by-side white lines adalah candle hitam diikuti dua candle putih berdampingan di bawahnya setelah gap turun. Biasanya dibaca sebagai kelanjutan tren turun.", "rules": ["Candle hitam dalam tren turun.", "Dua candle putih dengan body kira-kira sama dan harga open mirip.", "Close kedua candle putih tetap di bawah body candle hitam."], "entry": "Jual jika tren turun berlanjut.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 56% dari waktu, peringkat frekuensi 86, peringkat kinerja keseluruhan 29 dari 103, pergerakan 10 hari terbaik 7.86% (bear market, breakout naik), target tercapai terbaik 71% (bear market, breakout turun).", "trap": "Menganggap dua candle putih sebagai pembalikan.", "src": "ThePatternSite \u2013 Bearish Side by Side White Lines", "url": "https://thepatternsite.com/SidebySideWhiteLinesBear.html", "kw": "" }, { "id": "cb-collapsedojistar", "name": "Collapsing Doji Star (Bintang Doji Runtuh)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 119.2, 102.1, 97.9, 123.5, 11], [96, 102.1, 85.1, 80.8, 106.4, 11], [118, 85.1, 68, 63.8, 89.3, 11], [140, 68, 51, 46.7, 72.3, 11], [162, 56.7, 25.4, 22.5, 59.5, 11], [184, 73.7, 73, 66.6, 79.4, 11], [206, 93.6, 110.7, 90.8, 113.5, 11]] }, "def": "Collapsing doji star adalah candle putih dalam tren naik, diikuti doji yang gap turun, lalu candle hitam yang juga gap turun, dengan celah di kedua sisi doji.", "rules": ["Candle putih dalam tren naik.", "Doji berikutnya gap di bawah low kemarin.", "Hari terakhir candle hitam yang juga gap di bawah doji.", "Bayangan ketiga candle tidak saling tumpang tindih."], "entry": "Jual setelah konfirmasi.", "sl": "Di atas high candle pertama.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 63% dari waktu, peringkat frekuensi 101, peringkat kinerja keseluruhan 97 dari 103, pergerakan 10 hari terbaik 7.32% (bull market, breakout naik), target tercapai terbaik 60% (bull market, breakout turun).", "trap": "Mengabaikan bahwa pola ini sangat langka dan perlu konfirmasi.", "src": "ThePatternSite \u2013 Collapsing Doji Star", "url": "https://thepatternsite.com/CollapseDojiStar.html", "kw": "" }, { "id": "cb-twoblackgapping", "name": "Two Black Gapping (Dua Hitam dengan Gap)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 24.7, 39, 21.2, 42.6, 11], [96, 39, 53.3, 35.5, 56.9, 11], [118, 53.3, 67.6, 49.8, 71.2, 11], [140, 67.6, 81.9, 64.1, 85.5, 11], [162, 77.2, 86.7, 74.8, 89.1, 11], [184, 98.6, 110.5, 96.2, 112.9, 11], [206, 109.4, 122.5, 107, 124.8, 11]] }, "def": "Two black gapping adalah gap turun yang diikuti dua candle hitam, dengan high candle kedua di bawah high candle pertama. Biasanya dibaca sebagai kelanjutan bearish.", "rules": ["Gap harga diikuti dua candle hitam.", "Candle hitam kedua memiliki high di bawah high candle sebelumnya."], "entry": "Jual jika tren turun berlanjut.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 68% dari waktu, peringkat frekuensi 29, peringkat kinerja keseluruhan 10 dari 103, pergerakan 10 hari terbaik 6.45% (bear market, breakout naik), target tercapai terbaik 61% (bull market, breakout naik).", "trap": "Menjual terlambat setelah penurunan panjang.", "src": "ThePatternSite \u2013 Two Black Gapping", "url": "https://thepatternsite.com/TwoBlackGapping.html", "kw": "" }, { "id": "cb-unique3riverbottom", "name": "Unique Three River Bottom (Dasar Tiga Sungai Unik)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 24.9, 39.5, 21.3, 43.2, 11], [96, 39.5, 54.1, 35.9, 57.8, 11], [118, 54.1, 68.7, 50.5, 72.4, 11], [140, 68.7, 83.3, 65.1, 87, 11], [162, 73.6, 110.1, 71.2, 112.5, 11], [184, 93.1, 102.8, 90.6, 124.7, 11], [206, 110.1, 104, 101.6, 112.5, 11]] }, "def": "Unique three river bottom adalah pola tiga candle di dasar tren turun. Secara teori bullish, tetapi hasil uji Bulkowski menunjukkan lebih sering kelanjutan bearish.", "rules": ["Candle hitam berbody tinggi dalam tren turun.", "Body hitam berikutnya berada di dalam body sebelumnya, tetapi bayangan bawahnya di bawah low hari sebelumnya.", "Hari terakhir candle putih berbody pendek yang tetap di bawah body candle sebelumnya."], "entry": "Tunggu konfirmasi arah.", "sl": "Di bawah low bayangan.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 60% dari waktu, peringkat frekuensi 89, peringkat kinerja keseluruhan 60 dari 103, pergerakan 10 hari terbaik -5.60% (bear market, breakout turun), target tercapai terbaik 52% (bull market, breakout naik).", "trap": "Menganggap nama 'bottom' berarti pasti naik.", "src": "ThePatternSite \u2013 Unique Three-River Bottom", "url": "https://thepatternsite.com/Unique3RiverBottom.html", "kw": "" }, { "id": "cb-threestarssouth", "name": "Three Stars in the South (Tiga Bintang di Selatan)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Tiga Candle", "d": { "k": [[74, 25.2, 40.1, 21.5, 43.8, 11], [96, 40.1, 55, 36.4, 58.7, 11], [118, 55, 69.9, 51.3, 73.6, 11], [140, 69.9, 84.8, 66.2, 88.5, 11], [162, 74.9, 104.7, 72.4, 124.5, 11], [184, 92.3, 107.2, 89.8, 117.1, 11], [206, 99.7, 105.9, 99.7, 105.9, 11]] }, "def": "Three stars in the south adalah pola tiga candle hitam yang semakin mengecil dalam tren turun. Hasil uji Bulkowski menunjukkan reversal bullish 86%, tetapi peringkat kinerjanya 103 (terakhir) dari 103.", "rules": ["Candle hitam tinggi dengan bayangan bawah panjang dalam tren turun.", "Hari kedua mirip hari pertama tetapi lebih kecil dan dengan low lebih tinggi.", "Hari terakhir marubozu hitam yang berada di dalam rentang high-low hari sebelumnya."], "entry": "Beli hanya setelah konfirmasi naik.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 86% dari waktu, peringkat frekuensi 99, peringkat kinerja keseluruhan 103 dari 103, pergerakan 10 hari terbaik -3.64% (bull market, breakout turun), target tercapai terbaik 50% (bear market, breakout naik).", "trap": "Mengandalkan tingkat reversal tinggi tanpa melihat kinerja setelahnya.", "src": "ThePatternSite \u2013 Three Stars in the South", "url": "https://thepatternsite.com/ThreeStarsSouth.html", "kw": "" }, { "id": "cb-bullbreakaway", "name": "Bullish Breakaway (Breakaway Bullish)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[52, 23.8, 36.9, 20.6, 40.2, 11], [74, 36.9, 50.1, 33.7, 53.3, 11], [96, 50.1, 63.2, 46.8, 66.4, 11], [118, 63.2, 76.3, 59.9, 79.6, 11], [140, 65.4, 91.6, 63.2, 93.8, 11], [162, 102.5, 111.2, 95.9, 113.4, 11], [184, 110.1, 116.7, 108, 118.9, 11], [206, 115.6, 122.2, 113.4, 124.4, 11], [228, 123.3, 98.1, 95.9, 125.4, 11]] }, "def": "Bullish breakaway adalah pola lima candle di tren turun yang berakhir dengan candle putih tinggi menutup sebagian gap awal. Hasil uji menunjukkan reversal bullish 59%.", "rules": ["Lima candle dalam tren turun.", "Candle pertama hitam tinggi, diikuti candle hitam lain yang open lebih rendah sehingga ada gap antar-body (bayangan boleh tumpang tindih).", "Hari ketiga candle warna apa saja dengan close lebih rendah; hari keempat candle hitam dengan close lebih rendah.", "Hari terakhir candle putih tinggi yang close di dalam gap body dua candle pertama."], "entry": "Beli setelah konfirmasi.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 59% dari waktu, peringkat frekuensi 97, peringkat kinerja keseluruhan 45 dari 103, pergerakan 10 hari terbaik -5.79% (bear market, breakout turun), target tercapai terbaik 75% (bear market, breakout turun).", "trap": "Masuk sebelum candle kelima selesai.", "src": "ThePatternSite \u2013 Bullish Breakaway", "url": "https://thepatternsite.com/BullBreakaway.html", "kw": "" }, { "id": "cb-bearbreakaway", "name": "Bearish Breakaway (Breakaway Bearish)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[52, 122.3, 109.5, 106.3, 125.6, 11], [74, 109.5, 96.6, 93.4, 112.7, 11], [96, 96.6, 83.7, 80.5, 99.8, 11], [118, 83.7, 70.9, 67.6, 86.9, 11], [140, 79.4, 53.7, 51.5, 81.6, 11], [162, 43, 34.4, 32.2, 49.4, 11], [184, 35.5, 29, 26.9, 37.6, 11], [206, 30.1, 23.7, 21.5, 32.2, 11], [228, 22.6, 47.3, 20.4, 49.4, 11]] }, "def": "Bearish breakaway adalah pola lima candle di tren naik yang berakhir dengan candle hitam tinggi yang turun ke dalam gap awal. Hasil uji menunjukkan reversal bearish 63% dan peringkat 11 dari 103.", "rules": ["Lima candle dalam tren naik; candle pertama putih tinggi.", "Hari kedua candle putih dengan gap antar-body (bayangan boleh tumpang tindih).", "Hari ketiga close lebih tinggi, warna apa saja; hari keempat candle putih dengan close lebih tinggi.", "Hari terakhir candle hitam tinggi yang close di dalam gap body dua candle pertama."], "entry": "Jual setelah konfirmasi.", "sl": "Di atas high pola.", "tp": "Support berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 63% dari waktu, peringkat frekuensi 98, peringkat kinerja keseluruhan 11 dari 103, pergerakan 10 hari terbaik 6.66% (bull market, breakout naik), target tercapai terbaik 35% (bull market, breakout turun).", "trap": "Masuk sebelum candle kelima selesai.", "src": "ThePatternSite \u2013 Bearish Breakaway", "url": "https://thepatternsite.com/BearBreakaway.html", "kw": "" }, { "id": "cb-ladderbottom", "name": "Ladder Bottom (Dasar Tangga)", "bias": "bullish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[52, 25.2, 40.1, 21.5, 43.8, 11], [74, 40.1, 55, 36.4, 58.7, 11], [96, 55, 69.9, 51.3, 73.6, 11], [118, 69.9, 84.8, 66.2, 88.5, 11], [140, 50, 72.4, 47.5, 74.9, 11], [162, 74.9, 94.7, 72.4, 97.2, 11], [184, 97.2, 114.6, 94.7, 117.1, 11], [206, 113.4, 122.1, 102.2, 124.5, 11], [228, 104.7, 89.8, 87.3, 105.9, 11]] }, "def": "Ladder bottom adalah pola lima candle: tiga candle hitam menurun, candle hitam dengan bayangan atas, lalu candle putih yang gap naik. Hasil uji menunjukkan reversal bullish 56%.", "rules": ["Lima candle dalam tren turun.", "Tiga hari pertama candle hitam tinggi dengan open dan close yang semakin rendah.", "Hari keempat candle hitam dengan bayangan atas.", "Hari terakhir candle putih yang gap open di atas body hari sebelumnya."], "entry": "Beli setelah konfirmasi.", "sl": "Di bawah low pola.", "tp": "Resistance berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bullish 56% dari waktu, peringkat frekuensi 80, peringkat kinerja keseluruhan 41 dari 103, pergerakan 10 hari terbaik -7.07% (bear market, breakout turun), target tercapai terbaik 27% (bull market, breakout naik).", "trap": "Masuk sebelum candle putih muncul.", "src": "ThePatternSite \u2013 Ladder Bottom", "url": "https://thepatternsite.com/LadderBottom.html", "kw": "" }, { "id": "cb-concealbaby", "name": "Concealing Baby Swallow (Telan Bayi Tersembunyi)", "bias": "bearish", "type": "Continuation", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[63, 24.3, 38.1, 20.9, 41.5, 11], [85, 38.1, 51.8, 34.6, 55.2, 11], [107, 51.8, 65.6, 48.4, 69, 11], [129, 65.6, 79.3, 62.1, 82.7, 11], [151, 47.2, 74.7, 47.2, 74.7, 11], [173, 77, 102.2, 77, 102.2, 11], [195, 109.1, 113.7, 88.5, 116, 11], [217, 104.5, 122.8, 86.2, 125.1, 11]] }, "def": "Concealing baby swallow adalah pola empat candle hitam dalam tren turun. Hasil uji Bulkowski menunjukkan kelanjutan bearish 75%.", "rules": ["Empat candle hitam.", "Dua candle pertama marubozu hitam panjang.", "Hari berikutnya candle dengan bayangan atas tinggi; open gap turun tetapi harga masuk ke body hari sebelumnya.", "Candle terakhir menelan hari sebelumnya termasuk bayangan (high lebih tinggi dan low lebih rendah)."], "entry": "Ikuti tren turun atau tunggu konfirmasi.", "sl": "Di atas high pola.", "tp": "Kelanjutan tren turun.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bearish 75% dari waktu, peringkat frekuensi 103, peringkat kinerja keseluruhan 101 dari 103, pergerakan 10 hari terbaik -7.10% (bull market, breakout turun), target tercapai terbaik 67% (bull market, breakout turun).", "trap": "Menganggap pola ini sebagai sinyal pembalikan naik.", "src": "ThePatternSite \u2013 Concealing Baby Swallow", "url": "https://thepatternsite.com/ConcealBaby.html", "kw": "" }, { "id": "cb-8newpricelines", "name": "8 New Price Lines (8 Garis Harga Baru)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[63, 114.8, 106.3, 100.9, 119.1, 11], [85, 103, 108.4, 97.7, 112.7, 11], [107, 91.2, 82.7, 77.3, 95.5, 11], [129, 79.4, 70.9, 65.5, 83.7, 11], [151, 67.6, 73, 62.3, 77.3, 11], [173, 55.8, 47.3, 41.9, 60.1, 11], [195, 44, 35.5, 30.1, 48.3, 11], [217, 32.2, 37.6, 26.9, 41.9, 11]] }, "def": "8 New Price Lines adalah deret 8 candle berturut-turut yang masing-masing mencetak high lebih tinggi. Bulkowski menguji deret ini sebagai pola candlestick tersendiri.", "rules": ["8 candle berturut-turut, masing-masing dengan high yang lebih tinggi dari sebelumnya."], "entry": "Gunakan sebagai tanda tren naik yang sudah panjang; tunggu sinyal lain.", "sl": "Di bawah swing low terakhir.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 53% dari waktu, peringkat frekuensi 52, peringkat kinerja keseluruhan 90 dari 103, pergerakan 10 hari terbaik -3.41% (bear market, breakout turun), target tercapai terbaik 92% (bull market, breakout turun).", "trap": "Menganggap deret high yang terus naik pasti berlanjut atau pasti berbalik.", "src": "ThePatternSite \u2013 8 New Price Lines", "url": "https://thepatternsite.com/8NewPriceLines.html", "kw": "new price lines" }, { "id": "cb-10newpricelines", "name": "10 New Price Lines (10 Garis Harga Baru)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[41, 118.5, 111.8, 107.6, 121.9, 11], [63, 109.2, 113.5, 105, 116.8, 11], [85, 100, 93.2, 89, 103.3, 11], [107, 90.7, 84, 79.7, 94.1, 11], [129, 81.4, 85.6, 77.2, 89, 11], [151, 72.2, 65.4, 61.2, 75.5, 11], [173, 62.9, 56.1, 51.9, 66.3, 11], [195, 53.6, 57.8, 49.4, 61.2, 11], [217, 44.3, 37.6, 33.4, 47.7, 11], [239, 35.1, 28.3, 24.1, 38.4, 11]] }, "def": "10 New Price Lines adalah deret 10 candle berturut-turut yang masing-masing mencetak high lebih tinggi. Bulkowski menguji deret ini sebagai pola candlestick tersendiri.", "rules": ["10 candle berturut-turut, masing-masing dengan high yang lebih tinggi dari sebelumnya."], "entry": "Gunakan sebagai tanda tren naik yang sudah panjang; tunggu sinyal lain.", "sl": "Di bawah swing low terakhir.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 51% dari waktu, peringkat frekuensi 69, peringkat kinerja keseluruhan 100 dari 103, pergerakan 10 hari terbaik -1.95% (bear market, breakout turun), target tercapai terbaik 93% (bear market, breakout turun).", "trap": "Menganggap deret high yang terus naik pasti berlanjut atau pasti berbalik.", "src": "ThePatternSite \u2013 10 New Price Lines", "url": "https://thepatternsite.com/10NewPriceLines.html", "kw": "new price lines" }, { "id": "cb-12newpricelines", "name": "12 New Price Lines (12 Garis Harga Baru)", "bias": "bullish", "type": "Continuation", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[30, 120.3, 114.5, 110.9, 123.3, 11], [50, 112.3, 116, 108.7, 118.9, 11], [70, 104.3, 98.5, 94.9, 107.2, 11], [90, 96.3, 90.5, 86.8, 99.2, 11], [110, 88.3, 91.9, 84.7, 94.9, 11], [130, 80.3, 74.5, 70.8, 83.2, 11], [150, 72.3, 66.4, 62.8, 75.2, 11], [170, 64.3, 67.9, 60.6, 70.8, 11], [190, 56.2, 50.4, 46.8, 59.2, 11], [210, 48.2, 42.4, 38.8, 51.1, 11], [230, 40.2, 43.9, 36.6, 46.8, 11], [250, 32.2, 26.4, 22.7, 35.1, 11]] }, "def": "12 New Price Lines adalah deret 12 candle berturut-turut yang masing-masing mencetak high lebih tinggi. Bulkowski menguji deret ini sebagai pola candlestick tersendiri.", "rules": ["12 candle berturut-turut, masing-masing dengan high yang lebih tinggi dari sebelumnya."], "entry": "Gunakan sebagai tanda tren naik yang sudah panjang; tunggu sinyal lain.", "sl": "Di bawah swing low terakhir.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): kelanjutan bullish 51% dari waktu, peringkat frekuensi 87, peringkat kinerja keseluruhan 99 dari 103, pergerakan 10 hari terbaik 2.07% (bull market, breakout naik), target tercapai terbaik 85% (bear market, breakout turun).", "trap": "Menganggap deret high yang terus naik pasti berlanjut atau pasti berbalik.", "src": "ThePatternSite \u2013 12 New Price Lines", "url": "https://thepatternsite.com/12NewPriceLines.html", "kw": "new price lines" }, { "id": "cb-13newpricelines", "name": "13 New Price Lines (13 Garis Harga Baru)", "bias": "bearish", "type": "Reversal", "group": "Candlestick Langka \u2014 Empat Candle atau Lebih & Deret Harga", "d": { "k": [[29.2, 121.1, 115.6, 112.2, 123.8, 10.153846153846153], [47.7, 113.6, 117, 110.2, 119.7, 10.153846153846153], [66.2, 106.1, 100.6, 97.2, 108.8, 10.153846153846153], [84.6, 98.6, 93.1, 89.7, 101.3, 10.153846153846153], [103.1, 91.1, 94.5, 87.7, 97.2, 10.153846153846153], [121.5, 83.6, 78.1, 74.7, 86.3, 10.153846153846153], [140, 76.1, 70.6, 67.2, 78.8, 10.153846153846153], [158.5, 68.6, 72, 65.2, 74.7, 10.153846153846153], [176.9, 61.1, 55.6, 52.2, 63.8, 10.153846153846153], [195.4, 53.6, 48.1, 44.7, 56.3, 10.153846153846153], [213.8, 46.1, 49.5, 42.6, 52.2, 10.153846153846153], [232.3, 38.6, 33.1, 29.7, 41.3, 10.153846153846153], [250.8, 31.1, 25.6, 22.2, 33.8, 10.153846153846153]] }, "def": "13 New Price Lines adalah deret 13 candle berturut-turut yang masing-masing mencetak high lebih tinggi. Bulkowski menguji deret ini sebagai pola candlestick tersendiri.", "rules": ["13 candle berturut-turut, masing-masing dengan high yang lebih tinggi dari sebelumnya."], "entry": "Gunakan sebagai tanda tren naik yang sudah panjang; tunggu sinyal lain.", "sl": "Di bawah swing low terakhir.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal bearish 57% dari waktu, peringkat frekuensi 90, peringkat kinerja keseluruhan 95 dari 103, pergerakan 10 hari terbaik -4.38% (bear market, breakout turun), target tercapai terbaik 80% (bear market, breakout turun).", "trap": "Menganggap deret high yang terus naik pasti berlanjut atau pasti berbalik.", "src": "ThePatternSite \u2013 13 New Price Lines", "url": "https://thepatternsite.com/13NewPriceLines.html", "kw": "new price lines" }, { "id": "cb-spintopblack", "name": "Black Spinning Top (Gasing Hitam)", "bias": "bilateral", "type": "Reversal", "group": "Candlestick Langka \u2014 Satu & Dua Candle", "d": { "k": [[107, 112.3, 87.8, 82.8, 117.2, 11], [129, 87.8, 68.1, 63.2, 92.7, 11], [151, 58.2, 68.1, 28.7, 97.6, 11], [173, 68.1, 58.2, 50.9, 75.5, 11]] }, "def": "Black spinning top adalah candle berbody hitam kecil dengan bayangan yang lebih tinggi dari body-nya, menandakan keseimbangan antara pembeli dan penjual.", "rules": ["Body hitam kecil.", "Bayangan lebih tinggi dari body."], "entry": "Tunggu breakout dari rentang candle.", "sl": "Di sisi berlawanan rentang.", "tp": "Level berikutnya.", "stats": "Statistik Bulkowski (ThePatternSite): reversal 51% dari waktu, peringkat frekuensi 1, peringkat kinerja keseluruhan 73 dari 103, pergerakan 10 hari terbaik -3.36% (bear market, breakout turun), target tercapai terbaik 83% (bull market, breakout naik).", "trap": "Menganggap spinning top sebagai sinyal arah.", "src": "ThePatternSite \u2013 Black Spinning Top", "url": "https://thepatternsite.com/SpinTopBlack.html", "kw": "" }];
const META = { "num": "10B", "title": "Kategori 10B: Candlestick Langka Bulkowski", "summary": "Seluruh pola candlestick yang dikatalogkan Bulkowski dan belum tercakup di Kategori 4, dari candle tunggal dan marubozu hingga pola tiga, empat candle, dan deret harga baru, lengkap dengan statistik Bulkowski.", "intro": "Seluruh pola candlestick yang dikatalogkan Bulkowski dan belum tercakup di Kategori 4, dari candle tunggal dan marubozu hingga pola tiga, empat candle, dan deret harga baru, lengkap dengan statistik Bulkowski.", "bulk": 61 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./c6ff617e-71d1-40f2-bd90-4261a6dcc9ac.html", "label": "Chart Pattern Langka Bulkowski" } };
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
