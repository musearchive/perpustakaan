globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const PATTERNS = [{ "id": "cp-hst", "name": "Head & Shoulders Top (Puncak Kepala dan Bahu)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 124], [40, 92], [70, 40], [100, 90], [134, 16], [168, 90], [200, 42], [228, 90], [268, 132]], "l": [{ "a": [30, 90, 250, 90], "c": "bear" }], "t": [{ "x": 70, "y": 32, "s": "BS", "c": "sub" }, { "x": 134, "y": 10, "s": "Kepala" }, { "x": 200, "y": 34, "s": "BK", "c": "sub" }, { "x": 250, "y": 84, "s": "Neckline", "c": "bear", "a": "end", "z": 8.5 }], "a": [{ "a": [236, 100, 258, 128], "c": "bear" }] }, "def": "Pola tiga puncak dengan puncak tengah (kepala) lebih tinggi dari dua puncak di sisinya (bahu). Pola terkonfirmasi saat harga ditutup di bawah neckline, garis yang menghubungkan dua lembah (ketiak).", "rules": ["Tren naik mendahului pola; puncak tengah di atas puncak lainnya.", "Kedua bahu sebaiknya berada di harga yang mirip dan berjarak mirip dari kepala.", "Neckline menghubungkan dua ketiak.", "Konfirmasi: close di bawah neckline yang menanjak, atau di bawah ketiak kanan bila neckline menurun."], "entry": "Jual saat close di bawah neckline, atau saat pullback ke neckline.", "sl": "Di atas bahu kanan atau di atas kepala.", "tp": "Tinggi kepala ke neckline diproyeksikan ke bawah dari titik breakout (measure rule).", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 19%, penurunan rata-rata 16%, pullback rate 68%, mencapai target harga 51%, peringkat 9 dari 36.", "trap": "Masuk sebelum neckline ditembus; pola belum valid sampai ada close di bawah neckline.", "src": "ThePatternSite \u2013 Head-and-Shoulders Tops", "url": "https://thepatternsite.com/hst.html", "kw": "head shoulders kepala bahu" }, { "id": "cp-hsb", "name": "Inverse Head & Shoulders (Kepala dan Bahu Terbalik)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 24], [40, 56], [70, 108], [100, 58], [134, 132], [168, 58], [200, 106], [228, 58], [268, 16]], "l": [{ "a": [30, 58, 250, 58], "c": "bull" }], "t": [{ "x": 70, "y": 122, "s": "BS", "c": "sub" }, { "x": 134, "y": 146, "s": "Kepala", "c": "ink" }, { "x": 200, "y": 120, "s": "BK", "c": "sub" }, { "x": 250, "y": 52, "s": "Neckline", "c": "bull", "a": "end", "z": 8.5 }], "a": [{ "a": [236, 48, 258, 20], "c": "bull" }] }, "def": "Kebalikan dari head & shoulders top: tiga lembah dengan lembah tengah (kepala) paling dalam. Pola ini muncul di akhir tren turun dan terkonfirmasi saat harga ditutup di atas neckline.", "rules": ["Tren turun mendahului pola; lembah tengah di bawah dua lembah lain.", "Dua bahu berada di level yang mirip.", "Konfirmasi: close di atas neckline."], "entry": "Beli saat close di atas neckline atau saat throwback ke neckline.", "sl": "Di bawah bahu kanan atau di bawah kepala.", "tp": "Tinggi kepala ke neckline diproyeksikan ke atas dari titik breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 11%, kenaikan rata-rata 45%, throwback rate 65%, mencapai target harga 71%, peringkat 13 dari 39.", "trap": "Membeli terlalu dini saat kepala baru terbentuk tanpa breakout neckline.", "src": "ThePatternSite \u2013 Head-and-Shoulders Bottoms", "url": "https://thepatternsite.com/hsb.html", "kw": "inverse head shoulders" }, { "id": "cp-double-top", "name": "Double Top (Puncak Ganda / Pola M)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 130], [80, 36], [134, 84], [190, 38], [226, 84], [268, 130]], "l": [{ "a": [120, 84, 250, 84], "c": "bear" }], "t": [{ "x": 80, "y": 28, "s": "Puncak 1" }, { "x": 190, "y": 30, "s": "Puncak 2" }, { "x": 250, "y": 78, "s": "Konfirmasi", "c": "bear", "a": "end", "z": 8.5 }], "a": [{ "a": [232, 94, 258, 126], "c": "bear" }] }, "def": "Double top berbentuk huruf M: dua puncak di level yang hampir sama setelah tren naik. Pola terkonfirmasi saat harga ditutup di bawah lembah di antara kedua puncak.", "rules": ["Dua puncak berbeda yang berdekatan levelnya.", "Lembah di antara puncak menjadi garis konfirmasi.", "Konfirmasi: close di bawah lembah di antara kedua puncak."], "entry": "Jual saat close di bawah lembah tengah.", "sl": "Di atas puncak kedua.", "tp": "Tinggi pola diproyeksikan ke bawah dari garis konfirmasi.", "stats": "Statistik Bulkowski (ThePatternSite), Big M (double top bersisi tinggi), bull market: break even failure rate 14%, penurunan rata-rata 17%, pullback rate 67%, mencapai target harga 55%, peringkat 8 dari 36.", "trap": "Menganggap dua puncak sebagai double top sebelum lembah tengah ditembus.", "src": "ThePatternSite \u2013 Big M (Double Top)", "url": "https://thepatternsite.com/bigm.html", "kw": "double top m puncak ganda" }, { "id": "cp-double-bottom", "name": "Double Bottom (Dasar Ganda / Pola W)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 18], [80, 112], [134, 64], [190, 110], [226, 64], [268, 18]], "l": [{ "a": [120, 64, 250, 64], "c": "bull" }], "t": [{ "x": 80, "y": 126, "s": "Dasar 1" }, { "x": 190, "y": 124, "s": "Dasar 2" }, { "x": 250, "y": 58, "s": "Konfirmasi", "c": "bull", "a": "end", "z": 8.5 }], "a": [{ "a": [232, 54, 258, 22], "c": "bull" }] }, "def": "Double bottom berbentuk huruf W: dua lembah di level yang hampir sama setelah tren turun. Pola terkonfirmasi saat harga ditutup di atas puncak di antara kedua lembah.", "rules": ["Dua lembah berbeda di harga yang mirip.", "Puncak di antara lembah menjadi garis konfirmasi.", "Konfirmasi: close di atas puncak di antara kedua dasar."], "entry": "Beli saat close di atas puncak tengah.", "sl": "Di bawah dasar kedua.", "tp": "Tinggi pola diproyeksikan ke atas dari garis konfirmasi.", "stats": "Statistik Bulkowski (ThePatternSite), Big W (double bottom bersisi tinggi), bull market: break even failure rate 9%, kenaikan rata-rata 46%, throwback rate 64%, mencapai target harga 74%, peringkat 11 dari 39.", "trap": "Membeli sebelum konfirmasi; sebelum itu bentuknya belum tentu double bottom.", "src": "ThePatternSite \u2013 Big W (Double Bottom)", "url": "https://thepatternsite.com/bigw.html", "kw": "double bottom w dasar ganda" }, { "id": "cp-aedb", "name": "Adam & Eve Double Bottom (Dasar Ganda Adam & Eve)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 18], [76, 118], [84, 104], [90, 116], [140, 60], [176, 112], [190, 122], [206, 112], [222, 96], [238, 62], [270, 20]], "l": [{ "a": [130, 60, 256, 60], "c": "bull" }], "t": [{ "x": 80, "y": 134, "s": "Adam (V)", "c": "sub" }, { "x": 196, "y": 138, "s": "Eve (U)", "c": "sub" }, { "x": 140, "y": 52, "s": "Konfirmasi", "c": "bull" }], "a": [{ "a": [244, 50, 264, 24], "c": "bull" }] }, "def": "Double bottom dengan dasar pertama sempit berbentuk V (Adam) dan dasar kedua lebar serta membulat (Eve). Konfirmasi terjadi saat harga ditutup di atas puncak di antara kedua dasar.", "rules": ["Dasar Adam sempit, berbentuk V, kadang dengan satu spike panjang.", "Dasar Eve lebar dan membulat.", "Kenaikan di antara dasar minimal sekitar 10% (fleksibel).", "Konfirmasi: close di atas puncak di antara kedua dasar."], "entry": "Beli saat close di atas puncak tengah atau saat throwback.", "sl": "Di bawah dasar terendah.", "tp": "Tinggi pola diproyeksikan ke atas dari puncak tengah.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 12%, kenaikan rata-rata 42%, throwback rate 67%, mencapai target harga 72%, peringkat 20 dari 39.", "trap": "Salah mengklasifikasikan bentuk dasar sehingga ekspektasi kinerja keliru.", "src": "ThePatternSite \u2013 Adam & Eve Double Bottoms", "url": "https://thepatternsite.com/aedb.html", "kw": "adam eve double bottom" }, { "id": "cp-eadt", "name": "Eve & Adam Double Top (Puncak Ganda Eve & Adam)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 130], [56, 40], [72, 30], [90, 40], [110, 62], [140, 88], [180, 36], [188, 48], [194, 32], [200, 46], [236, 88], [268, 128]], "l": [{ "a": [130, 88, 252, 88], "c": "bear" }], "t": [{ "x": 74, "y": 20, "s": "Eve (U)", "c": "sub" }, { "x": 190, "y": 20, "s": "Adam (V)", "c": "sub" }, { "x": 140, "y": 102, "s": "Konfirmasi", "c": "bear" }], "a": [{ "a": [242, 98, 262, 124], "c": "bear" }] }, "def": "Double top dengan puncak pertama lebar dan membulat (Eve) lalu puncak kedua sempit berbentuk V (Adam). Konfirmasi terjadi saat harga ditutup di bawah lembah di antara kedua puncak.", "rules": ["Puncak Eve lebar dan membulat.", "Puncak Adam sempit berbentuk V.", "Konfirmasi: close di bawah lembah di antara kedua puncak."], "entry": "Jual saat close di bawah lembah tengah.", "sl": "Di atas puncak tertinggi.", "tp": "Tinggi pola diproyeksikan ke bawah dari lembah tengah.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 21%, penurunan rata-rata 15%, pullback rate 64%, mencapai target harga 55%, peringkat 16 dari 36.", "trap": "Menjual sebelum lembah tengah ditembus.", "src": "ThePatternSite \u2013 Eve & Adam Double Tops", "url": "https://thepatternsite.com/eadt.html", "kw": "eve adam double top" }, { "id": "cp-triple-top", "name": "Triple Top (Puncak Tripel)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 130], [56, 36], [92, 86], [130, 34], [166, 86], [204, 36], [232, 86], [268, 130]], "l": [{ "a": [84, 86, 250, 86], "c": "bear" }], "t": [{ "x": 56, "y": 28, "s": "1" }, { "x": 130, "y": 26, "s": "2" }, { "x": 204, "y": 28, "s": "3" }, { "x": 250, "y": 80, "s": "Konfirmasi", "c": "bear", "a": "end", "z": 8.5 }], "a": [{ "a": [238, 96, 260, 126], "c": "bear" }] }, "def": "Triple top adalah tiga puncak di level yang hampir sama setelah tren naik. Pola terkonfirmasi ketika harga ditutup di bawah lembah terendah di antara puncak-puncak tersebut.", "rules": ["Tiga puncak di harga yang mirip.", "Konfirmasi: close di bawah lembah terendah di antara puncak."], "entry": "Jual saat close di bawah support lembah.", "sl": "Di atas puncak tertinggi.", "tp": "Tinggi pola diproyeksikan ke bawah dari garis konfirmasi.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 25%, penurunan rata-rata 14%, pullback rate 66%, mencapai target harga 49%, peringkat 24 dari 36.", "trap": "Menganggap resistance tiga kali uji pasti bertahan tanpa menunggu breakdown.", "src": "ThePatternSite \u2013 Triple Tops", "url": "https://thepatternsite.com/tt.html", "kw": "triple top" }, { "id": "cp-triple-bottom", "name": "Triple Bottom (Dasar Tripel)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 18], [56, 112], [92, 62], [130, 114], [166, 62], [204, 112], [232, 62], [268, 18]], "l": [{ "a": [84, 62, 250, 62], "c": "bull" }], "t": [{ "x": 56, "y": 126, "s": "1" }, { "x": 130, "y": 128, "s": "2" }, { "x": 204, "y": 126, "s": "3" }, { "x": 250, "y": 56, "s": "Konfirmasi", "c": "bull", "a": "end", "z": 8.5 }], "a": [{ "a": [238, 52, 260, 22], "c": "bull" }] }, "def": "Triple bottom adalah tiga lembah di level yang hampir sama setelah tren turun. Pola terkonfirmasi ketika harga ditutup di atas puncak tertinggi di antara lembah-lembah tersebut.", "rules": ["Tiga lembah di harga yang mirip.", "Konfirmasi: close di atas puncak tertinggi di antara lembah."], "entry": "Beli saat close di atas resistance puncak.", "sl": "Di bawah lembah terendah.", "tp": "Tinggi pola diproyeksikan ke atas dari garis konfirmasi.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 13%, kenaikan rata-rata 46%, throwback rate 65%, mencapai target harga 74%, peringkat 12 dari 39.", "trap": "Membeli di lembah ketiga tanpa konfirmasi breakout.", "src": "ThePatternSite \u2013 Triple Bottoms", "url": "https://thepatternsite.com/tb.html", "kw": "triple bottom" }, { "id": "cp-rounding-bottom", "name": "Rounding Bottom (Dasar Membulat / Saucer)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 40], [14.4, 44.4], [20.4, 50.7], [27.5, 58], [35.2, 65.8], [42.9, 73.3], [50, 80], [56.7, 86.1], [63.3, 92.1], [70, 97.9], [76.7, 103.3], [83.3, 108], [90, 112], [96.7, 115.2], [103.3, 117.7], [110, 119.6], [116.7, 121], [123.3, 121.7], [130, 122], [136.7, 121.7], [143.3, 121], [150, 119.6], [156.7, 117.7], [163.3, 115.2], [170, 112], [176.8, 108], [183.7, 103.1], [190.6, 97.6], [197.4, 91.8], [203.9, 85.8], [210, 80], [215.9, 73.8], [221.9, 67], [227.5, 60], [232.6, 53.5], [236.9, 48], [240, 44], [262, 30], [274, 20]], "l": [{ "a": [6, 44, 262, 44], "c": "bull" }], "t": [{ "x": 130, "y": 138, "s": "Dasar membulat (saucer)", "c": "sub" }, { "x": 250, "y": 38, "s": "Breakout", "c": "bull", "a": "end", "z": 8.5 }], "a": [{ "a": [244, 40, 264, 20], "c": "bull" }] }, "def": "Rounding bottom adalah pola berbentuk mangkuk atau setengah lingkaran yang terbentuk perlahan saat tren turun beralih menjadi tren naik. Breakout terjadi saat harga ditutup di atas bibir mangkuk.", "rules": ["Harga membentuk lengkungan lembut berbentuk setengah lingkaran.", "Bibir kiri dan kanan berada di sekitar level yang sama.", "Breakout: close di atas bibir pola."], "entry": "Beli saat breakout di atas bibir kanan atau saat throwback.", "sl": "Di bawah dasar mangkuk.", "tp": "Tinggi pola diproyeksikan ke atas dari titik breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 4%, kenaikan rata-rata 48%, throwback rate 64%, mencapai target harga 65%, peringkat 7 dari 39.", "trap": "Masuk terlalu awal di tengah pembulatan sebelum breakout.", "src": "ThePatternSite \u2013 Rounding Bottoms", "url": "https://thepatternsite.com/roundb.html", "kw": "rounding bottom saucer" }, { "id": "cp-rounding-top", "name": "Rounding Top (Puncak Membulat)", "bias": "bilateral", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 108], [14.4, 103.6], [20.4, 97.3], [27.5, 90], [35.2, 82.2], [42.9, 74.7], [50, 68], [56.7, 61.9], [63.3, 55.9], [70, 50.1], [76.7, 44.7], [83.3, 40], [90, 36], [96.7, 32.8], [103.3, 30.3], [110, 28.4], [116.7, 27], [123.3, 26.3], [130, 26], [136.7, 26.3], [143.3, 27], [150, 28.4], [156.7, 30.3], [163.3, 32.8], [170, 36], [176.8, 40], [183.7, 44.9], [190.6, 50.4], [197.4, 56.2], [203.9, 62.2], [210, 68], [215.9, 74.2], [221.9, 81], [227.5, 88], [232.6, 94.5], [236.9, 100], [240, 104], [270, 40]], "l": [{ "a": [6, 106, 250, 106], "c": "faint" }], "t": [{ "x": 130, "y": 16, "s": "Puncak membulat", "c": "sub" }, { "x": 262, "y": 60, "s": "Breakout atas", "c": "bull", "a": "end", "z": 8.5 }], "a": [{ "a": [246, 92, 266, 48], "c": "bull" }] }, "def": "Rounding top berbentuk mangkuk terbalik: harga naik, membulat di puncak, lalu turun perlahan. Bulkowski mencatat breakout bisa terjadi ke atas maupun ke bawah; breakout atas adalah close di atas titik tertinggi, breakout bawah adalah close di bawah bibir yang lebih rendah.", "rules": ["Pola cukup besar sehingga tampak di grafik harian atau mingguan; tren naik mendahuluinya.", "Bibir mangkuk terbalik berada di sekitar harga sama; 58% kasus ujungnya sedikit lebih tinggi dari awal.", "Breakout atas: close di atas high tertinggi; breakout bawah: close di bawah bibir yang lebih rendah."], "entry": "Ikuti arah breakout setelah close di luar batas pola.", "sl": "Di sisi berlawanan dari arah breakout.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 9%/20%, kenaikan/penurunan rata-rata 55%/17%, throwback/pullback 63%/58%, mencapai target 58%/14%, peringkat 2 dari 39 / 3 dari 36.", "trap": "Menganggap rounding top selalu bearish padahal breakout bisa ke atas.", "src": "ThePatternSite \u2013 Rounding Tops", "url": "https://thepatternsite.com/roundingtop.html", "kw": "rounding top" }, { "id": "cp-rising-wedge", "name": "Rising Wedge (Baji Naik)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 128], [50, 96], [76, 110], [104, 74], [128, 88], [154, 58], [176, 70], [200, 48], [214, 58], [240, 110], [268, 134]], "l": [{ "a": [50, 96, 206, 46] }, { "a": [76, 110, 222, 60] }], "t": [{ "x": 130, "y": 18, "s": "Rising Wedge", "c": "sub" }], "a": [{ "a": [224, 70, 252, 120], "c": "bear" }] }, "def": "Rising wedge adalah pola menyempit dengan dua garis tren menanjak yang saling mendekat. Breakout dapat terjadi ke dua arah, tetapi lebih sering ke bawah.", "rules": ["Harga memantul di antara dua garis tren menanjak yang menyempit.", "Minimal lima sentuhan garis tren (3 di satu sisi, 2 di sisi lain).", "Durasi minimal 3 minggu, jika tidak itu pennant.", "Breakout ke bawah 60% kasus; konfirmasi saat close di luar salah satu garis tren."], "entry": "Ikuti arah breakout setelah close di luar garis tren.", "sl": "Di sisi berlawanan wedge.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 19%/51%, kenaikan/penurunan rata-rata 38%/9%, throwback/pullback 72%/72%, mencapai target 63%/32%; breakout turun berperingkat terakhir (36 dari 36).", "trap": "Menganggap rising wedge pasti turun; breakout turun justru berkinerja buruk menurut Bulkowski.", "src": "ThePatternSite \u2013 Rising Wedge", "url": "https://thepatternsite.com/risewedge.html", "kw": "rising wedge baji" }, { "id": "cp-falling-wedge", "name": "Falling Wedge (Baji Turun)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 20], [50, 52], [76, 38], [104, 74], [128, 60], [154, 90], [176, 78], [200, 100], [214, 90], [240, 40], [268, 16]], "l": [{ "a": [50, 52, 206, 102] }, { "a": [76, 38, 222, 88] }], "t": [{ "x": 130, "y": 134, "s": "Falling Wedge", "c": "sub" }], "a": [{ "a": [224, 78, 252, 30], "c": "bull" }] }, "def": "Falling wedge adalah pola menyempit dengan dua garis tren menurun yang saling mendekat. Pola ini sering berakhir dengan breakout ke atas.", "rules": ["Harga bergerak di antara dua garis tren menurun yang menyempit.", "Minimal lima sentuhan garis tren.", "Konfirmasi saat close di luar salah satu garis tren."], "entry": "Beli saat close di atas garis tren atas.", "sl": "Di bawah garis tren bawah atau swing low terakhir.", "tp": "Tinggi pola diproyeksikan ke atas.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 26%/29%, kenaikan/penurunan rata-rata 38%/14%, throwback/pullback 62%/74%, mencapai target 62%/29%.", "trap": "Membeli di dalam wedge sebelum breakout terkonfirmasi.", "src": "ThePatternSite \u2013 Falling Wedge", "url": "https://thepatternsite.com/fallwedge.html", "kw": "falling wedge baji" }, { "id": "cp-diamond-top", "name": "Diamond Top (Puncak Berlian)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 130], [50, 90], [84, 50], [104, 104], [130, 26], [156, 112], [182, 46], [204, 90], [232, 66], [268, 130]], "l": [{ "a": [84, 50, 130, 26] }, { "a": [130, 26, 182, 46] }, { "a": [104, 104, 156, 112] }, { "a": [156, 112, 204, 90] }], "t": [{ "x": 130, "y": 18, "s": "Diamond Top", "c": "sub" }], "a": [{ "a": [236, 80, 262, 124], "c": "bear" }] }, "def": "Diamond top terbentuk setelah tren naik: harga mula-mula melebar lalu menyempit sehingga bentuknya seperti berlian. Pola lebih sering berakhir dengan breakout turun.", "rules": ["Muncul setelah tren naik.", "Bagian awal melebar, bagian akhir menyempit.", "Konfirmasi saat close di luar batas berlian."], "entry": "Jual saat close di bawah garis batas kanan bawah.", "sl": "Di atas puncak berlian.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 21%; 15%, penurunan/kenaikan rata-rata 29%; 17% (urutan naik/turun), peringkat breakout turun 3 dari 36.", "trap": "Salah menandai batas berlian karena ayunan yang tidak jelas.", "src": "ThePatternSite \u2013 Diamond Tops", "url": "https://thepatternsite.com/diamondt.html", "kw": "diamond berlian" }, { "id": "cp-diamond-bottom", "name": "Diamond Bottom (Dasar Berlian)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[10, 18], [50, 58], [84, 98], [104, 44], [130, 122], [156, 36], [182, 102], [204, 58], [232, 82], [268, 18]], "l": [{ "a": [84, 98, 130, 122] }, { "a": [130, 122, 182, 102] }, { "a": [104, 44, 156, 36] }, { "a": [156, 36, 204, 58] }], "t": [{ "x": 130, "y": 140, "s": "Diamond Bottom", "c": "sub" }], "a": [{ "a": [236, 68, 262, 24], "c": "bull" }] }, "def": "Diamond bottom terbentuk setelah tren turun dengan fase melebar lalu menyempit. Breakout ke atas menandai potensi pembalikan naik.", "rules": ["Muncul setelah tren turun.", "Fase melebar diikuti fase menyempit membentuk berlian.", "Konfirmasi saat close di luar batas berlian."], "entry": "Beli saat close di atas garis batas kanan atas.", "sl": "Di bawah dasar berlian.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 13%; 15%, kenaikan/penurunan rata-rata 39%; 19%, peringkat breakout turun 1 (terbaik) dari 36.", "trap": "Masuk sebelum breakout dan terjebak ayunan di dalam berlian.", "src": "ThePatternSite \u2013 Diamond Bottoms", "url": "https://thepatternsite.com/diamondb.html", "kw": "diamond berlian" }, { "id": "cp-island", "name": "Island Reversal (Pembalikan Pulau)", "bias": "bilateral", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "k": [[24, 120, 104, 98, 124, 9], [44, 104, 86, 80, 108, 9], [64, 86, 70, 64, 90, 9], [96, 56, 70, 50, 76, 9], [116, 70, 52, 46, 74, 9], [136, 52, 66, 48, 70, 9], [156, 66, 58, 50, 72, 9], [188, 84, 100, 80, 104, 9], [208, 100, 116, 96, 120, 9], [228, 116, 124, 112, 130, 9], [248, 124, 110, 106, 128, 9]], "l": [{ "a": [70, 78, 184, 78], "c": "bear" }], "t": [{ "x": 126, "y": 40, "s": "Pulau", "c": "sub" }, { "x": 72, "y": 90, "s": "Gap", "c": "bear", "a": "end", "z": 8 }, { "x": 186, "y": 90, "s": "Gap", "c": "bear", "a": "start", "z": 8 }] }, "def": "Island reversal adalah sekelompok candle yang terpisah dari harga sebelumnya dan sesudahnya oleh dua gap pada level harga yang sama, sehingga tampak seperti pulau. Island top muncul setelah tren naik, island bottom setelah tren turun.", "rules": ["Dua gap harus berbagi sebagian atau seluruh harga yang sama.", "Puncak: tren naik menuju pulau; dasar: tren turun menuju pulau.", "Volume tinggi pada hari gap kedua.", "Pulau bisa berdurasi satu hari hingga beberapa bulan."], "entry": "Ikuti arah setelah gap kedua terbentuk.", "sl": "Di sisi berlawanan pulau.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik (island bottom)/turun (island top): break even failure rate 31%/34%, kenaikan/penurunan rata-rata 31%/13%, throwback/pullback 54%/55%, mencapai target 82%/62%.", "trap": "Menganggap gap tunggal sebagai pulau; harus ada dua gap yang sejajar.", "src": "ThePatternSite \u2013 Island Reversals", "url": "https://thepatternsite.com/islandrev.html", "kw": "island pulau" }, { "id": "cp-barr-top", "name": "Bump and Run Reversal Top (BARR Top / Tonjolan dan Larian)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 124], [40, 104], [70, 86], [96, 70], [120, 56], [140, 44], [156, 26], [170, 40], [184, 20], [198, 44], [212, 62], [232, 84], [248, 104], [270, 126]], "l": [{ "a": [8, 128, 236, 70], "c": "faint" }, { "a": [120, 56, 200, 16], "c": "bear" }], "t": [{ "x": 60, "y": 116, "s": "Lead-in", "c": "faint" }, { "x": 176, "y": 12, "s": "Bump", "c": "bear" }, { "x": 250, "y": 94, "s": "Run", "c": "sub" }] }, "def": "BARR top terdiri dari fase lead-in dengan kenaikan moderat, fase bump ketika harga melonjak tajam menjauh dari garis tren, lalu fase run ketika harga turun dan menembus garis tren. Pola ini menandai pembalikan dari kenaikan yang berlebihan.", "rules": ["Lead-in: kenaikan moderat di sepanjang garis tren.", "Bump: harga naik tajam membentuk tonjolan.", "Run: harga turun dan menembus garis tren lead-in."], "entry": "Jual saat harga menembus garis tren lead-in pada fase run.", "sl": "Di atas puncak bump.", "tp": "Turun menuju level awal lead-in.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 14%, penurunan rata-rata 17%, pullback rate 64%, mencapai target harga 44%, peringkat 3 dari 36.", "trap": "Menjual saat bump masih naik tanpa menunggu garis tren lead-in ditembus.", "src": "ThePatternSite \u2013 Bump-and-Run Reversal Tops", "url": "https://thepatternsite.com/barrt.html", "kw": "barr bump run" }, { "id": "cp-barr-bottom", "name": "Bump and Run Reversal Bottom (BARR Bottom)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 24], [40, 44], [70, 62], [96, 78], [120, 92], [140, 104], [156, 122], [170, 108], [184, 128], [198, 104], [212, 86], [232, 64], [248, 44], [270, 22]], "l": [{ "a": [8, 20, 236, 78], "c": "faint" }, { "a": [120, 92, 200, 132], "c": "bull" }], "t": [{ "x": 60, "y": 34, "s": "Lead-in", "c": "faint" }, { "x": 176, "y": 142, "s": "Bump", "c": "bull" }, { "x": 250, "y": 56, "s": "Run", "c": "sub" }] }, "def": "BARR bottom adalah cerminan BARR top: penurunan moderat (lead-in), penurunan tajam membentuk tonjolan ke bawah (bump), lalu harga naik dan menembus garis tren lead-in (run).", "rules": ["Lead-in menurun moderat.", "Bump: penurunan tajam menjauh dari garis tren.", "Run: harga naik menembus garis tren lead-in."], "entry": "Beli saat harga menembus garis tren lead-in pada fase run.", "sl": "Di bawah dasar bump.", "tp": "Naik menuju level awal lead-in atau puncak pola.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 9%, kenaikan rata-rata 55%, throwback rate 61%, mencapai target harga 76%, peringkat 1 (terbaik) dari 39.", "trap": "Membeli di dasar bump sebelum breakout garis tren.", "src": "ThePatternSite \u2013 Bump-and-Run Reversal Bottoms", "url": "https://thepatternsite.com/barrb.html", "kw": "barr bump run" }, { "id": "cp-broad-top", "name": "Broadening Top (Puncak Melebar / Megaphone)", "bias": "bilateral", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 120], [40, 80], [70, 50], [100, 92], [134, 30], [168, 108], [204, 18], [232, 112], [268, 30]], "l": [{ "a": [70, 50, 204, 18] }, { "a": [100, 92, 232, 112] }], "t": [{ "x": 140, "y": 142, "s": "Broadening Top (Megaphone)", "c": "sub" }] }, "def": "Broadening top atau megaphone terbentuk setelah tren naik dengan ayunan yang makin melebar: puncak makin tinggi dan lembah makin rendah. Breakout bisa terjadi ke atas atau ke bawah.", "rules": ["Muncul setelah tren naik.", "Minimal dua puncak yang makin tinggi dan dua lembah yang makin rendah.", "Garis tren atas menanjak, garis tren bawah menurun."], "entry": "Ikuti arah breakout setelah close di luar salah satu garis tren.", "sl": "Di sisi berlawanan pola.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 18%/27%, kenaikan/penurunan rata-rata 42%/13%, throwback/pullback 67%/67%, mencapai target 66%/42%.", "trap": "Trading di tengah pola saat ayunan melebar dan tidak terduga.", "src": "ThePatternSite \u2013 Broadening Tops", "url": "https://thepatternsite.com/bt.html", "kw": "broadening megaphone melebar" }, { "id": "cp-broad-bottom", "name": "Broadening Bottom (Dasar Melebar)", "bias": "bilateral", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 28], [40, 68], [70, 98], [100, 56], [134, 118], [168, 40], [204, 130], [232, 36], [268, 118]], "l": [{ "a": [70, 98, 204, 130] }, { "a": [100, 56, 232, 36] }], "t": [{ "x": 140, "y": 14, "s": "Broadening Bottom", "c": "sub" }] }, "def": "Broadening bottom mirip broadening top tetapi muncul setelah tren turun. Ayunan melebar dengan puncak makin tinggi dan lembah makin rendah, menandakan pasar yang makin tidak menentu.", "rules": ["Muncul setelah tren turun.", "Puncak makin tinggi dan lembah makin rendah.", "Breakout bisa ke atas atau ke bawah."], "entry": "Ikuti arah breakout setelah close di luar garis tren.", "sl": "Di sisi berlawanan pola.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 16%; 26%, kenaikan/penurunan rata-rata 45%; 15%, throwback/pullback 69%; 62%, mencapai target 65%; 41%.", "trap": "Menganggap pola ini pasti berbalik naik.", "src": "ThePatternSite \u2013 Broadening Bottoms", "url": "https://thepatternsite.com/broadb.html", "kw": "broadening bottom" }, { "id": "cp-pipe-top", "name": "Pipe Top (Puncak Pipa)", "bias": "bearish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "k": [[30, 120, 100, 96, 124, 9], [55, 100, 80, 76, 104, 9], [80, 80, 60, 56, 84, 9], [105, 60, 44, 40, 64, 9], [135, 40, 26, 16, 46, 12], [155, 26, 42, 18, 48, 12], [185, 50, 70, 46, 74, 9], [210, 70, 92, 66, 96, 9], [235, 92, 112, 88, 116, 9], [258, 112, 126, 108, 130, 9]], "t": [{ "x": 145, "y": 12, "s": "Pipe", "c": "bear" }] }, "def": "Pipe top adalah pola pembalikan di grafik mingguan yang dibentuk dua bar bersebelahan dengan lonjakan tinggi yang menonjol di atas bar sekitarnya, seperti dua pipa. Pola muncul setelah tren naik.", "rules": ["Dua bar mingguan bersebelahan dengan high yang hampir sama.", "Kedua bar menonjol di atas bar di sekitarnya.", "Muncul setelah tren naik."], "entry": "Jual setelah harga turun di bawah low kedua bar pipa.", "sl": "Di atas high pipa.", "tp": "Support berikutnya di bawah.", "stats": "Statistik Bulkowski (ThePatternSite), skala mingguan: break even failure rate 13%, penurunan rata-rata 19%, mencapai target harga 54%, peringkat 1 dari 2.", "trap": "Memakai pola ini di grafik harian padahal statistiknya berbasis skala mingguan.", "src": "ThePatternSite \u2013 Pipe Tops", "url": "https://thepatternsite.com/pipet.html", "kw": "pipe pipa" }, { "id": "cp-pipe-bottom", "name": "Pipe Bottom (Dasar Pipa)", "bias": "bullish", "type": "Reversal", "group": "Pola Pembalikan (Reversal)", "d": { "k": [[30, 26, 46, 22, 50, 9], [55, 46, 66, 42, 70, 9], [80, 66, 86, 62, 90, 9], [105, 86, 102, 82, 106, 9], [135, 104, 120, 100, 134, 12], [155, 120, 106, 102, 132, 12], [185, 98, 80, 76, 102, 9], [210, 80, 60, 56, 84, 9], [235, 60, 44, 40, 64, 9], [258, 44, 30, 26, 48, 9]], "t": [{ "x": 145, "y": 146, "s": "Pipe", "c": "bull" }] }, "def": "Pipe bottom adalah pola pembalikan mingguan dengan dua bar bersebelahan yang memiliki low hampir sama dan menonjol di bawah bar sekitarnya. Pola muncul setelah tren turun.", "rules": ["Dua bar mingguan bersebelahan dengan low hampir sama.", "Kedua bar menonjol di bawah bar sekitarnya.", "Muncul setelah tren turun."], "entry": "Beli setelah harga naik di atas high kedua bar pipa.", "sl": "Di bawah low pipa.", "tp": "Resistance berikutnya di atas.", "stats": "Statistik Bulkowski (ThePatternSite), skala mingguan: break even failure rate 8%, kenaikan rata-rata 54%, mencapai target harga 77%, peringkat terakhir (3 dari 3).", "trap": "Mengabaikan konteks skala mingguan.", "src": "ThePatternSite \u2013 Pipe Bottoms", "url": "https://thepatternsite.com/pipeb.html", "kw": "pipe pipa" }, { "id": "cp-dead-cat", "name": "Dead Cat Bounce (Pantulan Kucing Mati)", "bias": "bearish", "type": "Reversal / Event", "group": "Pola Pembalikan (Reversal)", "d": { "p": [[8, 24], [50, 30], [80, 40], [98, 44]], "k": [[100, 44, 78, 38, 82, 14], [116, 94, 122, 90, 128, 14]], "t": [{ "x": 108, "y": 92, "s": "Gap", "c": "bear", "a": "middle", "z": 8.5 }, { "x": 176, "y": 72, "s": "Bounce", "c": "sub" }, { "x": 262, "y": 126, "s": "Turun lagi", "c": "bear", "a": "end", "z": 8.5 }], "p2": [[120, 124], [150, 110], [176, 88], [196, 80], [214, 92], [236, 112], [262, 134]] }, "def": "Dead-cat bounce adalah pola peristiwa: harga turun dramatis, lalu memantul sebentar sebelum melanjutkan penurunan dengan laju lebih santai. Biasanya dipicu kejadian besar seperti laporan buruk.", "rules": ["Harga biasanya gap turun, ditutup 15% sampai 70% lebih rendah dari hari sebelumnya.", "Setelah penurunan, harga memantul.", "Setelah pantulan selesai, harga kembali turun."], "entry": "Hindari membeli pantulan; trader agresif dapat menjual saat pantulan melemah.", "sl": "Di atas puncak pantulan untuk posisi jual.", "tp": "Level dasar setelah event, sering lebih rendah.", "stats": "Statistik Bulkowski (ThePatternSite): penurunan event rata-rata 31% dari close sebelum event ke dasar tren; tinggi pantulan rata-rata 28% dalam 23 hari; setelah pantulan harga turun rata-rata 30% dalam 49 hari.", "trap": "Mengira pantulan sebagai awal pemulihan dan membeli terlalu cepat.", "src": "ThePatternSite \u2013 Dead-Cat Bounce", "url": "https://thepatternsite.com/dcb.html", "kw": "dead cat bounce" }, { "id": "cp-cup", "name": "Cup & Handle (Cangkir dan Gagang)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[20, 44], [23.1, 48], [27.4, 53.5], [32.5, 60], [38.1, 67], [44.1, 73.8], [50, 80], [56.1, 85.8], [62.6, 91.8], [69.4, 97.6], [76.3, 103.1], [83.2, 108], [90, 112], [96.7, 115.2], [103.3, 117.8], [110, 119.8], [116.7, 121.1], [123.3, 121.9], [130, 122], [136.7, 121.5], [143.5, 120.4], [150.2, 118.6], [157, 116.3], [163.6, 113.4], [170, 110], [176.4, 105.8], [182.9, 100.8], [189.2, 95.2], [195.3, 89.4], [201, 83.6], [206, 78], [210.5, 72.3], [214.6, 66.1], [218.2, 60], [221.4, 54.3], [224, 49.5], [226, 46], [236, 60], [248, 68], [258, 50], [274, 22]], "l": [{ "a": [14, 45, 240, 45], "c": "bull" }], "t": [{ "x": 130, "y": 138, "s": "Cup", "c": "sub" }, { "x": 244, "y": 80, "s": "Handle", "c": "sub" }], "a": [{ "a": [258, 40, 274, 20], "c": "bull" }] }, "def": "Cup with handle berbentuk cangkir membulat dengan gagang kecil di sisi kanan. Pola terkonfirmasi saat harga menembus ke atas bibir cangkir.", "rules": ["Cangkir berbentuk U, bukan V.", "Cangkir harus memiliki gagang di sisi kanan; gagang minimal 1 minggu dan terbentuk di paruh atas cangkir.", "Durasi cangkir 7 sampai 65 minggu (fleksibel).", "Bibir cangkir berada di harga yang mirip."], "entry": "Beli saat close di atas bibir kanan cangkir.", "sl": "Di bawah dasar gagang.", "tp": "Tinggi cangkir diproyeksikan ke atas dari titik breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 5%, kenaikan rata-rata 54%, throwback rate 62%, mencapai target harga 61%, peringkat 3 dari 39.", "trap": "Membeli saat gagang masih terbentuk atau cangkir berbentuk V.", "src": "ThePatternSite \u2013 Cup with Handle", "url": "https://thepatternsite.com/cup.html", "kw": "cup handle cangkir" }, { "id": "cp-icup", "name": "Inverted Cup & Handle (Cangkir dan Gagang Terbalik)", "bias": "bearish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[20, 104], [23.1, 100], [27.4, 94.5], [32.5, 88], [38.1, 81], [44.1, 74.2], [50, 68], [56.1, 62.2], [62.6, 56.2], [69.4, 50.4], [76.3, 44.9], [83.2, 40], [90, 36], [96.7, 32.8], [103.3, 30.2], [110, 28.2], [116.7, 26.9], [123.3, 26.1], [130, 26], [136.7, 26.5], [143.5, 27.6], [150.2, 29.4], [157, 31.7], [163.6, 34.6], [170, 38], [176.4, 42.2], [182.9, 47.2], [189.2, 52.8], [195.3, 58.6], [201, 64.4], [206, 70], [210.5, 75.7], [214.6, 81.9], [218.2, 88], [221.4, 93.7], [224, 98.5], [226, 102], [236, 88], [248, 80], [258, 98], [274, 130]], "l": [{ "a": [14, 103, 240, 103], "c": "bear" }], "t": [{ "x": 130, "y": 16, "s": "Inverted Cup", "c": "sub" }, { "x": 244, "y": 70, "s": "Handle", "c": "sub" }], "a": [{ "a": [258, 108, 274, 130], "c": "bear" }] }, "def": "Inverted cup with handle adalah cangkir terbalik (membulat di atas) dengan gagang kecil di kanan. Pola bearish ini terkonfirmasi saat harga ditutup di bawah bibir cangkir.", "rules": ["Cangkir terbalik membulat.", "Ada gagang di sisi kanan.", "Konfirmasi: close di bawah bibir pola."], "entry": "Jual saat close di bawah bibir cangkir.", "sl": "Di atas puncak gagang.", "tp": "Tinggi cangkir diproyeksikan ke bawah.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 18%, penurunan rata-rata 17%, pullback rate 67%, mencapai target harga 62%, peringkat 6 dari 36.", "trap": "Menjual sebelum breakdown terkonfirmasi.", "src": "ThePatternSite \u2013 Inverted Cup with Handle", "url": "https://thepatternsite.com/icup.html", "kw": "inverted cup" }, { "id": "cp-bull-flag", "name": "Bull Flag (Bendera Bullish)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 134], [60, 40], [80, 56], [100, 44], [120, 62], [140, 50], [160, 68], [186, 40], [230, 20], [270, 12]], "l": [{ "a": [60, 40, 164, 70] }, { "a": [80, 56, 170, 80] }], "t": [{ "x": 36, "y": 90, "s": "Tiang", "c": "sub" }, { "x": 124, "y": 32, "s": "Bull Flag", "c": "bull" }], "a": [{ "a": [170, 56, 200, 28], "c": "bull" }] }, "def": "Bull flag adalah konsolidasi kecil berbentuk persegi panjang miring setelah kenaikan tajam (tiang bendera). Harga biasanya melanjutkan kenaikan setelah breakout ke atas.", "rules": ["Ada tiang bendera: kenaikan tajam dan cepat.", "Bendera berbentuk persegi kecil, sering miring melawan tren.", "Bendera berdurasi kurang dari 3 minggu; lebih lama berarti rectangle atau channel."], "entry": "Beli saat breakout di atas garis atas bendera.", "sl": "Di bawah garis bawah bendera.", "tp": "Panjang tiang diproyeksikan dari titik breakout.", "stats": "Statistik Bulkowski (ThePatternSite) untuk flags: break even failure rate 44% (breakout naik) / 45% (turun), kenaikan/penurunan rata-rata 9%/8%; hasil diukur pada swing jangka pendek sehingga tidak diberi peringkat.", "trap": "Menganggap konsolidasi panjang sebagai flag.", "src": "ThePatternSite \u2013 Flags", "url": "https://thepatternsite.com/flags.html", "kw": "bull flag bendera" }, { "id": "cp-bear-flag", "name": "Bear Flag (Bendera Bearish)", "bias": "bearish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 14], [60, 108], [80, 92], [100, 104], [120, 86], [140, 98], [160, 80], [186, 108], [230, 128], [270, 136]], "l": [{ "a": [60, 108, 164, 78] }, { "a": [80, 92, 170, 68] }], "t": [{ "x": 36, "y": 60, "s": "Tiang", "c": "sub" }, { "x": 124, "y": 124, "s": "Bear Flag", "c": "bear" }], "a": [{ "a": [170, 92, 200, 120], "c": "bear" }] }, "def": "Bear flag adalah konsolidasi kecil miring ke atas setelah penurunan tajam. Harga biasanya melanjutkan penurunan setelah breakdown.", "rules": ["Ada tiang berupa penurunan tajam.", "Bendera miring melawan tren turun.", "Durasi kurang dari 3 minggu."], "entry": "Jual saat breakdown di bawah garis bawah bendera.", "sl": "Di atas garis atas bendera.", "tp": "Panjang tiang diproyeksikan ke bawah dari titik breakdown.", "stats": "Statistik Bulkowski (ThePatternSite) untuk flags: break even failure rate 45% untuk breakout turun, penurunan rata-rata 8% (swing jangka pendek).", "trap": "Menjual saat bendera ternyata berbalik naik.", "src": "ThePatternSite \u2013 Flags", "url": "https://thepatternsite.com/flags.html", "kw": "bear flag bendera" }, { "id": "cp-htf", "name": "High & Tight Flag (Bendera Tinggi dan Ketat)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 136], [70, 22], [90, 34], [108, 24], [126, 38], [144, 30], [162, 42], [186, 24], [230, 14], [270, 10]], "l": [{ "a": [70, 22, 166, 44] }, { "a": [90, 34, 172, 50] }], "t": [{ "x": 40, "y": 80, "s": "Lonjakan \u2265 90%", "c": "sub" }, { "x": 130, "y": 16, "s": "High & Tight", "c": "bull" }] }, "def": "High and tight flag adalah flag yang didahului lonjakan harga sangat besar dan hampir vertikal, diikuti konsolidasi yang relatif sempit. Pola ini merupakan salah satu pola momentum yang dipantau trader pertumbuhan.", "rules": ["Kenaikan tajam yang sangat besar mendahului pola.", "Konsolidasi setelahnya relatif ketat.", "Breakout ke atas melanjutkan kenaikan."], "entry": "Beli saat breakout di atas area konsolidasi.", "sl": "Di bawah dasar konsolidasi.", "tp": "Kelanjutan momentum; target mengikuti swing.", "stats": "Statistik Bulkowski (ThePatternSite), bull market: break even failure rate 15%, kenaikan rata-rata 39%, throwback rate 67%, mencapai target harga 82%, peringkat 30 dari 39.", "trap": "Mengejar harga setelah breakout yang sudah jauh.", "src": "ThePatternSite \u2013 High and Tight Flags", "url": "https://thepatternsite.com/htf.html", "kw": "high tight flag" }, { "id": "cp-bull-pennant", "name": "Bull Pennant (Panji Bullish)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 132], [64, 44], [86, 66], [104, 50], [122, 66], [140, 56], [156, 66], [170, 60], [196, 36], [240, 20], [270, 14]], "l": [{ "a": [64, 44, 172, 60] }, { "a": [86, 66, 172, 62] }], "t": [{ "x": 36, "y": 90, "s": "Tiang", "c": "sub" }, { "x": 120, "y": 36, "s": "Pennant", "c": "bull" }], "a": [{ "a": [176, 52, 206, 28], "c": "bull" }] }, "def": "Bull pennant adalah konsolidasi kecil berbentuk segitiga simetris setelah kenaikan tajam. Berbeda dari flag yang berupa channel paralel, pennant menyempit.", "rules": ["Ada tiang kenaikan tajam.", "Konsolidasi menyempit berbentuk segitiga kecil.", "Durasi pendek."], "entry": "Beli saat breakout di atas garis atas pennant.", "sl": "Di bawah garis bawah pennant.", "tp": "Panjang tiang diproyeksikan dari breakout.", "stats": "Statistik Bulkowski (ThePatternSite) untuk pennants: break even failure rate 54% (naik/turun), kenaikan/penurunan rata-rata 7%/6%, mencapai target 35%/32%.", "trap": "Bulkowski mencatat pennant memiliki failure rate tinggi; tunggu konfirmasi.", "src": "ThePatternSite \u2013 Pennants", "url": "https://thepatternsite.com/pennants.html", "kw": "pennant panji" }, { "id": "cp-bear-pennant", "name": "Bear Pennant (Panji Bearish)", "bias": "bearish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 16], [64, 104], [86, 82], [104, 98], [122, 82], [140, 94], [156, 84], [170, 90], [196, 114], [240, 130], [270, 136]], "l": [{ "a": [64, 104, 172, 90] }, { "a": [86, 82, 172, 88] }], "t": [{ "x": 36, "y": 60, "s": "Tiang", "c": "sub" }, { "x": 120, "y": 118, "s": "Pennant", "c": "bear" }], "a": [{ "a": [176, 98, 206, 122], "c": "bear" }] }, "def": "Bear pennant adalah konsolidasi kecil menyempit setelah penurunan tajam. Breakdown ke bawah biasanya melanjutkan tren turun.", "rules": ["Ada tiang penurunan tajam.", "Konsolidasi segitiga kecil yang menyempit.", "Durasi pendek."], "entry": "Jual saat breakdown di bawah garis bawah pennant.", "sl": "Di atas garis atas pennant.", "tp": "Panjang tiang diproyeksikan ke bawah.", "stats": "Statistik Bulkowski (ThePatternSite) untuk pennants: break even failure rate 54% untuk breakout turun, penurunan rata-rata 6%.", "trap": "Failure rate tinggi; jangan masuk sebelum breakdown.", "src": "ThePatternSite \u2013 Pennants", "url": "https://thepatternsite.com/pennants.html", "kw": "pennant panji" }, { "id": "cp-asc-tri", "name": "Ascending Triangle (Segitiga Menaik)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 124], [40, 92], [66, 44], [96, 78], [124, 44], [154, 66], [180, 44], [206, 56], [232, 44], [268, 16]], "l": [{ "a": [60, 44, 240, 44], "s": 1, "c": "bear" }, { "a": [40, 92, 232, 58], "c": "bull" }], "t": [{ "x": 150, "y": 36, "s": "Resistance datar", "c": "bear" }, { "x": 150, "y": 86, "s": "Support menaik", "c": "bull" }], "a": [{ "a": [236, 40, 262, 18], "c": "bull" }] }, "def": "Ascending triangle dibatasi garis atas mendatar dan garis bawah yang menanjak. Harga biasanya breakout ke atas, tetapi bisa juga turun.", "rules": ["Garis tren atas horizontal, garis bawah menanjak.", "Harga harus menyeberang dari satu garis ke garis lain.", "Salah satu garis disentuh minimal tiga kali dan garis lain minimal dua kali."], "entry": "Beli saat close di atas resistance datar.", "sl": "Di bawah garis bawah yang menanjak.", "tp": "Tinggi pola diproyeksikan ke atas dari breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 17%/38%, kenaikan/penurunan rata-rata 43%/13%, throwback/pullback 64%/63%, mencapai target 70%/44%.", "trap": "Membeli sebelum breakout; breakout turun memiliki failure rate lebih tinggi.", "src": "ThePatternSite \u2013 Ascending Triangles", "url": "https://thepatternsite.com/at.html", "kw": "ascending triangle segitiga menaik" }, { "id": "cp-desc-tri", "name": "Descending Triangle (Segitiga Menurun)", "bias": "bearish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 24], [40, 56], [66, 104], [96, 70], [124, 104], [154, 82], [180, 104], [206, 92], [232, 104], [268, 132]], "l": [{ "a": [60, 104, 240, 104], "s": 1, "c": "bull" }, { "a": [40, 56, 232, 90], "c": "bear" }], "t": [{ "x": 150, "y": 118, "s": "Support datar", "c": "bull" }, { "x": 150, "y": 62, "s": "Resistance menurun", "c": "bear" }], "a": [{ "a": [236, 108, 262, 130], "c": "bear" }] }, "def": "Descending triangle dibatasi garis bawah mendatar dan garis atas yang menurun. Breakout bisa ke atas atau ke bawah; Bulkowski mencatat breakout naik terjadi 53% kasus.", "rules": ["Garis bawah horizontal, garis atas menurun.", "Salah satu garis disentuh minimal tiga kali dan yang lain minimal dua kali.", "Harga harus menyeberangi pola dari garis ke garis."], "entry": "Ikuti arah breakout setelah close di luar pola.", "sl": "Di sisi berlawanan.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 22%/23%, kenaikan/penurunan rata-rata 38%/15%, throwback/pullback 60%/58%, mencapai target 64%/50%.", "trap": "Menganggap descending triangle selalu breakdown.", "src": "ThePatternSite \u2013 Descending Triangles", "url": "https://thepatternsite.com/dt.html", "kw": "descending triangle" }, { "id": "cp-sym-tri", "name": "Symmetrical Triangle (Segitiga Simetris)", "bias": "bilateral", "type": "Bilateral", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 120], [40, 76], [66, 30], [96, 100], [126, 46], [156, 86], [184, 58], [210, 76], [236, 66], [270, 24]], "l": [{ "a": [66, 30, 240, 64] }, { "a": [96, 100, 240, 68] }], "t": [{ "x": 150, "y": 16, "s": "Symmetrical Triangle", "c": "sub" }], "a": [{ "a": [242, 60, 266, 26], "c": "bull" }] }, "def": "Symmetrical triangle dibentuk oleh garis atas yang menurun dan garis bawah yang menaik sehingga menyempit. Breakout dapat terjadi ke dua arah.", "rules": ["Dua garis tren konvergen.", "Harga menyeberangi pola dan mengisinya.", "Breakout dua arah."], "entry": "Ikuti arah breakout setelah close di luar garis tren.", "sl": "Di sisi berlawanan.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 25%/37%, kenaikan/penurunan rata-rata 34%/12%, throwback/pullback 62%/65%, mencapai target 58%/36%.", "trap": "Menebak arah breakout sebelum terjadi.", "src": "ThePatternSite \u2013 Symmetrical Triangles", "url": "https://thepatternsite.com/st.html", "kw": "symmetrical triangle" }, { "id": "cp-rect-top", "name": "Rectangle Top (Persegi Panjang di Puncak)", "bias": "bilateral", "type": "Bilateral", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 130], [40, 90], [66, 44], [100, 88], [130, 44], [164, 88], [196, 44], [222, 88], [250, 44], [274, 18]], "l": [{ "a": [60, 44, 256, 44], "s": 1, "c": "bear" }, { "a": [94, 88, 240, 88], "s": 1, "c": "bull" }], "t": [{ "x": 150, "y": 36, "s": "Resistance", "c": "bear" }, { "x": 150, "y": 102, "s": "Support", "c": "bull" }], "a": [{ "a": [252, 40, 272, 18], "c": "bull" }] }, "def": "Rectangle top adalah trading range mendatar setelah tren naik, dibatasi resistance dan support horizontal. Breakout bisa terjadi ke atas (kelanjutan) atau ke bawah (pembalikan).", "rules": ["Dua garis horizontal sejajar.", "Harga bergerak bolak-balik di antara keduanya.", "Muncul setelah tren naik."], "entry": "Ikuti arah breakout setelah close di luar rectangle.", "sl": "Di sisi berlawanan rectangle.", "tp": "Tinggi rectangle diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 15%/34%, kenaikan/penurunan rata-rata 51%/13%, throwback/pullback 66%/64%, mencapai target 78%/54%, peringkat breakout naik 4 dari 39.", "trap": "Trading breakout palsu di dalam range.", "src": "ThePatternSite \u2013 Rectangle Tops", "url": "https://thepatternsite.com/recttops.html", "kw": "rectangle persegi" }, { "id": "cp-rect-bottom", "name": "Rectangle Bottom (Persegi Panjang di Dasar)", "bias": "bilateral", "type": "Bilateral", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 18], [40, 58], [66, 104], [100, 60], [130, 104], [164, 60], [196, 104], [222, 60], [250, 104], [274, 130]], "l": [{ "a": [94, 60, 240, 60], "s": 1, "c": "bear" }, { "a": [60, 104, 256, 104], "s": 1, "c": "bull" }], "t": [{ "x": 150, "y": 52, "s": "Resistance", "c": "bear" }, { "x": 150, "y": 118, "s": "Support", "c": "bull" }], "a": [{ "a": [252, 108, 272, 130], "c": "bear" }] }, "def": "Rectangle bottom adalah trading range mendatar setelah tren turun. Breakout ke bawah melanjutkan penurunan, sedangkan breakout ke atas menandai pembalikan.", "rules": ["Dua garis horizontal sejajar.", "Muncul setelah tren turun.", "Breakout dua arah."], "entry": "Ikuti arah breakout setelah close di luar rectangle.", "sl": "Di sisi berlawanan rectangle.", "tp": "Tinggi rectangle diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 15%/24%, kenaikan/penurunan rata-rata 48%/16%, throwback/pullback 64%/66%, mencapai target 79%/55%.", "trap": "Masuk di tengah range tanpa rencana.", "src": "ThePatternSite \u2013 Rectangle Bottoms", "url": "https://thepatternsite.com/rectbots.html", "kw": "rectangle persegi" }, { "id": "cp-rabfa", "name": "Right-Angled & Ascending Broadening (Pelebaran Siku-siku Menaik)", "bias": "bilateral", "type": "Bilateral", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 120], [40, 86], [70, 44], [104, 66], [136, 34], [172, 86], [208, 22], [238, 100], [270, 30]], "l": [{ "a": [66, 44, 214, 20] }, { "a": [60, 88, 244, 88], "s": 1, "c": "bull" }], "t": [{ "x": 140, "y": 140, "s": "Right-Angled Broadening Ascending", "c": "sub" }] }, "def": "Pola pelebaran siku-siku dengan garis bawah mendatar dan garis atas yang menanjak, sehingga ayunan makin melebar ke kanan. Breakout bisa ke atas atau ke bawah.", "rules": ["Garis bawah horizontal.", "Garis atas menanjak; puncak makin tinggi.", "Breakout dua arah."], "entry": "Ikuti arah breakout setelah close di luar pola.", "sl": "Di sisi berlawanan.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 15%/28%, kenaikan/penurunan rata-rata 43%/14%, throwback/pullback 68%/63%, mencapai target 67%/40%.", "trap": "Salah menggambar garis bawah yang tidak benar-benar horizontal.", "src": "ThePatternSite \u2013 Right-Angled & Ascending Broadening", "url": "https://thepatternsite.com/rabfa.html", "kw": "broadening right angled" }, { "id": "cp-rabfd", "name": "Right-Angled & Descending Broadening (Pelebaran Siku-siku Menurun)", "bias": "bilateral", "type": "Bilateral", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 28], [40, 62], [70, 104], [104, 82], [136, 114], [172, 62], [208, 126], [238, 48], [270, 118]], "l": [{ "a": [60, 60, 244, 60], "s": 1, "c": "bear" }, { "a": [66, 104, 214, 128] }], "t": [{ "x": 140, "y": 14, "s": "Right-Angled Broadening Descending", "c": "sub" }] }, "def": "Pola pelebaran siku-siku dengan garis atas mendatar dan garis bawah yang menurun. Ayunan melebar ke kanan dan breakout bisa terjadi ke dua arah.", "rules": ["Garis atas horizontal.", "Garis bawah menurun; lembah makin rendah.", "Breakout dua arah."], "entry": "Ikuti arah breakout setelah close di luar pola.", "sl": "Di sisi berlawanan.", "tp": "Tinggi pola diproyeksikan searah breakout.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 21%/23%, kenaikan/penurunan rata-rata 43%/15%, throwback/pullback 64%/69%, mencapai target 65%; 51%.", "trap": "Menganggap support menurun sebagai dasar yang kuat.", "src": "ThePatternSite \u2013 Right-Angled & Descending Broadening", "url": "https://thepatternsite.com/rabfd.html", "kw": "broadening right angled" }, { "id": "cp-mm-up", "name": "Measured Move Up (Gerakan Terukur Naik)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 124], [70, 56], [120, 84], [140, 80], [170, 88], [230, 22], [270, 40]], "l": [{ "a": [70, 56, 150, 56], "c": "faint" }, { "a": [10, 124, 60, 124], "c": "faint" }], "t": [{ "x": 70, "y": 48, "s": "Kaki 1", "c": "sub" }, { "x": 150, "y": 100, "s": "Koreksi", "c": "sub" }, { "x": 230, "y": 14, "s": "Kaki 2", "c": "sub" }] }, "def": "Measured move up terdiri dari kenaikan pertama, koreksi, lalu kenaikan kedua yang kira-kira sama panjang dengan kenaikan pertama. Pola ini dipakai untuk memproyeksikan target.", "rules": ["Kaki pertama naik.", "Koreksi di tengah.", "Kaki kedua kira-kira sama panjang dengan kaki pertama."], "entry": "Beli saat harga keluar dari koreksi ke atas.", "sl": "Di bawah dasar koreksi.", "tp": "Panjang kaki pertama diproyeksikan dari akhir koreksi.", "stats": "Statistik Bulkowski (ThePatternSite): mencapai target harga 60%, tidak diberi peringkat karena sifat polanya.", "trap": "Menganggap kaki kedua pasti sama panjang.", "src": "ThePatternSite \u2013 Measured Move Up", "url": "https://thepatternsite.com/mmu.html", "kw": "measured move" }, { "id": "cp-mm-down", "name": "Measured Move Down (Gerakan Terukur Turun)", "bias": "bearish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[10, 24], [70, 92], [120, 64], [140, 68], [170, 60], [230, 126], [270, 108]], "l": [{ "a": [70, 92, 150, 92], "c": "faint" }], "t": [{ "x": 70, "y": 104, "s": "Kaki 1", "c": "sub" }, { "x": 150, "y": 52, "s": "Koreksi", "c": "sub" }, { "x": 230, "y": 138, "s": "Kaki 2", "c": "sub" }] }, "def": "Measured move down terdiri dari penurunan pertama, koreksi naik, lalu penurunan kedua yang kira-kira sama panjang dengan penurunan pertama.", "rules": ["Kaki pertama turun.", "Koreksi naik di tengah.", "Kaki kedua kira-kira sama panjang dengan kaki pertama."], "entry": "Jual saat harga keluar dari koreksi ke bawah.", "sl": "Di atas puncak koreksi.", "tp": "Panjang kaki pertama diproyeksikan ke bawah dari akhir koreksi.", "stats": "Statistik Bulkowski (ThePatternSite): mencapai target harga 43%, tidak diberi peringkat.", "trap": "Menahan posisi jual setelah target terukur tercapai.", "src": "ThePatternSite \u2013 Measured Move Down", "url": "https://thepatternsite.com/mmd.html", "kw": "measured move" }, { "id": "cp-asc-scallop", "name": "Ascending Scallop (Kerang Menaik)", "bias": "bullish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 130], [30, 110], [33.3, 104.8], [37.8, 97], [43.1, 88.1], [48.9, 79.6], [54.7, 73.1], [60, 70], [64.9, 71.2], [69.6, 75.5], [74.4, 81.8], [79.3, 88.7], [84.4, 95.2], [90, 100], [96.1, 103.4], [102.6, 106.4], [109.4, 108.9], [116.3, 110.7], [123.2, 111.8], [130, 112], [136.8, 111.2], [143.7, 109.5], [150.6, 107], [157.4, 103.9], [163.9, 100.1], [170, 96], [175.9, 90.7], [181.9, 84.1], [187.5, 77], [192.6, 70.1], [196.9, 64.1], [200, 60], [214, 44], [240, 26], [270, 16]], "l": [{ "a": [50, 62, 214, 62], "c": "bull" }], "t": [{ "x": 130, "y": 128, "s": "Scallop (J)", "c": "sub" }], "a": [{ "a": [216, 54, 240, 30], "c": "bull" }] }, "def": "Ascending scallop berbentuk huruf J: harga turun membulat lalu naik kembali dan membentuk puncak yang lebih tinggi dari awal. Pola biasanya berulang menanjak.", "rules": ["Bentuk J atau mangkuk.", "Akhir pola lebih tinggi dari awal.", "Breakout di atas puncak awal/akhir pola."], "entry": "Beli saat breakout di atas bibir scallop.", "sl": "Di bawah dasar scallop.", "tp": "Tinggi pola diproyeksikan ke atas.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 11%/23%, kenaikan/penurunan rata-rata 42%/15%, throwback/pullback 68%/64%, mencapai target 62%/29%.", "trap": "Salah mengenali bentuk J yang tidak membulat.", "src": "ThePatternSite \u2013 Ascending Scallops", "url": "https://thepatternsite.com/ascscallop.html", "kw": "scallop kerang" }, { "id": "cp-desc-scallop", "name": "Descending Scallop (Kerang Menurun)", "bias": "bearish", "type": "Continuation", "group": "Pola Kelanjutan & Bilateral", "d": { "p": [[8, 20], [30, 40], [34.4, 47.1], [40.4, 57.3], [47.5, 69.1], [55.2, 81.2], [62.9, 92], [70, 100], [76.7, 105.3], [83.3, 109.1], [90, 111.6], [96.7, 113.1], [103.3, 113.8], [110, 114], [116.7, 113.6], [123.3, 112.4], [130, 110.4], [136.7, 107.6], [143.3, 104.2], [150, 100], [156.8, 94.6], [163.7, 87.7], [170.6, 80.1], [177.4, 72.5], [183.9, 65.6], [190, 60], [195.9, 55.8], [201.9, 52.3], [207.5, 49.5], [212.6, 47.3], [216.9, 45.5], [220, 44], [236, 70], [252, 100], [270, 130]], "l": [{ "a": [20, 112, 200, 112], "c": "bear" }], "t": [{ "x": 110, "y": 130, "s": "Scallop", "c": "sub" }], "a": [{ "a": [230, 80, 256, 120], "c": "bear" }] }, "def": "Descending scallop adalah pola membulat yang menurun, dengan akhir pola lebih rendah dari awalnya. Pola ini cenderung berulang menurun.", "rules": ["Bentuk membulat.", "Akhir pola lebih rendah dari awal.", "Breakdown di bawah dasar pola."], "entry": "Jual saat breakdown di bawah dasar scallop.", "sl": "Di atas puncak scallop.", "tp": "Tinggi pola diproyeksikan ke bawah.", "stats": "Statistik Bulkowski (ThePatternSite), bull market, breakout naik/turun: break even failure rate 14%/18%, kenaikan/penurunan rata-rata 39%/16%, throwback/pullback 67%/65%, mencapai target 52%/34%.", "trap": "Menganggap pembulatan sebagai dasar pembalikan.", "src": "ThePatternSite \u2013 Descending Scallops", "url": "https://thepatternsite.com/descscallops.html", "kw": "scallop kerang" }];
const META = { "num": 3, "title": "Kategori 3: Chart Pattern Klasik & Statistik Bulkowski", "summary": "Pola chart pembalikan dan kelanjutan klasik, disertai statistik kinerja hasil riset Thomas Bulkowski di ThePatternSite.", "intro": "Pola chart pembalikan dan kelanjutan klasik, disertai statistik kinerja hasil riset Thomas Bulkowski di ThePatternSite.", "bulk": 40 };
const NAV = { "hub": "./2835f961-ad34-46a3-8ecc-06e374ed4eef.html", "prev": { "href": "./231724ca-9b31-4b50-8595-3227b7b95591.html", "label": "Harmonic" }, "next": { "href": "./e92a511b-bf65-426e-a144-91cb9cc3d477.html", "label": "Candlestick" } };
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
