globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "ind-macd-cross", "name": "MACD Signal Line Crossover & Histogram Reversal (Persilangan Garis Sinyal & Pembalikan Histogram MACD)", "bias": "bilateral", "type": "Indikator Momentum", "group": "MACD", "d": { "p": [[14, 50], [50, 36], [90, 48], [130, 62], [170, 50], [210, 32], [266, 18]], "p2": [[20, 126], [60, 120], [100, 124], [140, 132], [180, 124], [220, 112], [266, 100]], "p3": [[20, 122], [60, 122], [100, 122], [140, 128], [180, 126], [220, 118], [266, 108]], "l": [{ "a": [14, 112, 270, 112], "c": "sub" }], "t": [{ "x": 40, "y": 108, "s": "MACD", "c": "blue", "a": "start", "z": 8 }, { "x": 70, "y": 140, "s": "Sinyal", "c": "gold", "a": "start", "z": 8 }, { "x": 200, "y": 140, "s": "Histogram berbalik positif", "c": "bull", "z": 8 }], "k": [[30, 112, 118, 112, 118, 18], [60, 112, 115, 112, 115, 18], [90, 112, 110.5, 110.5, 112, 18], [120, 112, 115, 112, 115, 18], [150, 112, 116.5, 112, 116.5, 18], [180, 112, 115, 112, 115, 18], [210, 112, 107.5, 107.5, 112, 18], [240, 112, 103, 103, 112, 18]] }, "def": "MACD adalah EMA 12 dikurangi EMA 26, dengan garis sinyal berupa EMA 9 dari MACD. Histogram MACD adalah MACD dikurangi garis sinyal. Persilangan bullish terjadi saat MACD memotong garis sinyal ke atas, sehingga histogram berubah dari negatif menjadi positif.", "rules": ["MACD = EMA(12) \u2212 EMA(26); garis sinyal = EMA(9) dari MACD.", "Histogram = MACD \u2212 garis sinyal.", "Bullish: MACD memotong garis sinyal ke atas; histogram berubah positif.", "Bearish: MACD memotong garis sinyal ke bawah; histogram berubah negatif.", "Thomas Aspray mengembangkan histogram untuk mengantisipasi persilangan garis sinyal."], "entry": "Masuk searah persilangan, lebih baik jika searah tren yang lebih besar.", "sl": "Di bawah swing low terakhir (posisi beli).", "tp": "Level resistance berikutnya atau persilangan berlawanan.", "stats": "StockCharts: karena MACD memakai moving average yang tertinggal dari harga, persilangan garis sinyal bisa datang terlambat dan memengaruhi rasio reward-to-risk.", "trap": "Mengambil setiap persilangan di pasar sideways yang menghasilkan banyak sinyal palsu.", "src": "StockCharts ChartSchool \u2013 MACD-Histogram", "url": "https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/macd-histogram", "kw": "macd signal crossover histogram" }, { "id": "ind-macd-zlr", "name": "MACD Zero-Line Reject / ZLR (Penolakan Garis Nol MACD)", "bias": "bilateral", "type": "Indikator Momentum", "group": "MACD", "d": { "p": [[14, 110], [50, 70], [90, 40], [120, 60], [150, 74], [180, 56], [220, 34], [266, 18]], "p2": [[20, 130], [60, 112], [90, 100], [120, 110], [150, 116], [170, 114], [200, 104], [240, 94], [266, 88]], "p3": [[20, 132], [60, 122], [90, 108], [120, 108], [150, 112], [180, 114], [210, 108], [266, 96]], "l": [{ "a": [14, 116, 270, 116], "s": 1, "c": "sub" }], "t": [{ "x": 150, "y": 128, "s": "MACD mendekati nol lalu ditolak", "c": "gold", "z": 8 }, { "x": 24, "y": 112, "s": "Nol", "c": "sub", "a": "start", "z": 8 }], "a": [{ "a": [190, 52, 230, 30], "c": "bull" }] }, "def": "Zero line rejection adalah formasi ketika osilator momentum seperti MACD mendekati garis nol saat pullback harga tetapi gagal menembusnya, lalu berbalik searah tren yang berlaku. Pola ini menandakan pullback, bukan pembalikan tren.", "rules": ["Tren yang berlaku jelas.", "Saat pullback, MACD turun mendekati garis nol (tren naik) tetapi tidak menembusnya.", "MACD berbalik naik menjauhi garis nol, sering disertai persilangan bullish dengan garis sinyal.", "Harga menunjukkan sinyal kelanjutan tren."], "entry": "Masuk searah tren saat MACD berbalik dari garis nol dan harga memberi sinyal.", "sl": "Di bawah low pullback.", "tp": "High sebelumnya lalu kelanjutan tren.", "stats": "Joe Rabil (StockCharts) menekankan bahwa momentum bearish tidak selalu berarti tren bearish; garis nol, garis sinyal, dan histogram MACD membantu membedakan pullback dari pembalikan.", "trap": "Menganggap MACD yang menembus garis nol sebagai ZLR; penembusan garis nol justru menandakan perubahan momentum.", "src": "StockCharts \u2013 How to Tell a Pullback From a Reversal With MACD (Joe Rabil)", "url": "https://articles.stockcharts.com/article/how-to-tell-a-pullback-from-a-reversal-with-macd/", "kw": "macd zero line reject zlr penolakan garis nol" }, { "id": "ind-macd-zero-cross", "name": "MACD Zero-Line Cross + Swing Points (Persilangan Garis Nol MACD + Titik Swing)", "bias": "bilateral", "type": "Indikator Momentum", "group": "MACD", "d": { "p": [[14, 110], [50, 90], [80, 100], [120, 70], [150, 84], [190, 50], [230, 62], [266, 36]], "p2": [[20, 132], [60, 124], [100, 128], [140, 114], [180, 118], [220, 104], [266, 94]], "l": [{ "a": [14, 116, 270, 116], "s": 1, "c": "sub" }, { "a": [150, 84, 250, 84], "c": "bull" }], "t": [{ "x": 60, "y": 112, "s": "Nol", "c": "sub", "a": "start", "z": 8 }, { "x": 200, "y": 78, "s": "Swing high ditembus", "c": "bull", "z": 8 }], "a": [{ "a": [210, 60, 246, 36], "c": "bull" }] }, "def": "Persilangan garis nol MACD terjadi saat MACD dan garis sinyal menembus garis nol. Persilangan positif (bullish) menunjukkan momentum naik; persilangan negatif menunjukkan momentum turun. Akurasinya dapat ditingkatkan dengan memperhatikan titik swing.", "rules": ["Bullish: MACD dan garis sinyal menembus garis nol ke atas.", "Bearish: MACD dan garis sinyal menembus garis nol ke bawah.", "Tren naik = higher high dan higher low; tren turun = lower low dan lower high.", "Konfirmasi dengan penembusan swing high sebelumnya untuk sinyal bullish."], "entry": "Masuk setelah persilangan garis nol dan penembusan swing searah.", "sl": "Di bawah swing low terakhir.", "tp": "Kelanjutan tren.", "stats": "StockCharts: persilangan garis nol rentan menghasilkan noise sebanyak sinyal, sehingga perlu difilter dengan titik swing dan price action.", "trap": "Mengambil persilangan garis nol tanpa konfirmasi struktur swing.", "src": "StockCharts ChartSchool \u2013 MACD Zero-Line Crosses With Swing Points", "url": "https://chartschool.stockcharts.com/table-of-contents/trading-strategies-and-models/trading-strategies/macd-zero-line-crosses-with-swing-points", "kw": "macd zero line cross swing" }, { "id": "ind-rsi-fs-bottom", "name": "RSI Failure Swing Bottom (Ayunan Gagal Dasar RSI \u2013 Wilder)", "bias": "bullish", "type": "Indikator Momentum", "group": "RSI", "d": { "p": [[14, 40], [50, 70], [90, 100], [120, 124], [150, 90], [180, 108], [210, 70], [266, 40]], "p2": [[14, 90], [50, 104], [90, 120], [120, 136], [150, 112], [180, 124], [210, 96], [266, 80]], "l": [{ "a": [14, 124, 270, 124], "c": "bear" }, { "a": [150, 112, 230, 112], "c": "bull" }], "t": [{ "x": 120, "y": 144, "s": "RSI < 30", "c": "bear", "z": 8 }, { "x": 180, "y": 136, "s": "Higher low", "c": "bull", "z": 8 }, { "x": 150, "y": 104, "s": "Puncak pantulan", "c": "gold", "z": 8 }, { "x": 30, "y": 84, "s": "RSI", "c": "blue", "a": "start", "z": 8 }] }, "def": "Failure swing adalah pola pembalikan yang dijelaskan J. Welles Wilder saat memperkenalkan RSI pada 1978. Berbeda dengan divergensi, pola ini dibaca murni dari bentuk garis RSI tanpa membandingkan dengan harga.", "rules": ["RSI turun di bawah 30 (oversold).", "RSI memantul kembali di atas 30.", "RSI pullback tetapi bertahan di atas low sebelumnya, tidak kembali ke bawah 30.", "RSI menembus puncak pantulan pertama, mengonfirmasi ayunan."], "entry": "Beli saat RSI menembus puncak pantulan pertama.", "sl": "Di bawah low harga saat failure swing.", "tp": "Resistance berikutnya.", "stats": "RSI Monitor: failure swing paling dapat dipercaya saat terbentuk di level harga logis seperti zona support/resistance dan saat tren timeframe lebih tinggi sejalan.", "trap": "Mengambil failure swing melawan tren kuat tanpa konteks level.", "src": "RSI Monitor \u2013 RSI Failure Swings: Wilder's Original Reversal Signal", "url": "https://rsimonitor.com/articles/rsi-failure-swings", "kw": "rsi failure swing bottom" }, { "id": "ind-rsi-fs-top", "name": "RSI Failure Swing Top (Ayunan Gagal Puncak RSI \u2013 Wilder)", "bias": "bearish", "type": "Indikator Momentum", "group": "RSI", "d": { "p": [[14, 110], [50, 80], [90, 50], [120, 26], [150, 60], [180, 40], [210, 80], [266, 110]], "p2": [[14, 110], [50, 96], [90, 82], [120, 66], [150, 90], [180, 78], [210, 104], [266, 120]], "l": [{ "a": [14, 76, 270, 76], "c": "bear" }, { "a": [150, 90, 230, 90], "c": "bear" }], "t": [{ "x": 120, "y": 58, "s": "RSI > 70", "c": "bear", "z": 8 }, { "x": 180, "y": 68, "s": "Lower high", "c": "bear", "z": 8 }, { "x": 150, "y": 100, "s": "Lembah antara dua puncak", "c": "gold", "z": 8 }, { "x": 30, "y": 116, "s": "RSI", "c": "blue", "a": "start", "z": 8 }] }, "def": "Top failure swing adalah cerminan bottom failure swing: RSI melewati 70, turun, naik lagi tetapi gagal melampaui puncak sebelumnya, lalu menembus lembah di antara dua puncak.", "rules": ["RSI naik di atas 70 (overbought).", "RSI turun kembali di bawah 70.", "RSI naik lagi tetapi gagal melampaui high sebelumnya.", "RSI menembus lembah di antara dua high, mengonfirmasi ayunan."], "entry": "Jual saat RSI menembus lembah di antara dua puncak.", "sl": "Di atas high harga saat failure swing.", "tp": "Support berikutnya.", "stats": "RSI Monitor: failure swing hanya membutuhkan garis RSI, sehingga mengurangi subjektivitas menyelaraskan titik swing pada dua seri berbeda.", "trap": "Menjual hanya karena RSI di atas 70 tanpa konfirmasi failure swing.", "src": "RSI Monitor \u2013 RSI Failure Swings: Wilder's Original Reversal Signal", "url": "https://rsimonitor.com/articles/rsi-failure-swings", "kw": "rsi failure swing top" }, { "id": "ind-rsi-50", "name": "RSI 50-Line Trend Bounce (Pantulan Garis 50 RSI Searah Tren)", "bias": "bilateral", "type": "Indikator Momentum", "group": "RSI", "d": { "p": [[14, 110], [50, 80], [90, 50], [120, 70], [150, 82], [180, 56], [220, 34], [266, 20]], "p2": [[14, 120], [50, 100], [90, 86], [120, 100], [150, 106], [180, 94], [220, 84], [266, 78]], "l": [{ "a": [14, 104, 270, 104], "s": 1, "c": "gold" }], "t": [{ "x": 266, "y": 100, "s": "50", "c": "gold", "a": "end", "z": 8 }, { "x": 30, "y": 128, "s": "RSI", "c": "blue", "a": "start", "z": 8 }, { "x": 150, "y": 118, "s": "Pullback bertahan di 40\u201350", "c": "bull", "z": 8 }], "a": [{ "a": [190, 52, 230, 30], "c": "bull" }] }, "def": "Garis 50 RSI berfungsi sebagai filter tren: di 50, rata-rata close naik dan close turun sama besar. Jika RSI terus bertahan di atas 50, pembeli unggul; jika terus gagal di bawah 50, penjual unggul.", "rules": ["Tren naik: RSI cenderung berayun antara sekitar 40 dan 80; pullback sering berhenti di sekitar 40\u201350.", "Tren turun: rentang bergeser ke sekitar 20\u201360; reli sering tertahan di sekitar 50\u201360.", "Beli pullback ke zona 40\u201350 dalam tren naik, bukan menunggu oversold 30.", "Dalam tren kuat, RSI bisa bertahan di atas 70 dalam waktu lama."], "entry": "Beli saat RSI memantul dari zona 40\u201350 dan harga berbalik naik dalam tren naik.", "sl": "Di bawah low pullback.", "tp": "High sebelumnya lalu kelanjutan tren.", "stats": "Trading Strategy Guides: dalam satu contoh saham chip besar, RSI ditutup di atas 70 lalu bertahan di atas 70 selama 27 sesi berturut-turut sementara harga terus naik.", "trap": "Menjual saat RSI pertama kali melewati 70 dalam tren kuat.", "src": "Trading Strategy Guides \u2013 RSI Trading Strategy: Use The 50 Line, Not 70/30", "url": "https://tradingstrategyguides.com/rsi-trading-strategy-50-line/", "kw": "rsi 50 line pantulan 50" }, { "id": "ind-bb-squeeze", "name": "Bollinger Bands Squeeze / TTM Squeeze (Penyempitan Bollinger)", "bias": "bilateral", "type": "Volatilitas", "group": "Bollinger, Keltner & Squeeze", "d": { "p": [[14, 60], [50, 90], [90, 50], [120, 80], [150, 66], [176, 74], [200, 68], [222, 72], [240, 46], [266, 20]], "p2": [[14, 30], [60, 40], [110, 46], [160, 54], [200, 60], [230, 50], [266, 14]], "p3": [[14, 110], [60, 104], [110, 96], [160, 88], [200, 82], [230, 90], [266, 110]], "l": [{ "a": [14, 70, 266, 62], "c": "gold" }], "t": [{ "x": 170, "y": 96, "s": "Band menyempit", "c": "gold", "z": 8.5 }, { "x": 240, "y": 36, "s": "Breakout", "c": "bull", "z": 8.5 }], "a": [{ "a": [236, 50, 258, 24], "c": "bull" }] }, "def": "Bollinger Band Squeeze terjadi ketika Bollinger Bands menyempit karena volatilitas menurun. Menurut John Bollinger, periode volatilitas rendah sering diikuti periode volatilitas tinggi, sehingga squeeze dapat mendahului gerakan besar.", "rules": ["Bollinger Bands menyempit pada chart harga (default 20 periode, 2 standar deviasi).", "BandWidth (upper band \u2212 lower band) berada dekat ujung bawah rentang enam bulannya.", "Harga breakout di atas upper band atau di bawah lower band.", "Squeeze tidak memberi petunjuk arah."], "entry": "Masuk searah breakout dari band setelah squeeze, dikonfirmasi analisis chart.", "sl": "Di sisi lain squeeze atau middle band.", "tp": "Kelanjutan gerakan breakout.", "stats": "StockCharts: gabungkan strategi ini setidaknya dengan analisis chart dasar, misalnya breakout di atas resistance untuk mengonfirmasi penembusan upper band.", "trap": "Mengantisipasi arah sebelum breakout terjadi.", "src": "StockCharts ChartSchool \u2013 Bollinger Band Squeeze", "url": "https://chartschool.stockcharts.com/table-of-contents/trading-strategies-and-models/trading-strategies/bollinger-band-squeeze", "kw": "bollinger squeeze ttm" }, { "id": "ind-bb-walk", "name": "Walking the Bands (Berjalan di Sepanjang Band)", "bias": "bilateral", "type": "Tren", "group": "Bollinger, Keltner & Squeeze", "d": { "p": [[14, 116], [44, 100], [74, 90], [104, 76], [134, 66], [164, 54], [194, 44], [224, 34], [266, 22]], "p2": [[14, 90], [60, 80], [110, 66], [160, 52], [210, 38], [266, 14]], "p3": [[14, 136], [60, 124], [110, 108], [160, 92], [210, 76], [266, 54]], "l": [{ "a": [14, 112, 266, 34], "c": "gold" }], "t": [{ "x": 140, "y": 110, "s": "Close menempel upper band", "c": "bull", "z": 8.5 }] }, "def": "Walking the Bollinger Bands adalah kondisi tren ketika close terus menempel di upper band saat tren naik atau lower band saat tren turun. Sentuhan band saat walk adalah petunjuk kelanjutan, bukan sinyal fade otomatis.", "rules": ["Default band 20 periode SMA dan 2 standar deviasi.", "Walk atas membutuhkan middle band yang menanjak.", "Minimal 3 dari 5 close terakhir dengan %B \u2265 0,80.", "Walk berakhir saat close kembali menembus middle band."], "entry": "Ikut tren saat pullback kecil selama walk berlangsung.", "sl": "Di bawah swing low atau middle band.", "tp": "Keluar saat close menembus middle band.", "stats": "The Right Trader: John Bollinger memperlakukan pergerakan yang terus menempel di satu band sebagai tren, bukan sebagai tanda overbought; tidak ada win rate terbitan yang andal untuk band walk lintas pasar.", "trap": "Menjual karena harga menyentuh upper band saat tren kuat.", "src": "The Right Trader \u2013 Walking the Bollinger Bands: Trend Ride Trade Rules", "url": "https://therighttrader.com/learn/indicator-strategies/walking-the-bands", "kw": "walking the bands bollinger" }, { "id": "ind-ema-ribbon", "name": "EMA Ribbon Pullback 8/21/50/200 (Pullback Pita EMA)", "bias": "bilateral", "type": "Tren", "group": "Moving Average & Tren", "d": { "p": [[14, 116], [50, 86], [80, 60], [110, 78], [130, 88], [150, 80], [170, 60], [210, 36], [266, 16]], "p2": [[14, 120], [70, 100], [120, 86], [170, 74], [220, 56], [266, 40]], "p3": [[14, 126], [70, 110], [120, 96], [170, 84], [220, 66], [266, 50]], "l": [{ "a": [14, 134, 266, 70], "s": 1, "c": "sub" }, { "a": [14, 142, 266, 100], "s": 1, "c": "faint" }], "z": [{ "r": [104, 78, 56, 20], "c": "bull" }], "t": [{ "x": 40, "y": 114, "s": "EMA 8", "c": "blue", "a": "start", "z": 8 }, { "x": 40, "y": 132, "s": "EMA 21", "c": "gold", "a": "start", "z": 8 }, { "x": 132, "y": 108, "s": "Zona rotasi", "c": "bull", "z": 8 }], "a": [{ "a": [180, 56, 220, 32], "c": "bull" }] }, "def": "EMA ribbon adalah beberapa EMA dengan periode berbeda (misalnya 8, 21, 50, 200) yang tersusun rapi searah tren. Dalam tren naik, area antara EMA 8 dan EMA 21 yang menanjak menjadi zona rotasi/support dinamis untuk pullback.", "rules": ["EMA 8 memotong EMA 21 ke atas untuk posisi beli (ke bawah untuk jual).", "Kedua rata-rata menanjak searah tren.", "Sentuhan EMA 8 atau 21 bukan entry; harga perlu berada di zona rotasi, sebaiknya dua hingga empat candle.", "Sinyal entry: penembusan garis tren turun yang ditarik di sepanjang swing high pullback.", "Jika EMA 8 dan 21 mendatar dan menyatu, tren melemah dan zona tidak lagi berlaku."], "entry": "Masuk saat harga keluar dari zona rotasi menembus garis tren pullback.", "sl": "Di bawah EMA 21, melewati area support.", "tp": "High sebelumnya lalu kelanjutan tren.", "stats": "TradeZero (Bob Iaccino): periksa timeframe lebih tinggi lebih dulu; posisi beli lima menit yang menuju zona rotasi satu jam menghadapi potensi resistance.", "trap": "Membeli hanya karena harga menyentuh EMA.", "src": "TradeZero \u2013 8 & 21 EMA Pullback Entry: Rotation Zone Trades", "url": "https://tradezero.com/en-us/blog/trading-pullbacks-with-the-8-and-21-emas", "kw": "ema ribbon pullback 8 21 50 200" }, { "id": "ind-stoch-pop", "name": "Stochastic Pop (Lonjakan Stochastic)", "bias": "bullish", "type": "Indikator Momentum", "group": "Stochastic & ADX", "d": { "p": [[14, 100], [50, 84], [90, 92], [120, 80], [150, 88], [180, 60], [220, 36], [266, 20]], "p2": [[14, 124], [50, 116], [90, 122], [120, 118], [150, 120], [180, 96], [220, 86], [266, 82]], "l": [{ "a": [14, 92, 270, 92], "c": "bear" }, { "a": [14, 112, 270, 112], "c": "sub" }], "t": [{ "x": 266, "y": 90, "s": "80", "c": "bear", "a": "end", "z": 8 }, { "x": 180, "y": 80, "s": "Pop > 80", "c": "bull", "z": 8 }, { "x": 30, "y": 116, "s": "Stochastic", "c": "blue", "a": "start", "z": 8 }], "a": [{ "a": [200, 50, 240, 26], "c": "bull" }] }, "def": "Stochastic Pop dikembangkan Jake Bernstein dan dimodifikasi David Steckler. Sinyal beli muncul ketika Stochastic 14 hari melonjak di atas 80 dan saham breakout dengan volume di atas rata-rata, setelah prasyarat bias bullish terpenuhi.", "rules": ["Bias bullish: Stochastic jangka panjang (mingguan atau 70 hari) di atas 50 dan menanjak.", "ADX 14 hari di bawah 20 menandakan perlambatan tren sebelum sinyal.", "Stochastic 14 hari melonjak di atas 80.", "Saham breakout dengan volume di atas rata-rata, sebaiknya breakout konsolidasi."], "entry": "Beli saat sinyal pop dan breakout terkonfirmasi.", "sl": "Di bawah support atau trailing dengan Parabolic SAR.", "tp": "Trailing stop atau level resistance berikutnya.", "stats": "StockCharts: Steckler memakai Stochastic mingguan untuk bias; volume dibandingkan dengan rata-rata volume 250 hari.", "trap": "Mengambil pop tanpa bias jangka panjang yang bullish.", "src": "StockCharts ChartSchool \u2013 Stochastic Pop and Drop", "url": "https://chartschool.stockcharts.com/table-of-contents/trading-strategies-and-models/trading-strategies/stochastic-pop-and-drop", "kw": "stochastic pop" }, { "id": "ind-stoch-drop", "name": "Stochastic Drop (Penurunan Stochastic)", "bias": "bearish", "type": "Indikator Momentum", "group": "Stochastic & ADX", "d": { "p": [[14, 40], [50, 56], [90, 48], [120, 60], [150, 52], [180, 80], [220, 104], [266, 120]], "p2": [[14, 86], [50, 94], [90, 88], [120, 92], [150, 90], [180, 116], [220, 126], [266, 130]], "l": [{ "a": [14, 120, 270, 120], "c": "bull" }], "t": [{ "x": 266, "y": 118, "s": "20", "c": "bull", "a": "end", "z": 8 }, { "x": 184, "y": 134, "s": "Drop < 20", "c": "bear", "z": 8 }, { "x": 30, "y": 80, "s": "Stochastic", "c": "blue", "a": "start", "z": 8 }], "a": [{ "a": [200, 90, 240, 114], "c": "bear" }] }, "def": "Stochastic Drop adalah versi jual dari Stochastic Pop: Stochastic 14 hari anjlok di bawah 20 dan saham turun dengan volume tinggi atau menembus support konsolidasi.", "rules": ["Stochastic 70 hari di bawah 50.", "ADX 14 hari di bawah 20.", "Stochastic 14 hari anjlok di bawah 20.", "Saham turun dengan volume tinggi dan/atau menembus support konsolidasi."], "entry": "Jual saat sinyal drop terkonfirmasi.", "sl": "Di atas resistance atau trailing.", "tp": "Trailing stop atau support berikutnya.", "stats": "StockCharts: sinyal beli pop dapat dibalik untuk menghasilkan sinyal jual yang disebut Stochastic Drop.", "trap": "Short tanpa bias bearish jangka panjang.", "src": "StockCharts ChartSchool \u2013 Stochastic Pop and Drop", "url": "https://chartschool.stockcharts.com/table-of-contents/trading-strategies-and-models/trading-strategies/stochastic-pop-and-drop", "kw": "stochastic drop" }, { "id": "ind-stoch-slow-cross", "name": "Slow Stochastic Crossover (Persilangan Slow Stochastic)", "bias": "bilateral", "type": "Indikator Momentum", "group": "Stochastic & ADX", "d": { "p": [[14, 60], [50, 86], [90, 110], [120, 120], [150, 100], [190, 70], [230, 44], [266, 26]], "p2": [[14, 90], [50, 106], [90, 122], [120, 130], [150, 122], [190, 104], [230, 90], [266, 82]], "p3": [[14, 86], [50, 98], [90, 114], [120, 126], [150, 126], [190, 112], [230, 96], [266, 86]], "l": [{ "a": [14, 124, 270, 124], "c": "bull" }], "t": [{ "x": 266, "y": 122, "s": "20", "c": "bull", "a": "end", "z": 8 }, { "x": 160, "y": 138, "s": "%K memotong %D ke atas", "c": "bull", "z": 8 }, { "x": 30, "y": 84, "s": "%K / %D", "c": "blue", "a": "start", "z": 8 }] }, "def": "Slow Stochastic memperhalus Stochastic dengan rata-rata, menghasilkan garis %K dan %D. Persilangan bullish terjadi saat %K memotong %D ke atas, paling bermakna bila terjadi di area oversold di bawah 20.", "rules": ["Setting umum 14, 3, 3.", "%K memotong %D ke atas: sinyal bullish; ke bawah: bearish.", "Persilangan di bawah 20 atau di atas 80 lebih signifikan.", "Konfirmasi dengan tren dan struktur harga."], "entry": "Masuk searah persilangan setelah konfirmasi harga.", "sl": "Di bawah swing low (posisi beli).", "tp": "Level berikutnya atau persilangan berlawanan.", "stats": "Persilangan Stochastic sering memberi sinyal palsu di pasar sideways.", "trap": "Mengambil setiap persilangan tanpa melihat lokasi oversold/overbought.", "src": "BacktestingMax \u2013 Stochastic Crossover (14, 3, 3) Backtest", "url": "https://www.backtestingmax.com/backtests/stochastic-oscillator-crossover-14-3-3", "kw": "slow stochastic crossover" }, { "id": "ind-adx", "name": "ADX Trend Strength Breakout (>25 + DI Cross)", "bias": "bilateral", "type": "Kekuatan Tren", "group": "Stochastic & ADX", "d": { "p": [[14, 90], [40, 80], [66, 92], [92, 82], [118, 90], [144, 70], [170, 54], [200, 40], [230, 30], [266, 20]], "p2": [[14, 132], [60, 130], [110, 128], [150, 116], [190, 104], [230, 96], [266, 90]], "p3": [[14, 112], [60, 116], [110, 120], [150, 126], [190, 130], [230, 132], [266, 134]], "l": [{ "a": [14, 112, 270, 112], "c": "gold" }], "t": [{ "x": 266, "y": 110, "s": "ADX 25", "c": "gold", "a": "end", "z": 8 }, { "x": 60, "y": 124, "s": "ADX", "c": "blue", "a": "start", "z": 8 }, { "x": 200, "y": 138, "s": "\u2212DI", "c": "gold", "z": 8 }, { "x": 210, "y": 86, "s": "ADX > 25, +DI di atas", "c": "bull", "z": 8 }], "a": [{ "a": [190, 50, 230, 30], "c": "bull" }] }, "def": "ADX di atas 25 adalah filter kekuatan tren, bukan sinyal beli atau jual. Arah berasal dari +DI dan \u2212DI, sedangkan kekuatan berasal dari ADX.", "rules": ["ADX default 14 periode (Wilder, 1978).", "ADX di bawah 20: tidak ada tren; di atas 25: tren berlaku.", "Filter long: ADX di atas 25 dengan +DI di atas \u2212DI.", "Filter short: ADX di atas 25 dengan \u2212DI di atas +DI."], "entry": "Masuk searah DI yang unggul saat ADX di atas 25 dan harga breakout.", "sl": "Di bawah swing low (posisi beli).", "tp": "Keluar saat ADX turun di bawah 20 atau tren berbalik.", "stats": "The Right Trader: banyak desk memperlakukan ADX di bawah 20 sebagai tren lemah dan di atas 25 sebagai tren berlaku; level ini konvensi.", "trap": "Menganggap ADX tinggi sebagai sinyal arah tanpa melihat DI.", "src": "The Right Trader \u2013 ADX Above 25: Trend Strength Filter and Trade Rules", "url": "https://therighttrader.com/learn/indicator-strategies/adx-trend-strength", "kw": "adx di cross trend strength" }, { "id": "ind-supertrend-flip", "name": "Supertrend Flip & Trend Continuation (Pembalikan & Kelanjutan Supertrend)", "bias": "bilateral", "type": "Tren", "group": "Volatilitas & Channel", "d": { "p": [[14, 60], [50, 80], [90, 100], [120, 84], [150, 64], [190, 44], [230, 30], [266, 20]], "p2": [[14, 40], [50, 50], [90, 66], [120, 112], [150, 100], [190, 80], [230, 64], [266, 52]], "t": [{ "x": 70, "y": 30, "s": "Supertrend di atas: bearish", "c": "bear", "z": 8 }, { "x": 210, "y": 80, "s": "Flip: di bawah harga", "c": "bull", "z": 8 }], "a": [{ "a": [130, 80, 150, 60], "c": "bull" }] }, "def": "Supertrend adalah overlay tren berbasis ATR yang berada di bawah harga saat tren naik dan di atas harga saat tren turun. Close yang menembus garis membalik warna dan memindahkan garis ke sisi lain harga.", "rules": ["Default umum ATR 10 dan multiplier 3.", "Garis di bawah close (biasanya hijau): bullish.", "Garis di atas close (biasanya merah): bearish.", "Garis bersifat ratchet: dalam tren naik bisa naik tetapi tidak turun sampai flip.", "Garis dipakai sebagai trailing stop."], "entry": "Masuk saat flip searah tren atau saat pullback ke garis Supertrend dalam tren.", "sl": "Di sisi lain garis Supertrend.", "tp": "Trailing mengikuti garis Supertrend.", "stats": "The Right Trader: garis bekerja dalam tren dan menghasilkan whipsaw di range; tidak ada satu win rate terbitan untuk Supertrend default yang cocok untuk setiap pasar.", "trap": "Mengikuti flip di pasar sideways.", "src": "The Right Trader \u2013 Supertrend Indicator: Formula, Settings, and Rules", "url": "https://therighttrader.com/learn/indicators/supertrend", "kw": "supertrend flip" }, { "id": "ind-atr-breakout", "name": "ATR Volatility Breakout (Breakout Volatilitas ATR)", "bias": "bilateral", "type": "Volatilitas", "group": "Volatilitas & Channel", "d": { "l": [{ "a": [20, 50, 270, 50], "c": "bull" }], "t": [{ "x": 150, "y": 42, "s": "Close + kelipatan ATR", "c": "bull", "z": 8.5 }, { "x": 190, "y": 120, "s": "Bar besar > ATR", "c": "gold", "z": 8.5 }], "k": [[40, 114.7, 105.9, 99.3, 119, 14], [78, 105.9, 114.7, 101.5, 119, 14], [116, 114.7, 103.7, 99.3, 116.8, 14], [154, 103.7, 110.3, 101.5, 114.7, 14], [192, 110.3, 57.7, 51.1, 112.5, 14], [230, 57.7, 31.3, 27, 62, 14]] }, "def": "ATR (Average True Range) mengukur seberapa besar harga bergerak. True range adalah yang terbesar dari tiga jarak: high \u2212 low hari ini, jarak high hari ini ke close kemarin, dan jarak low hari ini ke close kemarin. Breakout volatilitas terjadi saat harga bergerak melebihi kelipatan ATR dari harga acuan.", "rules": ["Hitung ATR periode tertentu (umum 14).", "Tentukan level breakout = harga acuan \xB1 kelipatan ATR.", "Sinyal saat close menembus level tersebut.", "Jika ATR naik, jarak level ikut melebar."], "entry": "Masuk searah breakout volatilitas.", "sl": "Kelipatan ATR di sisi berlawanan.", "tp": "Trailing berbasis ATR.", "stats": "QuantifiedStrategies: jika ATR $2, band 1,5 ATR berada $3 dari harga acuan; jika ATR naik menjadi $4, aturan yang sama menempatkan band $6 jauhnya.", "trap": "Menggunakan jarak tetap tanpa menyesuaikan volatilitas.", "src": "QuantifiedStrategies \u2013 4 ATR Trading Strategies", "url": "https://www.quantifiedstrategies.com/atr-pullback-breakout-volatility-trading-strategies/", "kw": "atr volatility breakout" }, { "id": "ind-chandelier", "name": "Chandelier Trailing Stop (Trailing Stop Chandelier)", "bias": "bilateral", "type": "Manajemen Posisi", "group": "Volatilitas & Channel", "d": { "p": [[14, 116], [50, 90], [80, 100], [110, 66], [140, 76], [170, 46], [200, 56], [230, 36], [250, 60], [266, 76]], "p2": [[14, 136], [50, 120], [80, 120], [110, 96], [140, 96], [170, 76], [200, 76], [230, 66], [266, 66]], "t": [{ "x": 90, "y": 134, "s": "Chandelier long", "c": "blue", "a": "start", "z": 8 }, { "x": 250, "y": 90, "s": "Stop tersentuh", "c": "bear", "z": 8 }], "a": [{ "a": [244, 56, 258, 72], "c": "bear" }] }, "def": "Chandelier Exit adalah trailing stop berbasis volatilitas yang ditempatkan beberapa kali ATR di bawah high tertinggi untuk posisi long, atau di atas low terendah untuk posisi short.", "rules": ["Long: high tertinggi selama lookback \u2212 multiplier \xD7 ATR.", "Short: low terendah + multiplier \xD7 ATR.", "Setting standar: ATR 22 periode dan multiplier 3\xD7; 22 hari kira-kira satu bulan perdagangan.", "High baru menaikkan level long; ATR yang melebar menariknya turun.", "Banyak trader mengunci level long agar tidak turun."], "entry": "Gunakan sebagai trailing stop setelah posisi searah tren dibuka.", "sl": "Level chandelier itu sendiri.", "tp": "Keluar saat harga close menembus chandelier.", "stats": "InsiderFinance: perhitungan yang dipublikasikan tidak satu arah; lonjakan ATR atau high lama yang keluar dari jendela 22 bar dapat membuat level berada di bawah bar sebelumnya.", "trap": "Menggeser stop menjauh saat harga mendekati level.", "src": "InsiderFinance \u2013 Chandelier Exit: ATR Trailing Stop Formula and Settings", "url": "https://www.insiderfinance.io/finance-glossary/chandelier-exit", "kw": "chandelier exit trailing stop" }, { "id": "ind-keltner-breakout", "name": "Keltner Channel Breakout (Breakout Kanal Keltner)", "bias": "bilateral", "type": "Volatilitas", "group": "Bollinger, Keltner & Squeeze", "d": { "p": [[14, 76], [40, 66], [66, 80], [92, 70], [118, 78], [144, 68], [170, 76], [196, 50], [226, 32], [266, 18]], "p2": [[14, 46], [80, 48], [140, 50], [190, 50], [230, 36], [266, 14]], "p3": [[14, 100], [80, 100], [140, 98], [190, 98], [230, 90], [266, 80]], "l": [{ "a": [14, 74, 266, 46], "c": "gold" }], "t": [{ "x": 100, "y": 108, "s": "Konsolidasi di dalam kanal", "c": "sub", "z": 8 }, { "x": 220, "y": 22, "s": "Close di atas band", "c": "bull", "z": 8 }], "a": [{ "a": [210, 44, 240, 22], "c": "bull" }] }, "def": "Keltner Channel adalah envelope berbasis volatilitas dengan garis tengah EMA dan band sejauh kelipatan ATR. Breakout terjadi saat harga menutup di luar band setelah konsolidasi.", "rules": ["Gunakan EMA 20 dan multiplier 2\xD7 ATR.", "Harga berkonsolidasi di dalam kanal setidaknya 5\u201310 candle.", "Band menyempit menandakan volatilitas rendah.", "Candle kuat close di atas upper band untuk long, atau di bawah lower band untuk short.", "Volume sebaiknya meningkat saat breakout."], "entry": "Masuk di close candle breakout atau pada pullback kecil.", "sl": "Kembali ke garis tengah EMA.", "tp": "Kelipatan lebar kanal atau level berikutnya.", "stats": "KeltnerChannel.com: konfirmasi arah dengan alat tren seperti RSI, MACD, atau ADX.", "trap": "Mengambil breakout tanpa volume atau follow-through.", "src": "KeltnerChannel.com \u2013 Keltner Channel Breakout Strategy", "url": "https://keltnerchannel.com/keltner-channel-breakout-strategy/", "kw": "keltner channel breakout" }, { "id": "ind-squeeze-confluence", "name": "Keltner\u2013Bollinger Squeeze Confluence (Konfluensi Squeeze Keltner & Bollinger)", "bias": "bilateral", "type": "Volatilitas", "group": "Bollinger, Keltner & Squeeze", "d": { "p": [[14, 70], [40, 84], [66, 64], [92, 80], [118, 70], [144, 76], [170, 72], [196, 50], [226, 32], [266, 18]], "p2": [[14, 36], [70, 48], [130, 56], [180, 60], [220, 48], [266, 12]], "p3": [[14, 106], [70, 98], [130, 90], [180, 86], [220, 92], [266, 110]], "l": [{ "a": [14, 48, 180, 64], "s": 1, "c": "blue" }, { "a": [180, 64, 266, 30], "s": 1, "c": "blue" }, { "a": [14, 96, 180, 82], "s": 1, "c": "blue" }, { "a": [180, 82, 266, 96], "s": 1, "c": "blue" }], "t": [{ "x": 120, "y": 112, "s": "BB di dalam Keltner = squeeze", "c": "gold", "z": 8 }, { "x": 40, "y": 30, "s": "Bollinger", "c": "ink", "a": "start", "z": 8 }, { "x": 40, "y": 52, "s": "Keltner", "c": "blue", "a": "start", "z": 8 }], "a": [{ "a": [214, 42, 244, 20], "c": "bull" }] }, "def": "TTM Squeeze terjadi ketika Bollinger Bands berada sepenuhnya di dalam Keltner Channel, menandakan volatilitas sangat rendah. Saat Bollinger keluar dari Keltner, squeeze 'menyala' dan volatilitas mulai mengembang.", "rules": ["Bollinger Bands (20, 2) berada di dalam Keltner Channel.", "Histogram momentum menunjukkan arah dan kekuatan.", "Squeeze berakhir saat Bollinger keluar dari Keltner.", "Arah breakout mengikuti momentum."], "entry": "Masuk searah momentum saat squeeze dilepaskan.", "sl": "Di sisi lain area squeeze.", "tp": "Kelanjutan gerakan.", "stats": "Squeeze Setups menjelaskan squeeze sebagai kondisi Bollinger Bands berada di dalam Keltner Channel.", "trap": "Masuk saat squeeze masih aktif sebelum pelepasan.", "src": "Squeeze Setups \u2013 How the Squeeze Works: Bollinger Bands Inside Keltner Channels", "url": "https://squeezesetups.com/learn/how-the-squeeze-works/", "kw": "keltner bollinger squeeze ttm confluence" }, { "id": "ind-donchian", "name": "Donchian Channel Breakout / Turtle (Breakout Kanal Donchian / Turtle)", "bias": "bilateral", "type": "Breakout Tren", "group": "Volatilitas & Channel", "d": { "p": [[14, 80], [40, 66], [66, 86], [92, 70], [118, 84], [144, 68], [170, 80], [196, 50], [226, 34], [266, 20]], "l": [{ "a": [14, 60, 200, 60], "s": 1, "c": "bull" }, { "a": [200, 60, 266, 44], "s": 1, "c": "bull" }, { "a": [14, 92, 266, 92], "s": 1, "c": "bear" }], "t": [{ "x": 90, "y": 54, "s": "High 20 hari", "c": "bull", "z": 8 }, { "x": 90, "y": 104, "s": "Low 20 hari", "c": "bear", "z": 8 }, { "x": 220, "y": 30, "s": "Breakout", "c": "bull", "z": 8 }], "a": [{ "a": [206, 46, 240, 22], "c": "bull" }] }, "def": "Strategi Turtle adalah sistem tren yang diajarkan Richard Dennis dan William Eckhardt kepada sekelompok trainee pada 1983. Sistem membeli penembusan high sebelumnya dan menjual penembusan low sebelumnya, memakai sistem 20 hari dan 55 hari.", "rules": ["Sistem 1: breakout high/low 20 hari; lewati breakout 20 hari setelah breakout 20 hari yang menang.", "Sistem 2: breakout 55 hari, diambil apa pun hasil sebelumnya.", "Unit volatilitas N adalah rata-rata true range.", "Satu unit diukur agar gerakan 1N \u2248 1% ekuitas; stop 2N."], "entry": "Beli saat harga menembus high 20 atau 55 hari.", "sl": "2N dari harga entry.", "tp": "Exit pada penembusan ekstrem yang lebih pendek ke arah berlawanan.", "stats": "The Right Trader: Richard Donchian umum dikaitkan dengan breakout empat minggu, sekitar 20 hari perdagangan.", "trap": "Mengambil breakout tanpa memperhatikan aturan penyaringan Sistem 1.", "src": "The Right Trader \u2013 Turtle Trading Strategy: The Original Breakout Rules", "url": "https://therighttrader.com/learn/trading-strategies/turtle-trading", "kw": "donchian turtle breakout" }, { "id": "ind-obv-breakout", "name": "OBV Breakout (Breakout On-Balance Volume)", "bias": "bilateral", "type": "Volume", "group": "Volume & Aliran Dana", "d": { "p": [[14, 80], [50, 66], [80, 82], [110, 68], [140, 80], [170, 66], [200, 54], [230, 40], [266, 24]], "p2": [[14, 130], [50, 124], [80, 128], [110, 120], [140, 122], [170, 112], [200, 104], [230, 96], [266, 86]], "l": [{ "a": [14, 64, 190, 64], "c": "bull" }, { "a": [14, 118, 160, 118], "c": "blue" }], "t": [{ "x": 60, "y": 140, "s": "OBV", "c": "blue", "a": "start", "z": 8 }, { "x": 120, "y": 106, "s": "OBV tembus lebih dulu", "c": "blue", "z": 8 }, { "x": 220, "y": 30, "s": "Harga menyusul", "c": "bull", "z": 8 }], "a": [{ "a": [210, 48, 244, 26], "c": "bull" }] }, "def": "OBV adalah total berjalan volume positif dan negatif: volume ditambahkan saat close di atas close sebelumnya dan dikurangkan saat close di bawahnya. Joe Granville berteori bahwa volume mendahului harga.", "rules": ["OBV naik saat volume hari naik mengungguli volume hari turun.", "Nilai absolut OBV tidak penting; perhatikan tren garis OBV.", "Breakout OBV dari resistance-nya dapat mendahului breakout harga.", "Divergensi OBV dapat mengantisipasi pembalikan tren."], "entry": "Masuk saat harga mengonfirmasi breakout setelah OBV breakout.", "sl": "Di bawah support range.", "tp": "Kelanjutan tren.", "stats": "StockCharts: OBV dikembangkan Joe Granville dan dijelaskan dalam bukunya tahun 1963, Granville's New Key to Stock Market Profits.", "trap": "Menganggap OBV sebagai sinyal pasti tanpa konfirmasi harga.", "src": "StockCharts ChartSchool \u2013 On Balance Volume (OBV)", "url": "https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/on-balance-volume-obv", "kw": "obv on balance volume breakout" }, { "id": "ind-mfi-extreme", "name": "MFI Extreme & Failure Swing (Ekstrem & Ayunan Gagal Money Flow Index)", "bias": "bilateral", "type": "Aliran Dana", "group": "Volume & Aliran Dana", "d": { "p": [[14, 50], [50, 76], [90, 104], [120, 124], [150, 96], [180, 110], [210, 76], [266, 44]], "p2": [[14, 90], [50, 104], [90, 120], [120, 136], [150, 116], [180, 124], [210, 98], [266, 82]], "l": [{ "a": [14, 128, 270, 128], "c": "bull" }], "t": [{ "x": 266, "y": 126, "s": "20", "c": "bull", "a": "end", "z": 8 }, { "x": 30, "y": 84, "s": "MFI", "c": "blue", "a": "start", "z": 8 }, { "x": 120, "y": 144, "s": "MFI < 20", "c": "bull", "z": 8 }], "a": [{ "a": [216, 70, 250, 44], "c": "bull" }] }, "def": "Money Flow Index (MFI) adalah osilator yang memakai harga dan volume untuk mengukur tekanan beli dan jual, dikenal juga sebagai RSI berbobot volume. Dibuat oleh Gene Quong dan Avrum Soudack.", "rules": ["Default 14 periode.", "MFI di atas 80: overbought; di bawah 20: oversold.", "Divergensi bullish/bearish dapat mengantisipasi pembalikan.", "Failure swing di 80 atau 20 juga dapat mengidentifikasi potensi pembalikan."], "entry": "Cari sinyal pembalikan setelah MFI keluar dari zona ekstrem atau membentuk failure swing.", "sl": "Di luar ekstrem harga.", "tp": "Level berikutnya.", "stats": "StockCharts: Quong dan Soudack mengidentifikasi tiga sinyal dasar MFI: level overbought/oversold, divergensi, dan failure swing di 80 atau 20.", "trap": "Melawan tren kuat hanya karena MFI ekstrem.", "src": "StockCharts ChartSchool \u2013 Money Flow Index (MFI)", "url": "https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/money-flow-index-mfi", "kw": "mfi money flow index" }, { "id": "ind-psar", "name": "Parabolic SAR Trend Reversal (Pembalikan Tren Parabolic SAR)", "bias": "bilateral", "type": "Tren", "group": "Parabolic SAR & Pivot Points", "d": { "p": [[14, 50], [50, 70], [90, 90], [120, 104], [150, 84], [190, 60], [230, 40], [266, 24]], "t": [{ "x": 30, "y": 30, "s": "\u2022", "c": "bear", "z": 14 }, { "x": 60, "y": 44, "s": "\u2022", "c": "bear", "z": 14 }, { "x": 90, "y": 62, "s": "\u2022", "c": "bear", "z": 14 }, { "x": 120, "y": 80, "s": "\u2022", "c": "bear", "z": 14 }, { "x": 150, "y": 104, "s": "\u2022", "c": "bull", "z": 14 }, { "x": 190, "y": 84, "s": "\u2022", "c": "bull", "z": 14 }, { "x": 230, "y": 64, "s": "\u2022", "c": "bull", "z": 14 }, { "x": 262, "y": 50, "s": "\u2022", "c": "bull", "z": 14 }, { "x": 150, "y": 130, "s": "Flip: titik pindah ke bawah harga", "c": "bull", "z": 8.5 }] }, "def": "Flip Parabolic SAR terjadi ketika harga menembus titik SAR, sehingga titik berpindah ke sisi lain harga. Sistem asli Wilder adalah stop and reverse: posisi lama ditutup dan posisi berlawanan dibuka.", "rules": ["Faktor akselerasi mulai 0,02, bertambah 0,02 setiap ekstrem baru, maksimum 0,20.", "Flip bullish: titik baru adalah low ekstrem sebelumnya.", "Flip bearish: titik baru adalah high ekstrem sebelumnya.", "Titik adalah stop, bukan target profit."], "entry": "Masuk searah flip, lebih baik jika searah tren yang lebih besar.", "sl": "Di titik SAR.", "tp": "Trailing mengikuti titik SAR.", "stats": "The Right Trader: pasar sideways membuat titik berulang kali berbalik, seperti pada Bitcoin Juni\u2013Oktober 2022.", "trap": "Mengikuti setiap flip di pasar sideways.", "src": "The Right Trader \u2013 Parabolic SAR Flip Explained", "url": "https://therighttrader.com/learn/indicator-strategies/parabolic-sar-flip", "kw": "parabolic sar flip" }, { "id": "ind-pivot-classic", "name": "Classic Pivot Points (Pivot Point Klasik)", "bias": "bilateral", "type": "Level Harian", "group": "Parabolic SAR & Pivot Points", "d": { "p": [[14, 90], [50, 70], [80, 84], [110, 56], [140, 70], [170, 44], [200, 60], [230, 80], [266, 96]], "l": [{ "a": [10, 34, 270, 34], "c": "bear" }, { "a": [10, 50, 270, 50], "c": "bear" }, { "a": [10, 70, 270, 70], "s": 1, "c": "gold" }, { "a": [10, 90, 270, 90], "c": "bull" }, { "a": [10, 110, 270, 110], "c": "bull" }], "t": [{ "x": 266, "y": 30, "s": "R2", "c": "bear", "a": "end", "z": 8 }, { "x": 266, "y": 46, "s": "R1", "c": "bear", "a": "end", "z": 8 }, { "x": 266, "y": 66, "s": "PP", "c": "gold", "a": "end", "z": 8 }, { "x": 266, "y": 86, "s": "S1", "c": "bull", "a": "end", "z": 8 }, { "x": 266, "y": 106, "s": "S2", "c": "bull", "a": "end", "z": 8 }] }, "def": "Pivot point klasik dihitung dari high, low, dan close periode sebelumnya: PP = (High + Low + Close) / 3. Level support dan resistance diturunkan dari PP dan range periode sebelumnya.", "rules": ["PP = (H + L + C) / 3.", "R1 = (2 \xD7 PP) \u2212 Low; S1 = (2 \xD7 PP) \u2212 High.", "R2 = PP + (High \u2212 Low); S2 = PP \u2212 (High \u2212 Low).", "Harga di atas PP cenderung bullish; di bawah PP cenderung bearish."], "entry": "Trading pantulan di S1/R1 atau breakout melewati level.", "sl": "Di sisi lain level pivot.", "tp": "Level pivot berikutnya.", "stats": "BabyPips: metode standar adalah metode asli, dengan level berjarak dari pivot point sebesar range hari sebelumnya.", "trap": "Menganggap level pivot sebagai support/resistance pasti.", "src": "BabyPips \u2013 Woodie, Camarilla, Fibonacci, and DeMark Pivot Points", "url": "https://www.babypips.com/learn/forex/other-pivot-point-calculation-methods", "kw": "pivot points klasik classic" }, { "id": "ind-camarilla-reversal", "name": "Camarilla R3/S3 Reversal (Pembalikan Camarilla R3/S3)", "bias": "bilateral", "type": "Level Harian", "group": "Parabolic SAR & Pivot Points", "d": { "p": [[14, 80], [50, 64], [80, 50], [110, 40], [140, 56], [180, 76], [220, 92], [266, 104]], "l": [{ "a": [10, 36, 270, 36], "c": "bear" }, { "a": [10, 120, 270, 120], "c": "bull" }, { "a": [10, 78, 270, 78], "c": "gold" }], "t": [{ "x": 266, "y": 32, "s": "R3", "c": "bear", "a": "end", "z": 8 }, { "x": 266, "y": 116, "s": "S3", "c": "bull", "a": "end", "z": 8 }, { "x": 110, "y": 28, "s": "Ditolak di R3", "c": "bear", "z": 8 }], "a": [{ "a": [150, 60, 200, 86], "c": "bear" }] }, "def": "Pivot Camarilla adalah delapan level yang dihitung dari high, low, dan close periode sebelumnya: empat di atas close (H1\u2013H4) dan empat di bawah (L1\u2013L4). H3/R3 dan L3/S3 sering disebut level 'pembalikan'.", "rules": ["R = High \u2212 Low periode sebelumnya.", "H3 = C + R \xD7 1,1 / 4; L3 = C \u2212 R \xD7 1,1 / 4.", "Harga yang mendekati H3 dan ditolak memberi peluang short.", "Harga yang mendekati L3 dan memantul memberi peluang long.", "Lemah pada hari tren kuat."], "entry": "Masuk berlawanan saat harga ditolak di H3 atau memantul di L3.", "sl": "Di luar H4/L4.", "tp": "Level Camarilla di sisi berlawanan.", "stats": "Technical Analysis Bible: level Camarilla lebih rapat dan level kuncinya ditempatkan dekat close sebelumnya; metode ini umumnya dikreditkan kepada Nick Scott.", "trap": "Melawan tren kuat di H3/L3.", "src": "Technical Analysis Bible \u2013 Camarilla Pivot Points", "url": "https://technicalanalysisbible.com/camarilla-pivots/", "kw": "camarilla r3 s3 reversal" }, { "id": "ind-camarilla-breakout", "name": "Camarilla R4/S4 Breakout (Breakout Camarilla R4/S4)", "bias": "bilateral", "type": "Level Harian", "group": "Parabolic SAR & Pivot Points", "d": { "p": [[14, 90], [50, 76], [80, 84], [110, 66], [140, 74], [170, 50], [200, 30], [230, 18], [266, 12]], "l": [{ "a": [10, 40, 270, 40], "c": "bear" }, { "a": [10, 60, 270, 60], "c": "gold" }, { "a": [10, 110, 270, 110], "c": "bull" }], "t": [{ "x": 266, "y": 36, "s": "R4", "c": "bear", "a": "end", "z": 8 }, { "x": 266, "y": 56, "s": "R3", "c": "gold", "a": "end", "z": 8 }, { "x": 200, "y": 16, "s": "Breakout R4", "c": "bull", "z": 8 }], "a": [{ "a": [180, 44, 210, 24], "c": "bull" }] }, "def": "H4/R4 dan L4/S4 Camarilla disebut level 'breakout'. Penembusan R4 menandakan kekuatan beli yang luar biasa; penembusan S4 menandakan kekuatan jual.", "rules": ["R4 = C + (H \u2212 L) \xD7 1,1 / 2; S4 = C \u2212 (H \u2212 L) \xD7 1,1 / 2.", "Close atau pergerakan tegas melewati R4: breakout naik.", "Penembusan S4: breakout turun.", "Paling berguna saat keluar dari range."], "entry": "Masuk searah breakout setelah harga menembus R4 atau S4.", "sl": "Kembali ke dalam R3/S3.", "tp": "Kelanjutan tren.", "stats": "Technical Analysis Bible: penggunaan terbaik Camarilla adalah entry di H3/L3, breakout di H4/L4, dan exit di level berlawanan.", "trap": "Mengejar breakout palsu yang langsung kembali.", "src": "Technical Analysis Bible \u2013 Camarilla Pivot Points", "url": "https://technicalanalysisbible.com/camarilla-pivots/", "kw": "camarilla r4 s4 breakout" }];
const META = { "num": "9B", "title": "Kategori 9B: Pola & Setup Indikator Teknikal Lengkap", "summary": "Setup indikator populer: MACD, RSI, Bollinger Bands, EMA ribbon, Stochastic, ADX, Supertrend, ATR, Chandelier Exit, Keltner, Donchian/Turtle, OBV, MFI, Parabolic SAR, serta Pivot Points klasik dan Camarilla.", "intro": "Setup indikator populer: MACD, RSI, Bollinger Bands, EMA ribbon, Stochastic, ADX, Supertrend, ATR, Chandelier Exit, Keltner, Donchian/Turtle, OBV, MFI, Parabolic SAR, serta Pivot Points klasik dan Camarilla.", "bulk": 0 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./2821c570-22a4-447d-8315-856ea13c82cf.html", "label": "Fibonacci, Ichimoku, Gann & P&F" }, "next": { "href": "./c6ff617e-71d1-40f2-bd90-4261a6dcc9ac.html", "label": "Chart Pattern Langka Bulkowski" } };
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
