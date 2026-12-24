globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const STATE = (
  /*STATE-START*/
  {
    "schemaVersion": 1,
    "day": 2,
    "date": "2026-12-24",
    "islandName": "Pulau Karang",
    "zones": [
      {
        "id": "pantai",
        "name": "Pantai & Laguna",
        "short": "Pantai",
        "desc": "Pasir putih tempat mereka mendarat, dengan tanah lapang untuk rapat Kerang."
      },
      {
        "id": "scar",
        "name": "The Scar",
        "short": "The Scar",
        "desc": "Bekas jalur pesawat yang membelah hutan, penuh puing logam, kain, dan koper."
      },
      {
        "id": "hutan",
        "name": "Hutan Tropis",
        "short": "Hutan",
        "desc": "Buah liar, kayu, babi hutan, dan asal rumor tentang Si Makhluk."
      },
      {
        "id": "gunung",
        "name": "Puncak Gunung",
        "short": "Puncak",
        "desc": "Titik tertinggi pulau, tempat api sinyal dijaga."
      },
      {
        "id": "castle_rock",
        "name": "Castle Rock",
        "short": "Castle Rock",
        "desc": "Tebing karang di ujung pulau, benteng alami dengan satu jalan naik."
      },
      {
        "id": "sungai",
        "name": "Sungai & Mata Air",
        "short": "Sungai",
        "desc": "Satu-satunya sumber air tawar yang sudah diketahui, di tepi hutan."
      }
    ],
    "metrics": {
      "alive": 24,
      "order": 66,
      "signalFire": "Redup",
      "beastFear": 44,
      "foodSupply": 68,
      "shelterCapacity": 12
    },
    "factions": [
      {
        "name": "Majelis Kerang",
        "leader": "Nara Wibisono",
        "stance": "Api sinyal, tempat berteduh, dan pembagian makanan rata didahulukan.",
        "members": 12
      },
      {
        "name": "Kelompok Pemburu",
        "leader": "Gilang Prakasa",
        "stance": "Daging, pertahanan di Castle Rock, dan hak lebih bagi yang berburu.",
        "members": 6
      },
      {
        "name": "Netral & Anak Kecil",
        "leader": "Belum ada",
        "stance": "Ingin aman, kering, dan pulang; mulai resah oleh jejak malam.",
        "members": 6
      }
    ],
    "survivors": [
      {
        "id": "s01",
        "name": "Nara Wibisono",
        "age": 15,
        "trait": "Tenang, mau mendengar",
        "role": "Ketua terpilih",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 66,
        "hunger": 32,
        "fear": 36,
        "latestAction": "Mengesahkan hukum Lumbung Bersama dan menegur Reno yang memotong pembicaraan tanpa Kerang."
      },
      {
        "id": "s02",
        "name": "Timo Halim",
        "age": 13,
        "trait": "Pemikir teliti, rabun",
        "role": "Penjaga lensa api",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 54,
        "hunger": 36,
        "fear": 48,
        "latestAction": "Mengamankan kacamata retaknya yang patah tangkai saat gubuk ambruk, lalu memeriksa jejak lumpur di dekat simpanan makanan."
      },
      {
        "id": "s03",
        "name": "Raka Samudra",
        "age": 14,
        "trait": "Penyelam berani",
        "role": "Penemu dan peniup Kerang",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 78,
        "hunger": 28,
        "fear": 26,
        "latestAction": "Menangkap kepiting karang saat surut dan membantu Bayu menegakkan Gubuk Terpal sebelum hujan reda."
      },
      {
        "id": "s04",
        "name": "Sekar Larasati",
        "age": 16,
        "trait": "Sabar dan tegas",
        "role": "Perawat darurat",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 72,
        "hunger": 34,
        "fear": 28,
        "latestAction": "Menerima kotak P3K dari Alya dan mengganti balutan kaki Mika dengan perban elastis."
      },
      {
        "id": "s05",
        "name": "Bayu Pradipta",
        "age": 15,
        "trait": "Kuat, pendiam",
        "role": "Pembangun gubuk",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 68,
        "hunger": 40,
        "fear": 24,
        "latestAction": "Menyelesaikan Gubuk Terpal tahan hujan untuk delapan orang di tengah angin kencang."
      },
      {
        "id": "s06",
        "name": "Intan Maheswari",
        "age": 12,
        "trait": "Rapi, suka mencatat",
        "role": "Juru catat",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 60,
        "hunger": 35,
        "fear": 40,
        "latestAction": "Mencatat hasil suara hukum Lumbung Bersama dan daftar makanan yang hilang malam ini."
      },
      {
        "id": "s07",
        "name": "Yoga Adinata",
        "age": 14,
        "trait": "Setia, mudah cemas",
        "role": "Penjaga api",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 46,
        "hunger": 42,
        "fear": 49,
        "latestAction": "Turun dari Puncak Gunung saat hujan deras karena panik mengira api padam, lalu merasa bersalah di depan Nara."
      },
      {
        "id": "s08",
        "name": "Laras Ningtyas",
        "age": 13,
        "trait": "Mata tajam",
        "role": "Pengintai cakrawala",
        "zone": "gunung",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 64,
        "hunger": 39,
        "fear": 34,
        "latestAction": "Tetap bertahan di puncak bersama Fajar melindungi bara api di bawah lembaran aluminium."
      },
      {
        "id": "s09",
        "name": "Fajar Nugraha",
        "age": 16,
        "trait": "Praktis",
        "role": "Koordinator api",
        "zone": "gunung",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 62,
        "hunger": 44,
        "fear": 29,
        "latestAction": "Menutup tungku dengan pelat aluminium agar sisa bara tidak mati total diguyur badai sore."
      },
      {
        "id": "s10",
        "name": "Citra Anjani",
        "age": 11,
        "trait": "Ceria, banyak tanya",
        "role": "Pembantu juru masak",
        "zone": "pantai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 68,
        "hunger": 29,
        "fear": 44,
        "latestAction": "Membantu membakar potongan keladi dan daging, lalu menenangkan anak kecil saat hujan deras."
      },
      {
        "id": "s11",
        "name": "Dimas Aryaguna",
        "age": 12,
        "trait": "Cekatan",
        "role": "Pembawa air",
        "zone": "sungai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 67,
        "hunger": 33,
        "fear": 30,
        "latestAction": "Memasang penadah air hujan dari pelat pesawat bersama Bayu dan mengisi ulang botol di mata air."
      },
      {
        "id": "s12",
        "name": "Kirana Putri",
        "age": 14,
        "trait": "Ingin tahu",
        "role": "Pemeta pulau",
        "zone": "sungai",
        "faction": "Majelis Kerang",
        "status": "hidup",
        "morale": 76,
        "hunger": 31,
        "fear": 27,
        "latestAction": "Menemukan gua karang dangkal yang kering di antara Sungai dan The Scar lalu menandainya di peta batu."
      },
      {
        "id": "s13",
        "name": "Gilang Prakasa",
        "age": 16,
        "trait": "Karismatik, keras kepala",
        "role": "Pemimpin Pemburu",
        "zone": "hutan",
        "faction": "Kelompok Pemburu",
        "status": "hidup",
        "morale": 84,
        "hunger": 24,
        "fear": 18,
        "latestAction": "Membawa pulang buruan babi hutan muda pertama, membagi potongan pertama ke Gani, dan menolak aturan Lumbung Bersama."
      },
      {
        "id": "s14",
        "name": "Arya Kusuma",
        "age": 15,
        "trait": "Gesit, haus pengakuan",
        "role": "Pelacak jejak",
        "zone": "hutan",
        "faction": "Kelompok Pemburu",
        "status": "hidup",
        "morale": 82,
        "hunger": 26,
        "fear": 22,
        "latestAction": "Menggiring babi hutan muda ke jerat kabel di sisi timur hutan dan membanggakan perannya di pantai."
      },
      {
        "id": "s15",
        "name": "Reno Mahardika",
        "age": 14,
        "trait": "Gampang tersulut",
        "role": "Pembuat tombak",
        "zone": "pantai",
        "faction": "Kelompok Pemburu",
        "status": "hidup",
        "morale": 72,
        "hunger": 28,
        "fear": 29,
        "latestAction": "Memotong pembicaraan Nara di rapat tanpa memegang Kerang dan menuntut terpal untuk Pemburu."
      },
      {
        "id": "s16",
        "name": "Satria Wijaya",
        "age": 17,
        "trait": "Penyendiri, waspada",
        "role": "Pengintai benteng",
        "zone": "castle_rock",
        "faction": "Kelompok Pemburu",
        "status": "hidup",
        "morale": 68,
        "hunger": 34,
        "fear": 20,
        "latestAction": "Menandai jalur sempit naik ke Castle Rock dan mengusulkan tebing itu sebagai tempat berlindung dari Si Makhluk."
      },
      {
        "id": "s17",
        "name": "Vino Saputra",
        "age": 13,
        "trait": "Ikut arus",
        "role": "Pemburu pemula",
        "zone": "hutan",
        "faction": "Kelompok Pemburu",
        "status": "hidup",
        "morale": 64,
        "hunger": 30,
        "fear": 39,
        "latestAction": "Ikut memikul hasil buruan, tetapi terdiam gelisah ketika Reno melanggar aturan Kerang."
      },
      {
        "id": "s18",
        "name": "Alya Rahmadani",
        "age": 17,
        "trait": "Kritis, mandiri",
        "role": "Pemulung puing",
        "zone": "pantai",
        "faction": "Netral & Anak Kecil",
        "status": "hidup",
        "morale": 63,
        "hunger": 38,
        "fear": 28,
        "latestAction": "Menyerahkan kotak P3K yang ia simpan langsung kepada Sekar sambil menegaskan tidak memihak rapat mana pun."
      },
      {
        "id": "s19",
        "name": "Bima Santosa",
        "age": 15,
        "trait": "Humoris, santai",
        "role": "Pemulung puing",
        "zone": "scar",
        "faction": "Netral & Anak Kecil",
        "status": "hidup",
        "morale": 71,
        "hunger": 36,
        "fear": 27,
        "latestAction": "Melepas lembaran aluminium pesawat untuk atap api sinyal dan meminjamkan gulungan kabel kepada Pemburu."
      },
      {
        "id": "s20",
        "name": "Pandu Kecil",
        "age": 10,
        "trait": "Pendiam, imajinatif",
        "role": "Anak kecil",
        "zone": "pantai",
        "faction": "Netral & Anak Kecil",
        "status": "hidup",
        "morale": 34,
        "hunger": 35,
        "fear": 82,
        "latestAction": "Menunjuk jejak lebar di lumpur dekat simpanan makanan yang hilang dan yakin Si Makhluk turun ke pantai."
      },
      {
        "id": "s21",
        "name": "Mika Anggraini",
        "age": 10,
        "trait": "Lembut",
        "role": "Anak kecil",
        "zone": "pantai",
        "faction": "Netral & Anak Kecil",
        "status": "hidup",
        "morale": 54,
        "hunger": 34,
        "fear": 58,
        "latestAction": "Pergelangan kakinya mulai membaik setelah diperban elastis oleh Sekar di dalam Gubuk Terpal."
      },
      {
        "id": "s22",
        "name": "Gani Firmansyah",
        "age": 11,
        "trait": "Suka meniru",
        "role": "Pemburu cilik",
        "zone": "hutan",
        "faction": "Kelompok Pemburu",
        "status": "hidup",
        "morale": 74,
        "hunger": 25,
        "fear": 42,
        "latestAction": "Terpukau oleh hasil buruan Gilang, menerima potongan daging pertama, dan mulai meniru gaya berburu mereka."
      },
      {
        "id": "s23",
        "name": "Tiara Melati",
        "age": 11,
        "trait": "Perhatian",
        "role": "Pengasuh cilik",
        "zone": "pantai",
        "faction": "Netral & Anak Kecil",
        "status": "hidup",
        "morale": 52,
        "hunger": 33,
        "fear": 56,
        "latestAction": "Menjaga anak-anak kecil tetap hangat di Gubuk Terpal saat hujan badai dan melarang mereka mendekati tepi hutan."
      },
      {
        "id": "s24",
        "name": "Eka Lestari",
        "age": 12,
        "trait": "Hati-hati",
        "role": "Pencari buah",
        "zone": "hutan",
        "faction": "Netral & Anak Kecil",
        "status": "hidup",
        "morale": 62,
        "hunger": 30,
        "fear": 43,
        "latestAction": "Mengumpulkan keladi liar, kelapa, dan jambu hutan di pinggir hutan sebelum hujan turun."
      }
    ],
    "laws": [
      {
        "id": "l1",
        "name": "Hukum Kerang",
        "text": "Yang memegang Kerang berhak bicara di rapat tanpa dipotong.",
        "day": 1,
        "status": "Berlaku",
        "vote": "Disepakati bersama"
      },
      {
        "id": "l2",
        "name": "Kewajiban Api Sinyal",
        "text": "Api di Puncak Gunung tidak boleh padam; dijaga bergiliran.",
        "day": 1,
        "status": "Berlaku",
        "vote": "19 setuju, 5 abstain"
      },
      {
        "id": "l3",
        "name": "Jangan Sendirian",
        "text": "Anak di bawah 12 tahun tidak boleh ke hutan tanpa pendamping.",
        "day": 1,
        "status": "Berlaku",
        "vote": "Disepakati bersama"
      },
      {
        "id": "l4",
        "name": "Air Bersih",
        "text": "Minum di hulu, mandi dan mencuci hanya di hilir.",
        "day": 1,
        "status": "Berlaku",
        "vote": "Disepakati bersama"
      },
      {
        "id": "l5",
        "name": "Lumbung Bersama",
        "text": "Hasil buru dan petik dibagi rata untuk semua anak, dengan seperempat disimpan di koper cadangan.",
        "day": 2,
        "status": "Berlaku",
        "vote": "16 setuju, 5 menolak, 3 abstain"
      }
    ],
    "discoveries": [
      {
        "day": 1,
        "name": "Api dari kacamata retak",
        "by": "Timo Halim",
        "detail": "Lensa yang tersisa cukup untuk memfokuskan matahari ke serat kelapa kering."
      },
      {
        "day": 1,
        "name": "Mata air tawar",
        "by": "Kirana Putri",
        "detail": "Airnya jernih, sekitar 20 menit berjalan dari pantai."
      },
      {
        "day": 1,
        "name": "Harta dari puing",
        "by": "Alya & Bima",
        "detail": "Terpal, kabel, botol kosong, dan syal dari koper di The Scar."
      },
      {
        "day": 1,
        "name": "Buah aman pertama",
        "by": "Eka Lestari",
        "detail": "Pisang liar dan jambu hutan."
      },
      {
        "day": 1,
        "name": "Jejak babi hutan",
        "by": "Arya Kusuma",
        "detail": "Kubangan segar di sisi timur hutan."
      },
      {
        "day": 2,
        "name": "Kotak P3K pesawat",
        "by": "Alya Rahmadani",
        "detail": "Berisi perban elastis, antiseptik, dan obat penurun demam; akhirnya diserahkan ke Sekar."
      },
      {
        "day": 2,
        "name": "Gua karang dangkal",
        "by": "Kirana Putri & Bima Santosa",
        "detail": "Celah batu kering di antara Sungai dan The Scar yang bisa dipakai berteduh darurat."
      },
      {
        "day": 2,
        "name": "Jejak misterius di lumpur",
        "by": "Timo Halim & Pandu Kecil",
        "detail": "Tapak lebar berjarak aneh di lumpur dekat simpanan makanan yang berkurang malam hari."
      }
    ],
    "structures": [
      {
        "day": 1,
        "name": "Tanah Lapang Rapat",
        "zone": "pantai",
        "detail": "Batang kelapa tumbang disusun melingkar.",
        "condition": "Baik"
      },
      {
        "day": 1,
        "name": "Tungku Api Sinyal darurat",
        "zone": "gunung",
        "detail": "Lingkaran batu beratap pelat aluminium darurat; bara masih hidup tipis setelah badai sore.",
        "condition": "Redup"
      },
      {
        "day": 1,
        "name": "Gubuk daun pertama",
        "zone": "pantai",
        "detail": "Separuh atap daun jebol dihantam hujan sore Hari 2; kini hanya muat 4 orang.",
        "condition": "Rusak sebagian"
      },
      {
        "day": 2,
        "name": "Gubuk Terpal & Bambu",
        "zone": "pantai",
        "detail": "Dibangun Bayu, Bima, dan Raka memakai terpal pesawat ikat kabel; muat 8 orang dan tahan hujan.",
        "condition": "Baik"
      },
      {
        "day": 2,
        "name": "Penadah Air Hujan",
        "zone": "pantai",
        "detail": "Lembaran aluminium pesawat dimiringkan ke deretan botol dan koper bersih.",
        "condition": "Baik"
      }
    ],
    "chronicle": [
      {
        "day": 1,
        "date": "2026-12-23",
        "headline": "Kerang pertama ditiup",
        "summary": "Pesawat rombongan pelajar jatuh menembus hutan Pulau Karang. Tidak ada orang dewasa yang ditemukan. Sebelum gelap, 24 anak sudah punya ketua, empat aturan, satu api, dan satu perpecahan kecil.",
        "events": [
          {
            "time": "Pagi",
            "title": "Terdampar",
            "detail": "Anak-anak keluar dari badan pesawat di ujung The Scar dan tercerai-berai menuju pantai."
          },
          {
            "time": "Menjelang siang",
            "title": "Panggilan Kerang",
            "detail": "Raka menemukan cangkang besar di laguna. Tiupannya mengumpulkan semua orang: 24 nama, tidak ada orang dewasa."
          },
          {
            "time": "Siang",
            "title": "Pemilihan ketua",
            "detail": "Gilang merasa paling tua dan paling siap. Sekar mengusulkan pemungutan suara. Nara menang 14 lawan 10."
          },
          {
            "time": "Sore",
            "title": "Api di puncak",
            "detail": "Timo meminjamkan lensanya, dengan syarat ia sendiri yang memegang. Asap pertama naik dari Puncak Gunung."
          },
          {
            "time": "Petang",
            "title": "Debat daging atau atap",
            "detail": 'Reno: "Kita tidak bisa makan asap." Timo, memegang Kerang: "Kapal juga tidak bisa melihat babi panggang." Rapat bubar tanpa sepakat soal berburu.'
          },
          {
            "time": "Malam",
            "title": "Si Makhluk",
            "detail": "Pandu bilang ada sosok berlengan panjang di dekat The Scar. Sebagian tertawa; anak-anak kecil tidak."
          }
        ],
        "keyDecisions": [
          "Nara menjadi ketua; Gilang diberi urusan makanan dan memimpin Pemburu.",
          "Api sinyal dijaga bergiliran mulai malam ini.",
          "Gubuk pertama diberikan untuk anak kecil dan yang cedera."
        ],
        "tensions": [
          "Gilang menerima tugas berburu, tetapi tidak menerima kekalahan suara.",
          "Tempat berteduh hanya cukup untuk 6 dari 24 anak.",
          "Alya menyimpan kotak obat tanpa memberi tahu siapa pun.",
          "Rumor Si Makhluk membuat anak kecil takut tidur."
        ],
        "casualties": 0,
        "turningPoint": 'Satria melaporkan Castle Rock hanya bisa didaki lewat satu jalan. Gilang diam cukup lama, lalu berkata: "Bagus. Ingat tempat itu."'
      },
      {
        "day": 2,
        "date": "2026-12-24",
        "headline": "Buruan pertama, hujan badai, dan jejak di lumpur",
        "summary": "Kelompok Pemburu pulang membawa daging pertama dan langsung menaikkan pamor Gilang, tetapi hujan deras sore merusak gubuk lama dan meredupkan api sinyal. Di malam hari, sebagian cadangan makanan hilang bersama jejak aneh di lumpur.",
        "events": [
          {
            "time": "Pagi",
            "title": "Jerat di hutan timur",
            "detail": "Gilang, Arya, Reno, dan Vino memanfaatkan kabel pinjaman Bima untuk menjerat seekor babi hutan muda, sementara Raka dan Eka mengumpulkan kepiting serta keladi."
          },
          {
            "time": "Siang",
            "title": "Kotak P3K dibuka & gua ditemukan",
            "detail": "Alya akhirnya menyerahkan kotak P3K langsung kepada Sekar untuk merawat kaki Mika. Di sisi lain, Kirana dan Bima menemukan gua karang kering di antara Sungai dan The Scar."
          },
          {
            "time": "Sore",
            "title": "Badai menguji gubuk dan api",
            "detail": "Hujan tropis dan angin kencang menjebol separuh atap gubuk daun pertama. Di puncak, Fajar dan Laras mati-matian menyelamatkan bara di bawah pelat aluminium, sementara Yoga panik dan turun gunung."
          },
          {
            "time": "Petang",
            "title": "Kerang dilanggar, Lumbung disahkan",
            "detail": "Reno memotong bicara Nara tanpa memegang Kerang saat menuntut terpal untuk Pemburu. Meski Gilang menolak, pemungutan suara tetap mengesahkan hukum Lumbung Bersama (16-5-3), sementara Gani resmi condong ke Pemburu."
          },
          {
            "time": "Malam",
            "title": "Cadangan hilang dan jejak lumpur",
            "detail": "Setelah hujan reda, sebagian daging asap dan pisang di tepi gubuk raib. Timo dan Pandu menemukan jejak lebar tak biasa di lumpur mengarah ke The Scar, membuat rasa takut terhadap Si Makhluk melonjak."
          }
        ],
        "keyDecisions": [
          "Hukum Lumbung Bersama disahkan (16 setuju, 5 menolak, 3 abstain) untuk membagi rata pangan dan menyisihkan cadangan.",
          "Gubuk Terpal baru dan penadah air hujan didirikan, menaikkan kapasitas berteduh menjadi 12 anak.",
          "Kotak P3K resmi dikelola Sekar di pantai, tanpa masuk perebutan faksi."
        ],
        "tensions": [
          "Reno melanggar Hukum Kerang untuk pertama kalinya; wibawa rapat mulai diuji.",
          "Gilang menolak hukum Lumbung Bersama dan mulai menarik anak kecil seperti Gani.",
          "Api sinyal tinggal bara redup dan kacamata Timo patah tangkai.",
          "Jejak lumpur malam membuat rumor Si Makhluk tidak lagi dianggap khayalan."
        ],
        "casualties": 0,
        "turningPoint": 'Di depan sisa daging yang hilang, Satria berkata pelan: "Di pantai kita terbuka dari semua arah. Di Castle Rock cuma ada satu jalan masuk."'
      }
    ],
    "openThreads": [
      "Siapa atau apa yang mengambil cadangan makanan dan meninggalkan jejak lebar di lumpur dekat The Scar?",
      "Api sinyal di Puncak Gunung tinggal bara redup, sementara kacamata Timo makin rapuh.",
      "Gilang menolak hukum Lumbung Bersama dan mulai membangun daya tarik Pemburu lewat daging serta janji aman di Castle Rock.",
      "Gubuk masih kurang 12 tempat tidur dan atap gubuk daun pertama rusak sebagian.",
      "Yoga merasa bersalah meninggalkan pos jaga api; apakah pembagian giliran jaga puncak harus diubah?"
    ]
  }
);
const POS = {
  // Posisi zona dalam persen lebar/tinggi gambar pulau (asset:pulau-karang.jpg, 1280x720)
  pantai: { x: 32, y: 77 },
  scar: { x: 36, y: 50 },
  hutan: { x: 50, y: 62 },
  gunung: { x: 54, y: 34 },
  castle_rock: { x: 84, y: 47 },
  sungai: { x: 66, y: 56 }
};
function App() {
  const theme = useGrokTheme();
  const [view, setView] = useState("peta");
  const [zoneId, setZoneId] = useState("pantai");
  const [faction, setFaction] = useState("semua");
  const [zoneFilter, setZoneFilter] = useState("semua");
  const m = STATE.metrics;
  const colors = theme.dataviz.categorical;
  const colorOf = (name) => colors[Math.max(0, STATE.factions.findIndex((f) => f.name === name)) % 3];
  const zoneName = (id) => STATE.zones.find((z) => z.id === id)?.name ?? id;
  const present = STATE.survivors.filter((s) => s.status === "hidup");
  const zone = STATE.zones.find((z) => z.id === zoneId) ?? STATE.zones[0];
  const inZone = present.filter((s) => s.zone === zone.id);
  const built = STATE.structures.filter((s) => s.zone === zone.id);
  const latest = STATE.chronicle[STATE.chronicle.length - 1];
  const row = (s) => ({
    title: s.name + ", " + s.age + " th",
    detail: s.role + " \xB7 " + s.trait + ". " + s.latestAction,
    meta: "Moral " + s.morale + " \xB7 Takut " + s.fear + " \xB7 Lapar " + s.hunger + (s.status === "hidup" ? "" : " \xB7 " + s.status)
  });
  const shown = STATE.survivors.filter(
    (s) => (faction === "semua" || s.faction === faction) && (zoneFilter === "semua" || s.zone === zoneFilter)
  );
  const map = /* @__PURE__ */ jsxDEV("div", { style: { maxWidth: 960, margin: "0 auto" }, children: /* @__PURE__ */ jsxDEV("div", { style: { position: "relative", width: "100%", aspectRatio: "1280 / 720", borderRadius: 16, overflow: "hidden", background: "#2f6f86" }, children: [
    /* @__PURE__ */ jsxDEV(
      Image,
      {
        src: "asset:pulau-karang.jpg",
        alt: "Pulau " + STATE.islandName + " dari udara: pulau low-poly 3D dengan puncak gunung berbatu dan asap api sinyal, sungai berkelok, hutan hijau, bekas jatuhnya pesawat di kiri, gubuk di pantai laguna, dan Castle Rock di kanan, dikelilingi laut biru kehijauan di bawah langit senja.",
        ratio: "1280/720",
        fit: "cover"
      },
      void 0,
      false,
      {
        fileName: "source.canvas.tsx",
        lineNumber: 691,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 1280 720", preserveAspectRatio: "xMidYMid meet", style: { position: "absolute", inset: 0, width: "100%", height: "100%" }, role: "img", "aria-label": "Zona dan penyintas di " + STATE.islandName, children: [
      STATE.zones.map((z) => {
        const p = POS[z.id];
        const cx = p.x * 12.8;
        const cy = p.y * 7.2;
        const people = present.filter((s) => s.zone === z.id);
        const on = z.id === zone.id;
        const perRow = 6;
        const anchor = p.x > 80 ? "end" : p.x < 20 ? "start" : "middle";
        const lx = p.x > 80 ? cx + 40 : p.x < 20 ? cx - 40 : cx;
        return /* @__PURE__ */ jsxDEV("g", { onClick: () => setZoneId(z.id), style: { cursor: "pointer" }, children: [
          /* @__PURE__ */ jsxDEV("circle", { cx, cy, r: "78", fill: "transparent" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 709,
            columnNumber: 17
          }, this),
          on && /* @__PURE__ */ jsxDEV("circle", { cx, cy, r: "40", fill: "#ffffff", opacity: "0.22" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 710,
            columnNumber: 24
          }, this),
          /* @__PURE__ */ jsxDEV("circle", { cx, cy, r: "24", fill: on ? "#ffb347" : "#0d2530", fillOpacity: on ? 0.95 : 0.55, stroke: "#ffffff", strokeWidth: on ? 7 : 5 }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 711,
            columnNumber: 17
          }, this),
          on && /* @__PURE__ */ jsxDEV("circle", { cx, cy, r: "8", fill: "#ffffff" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 712,
            columnNumber: 24
          }, this),
          /* @__PURE__ */ jsxDEV("text", { x: lx, y: cy - 44, textAnchor: anchor, fill: "#ffffff", fontSize: "38", fontWeight: 700, fontFamily: theme.font.family, stroke: "#10242e", strokeWidth: "9", strokeLinejoin: "round", paintOrder: "stroke", children: z.short }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 713,
            columnNumber: 17
          }, this),
          people.map((s, i) => {
            const n = Math.min(perRow, people.length - Math.floor(i / perRow) * perRow);
            return /* @__PURE__ */ jsxDEV("circle", { cx: cx - (n - 1) * 22 / 2 + i % perRow * 22, cy: cy + 42 + Math.floor(i / perRow) * 22, r: "8.5", fill: colorOf(s.faction), stroke: "#ffffff", strokeWidth: "3" }, s.id, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 716,
              columnNumber: 26
            }, this);
          })
        ] }, z.id, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 708,
          columnNumber: 15
        }, this);
      }),
      /* @__PURE__ */ jsxDEV("text", { x: "1248", y: "694", textAnchor: "end", fill: "#ffffff", fontSize: "30", fontWeight: 600, fontFamily: theme.font.family, stroke: "#10242e", strokeWidth: "8", strokeLinejoin: "round", paintOrder: "stroke", children: STATE.islandName + " \xB7 Hari " + STATE.day + " \xB7 1 titik = 1 anak" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 721,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 697,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 690,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 689,
    columnNumber: 5
  }, this);
  return /* @__PURE__ */ jsxDEV(
    Page,
    {
      title: "GENESIS: Pulau Terdampar \u2014 Hari " + STATE.day,
      summary: present.length + " anak bertahan di " + STATE.islandName + " tanpa orang dewasa dan tanpa naskah.",
      width: "wide",
      lang: "id",
      children: [
        /* @__PURE__ */ jsxDEV(Text, { children: latest.summary }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 735,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ jsxDEV(
          Metrics,
          {
            metrics: [
              { value: "Hari " + STATE.day, label: "Waktu di pulau", detail: STATE.date },
              { value: present.length + "/" + STATE.survivors.length, label: "Penyintas hidup" },
              { value: m.order, label: "Ketertiban", detail: "dari 100" },
              { value: m.signalFire, label: "Api sinyal" },
              { value: m.beastFear, label: "Takut Si Makhluk", detail: "dari 100" }
            ]
          },
          void 0,
          false,
          {
            fileName: "source.canvas.tsx",
            lineNumber: 736,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          Segmented,
          {
            value: view,
            onChange: setView,
            options: [
              { value: "peta", label: "Peta Pulau" },
              { value: "kronologi", label: "Kronologi" },
              { value: "penyintas", label: STATE.survivors.length + " Penyintas" },
              { value: "peradaban", label: "Peradaban" }
            ]
          },
          void 0,
          false,
          {
            fileName: "source.canvas.tsx",
            lineNumber: 745,
            columnNumber: 7
          },
          this
        ),
        view === "peta" && /* @__PURE__ */ jsxDEV(Section, { heading: "Peta pulau", caption: "Ketuk sebuah zona.", children: [
          /* @__PURE__ */ jsxDEV(Legend, { names: STATE.factions.map((f) => f.name), dots: true }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 758,
            columnNumber: 11
          }, this),
          map,
          /* @__PURE__ */ jsxDEV(Segmented, { value: zone.id, onChange: setZoneId, options: STATE.zones.map((z) => ({ value: z.id, label: z.short })) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 760,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 757,
          columnNumber: 9
        }, this),
        view === "peta" && /* @__PURE__ */ jsxDEV(Section, { heading: zone.name + " \xB7 " + inZone.length + " anak", children: [
          /* @__PURE__ */ jsxDEV(Text, { children: zone.desc }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 765,
            columnNumber: 11
          }, this),
          built.length > 0 && /* @__PURE__ */ jsxDEV(Rows, { rows: built.map((s) => ({ title: s.name, detail: s.detail, meta: s.condition })) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 766,
            columnNumber: 32
          }, this),
          inZone.length > 0 && /* @__PURE__ */ jsxDEV(Rows, { rows: inZone.map(row) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 767,
            columnNumber: 33
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 764,
          columnNumber: 9
        }, this),
        view === "kronologi" && [...STATE.chronicle].reverse().map((c) => /* @__PURE__ */ jsxDEV(Section, { heading: "Hari " + c.day + ": " + c.headline, caption: c.date + " \xB7 korban jiwa: " + c.casualties, collapsible: true, defaultOpen: c.day === STATE.day, children: [
          /* @__PURE__ */ jsxDEV(Text, { children: c.summary }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 774,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(Steps, { steps: c.events.map((e) => ({ title: e.time + " \xB7 " + e.title, detail: e.detail })) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 775,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(Section, { heading: "Keputusan", children: /* @__PURE__ */ jsxDEV(BulletList, { items: c.keyDecisions }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 777,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 776,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(Section, { heading: "Ketegangan", children: /* @__PURE__ */ jsxDEV(BulletList, { items: c.tensions }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 780,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 779,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(Callout, { lead: "Titik balik", children: c.turningPoint }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 782,
            columnNumber: 13
          }, this)
        ] }, c.day, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 773,
          columnNumber: 11
        }, this)),
        view === "kronologi" && /* @__PURE__ */ jsxDEV(Section, { heading: "Belum terjawab", children: /* @__PURE__ */ jsxDEV(BulletList, { items: STATE.openThreads }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 787,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 786,
          columnNumber: 9
        }, this),
        view === "penyintas" && /* @__PURE__ */ jsxDEV(Section, { heading: "Para penyintas", caption: "Menampilkan " + shown.length + " anak. Angka dari 100.", children: [
          /* @__PURE__ */ jsxDEV(
            Segmented,
            {
              value: faction,
              onChange: setFaction,
              options: [{ value: "semua", label: "Semua" }, ...STATE.factions.map((f) => ({ value: f.name, label: f.name, count: f.members }))]
            },
            void 0,
            false,
            {
              fileName: "source.canvas.tsx",
              lineNumber: 793,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            Select,
            {
              label: "Zona",
              value: zoneFilter,
              onChange: setZoneFilter,
              options: [{ value: "semua", label: "Semua zona" }, ...STATE.zones.map((z) => ({ value: z.id, label: z.name }))]
            },
            void 0,
            false,
            {
              fileName: "source.canvas.tsx",
              lineNumber: 798,
              columnNumber: 11
            },
            this
          ),
          shown.length > 0 ? /* @__PURE__ */ jsxDEV(Rows, { rows: shown.map((s) => ({ ...row(s), title: s.name + ", " + s.age + " th \xB7 " + zoneName(s.zone) })) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 805,
            columnNumber: 13
          }, this) : /* @__PURE__ */ jsxDEV(Text, { children: "Kombinasi faksi dan zona ini kosong. Pilih zona lain." }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 807,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 792,
          columnNumber: 9
        }, this),
        view === "peradaban" && /* @__PURE__ */ jsxDEV(Section, { heading: "Hukum", children: /* @__PURE__ */ jsxDEV(Rows, { rows: STATE.laws.map((l) => ({ title: l.name, detail: l.text, meta: l.status + " \xB7 " + l.vote })) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 814,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 813,
          columnNumber: 9
        }, this),
        view === "peradaban" && /* @__PURE__ */ jsxDEV(Section, { heading: "Pengetahuan yang ditemukan", children: /* @__PURE__ */ jsxDEV(Rows, { rows: STATE.discoveries.map((d) => ({ title: d.name, detail: d.detail, meta: d.by + " \xB7 Hari " + d.day })) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 819,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 818,
          columnNumber: 9
        }, this),
        view === "peradaban" && /* @__PURE__ */ jsxDEV(Section, { heading: "Bangunan", children: /* @__PURE__ */ jsxDEV(Rows, { rows: STATE.structures.map((s) => ({ title: s.name, detail: s.detail, meta: zoneName(s.zone) + " \xB7 " + s.condition })) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 824,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 823,
          columnNumber: 9
        }, this),
        view === "peradaban" && /* @__PURE__ */ jsxDEV(Section, { heading: "Kekuatan faksi", children: [
          /* @__PURE__ */ jsxDEV(Bars, { bars: STATE.factions.map((f) => ({ label: f.name, value: f.members, display: f.members + " anak", meta: f.stance })), emphasis: "none" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 829,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV(
            Rows,
            {
              rows: [
                { title: "Stok makanan", meta: m.foodSupply + " / 100" },
                { title: "Tempat berteduh", meta: m.shelterCapacity + " dari " + present.length + " anak" }
              ]
            },
            void 0,
            false,
            {
              fileName: "source.canvas.tsx",
              lineNumber: 830,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 828,
          columnNumber: 9
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "source.canvas.tsx",
      lineNumber: 729,
      columnNumber: 5
    },
    this
  );
}
export {
  App as default
};
