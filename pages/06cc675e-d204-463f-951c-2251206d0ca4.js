globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "pa-rbr", "name": "Rally-Base-Rally (RBR \u2013 Naik, Dasar, Naik)", "bias": "bullish", "type": "Continuation", "group": "Supply & Demand", "d": { "p": [[8, 120], [50, 80], [66, 70], [80, 78], [92, 70], [104, 78], [118, 66], [170, 24], [200, 50], [214, 62], [226, 70], [262, 26]], "z": [{ "r": [62, 64, 60, 18], "c": "bull" }, { "r": [198, 58, 40, 16], "c": "bull" }], "t": [{ "x": 30, "y": 104, "s": "Rally", "c": "bull" }, { "x": 92, "y": 96, "s": "Base", "c": "sub" }, { "x": 150, "y": 40, "s": "Rally", "c": "bull" }, { "x": 214, "y": 90, "s": "Retest", "c": "sub" }], "a": [{ "a": [230, 62, 256, 30], "c": "bull" }] }, "def": "RBR adalah formasi demand kelanjutan: harga naik, berhenti sejenak membentuk base, lalu naik lagi. Zona base menjadi area demand yang mungkin ditahan saat harga kembali.", "rules": ["Urutan: kenaikan, jeda (base), kenaikan.", "Base bisa satu candle atau beberapa candle dengan rentang sempit.", "Zona demand baru terkonfirmasi setelah terlihat keberangkatan (departure) dari base."], "entry": "Beli saat harga kembali ke zona base RBR.", "sl": "Di bawah zona base.", "tp": "Puncak rally sebelumnya atau zona supply berikutnya.", "stats": "Tidak ada statistik baku; sumber: Traders MBA.", "trap": "Menganggap zona yang sudah sering dites masih 'fresh'.", "src": "Traders MBA \u2013 Supply & Demand Zones", "url": "https://traders.mba/education/supply-demand-zones-trading-base-rally-drop/", "kw": "rbr rally base rally demand" }, { "id": "pa-dbd", "name": "Drop-Base-Drop (DBD \u2013 Turun, Dasar, Turun)", "bias": "bearish", "type": "Continuation", "group": "Supply & Demand", "d": { "p": [[8, 26], [50, 66], [66, 76], [80, 68], [92, 76], [104, 68], [118, 80], [170, 122], [200, 96], [214, 84], [226, 76], [262, 120]], "z": [{ "r": [62, 64, 60, 18], "c": "bear" }], "t": [{ "x": 30, "y": 44, "s": "Drop", "c": "bear" }, { "x": 92, "y": 54, "s": "Base", "c": "sub" }, { "x": 150, "y": 108, "s": "Drop", "c": "bear" }, { "x": 214, "y": 64, "s": "Retest", "c": "sub" }], "a": [{ "a": [230, 84, 256, 116], "c": "bear" }] }, "def": "DBD adalah formasi supply kelanjutan: harga turun, membentuk base, lalu turun lagi. Zona base menjadi area supply saat harga kembali naik ke sana.", "rules": ["Urutan: penurunan, jeda (base), penurunan.", "Base sempit.", "Zona supply terkonfirmasi setelah departure turun."], "entry": "Jual saat harga kembali ke zona base DBD.", "sl": "Di atas zona base.", "tp": "Dasar drop sebelumnya atau zona demand berikutnya.", "stats": "Tidak ada statistik baku; sumber: Traders MBA.", "trap": "Menjual di zona yang sudah berkali-kali dites.", "src": "Traders MBA \u2013 Supply & Demand Zones", "url": "https://traders.mba/education/supply-demand-zones-trading-base-rally-drop/", "kw": "dbd drop base drop supply" }, { "id": "pa-rbd", "name": "Rally-Base-Drop (RBD \u2013 Naik, Dasar, Turun)", "bias": "bearish", "type": "Reversal", "group": "Supply & Demand", "d": { "p": [[8, 120], [50, 60], [66, 50], [80, 58], [92, 50], [104, 58], [118, 52], [170, 124], [210, 96], [250, 130]], "z": [{ "r": [62, 46, 60, 16], "c": "bear" }], "t": [{ "x": 30, "y": 92, "s": "Rally", "c": "bull" }, { "x": 92, "y": 38, "s": "Base", "c": "sub" }, { "x": 150, "y": 96, "s": "Drop", "c": "bear" }] }, "def": "RBD adalah formasi supply pembalikan: harga naik, membentuk base, lalu berbalik turun. Base di puncak menjadi zona supply.", "rules": ["Urutan: kenaikan, jeda (base), penurunan.", "Menandai potensi zona pembalikan supply."], "entry": "Jual saat harga kembali ke base RBD.", "sl": "Di atas zona base.", "tp": "Zona demand di bawah.", "stats": "Tidak ada statistik baku; sumber: Traders MBA.", "trap": "Menjual sebelum harga kembali ke zona.", "src": "Traders MBA \u2013 Supply & Demand Zones", "url": "https://traders.mba/education/supply-demand-zones-trading-base-rally-drop/", "kw": "rbd rally base drop" }, { "id": "pa-dbr", "name": "Drop-Base-Rally (DBR \u2013 Turun, Dasar, Naik)", "bias": "bullish", "type": "Reversal", "group": "Supply & Demand", "d": { "p": [[8, 28], [50, 88], [66, 98], [80, 90], [92, 98], [104, 90], [118, 96], [170, 24], [210, 52], [250, 18]], "z": [{ "r": [62, 86, 60, 16], "c": "bull" }], "t": [{ "x": 30, "y": 56, "s": "Drop", "c": "bear" }, { "x": 92, "y": 116, "s": "Base", "c": "sub" }, { "x": 150, "y": 52, "s": "Rally", "c": "bull" }] }, "def": "DBR adalah formasi demand pembalikan: harga turun, membentuk base, lalu berbalik naik. Base di dasar menjadi zona demand.", "rules": ["Urutan: penurunan, jeda (base), kenaikan.", "Menandai potensi zona pembalikan demand."], "entry": "Beli saat harga kembali ke base DBR.", "sl": "Di bawah zona base.", "tp": "Zona supply di atas.", "stats": "Tidak ada statistik baku; sumber: Traders MBA.", "trap": "Membeli di zona yang sudah ditembus close.", "src": "Traders MBA \u2013 Supply & Demand Zones", "url": "https://traders.mba/education/supply-demand-zones-trading-base-rally-drop/", "kw": "dbr drop base rally" }, { "id": "pa-flip", "name": "Flip Zone / S&R Flip (Zona Balik / Support-Resistance Flip)", "bias": "bilateral", "type": "Support & Resistance", "group": "Supply & Demand", "d": { "p": [[8, 110], [40, 80], [60, 104], [90, 78], [112, 104], [140, 72], [160, 40], [184, 70], [206, 76], [230, 44], [262, 22]], "l": [{ "a": [20, 76, 262, 76], "c": "gold" }], "t": [{ "x": 100, "y": 68, "s": "Resistance", "c": "bear" }, { "x": 196, "y": 92, "s": "Retest \u2192 Support", "c": "bull" }, { "x": 150, "y": 140, "s": "Flip Zone / S&R Flip", "c": "sub" }], "a": [{ "a": [142, 66, 158, 44], "c": "bull" }] }, "def": "Flip zone adalah level harga yang berganti peran: yang dulu menahan harga naik kini menahan harga turun, atau sebaliknya. Levelnya tidak berpindah; yang berubah adalah sisi mana yang dipertahankan.", "rules": ["Resistance yang ditembus berubah menjadi support, dan sebaliknya.", "Harga breakout, kembali menguji zona dari sisi baru, lalu memantul.", "Disebut juga role reversal atau change in polarity."], "entry": "Masuk saat retest zona flip dan muncul reaksi.", "sl": "Di sisi berlawanan zona flip.", "tp": "Level struktur berikutnya.", "stats": "Tidak ada statistik baku; sumber: FTMO Academy.", "trap": "Masuk saat breakout tanpa menunggu retest.", "src": "FTMO Academy \u2013 Flip Zones", "url": "https://academy.ftmo.com/en/trading-glossary/flip-zones", "kw": "flip zone role reversal" }, { "id": "pa-retest", "name": "Break & Retest (Tembus dan Uji Ulang)", "bias": "bilateral", "type": "Breakout", "group": "Supply & Demand", "d": { "p": [[8, 116], [40, 80], [64, 104], [96, 78], [120, 104], [146, 70], [166, 40], [190, 66], [210, 72], [236, 40], [266, 20]], "l": [{ "a": [20, 74, 262, 74], "c": "bull" }], "t": [{ "x": 110, "y": 66, "s": "Resistance", "c": "sub" }, { "x": 200, "y": 88, "s": "Break & Retest", "c": "bull" }], "a": [{ "a": [148, 64, 164, 42], "c": "bull" }] }, "def": "Break and retest adalah pola ketika harga menembus level penting lalu kembali mengujinya dari sisi baru sebelum melanjutkan arah breakout. Retest memberi entri dengan risiko lebih terukur.", "rules": ["Breakout close melewati level.", "Harga kembali ke level yang ditembus.", "Level berperan sebagai support/resistance baru."], "entry": "Masuk pada retest yang bertahan.", "sl": "Di sisi berlawanan level.", "tp": "Target proyeksi atau level berikutnya.", "stats": "Tidak ada statistik baku; konsep role reversal dari FTMO Academy.", "trap": "Retest yang berubah menjadi close kembali ke dalam level menandakan breakout gagal.", "src": "FTMO Academy \u2013 Flip Zones", "url": "https://academy.ftmo.com/en/trading-glossary/flip-zones", "kw": "break retest" }, { "id": "pa-bull-trap", "name": "Bull Trap (Jebakan Bullish / Fakeout)", "bias": "bearish", "type": "Fakeout", "group": "Supply & Demand", "d": { "p": [[8, 110], [40, 70], [66, 96], [96, 68], [120, 96], [146, 66], [164, 40], [182, 62], [200, 92], [230, 116], [266, 132]], "l": [{ "a": [20, 66, 220, 66], "c": "bear" }], "t": [{ "x": 164, "y": 30, "s": "Breakout palsu", "c": "bear" }, { "x": 150, "y": 140, "s": "Bull Trap", "c": "sub" }], "a": [{ "a": [190, 70, 220, 106], "c": "bear" }] }, "def": "Bull trap adalah false breakout ke atas: harga sebentar menembus resistance, memancing pembeli yang mengharapkan tren naik, lalu berbalik tajam turun. Pembeli yang terlambat terjebak rugi.", "rules": ["Harga menembus resistance yang dikenal.", "Pembeli breakout masuk.", "Harga berbalik turun kembali ke bawah resistance."], "entry": "Jual setelah harga close kembali di bawah resistance.", "sl": "Di atas high fakeout.", "tp": "Support bawah range.", "stats": "Tidak ada statistik baku; sumber: Trader Faculty.", "trap": "Membeli breakout tanpa konfirmasi close atau volume.", "src": "Trader Faculty \u2013 What Is a Bull Trap?", "url": "https://www.traderfaculty.com/guides/what-is-a-bull-trap", "kw": "bull trap fakeout" }, { "id": "pa-bear-trap", "name": "Bear Trap (Jebakan Bearish / Fakeout)", "bias": "bullish", "type": "Fakeout", "group": "Supply & Demand", "d": { "p": [[8, 38], [40, 78], [66, 52], [96, 80], [120, 52], [146, 82], [164, 108], [182, 86], [200, 56], [230, 32], [266, 16]], "l": [{ "a": [20, 82, 220, 82], "c": "bull" }], "t": [{ "x": 164, "y": 122, "s": "Breakdown palsu", "c": "bull" }, { "x": 150, "y": 20, "s": "Bear Trap", "c": "sub" }], "a": [{ "a": [190, 78, 220, 42], "c": "bull" }] }, "def": "Bear trap adalah false breakdown: harga sebentar menembus support, memancing penjual, lalu berbalik naik. Spring Wyckoff adalah salah satu contoh bear trap.", "rules": ["Harga menembus support yang dikenal.", "Penjual breakdown masuk.", "Harga berbalik naik kembali ke atas support."], "entry": "Beli setelah harga close kembali di atas support.", "sl": "Di bawah low fakeout.", "tp": "Resistance atas range.", "stats": "Tidak ada statistik baku; sumber: Trader Faculty.", "trap": "Menjual breakdown tanpa konfirmasi.", "src": "Trader Faculty \u2013 What Is a Bull Trap?", "url": "https://www.traderfaculty.com/guides/what-is-a-bull-trap", "kw": "bear trap fakeout" }, { "id": "dv-reg-bull", "name": "Regular Bullish Divergence (Divergensi Bullish Reguler)", "bias": "bullish", "type": "Reversal", "group": "Divergensi", "d": { "p": [[10, 40], [50, 60], [80, 50], [120, 84], [150, 70], [190, 104], [230, 80], [268, 60]], "p2": [[10, 112], [50, 122], [80, 116], [120, 128], [150, 122], [190, 122], [230, 116], [268, 112]], "l": [{ "a": [120, 84, 190, 104], "s": 1, "c": "gold" }, { "a": [120, 128, 190, 122], "s": 1, "c": "gold" }], "t": [{ "x": 150, "y": 100, "s": "Harga: lower low", "c": "sub", "z": 8.5 }, { "x": 150, "y": 142, "s": "Osilator: higher low", "c": "sub", "z": 8.5 }] }, "def": "Regular bullish divergence terjadi ketika harga membuat low baru yang lebih rendah, tetapi osilator (misalnya RSI atau MACD) tidak membuat low baru atau membuat higher low. Ini peringatan bahwa momentum turun mungkin melemah sebelum pembalikan naik.", "rules": ["Harga: lower low.", "Osilator: higher low.", "Peringatan awal, bukan metode entry mandiri; tunggu konfirmasi harga."], "entry": "Beli setelah konfirmasi seperti break struktur atau candle pembalikan.", "sl": "Di bawah low terakhir harga.", "tp": "Resistance berikutnya.", "stats": "Tidak ada statistik baku yang kami ambil; sumber: funded.com. Bulkowski menyebut divergensi andal tetapi tidak tepat waktu.", "trap": "Masuk hanya karena divergensi tanpa konfirmasi; tren kuat bisa menunda pembalikan.", "src": "funded.com \u2013 Regular vs Hidden Divergence", "url": "https://funded.com/blog/divergence-trading-explained", "kw": "divergence divergensi bullish reguler" }, { "id": "dv-reg-bear", "name": "Regular Bearish Divergence (Divergensi Bearish Reguler)", "bias": "bearish", "type": "Reversal", "group": "Divergensi", "d": { "p": [[10, 104], [50, 84], [80, 94], [120, 60], [150, 74], [190, 40], [230, 64], [268, 84]], "p2": [[10, 130], [50, 120], [80, 126], [120, 112], [150, 118], [190, 120], [230, 126], [268, 130]], "l": [{ "a": [120, 60, 190, 40], "s": 1, "c": "gold" }, { "a": [120, 112, 190, 120], "s": 1, "c": "gold" }], "t": [{ "x": 150, "y": 30, "s": "Harga: higher high", "c": "sub", "z": 8.5 }, { "x": 150, "y": 142, "s": "Osilator: lower high", "c": "sub", "z": 8.5 }] }, "def": "Regular bearish divergence terjadi ketika harga membuat high baru yang lebih tinggi, tetapi osilator tidak membuat high baru atau membuat lower high. Ini peringatan momentum naik melemah sebelum pembalikan turun.", "rules": ["Harga: higher high.", "Osilator: lower high.", "Tunggu konfirmasi harga."], "entry": "Jual setelah konfirmasi turun.", "sl": "Di atas high terakhir harga.", "tp": "Support berikutnya.", "stats": "Tidak ada statistik baku yang kami ambil; sumber: funded.com.", "trap": "Menjual terlalu dini saat tren naik masih kuat.", "src": "funded.com \u2013 Regular vs Hidden Divergence", "url": "https://funded.com/blog/divergence-trading-explained", "kw": "divergence divergensi bearish reguler" }, { "id": "dv-hid-bull", "name": "Hidden Bullish Divergence (Divergensi Bullish Tersembunyi)", "bias": "bullish", "type": "Continuation", "group": "Divergensi", "d": { "p": [[10, 110], [50, 80], [80, 96], [120, 50], [150, 70], [190, 60], [230, 36], [268, 20]], "p2": [[10, 124], [50, 116], [80, 122], [120, 112], [150, 118], [190, 128], [230, 116], [268, 112]], "l": [{ "a": [80, 96, 150, 70], "s": 1, "c": "gold" }, { "a": [80, 122, 150, 118], "s": 1, "c": "gold" }], "t": [{ "x": 120, "y": 100, "s": "Harga: higher low", "c": "sub", "z": 8.5 }, { "x": 150, "y": 142, "s": "Osilator: lower low", "c": "sub", "z": 8.5 }] }, "def": "Hidden bullish divergence terjadi ketika harga membuat higher low, tetapi osilator membuat lower low. Sinyal ini menunjukkan tren naik mungkin masih utuh setelah pullback.", "rules": ["Harga: higher low.", "Osilator: lower low.", "Dipakai untuk kelanjutan tren naik."], "entry": "Beli saat pullback berakhir dan harga melanjutkan naik.", "sl": "Di bawah higher low.", "tp": "High sebelumnya lalu kelanjutan tren.", "stats": "Tidak ada statistik baku yang kami ambil; sumber: funded.com.", "trap": "Memakai hidden divergence di pasar sideways.", "src": "funded.com \u2013 Regular vs Hidden Divergence", "url": "https://funded.com/blog/divergence-trading-explained", "kw": "hidden divergence" }, { "id": "dv-hid-bear", "name": "Hidden Bearish Divergence (Divergensi Bearish Tersembunyi)", "bias": "bearish", "type": "Continuation", "group": "Divergensi", "d": { "p": [[10, 30], [50, 60], [80, 44], [120, 90], [150, 70], [190, 80], [230, 104], [268, 120]], "p2": [[10, 116], [50, 124], [80, 118], [120, 128], [150, 122], [190, 112], [230, 124], [268, 128]], "l": [{ "a": [80, 44, 150, 70], "s": 1, "c": "gold" }, { "a": [80, 118, 150, 122], "s": 1, "c": "gold" }], "t": [{ "x": 120, "y": 40, "s": "Harga: lower high", "c": "sub", "z": 8.5 }, { "x": 150, "y": 142, "s": "Osilator: higher high", "c": "sub", "z": 8.5 }] }, "def": "Hidden bearish divergence terjadi ketika harga membuat lower high, tetapi osilator membuat higher high. Sinyal ini menunjukkan tren turun mungkin berlanjut setelah pullback.", "rules": ["Harga: lower high.", "Osilator: higher high.", "Dipakai untuk kelanjutan tren turun."], "entry": "Jual saat pullback berakhir dan harga melanjutkan turun.", "sl": "Di atas lower high.", "tp": "Low sebelumnya lalu kelanjutan tren.", "stats": "Tidak ada statistik baku yang kami ambil; sumber: funded.com.", "trap": "Melawan tren besar karena salah membaca jenis divergensi.", "src": "funded.com \u2013 Regular vs Hidden Divergence", "url": "https://funded.com/blog/divergence-trading-explained", "kw": "hidden divergence" }, { "id": "dv-exag", "name": "Exaggerated Divergence (Divergensi Berlebihan)", "bias": "bilateral", "type": "Reversal", "group": "Divergensi", "d": { "p": [[10, 104], [50, 84], [80, 94], [120, 56], [150, 76], [190, 56], [230, 80], [268, 100]], "p2": [[10, 130], [50, 120], [80, 126], [120, 112], [150, 120], [190, 122], [230, 128], [268, 130]], "l": [{ "a": [120, 56, 190, 56], "s": 1, "c": "gold" }, { "a": [120, 112, 190, 122], "s": 1, "c": "gold" }], "t": [{ "x": 155, "y": 46, "s": "Harga: high sama (double top)", "c": "sub", "z": 8.5 }, { "x": 150, "y": 142, "s": "Osilator: lower high", "c": "sub", "z": 8.5 }] }, "def": "Exaggerated divergence terjadi ketika harga membentuk dua puncak (atau dua dasar) yang kira-kira sama, seperti double top atau double bottom, sementara osilator membuat puncak lebih rendah (atau dasar lebih tinggi). Harga gagal bergerak lebih jauh, tetapi momentum diam-diam melemah.", "rules": ["Bearish: harga membentuk high yang kira-kira sama (double top), osilator lower high.", "Bullish: harga membentuk low yang kira-kira sama (double bottom), osilator higher low.", "Pola bearish batal jika harga close di atas double top.", "Batas 'kira-kira sama' tidak baku; tentukan toleransi sebelum melihat chart."], "entry": "Masuk setelah konfirmasi pembalikan.", "sl": "Di luar ekstrem pola.", "tp": "Target pola double top/bottom.", "stats": "Studi Quantzee atas 9.158 divergensi RSI (BTC, emas, perak, EURUSD; 2024\u20132026): exaggerated bearish bergerak sesuai arah yang diharapkan lebih dulu hanya 49,6% dan bullish 51,9% \u2014 setara lemparan koin. Divergensi adalah konteks, bukan pemicu.", "trap": "Menilai dua puncak 'sama' sesuai arah trade yang sudah diinginkan.", "src": "Quantzee \u2013 Regular, Hidden and Exaggerated Divergence", "url": "https://quantzee.com/regular-hidden-and-exaggerated-divergence-which-ones-are-rea/", "kw": "exaggerated divergence" }, { "id": "vi-vp", "name": "Volume Profile (POC, VAH, VAL, HVN/LVN \u2013 Profil Volume)", "bias": "bilateral", "type": "Volume", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[70, 110], [100, 80], [130, 96], [160, 50], [190, 70], [220, 40], [262, 60]], "z": [{ "r": [12, 14, 10, 8], "c": "gold" }, { "r": [12, 25, 18, 8], "c": "gold" }, { "r": [12, 36, 26, 8], "c": "gold" }, { "r": [12, 47, 40, 8], "c": "gold" }, { "r": [12, 58, 58, 8], "c": "blue" }, { "r": [12, 69, 74, 8], "c": "gold" }, { "r": [12, 80, 62, 8], "c": "gold" }, { "r": [12, 91, 46, 8], "c": "gold" }, { "r": [12, 102, 30, 8], "c": "gold" }, { "r": [12, 113, 20, 8], "c": "gold" }, { "r": [12, 124, 12, 8], "c": "gold" }], "t": [{ "x": 8, "y": 62, "s": "POC", "c": "gold", "a": "start", "z": 8.5 }, { "x": 8, "y": 30, "s": "VAH", "c": "sub", "a": "start", "z": 8.5 }, { "x": 8, "y": 106, "s": "VAL", "c": "sub", "a": "start", "z": 8.5 }], "l": [{ "a": [60, 60, 270, 60], "c": "gold" }, { "a": [60, 28, 270, 28], "c": "faint" }, { "a": [60, 104, 270, 104], "c": "faint" }] }, "def": "Volume Profile memetakan berapa banyak volume yang diperdagangkan di setiap level harga, bukan berdasarkan waktu. Fitur utamanya: Point of Control (POC), Value Area (VAH/VAL), serta High dan Low Volume Node.", "rules": ["POC = level harga dengan volume terbanyak; bertindak sebagai support/resistance dan magnet.", "Value Area = rentang yang memuat sekitar 70% volume, dibatasi VAH dan VAL.", "HVN = harga yang ramai diperdagangkan, bertindak sebagai support/resistance.", "LVN = harga yang sepi, biasanya dilewati harga dengan cepat."], "entry": "Gunakan POC/HVN sebagai area reaksi dan LVN sebagai area percepatan.", "sl": "Di luar value area atau node terkait.", "tp": "POC atau sisi berlawanan value area.", "stats": "Tidak ada statistik baku; sumber: Ironclad Research.", "trap": "Menganggap semua level profil sebagai support/resistance yang pasti.", "src": "Ironclad Research \u2013 Volume Profile: POC, Value Area & Nodes", "url": "https://www.ironcladresearch.com/learn/technical-analysis/volume-profile", "kw": "volume profile poc vah val hvn lvn" }, { "id": "vi-amt", "name": "Auction Market Theory \u2013 80% Rule (Teori Pasar Lelang / Aturan 80%)", "bias": "bilateral", "type": "Volume / Lelang", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[8, 120], [40, 112], [70, 70], [96, 84], [120, 60], [146, 76], [170, 56], [196, 72], [222, 50], [262, 64]], "z": [{ "r": [60, 48, 200, 40], "c": "blue" }], "l": [{ "a": [56, 48, 266, 48], "c": "bear" }, { "a": [56, 88, 266, 88], "c": "bull" }, { "a": [50, 100, 70, 100], "c": "gold" }], "t": [{ "x": 262, "y": 42, "s": "VAH", "c": "bear", "a": "end", "z": 8.5 }, { "x": 262, "y": 94, "s": "VAL", "c": "bull", "a": "end", "z": 8.5 }, { "x": 36, "y": 112, "s": "Open di luar", "c": "sub", "a": "middle", "z": 8 }, { "x": 80, "y": 64, "s": "Kembali masuk VA", "c": "sub", "a": "start", "z": 8 }], "a": [{ "a": [90, 78, 150, 60], "c": "bull" }] }, "def": "Auction market theory membaca pasar sebagai lelang dua arah yang mencari harga tempat pembeli dan penjual sepakat bertransaksi. Aturan 80% yang populer mengatakan: jika pasar dibuka di luar value area sebelumnya lalu kembali masuk dan bertahan di dalamnya selama dua periode 30 menit, ada peluang 80% harga menyeberangi seluruh value area ke sisi lainnya.", "rules": ["Balance: pasar berotasi di dalam value. Imbalance: harga keluar value mencari value baru.", "Syarat pemicu: open di luar value area sebelumnya, lalu kembali masuk.", "Bertahan di dalam value area selama dua periode 30 menit.", "Target: sisi berlawanan value area."], "entry": "Masuk searah ke dalam value area setelah pemicu terpenuhi.", "sl": "Kembali ke luar value area.", "tp": "Sisi berlawanan value area.", "stats": "Uji Kagels Trading pada 1.412 pasangan hari perdagangan SPY: setelah pemicu aturan 80%, harga mencapai sisi jauh value hanya pada 50,7% kasus.", "trap": "Menganggap angka 80% sebagai kepastian.", "src": "Kagels Trading \u2013 Auction Market Theory & the 80% Rule", "url": "https://kagels-trading.com/blog/auction-market-theory/", "kw": "auction market theory 80 rule" }, { "id": "vi-poor", "name": "Poor High / Poor Low & Single Prints (Puncak/Dasar Lemah & Cetakan Tunggal)", "bias": "bilateral", "type": "Volume / Lelang", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[8, 120], [40, 104], [70, 90], [90, 60], [110, 40], [130, 28], [150, 22], [170, 30], [190, 26], [210, 40], [236, 70], [266, 96]], "l": [{ "a": [100, 22, 200, 22], "c": "bear" }, { "a": [120, 26, 160, 26], "c": "gold" }], "t": [{ "x": 150, "y": 14, "s": "Poor High (datar)", "c": "bear" }, { "x": 110, "y": 80, "s": "Single prints", "c": "gold", "a": "end", "z": 8.5 }, { "x": 150, "y": 140, "s": "Poor low = cerminan di dasar", "c": "sub" }] }, "def": "Poor high atau poor low adalah penilaian Market Profile atas kualitas ekstrem sesi: ekstrem yang aman menunjukkan excess berupa ekor single prints, sedangkan ekstrem yang lemah berbentuk datar dengan dua atau lebih TPO di harga ekstrem yang sama. Single prints adalah baris harga yang hanya diperdagangkan pada satu braket waktu, dibaca sebagai gerakan cepat yang tidak diterima lelang.", "rules": ["Poor high/low: ekstrem datar dengan dua atau lebih TPO di harga yang sama.", "Ekstrem aman: ekor single prints yang menunjukkan penolakan agresif.", "Poor extreme dianggap 'unfinished business' yang lebih sering dikunjungi kembali.", "Single prints di tengah profil = gerakan cepat; di ekstrem = tail/excess."], "entry": "Pantau kunjungan ulang ke poor high/low atau perbaikan single prints.", "sl": "Di luar ekstrem terkait.", "tp": "Area value atau POC.", "stats": "Tidak ada statistik baku; kecenderungan yang diperdagangkan komunitas profil, bukan janji. Sumber: LuxAlgo dan The Right Trader.", "trap": "Menganggap setiap poor high pasti akan dikunjungi lagi.", "src": "LuxAlgo \u2013 Poor High / Poor Low", "url": "https://www.luxalgo.com/library/concept/poor-high-poor-low/", "kw": "poor high poor low single prints" }, { "id": "vi-vcp", "name": "Volatility Contraction Pattern (VCP \u2013 Pola Kontraksi Volatilitas)", "bias": "bullish", "type": "Continuation", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[8, 130], [40, 80], [60, 112], [90, 50], [116, 80], [140, 36], [164, 56], [186, 30], [206, 42], [224, 26], [250, 14], [272, 10]], "l": [{ "a": [180, 30, 240, 30], "c": "bull" }], "t": [{ "x": 60, "y": 124, "s": "\u224820\u201325%", "c": "sub", "a": "middle", "z": 8 }, { "x": 116, "y": 92, "s": "\u224810\u201315%", "c": "sub", "a": "middle", "z": 8 }, { "x": 206, "y": 56, "s": "\u22485%", "c": "sub", "a": "middle", "z": 8 }, { "x": 226, "y": 22, "s": "Pivot", "c": "bull", "a": "start", "z": 8.5 }], "a": [{ "a": [228, 26, 256, 12], "c": "bull" }] }, "def": "VCP adalah base di dalam tren naik di mana setiap pullback lebih dangkal dari sebelumnya, volume mengering, dan pola berakhir di area sempit yang high-nya menjadi level yang dipantau. Nama ini berasal dari Mark Minervini dan alasannya adalah penyerapan supply.", "rules": ["Setiap kontraksi lebih dangkal dari sebelumnya.", "Biasanya dua sampai empat kontraksi.", "Volume mengering menjelang akhir base.", "Tidak ada satu set persentase baku; contoh yang beredar antara lain 20%\u219210%\u21925% atau 25%\u219215%\u21927%."], "entry": "Beli saat breakout di atas pivot (high area sempit) dengan volume meningkat.", "sl": "Di bawah low kontraksi terakhir.", "tp": "Kelanjutan tren; trailing stop.", "stats": "Tidak ada statistik baku; sumber: ChartLabs.", "trap": "Menganggap base dengan kontraksi yang melebar sebagai VCP.", "src": "ChartLabs \u2013 Volatility Contraction Pattern", "url": "https://chartlabs.io/guides/volatility-contraction-pattern", "kw": "vcp volatility contraction minervini" }, { "id": "vi-darvas", "name": "Darvas Box Breakout (Kotak Darvas)", "bias": "bullish", "type": "Breakout", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[8, 124], [40, 90], [60, 50], [80, 62], [96, 72], [112, 60], [126, 74], [140, 62], [156, 50], [170, 36], [186, 48], [200, 58], [214, 46], [228, 30], [262, 14]], "l": [{ "a": [56, 50, 150, 50], "s": 1, "c": "bear" }, { "a": [90, 74, 150, 74], "s": 1, "c": "bull" }, { "a": [166, 36, 222, 36], "s": 1, "c": "bear" }, { "a": [180, 58, 222, 58], "s": 1, "c": "bull" }], "t": [{ "x": 104, "y": 42, "s": "Kotak 1", "c": "sub" }, { "x": 196, "y": 28, "s": "Kotak 2", "c": "sub" }], "a": [{ "a": [150, 46, 164, 34], "c": "bull" }] }, "def": "Darvas box adalah rentang harga antara high baru yang bertahan tiga hari dan low yang bertahan tiga hari. Metode ini dikembangkan Nicolas Darvas dan dijelaskan dalam bukunya tahun 1960.", "rules": ["Kotak: high baru bertahan tiga hari dan low bertahan tiga hari.", "Entry: buy stop sedikit di atas atas kotak, idealnya dengan volume meningkat.", "Exit: stop sedikit di bawah dasar kotak terbaru, dinaikkan saat kotak baru terbentuk.", "Kondisi terbaik: saham kuat dalam bull market."], "entry": "Buy stop sedikit di atas atas kotak.", "sl": "Sedikit di bawah dasar kotak.", "tp": "Kotak berikutnya yang lebih tinggi; trailing stop.", "stats": "Tidak ada statistik baku; sumber: Kagels Trading.", "trap": "Di pasar sideways false breakout menumpuk; stop bisa terlewati karena gap.", "src": "Kagels Trading \u2013 Darvas Box Strategy", "url": "https://kagels-trading.com/blog/darvas-box-strategy/", "kw": "darvas box kotak" }, { "id": "vi-orb", "name": "Opening Range Breakout (ORB \u2013 Breakout Rentang Pembukaan)", "bias": "bilateral", "type": "Breakout Intraday", "group": "Volume, Profil & Setup Institusional", "d": { "k": [[40, 80, 70, 50, 96, 12], [64, 70, 84, 46, 100, 12], [88, 84, 66, 44, 98, 12], [116, 66, 40, 36, 70, 12], [140, 40, 30, 24, 44, 12], [164, 30, 44, 26, 48, 12], [188, 44, 26, 20, 48, 12], [212, 26, 18, 14, 30, 12]], "l": [{ "a": [26, 44, 230, 44], "c": "bear" }, { "a": [26, 100, 230, 100], "c": "bull" }, { "a": [104, 10, 104, 138], "c": "faint" }], "t": [{ "x": 64, "y": 30, "s": "Opening Range (5 mnt)", "c": "sub" }, { "x": 230, "y": 38, "s": "High OR", "c": "bear", "a": "end", "z": 8 }, { "x": 230, "y": 112, "s": "Low OR", "c": "bull", "a": "end", "z": 8 }], "a": [{ "a": [100, 60, 114, 40], "c": "bull" }] }, "def": "Opening range breakout memperdagangkan penembusan high atau low dari rentang awal sesi, misalnya lima menit pertama sesi reguler. Long diambil di atas high rentang dan short di bawah low-nya.", "rules": ["Opening range = high dan low periode awal sesi (misalnya 09:30\u201309:35 ET).", "Entry: sentuhan pertama melewati salah satu sisi rentang.", "Stop: sisi berlawanan rentang.", "Satu trade per simbol per hari pada spesifikasi uji."], "entry": "Masuk saat harga menembus high (long) atau low (short) opening range.", "sl": "Sisi berlawanan opening range.", "tp": "Kelipatan lebar rentang, misalnya 0,5\xD7 dan 1\xD7.", "stats": "Studi TrueTrader atas 142.348 trade ORB 5 menit pada 104 saham/ETF AS (Jan 2020\u2013Agu 2026): profit factor 1,03 dan rata-rata sekitar +0,011R per trade \u2014 kira-kira impas.", "trap": "Mengabaikan slippage saat eksekusi breakout.", "src": "TrueTrader \u2013 Opening Range Breakout Study", "url": "https://truetrader.net/opening-range-breakout", "kw": "orb opening range breakout" }, { "id": "vi-vwap", "name": "VWAP Bounce & Reclaim (Pantulan dan Perebutan Kembali VWAP)", "bias": "bilateral", "type": "Intraday", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[8, 50], [36, 70], [60, 100], [84, 112], [108, 104], [130, 96], [150, 70], [170, 80], [190, 74], [214, 50], [240, 34], [266, 24]], "p2": [[8, 44], [36, 56], [60, 72], [84, 84], [108, 90], [130, 90], [150, 86], [170, 82], [190, 78], [214, 70], [240, 62], [266, 54]], "l": [], "t": [{ "x": 262, "y": 66, "s": "VWAP", "c": "blue", "a": "end", "z": 8.5 }, { "x": 150, "y": 58, "s": "Reclaim", "c": "bull" }, { "x": 186, "y": 90, "s": "Retest", "c": "sub" }], "a": [{ "a": [214, 46, 246, 28], "c": "bull" }] }, "def": "VWAP reclaim terjadi ketika saham yang diperdagangkan di bawah VWAP naik kembali ke atasnya dan bertahan, tanda pembeli mengambil kembali kendali sesi. Entri yang lebih bersih sering ada pada retest pertama yang bertahan di atas VWAP.", "rules": ["Harga berada di bawah VWAP, membentuk base.", "Candle ditutup kembali di atas VWAP, idealnya dengan volume lebih besar.", "Retest pertama VWAP sering menjadi entri yang lebih baik daripada candle reclaim."], "entry": "Masuk sedikit di atas candle retest pertama yang bertahan di atas VWAP.", "sl": "Sedikit di bawah low candle retest.", "tp": "High hari itu atau level berikutnya.", "stats": "Tidak ada statistik baku; sumber: DayTradingToolkit.", "trap": "Membeli candle reclaim yang sering menjadi harga terburuk dalam setengah jam berikutnya.", "src": "DayTradingToolkit \u2013 VWAP Reclaim Strategy", "url": "https://daytradingtoolkit.com/strategies/vwap-reclaim-trading-strategy", "kw": "vwap reclaim bounce" }, { "id": "vi-golden", "name": "Golden Cross (Silang Emas)", "bias": "bullish", "type": "Tren", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[10, 124], [40, 110], [70, 118], [100, 96], [130, 104], [160, 80], [190, 88], [220, 60], [250, 66], [272, 40]], "p2": [[10, 120], [15.4, 119.2], [23, 118.2], [31.9, 117], [41.5, 115.6], [51.1, 113.9], [60, 112], [68.3, 109.9], [76.7, 107.6], [85, 105.1], [93.3, 102.4], [101.7, 99.3], [110, 96], [118.3, 92.2], [126.7, 88.1], [135, 83.6], [143.3, 79], [151.7, 74.4], [160, 70], [168.2, 65.6], [176.4, 61], [184.5, 56.5], [192.7, 52.1], [201.2, 47.9], [210, 44], [219.9, 40.3], [230.9, 36.7], [242.1, 33.4], [252.7, 30.4], [261.6, 27.9], [268, 26]], "l": [], "t": [{ "x": 262, "y": 18, "s": "MA 50", "c": "blue", "a": "end", "z": 8.5 }, { "x": 262, "y": 74, "s": "MA 200", "c": "gold", "a": "end", "z": 8.5 }, { "x": 150, "y": 140, "s": "Golden Cross: MA 50 memotong ke atas MA 200", "c": "sub" }], "p3": [[10, 104], [15.4, 104], [23, 104.1], [31.9, 104.2], [41.5, 104.3], [51.1, 104.2], [60, 104], [68.3, 103.6], [76.7, 103.2], [85, 102.6], [93.3, 101.9], [101.7, 101.1], [110, 100], [118.3, 98.7], [126.7, 97.3], [135, 95.6], [143.3, 93.9], [151.7, 92], [160, 90], [168.2, 87.9], [176.4, 85.7], [184.5, 83.4], [192.7, 81], [201.2, 78.5], [210, 76], [219.9, 73.3], [230.9, 70.2], [242.1, 67.1], [252.7, 64.2], [261.6, 61.8], [268, 60]] }, "def": "Golden cross terjadi ketika moving average 50 hari naik melewati moving average 200 hari. Artinya tren jangka menengah telah berbalik naik.", "rules": ["MA 50 hari memotong ke atas MA 200 hari.", "Sinyal tertinggal (lagging): saat persilangan terjadi, harga biasanya sudah bergerak jauh.", "Paling berguna sebagai filter tren bersama bukti lain."], "entry": "Gunakan sebagai filter tren untuk posisi long.", "sl": "Di bawah MA 200 atau swing low.", "tp": "Mengikuti tren.", "stats": "Menurut MetaCap, di S&P 500 sejak 1950 golden cross sebagian besar diikuti return 12 bulan positif, tetapi tanggal acak juga demikian karena indeks naik di kebanyakan tahun; indeks biasanya sudah 8\u201315% di atas dasar bear market saat golden cross muncul.", "trap": "Menganggap golden cross sebagai sinyal beli mandiri.", "src": "MetaCap \u2013 Golden Cross vs Death Cross", "url": "https://metacap.si/learn/golden-cross-vs-death-cross/", "kw": "golden cross" }, { "id": "vi-death", "name": "Death Cross (Silang Kematian)", "bias": "bearish", "type": "Tren", "group": "Volume, Profil & Setup Institusional", "d": { "p": [[10, 22], [40, 36], [70, 28], [100, 50], [130, 42], [160, 66], [190, 58], [220, 86], [250, 80], [272, 106]], "p2": [[10, 26], [15.4, 27], [23, 28.3], [31.9, 29.9], [41.5, 31.7], [51.1, 33.8], [60, 36], [68.3, 38.4], [76.7, 41.1], [85, 44], [93.3, 47.1], [101.7, 50.4], [110, 54], [118.3, 57.9], [126.7, 62.1], [135, 66.6], [143.3, 71.2], [151.7, 75.7], [160, 80], [168.2, 84.2], [176.4, 88.4], [184.5, 92.5], [192.7, 96.5], [201.2, 100.4], [210, 104], [219.9, 107.6], [230.9, 111.1], [242.1, 114.5], [252.7, 117.6], [261.6, 120.1], [268, 122]], "p3": [[10, 44], [15.4, 44.2], [23, 44.4], [31.9, 44.6], [41.5, 45], [51.1, 45.4], [60, 46], [68.3, 46.7], [76.7, 47.5], [85, 48.4], [93.3, 49.4], [101.7, 50.6], [110, 52], [118.3, 53.6], [126.7, 55.5], [135, 57.5], [143.3, 59.6], [151.7, 61.8], [160, 64], [168.2, 66.2], [176.4, 68.5], [184.5, 70.9], [192.7, 73.3], [201.2, 75.6], [210, 78], [219.9, 80.5], [230.9, 83.2], [242.1, 85.9], [252.7, 88.4], [261.6, 90.5], [268, 92]], "t": [{ "x": 262, "y": 130, "s": "MA 50", "c": "blue", "a": "end", "z": 8.5 }, { "x": 262, "y": 84, "s": "MA 200", "c": "gold", "a": "end", "z": 8.5 }, { "x": 150, "y": 140, "s": "Death Cross: MA 50 memotong ke bawah MA 200", "c": "sub" }] }, "def": "Death cross terjadi ketika moving average 50 hari turun memotong ke bawah moving average 200 hari, menandakan tren jangka menengah berbalik turun.", "rules": ["MA 50 hari memotong ke bawah MA 200 hari.", "Sinyal tertinggal.", "Lebih berguna sebagai filter tren."], "entry": "Gunakan sebagai filter untuk mengurangi eksposur atau mencari posisi short.", "sl": "Di atas MA 200 atau swing high.", "tp": "Mengikuti tren turun.", "stats": "Menurut MetaCap, death cross punya rekam jejak buruk sebagai sinyal jual; beberapa peluang beli terbaik sejak 2000 muncul dalam beberapa minggu setelah death cross.", "trap": "Menjual panik tepat setelah death cross.", "src": "MetaCap \u2013 Golden Cross vs Death Cross", "url": "https://metacap.si/learn/golden-cross-vs-death-cross/", "kw": "death cross" }];
const META = { "num": 6, "title": "Kategori 6: Price Action, Supply-Demand, Volume & Divergensi", "summary": "Zona supply-demand, divergensi, profil volume, teori pasar lelang, dan setup institusional seperti VCP, Darvas Box, ORB, dan VWAP.", "intro": "Zona supply-demand, divergensi, profil volume, teori pasar lelang, dan setup institusional seperti VCP, Darvas Box, ORB, dan VWAP.", "bulk": 0 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./57e07e93-7899-41ab-8e2c-1edd9dcc6118.html", "label": "Wyckoff & SMC" }, "next": { "href": "./c347b9b5-b3c1-4486-aa66-6aecd6150cd3.html", "label": "Orderflow & Derivatif" } };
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
