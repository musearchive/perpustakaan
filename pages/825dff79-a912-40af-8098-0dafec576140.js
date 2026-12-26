globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};












const BASE = "/";
const LIBRARIES = [
  // YouTube — Crypto, Keuangan & Makro
  {
    title: "Ekonomi Makro (YouTube \xB7 EN)",
    group: "keuangan",
    site: "177 video \xB7 60 channel \xB7 The Fed, inflasi, utang global, Lock Stock Finance",
    date: "5 kategori",
    href: `./pages/17932e14-0955-4647-85cf-4543b369fdc0.html`,
    mark: "MK",
    keywords: "makro ekonomi fed inflasi obligasi resesi dolar geopolitik lock stock finance"
  },
  {
    title: "Trading (YouTube \xB7 EN)",
    group: "keuangan",
    site: "171 video \xB7 Price Action, Teknikal, Order Flow/SMC, Manajemen Risiko",
    date: "5 kategori",
    href: `./pages/1276f6e4-7595-495e-b7c6-c1d17dbd178e.html`,
    mark: "TR",
    keywords: "trading price action teknikal smc order flow swing day crypto forex risiko psikologi"
  },
  {
    title: "Liquidity Pool & Meteora DLMM (YouTube \xB7 ID & EN)",
    group: "keuangan",
    site: "159 video \xB7 Meteora DLMM, CLMM Solana, Uniswap v3/v4, Impermanent Loss",
    date: "5 kategori",
    href: `./pages/0e6e05a1-61da-4b97-a826-48ec67b6485e.html`,
    mark: "LP",
    keywords: "liquidity pool meteora dlmm solana clmm uniswap range fee impermanent loss defi"
  },
  {
    title: "Analisis On-Chain & Riset Crypto (YouTube \xB7 ID & EN)",
    group: "keuangan",
    site: "165 video \xB7 90 channel \xB7 Dune Analytics, Wallet Tracking, Tokenomics, Solana/EVM",
    date: "5 kategori",
    href: `./pages/c66c5469-73ab-4dd0-97b9-494dd06a6f90.html`,
    mark: "OC",
    keywords: "onchain on-chain crypto dune analytics wallet tracking tokenomics solana evm memecoin"
  },
  {
    title: "DeFi Yield Lanjutan & Perps (YouTube \xB7 ID & EN)",
    group: "keuangan",
    site: "170 video \xB7 84 channel \xB7 Funding Rate, Pendle, Lending/Looping, Perps DEX",
    date: "5 kategori",
    href: `./pages/2fb6df38-b3d6-48b5-a368-3e7c7f813a64.html`,
    mark: "DF",
    keywords: "defi yield perps funding rate arbitrage pendle lending looping stablecoin restaking"
  },
  {
    title: "Investasi & Valuasi Aset (YouTube \xB7 ID & EN)",
    group: "keuangan",
    site: "170 video \xB7 76 channel \xB7 Laporan Keuangan, DCF, Komoditas, ETF, Value/Growth",
    date: "5 kategori",
    href: `./pages/897852be-8b7d-4fe1-8c7c-e6496a29932d.html`,
    mark: "IN",
    keywords: "investasi valuasi saham laporan keuangan dcf komoditas emas etf obligasi portofolio"
  },
  {
    title: "Geopolitik & Sejarah Keuangan (YouTube \xB7 ID & EN)",
    group: "keuangan",
    site: "175 video \xB7 66 channel \xB7 AS/Tiongkok, Sejarah Uang & Emas, Krisis, Energi",
    date: "5 kategori",
    href: `./pages/f1370c84-34b6-4a19-8360-bac79b5fb9bf.html`,
    mark: "GP",
    keywords: "geopolitik sejarah keuangan uang emas krisis energi minyak perang dagang semikonduktor"
  },
  {
    title: "Behavioral Finance & Mental Model (YouTube \xB7 ID & EN)",
    group: "keuangan",
    site: "167 video \xB7 111 channel \xB7 Bias Kognitif, Probabilitas/EV, Game Theory",
    date: "5 kategori",
    href: `./pages/07c40eb5-aa85-40d3-81b0-8ba67afa1b44.html`,
    mark: "BF",
    keywords: "behavioral finance psikologi bias kognitif probabilitas expected value game theory mental model"
  },
  {
    title: "NFT, Website Minting, Token & Smart Contract (YouTube \xB7 EN)",
    group: "keuangan",
    site: "180 video \xB7 73 channel \xB7 ERC-721/1155, Minting DApp, ERC-20, Solidity Foundry/Hardhat, Solana",
    date: "5 kategori",
    href: `./pages/ab7f368b-b563-476d-b24c-9035178e497c.html`,
    mark: "NF",
    keywords: "nft minting website dapp web3 token erc20 erc721 smart contract solidity ethereum evm foundry hardhat solana anchor rust metaplex"
  },
  // YouTube — AI, Coding & Kreatif
  {
    title: "Belajar AI (YouTube \xB7 ID & EN)",
    group: "ai",
    site: "166 video \xB7 Video & Iklan AI, Desain/Avatar, Coding/Agent, Otomasi, Dasar LLM",
    date: "5 kategori",
    href: `./pages/3f0320b0-63fc-4d73-a04e-ddd8492fd612.html`,
    mark: "AI",
    keywords: "belajar ai llm otomasi workflow desain avatar coding agent david alfa sunarna"
  },
  {
    title: "Vibe Coding & Bikin Bot/Produk AI (YouTube \xB7 ID & EN)",
    group: "ai",
    site: "170 video \xB7 98 channel \xB7 Cursor, Claude Code, SaaS, Bot Trading/Crypto, n8n/MCP",
    date: "5 kategori",
    href: `./pages/cd42d67b-aaa9-44fa-91f2-cd69e7b03ee6.html`,
    mark: "VC",
    keywords: "vibe coding cursor claude code windsurf lovable saas bot trading crypto defi n8n mcp langgraph"
  },
  {
    title: "Produksi Video AI (YouTube \xB7 ID & EN)",
    group: "ai",
    site: "170 video \xB7 85 channel \xB7 Kling, Veo, Sora, Wan/ComfyUI, Film Pendek, UGC/Avatar",
    date: "5 kategori",
    href: `./pages/c8883933-28c9-4359-bbc1-66c35de88dc2.html`,
    mark: "VD",
    keywords: "video ai kling veo sora runway hailuo wan comfyui ltx ugc avatar lip-sync dubbing"
  },
  {
    title: "Storytelling, Worldbuilding & Bedah Film/Anime (YouTube \xB7 ID & EN)",
    group: "ai",
    site: "169 video \xB7 67 channel \xB7 Struktur Cerita, Karakter, Sinematografi, Anime/Game",
    date: "5 kategori",
    href: `./pages/31ab1fd6-386d-46a2-a63c-907293fad1c3.html`,
    mark: "ST",
    keywords: "storytelling worldbuilding skenario karakter dialog sinematografi bedah film anime manga game"
  },
  {
    title: "Animasi Sejarah & Edukasi Gambar Asli \u2014 No AI (YouTube \xB7 ID & EN)",
    group: "ai",
    site: "180 video \xB7 18 channel \xB7 OverSimplified lengkap, Sejarah Kuno, Stick-Figure, Vektor",
    date: "5 kategori",
    href: `./pages/a20d8ea9-1f42-4fda-bb81-943917c426fc.html`,
    mark: "AN",
    keywords: "animasi sejarah edukasi oversimplified gambar asli no ai mitologi stick figure vektor whiteboard"
  },
  {
    title: "Animasi Indie, Seri Web & Film Pendek Orisinal \u2014 No AI (YouTube)",
    group: "ai",
    site: "180 video \xB7 57 channel \xB7 GLITCH, Alan Becker, Gobelins, Lackadaisy, Indie ID/Asia",
    date: "5 kategori",
    href: `./pages/a91c145b-de0d-4e7c-83c0-d81a1cb8a0f0.html`,
    mark: "ID",
    keywords: "animasi indie seri web film pendek glitch alan beckers stickman gobelins calarts lackadaisy vernalta tekotok no ai"
  },
  {
    title: "Animasi Sains, Matematika & Cara Kerja Teknologi \u2014 No AI (YouTube \xB7 EN)",
    group: "ai",
    site: "175 video \xB7 27 channel \xB7 Kurzgesagt, 3Blue1Brown, TED-Ed, Branch Education, Primer",
    date: "5 kategori",
    href: `./pages/79ac8970-274a-4e3c-810b-352b1768b5e9.html`,
    mark: "SC",
    keywords: "animasi sains matematika fisika kuantum komputer chip 3d teknologi biologi evolusi kurzgesagt 3blue1brown ted-ed branch education primer no ai"
  },
  // Komik, Animasi, Novel & Fanfic Yuri / GL
  {
    title: "Rak Manga, Manhwa & Manhua Yuri / GL Pilihan (Murni GL)",
    group: "gl",
    site: "209 judul murni GL \xB7 116 Manga/Webtoon, 45 Manhwa & Webtoon, 48 Manhua \xB7 152 Tamat \xB7 link AniList, MangaDex, Dynasty & Mangago",
    date: "5 kategori",
    href: `./pages/a48c5a73-22b2-4406-ae00-145d2224a910.html`,
    mark: "MG",
    keywords: "manga manhwa manhua webtoon komik yuri gl baihe murni tanpa cowok anilist mangadex dynasty scans mangago"
  },
  {
    title: "Animasi Yuri, Shoujo Ai & GL Pilihan",
    group: "gl",
    site: "131 judul/video \xB7 Romansa, Fantasi/Aksi, Film/OVA, Animasi Barat, Donghua/YouTube",
    date: "5 kategori",
    href: `./pages/20d9dcfb-146f-416a-a040-b632c33828b9.html`,
    mark: "YR",
    keywords: "animasi anime yuri shoujo ai gl romansa fantasi film ova barat donghua youtube 9anime"
  },
  {
    title: "Katalog Novel GL 52shuku (Bahasa Indonesia)",
    group: "gl",
    site: "Katalog novel baihe/GL terjemahan sinopsis bahasa Indonesia dari 52shuku",
    date: "Beranda rak",
    href: `./pages/8d05c459-f18b-4e15-9cfa-0c3ba1817ef4.html`,
    mark: "NV",
    keywords: "novel gl yuri baihe 52shuku indonesia cerita buku"
  },
  {
    title: "Rak Novel GL Mirip \u300A\u9006\u5149[\u91CD\u751F]\u300B (52shuku)",
    group: "gl",
    site: "112 novel \xB7 100 novel mirip \u300A\u9006\u5149[\u91CD\u751F]\u300B karya \u592D\u4E0E\u6298 (Sangat Mirip, Rebirth + Dunia Hiburan + Bangkit, Mantan Istri & Tebus Penyesalan) + 11 karya lain \u592D\u4E0E\u6298 \xB7 jumlah halaman, sinopsis lengkap ID & fitur Cari Serupa",
    date: "Rak khusus",
    href: `./pages/fbacabcc-0126-48bd-ba2c-3437544fa4d8.html`,
    mark: "NG",
    keywords: "novel gl yuri baihe 52shuku niguang \u9006\u5149 rebirth terlahir kembali dunia hiburan aktris mantan istri balikan yao yu zhe \u592D\u4E0E\u6298 cari serupa mirip"
  },
  {
    title: "Mesin Pencari Novel GL Serupa (9.882 Katalog 52shuku)",
    group: "gl",
    site: "9.882 novel 52shuku GL \xB7 cari novel serupa dari judul atau URL acuan, atau dari kombinasi 28 genre & trope \xB7 skor % Mirip, jumlah halaman, sinopsis bahasa Indonesia & tautan baca",
    date: "Mesin pencari",
    href: `./pages/e889d5d0-95d5-4588-abe0-00c56a6e88f1.html`,
    mark: "PS",
    keywords: "mesin pencari novel gl serupa 52shuku 9882 katalog genre trope judul url cari serupa mirip rebirth dunia hiburan indonesia"
  },
  {
    title: "Daftar Pustaka · Koleksi Baihe",
    group: "gl",
    site: "10.156 judul dalam 117 rak + 5 penjelajah + Favorit Baihe Link (1.978 novel GL favorit dalam 5 rak) · sinopsis panjang bahasa Indonesia & tautan baca 52shuku/NovelUpdates",
    date: "Beranda koleksi",
    href: `https://musearchive.github.io/baihe-arsip/`,
    mark: "BH",
    keywords: "daftar pustaka koleksi baihe baihe arsip favorit baihe link novel gl yuri tiongkok 52shuku novelupdates trope acak harian paling tebal paling banyak disukai pencari mirip indonesia"
  },
  {
    title: "Pemilih Bacaan Sesuai Mood (Koleksi Baihe)",
    group: "gl",
    site: "Gacha bacaan dari 10.147 novel Baihe · pilih mood (Manis & Santai, Tegang / Kiamat, Balas Dendam / Bikin Puas, Dunia Hiburan, Kerajaan / Kuno, ABO / Fantasi, Lintas Dunia Cepat), panjang halaman, dan Favorit Baihe Link, lalu acak 3 rekomendasi · sinopsis panjang bahasa Indonesia",
    date: "Gacha bacaan",
    href: `https://musearchive.github.io/baihe-arsip/pages/9b2f918e-1695-4569-837d-24fdf5759817.html`,
    mark: "MD",
    keywords: "pemilih bacaan sesuai mood gacha bacaan acak rekomendasi mood baihe novel gl manis santai tegang kiamat balas dendam dunia hiburan kerajaan kuno abo fantasi lintas dunia cepat indonesia"
  },
  {
    title: "Peringkat & Profil Penulis Baihe Terpopuler",
    group: "gl",
    site: "Top 100 penulis Baihe dari 10.147 novel · urutkan menurut Favorit Baihe Link, paling produktif, atau total halaman · filter trope dan daftar karya lengkap dengan sinopsis bahasa Indonesia",
    date: "4.686 penulis",
    href: `https://musearchive.github.io/baihe-arsip/pages/ed20c9b2-2c9e-4c64-9e97-e89e6bad1bfe.html`,
    mark: "PN",
    keywords: "peringkat profil penulis baihe terpopuler top 100 author favorit produktif halaman trope indonesia"
  },
  {
    title: "Fanfic Caitlyn \xD7 Vi (AO3)",
    group: "gl",
    site: "590 cerita \xB7 Top 50 Favorit \xB7 Arcane (fokus Caitlyn/Vi, murni GL)",
    date: "AO3",
    href: `./pages/e8d3addb-7fe9-4026-8afb-be6b48d842bd.html`,
    mark: "CV",
    keywords: "fanfic ao3 caitlyn vi caitvi arcane gl yuri"
  },
  {
    title: "Fanfic Ei \xD7 Yae Miko (AO3)",
    group: "gl",
    site: "154 cerita \xB7 Top 25 Terpopuler \xB7 Genshin Impact (Tamat & Berlanjut)",
    date: "AO3",
    href: `./pages/e86dc51f-f942-4858-b294-6c49d8051e54.html`,
    mark: "EM",
    keywords: "fanfic ao3 ei miko eimiko yae raiden genshin impact gl yuri"
  },
  {
    title: "Fanfic Keqing \xD7 Ganyu (AO3)",
    group: "gl",
    site: "182 cerita \xB7 Top 25 Terpopuler \xB7 Genshin Impact (Tamat & Berlanjut)",
    date: "AO3",
    href: `./pages/f8c52268-ff0c-4c1d-add3-fb9637047846.html`,
    mark: "KG",
    keywords: "fanfic ao3 keqing ganyu ganqing genshin impact gl yuri"
  },
  {
    title: "Fanfic Homura \xD7 Madoka (FF.net)",
    group: "gl",
    site: "Koleksi fanfic pilihan + Top 25 \xB7 Puella Magi Madoka Magica",
    date: "FF.net",
    href: `./pages/96151565-8a7e-4f8a-96ab-4c7c219ec05b.html`,
    mark: "HM",
    keywords: "fanfic ffnet homura madoka madohomu madoka magica gl yuri"
  },
  {
    title: "Fanfic Shizuru \xD7 Natsuki (FF.net)",
    group: "gl",
    site: "Koleksi fanfic pilihan + Top 25 \xB7 Mai-HiME",
    date: "FF.net",
    href: `./pages/cf530a0d-3519-4fbf-94f6-22f57c77d27b.html`,
    mark: "SN",
    keywords: "fanfic ffnet shizuru natsuki shiznat mai-hime gl yuri"
  },
  // Buku, Riset & Simulasi Interaktif
  {
    title: "Rak Buku Pilihan f15library.com (Bahasa Indonesia)",
    group: "riset",
    site: "1.042 ringkasan buku \xB7 Makroekonomi, Investasi, Keuangan, Bisnis, Geopolitik, Psikologi, Biografi, Fiksi \xB7 lengkap sinopsis ID",
    date: "9 kategori",
    href: `./pages/7842b75c-41cb-4bc3-b060-0fe808ddb9b1.html`,
    mark: "F15",
    keywords: "buku book summary ringkasan f15 f15library bestseller makro ekonomi investasi trading saham bisnis geopolitik psikologi biografi fiksi sinopsis"
  },
  {
    title: "Daftar Pustaka Memo & Esai Investor Legendaris",
    group: "riset",
    site: "128 memo, surat pemegang saham, pidato & esai \xB7 12 penulis (Buffett, Howard Marks, Munger, Nick Sleep, Terry Smith, Morgan Housel, Mauboussin, Paul Graham, Dalio, Bezos, Damodaran, Klarman) \xB7 6 tema \xB7 ringkasan & poin utama ID \xB7 tautan naskah asli",
    date: "128 naskah",
    href: `./pages/f199a70a-e648-4ce2-95af-b0273c971b60.html`,
    mark: "ME",
    keywords: "memo esai investor legendaris warren buffett surat pemegang saham berkshire howard marks oaktree charlie munger nick sleep nomad terry smith fundsmith morgan housel psychology of money michael mauboussin paul graham ray dalio jeff bezos amazon aswath damodaran seth klarman value investing risiko siklus psikologi alokasi modal compounding kekayaan"
  },
  {
    title: "Daftar Pustaka Buku Psikologi, Strategi & Pengambilan Keputusan",
    group: "riset",
    site: "115 buku klasik & modern \xB7 Psikologi Perilaku, Pengambilan Keputusan, Strategi & Bisnis, Kekuasaan & Sejarah, Persuasi & Negosiasi, Sistem & Model Mental \xB7 sinopsis & pelajaran inti ID",
    date: "6 kategori",
    href: `./pages/38bdd223-d796-433d-8d9f-31c36326e3a2.html`,
    mark: "PS",
    keywords: "buku psikologi strategi pengambilan keputusan bias kognitif kahneman berpikir cepat lambat kebiasaan atomic habits taleb teori permainan sun tzu seni perang kekuasaan sejarah persuasi negosiasi cialdini model mental berpikir sistem wajib baca"
  },
  {
    title: "Daftar Pustaka Kuliah Umum Universitas Gratis (MIT, Stanford, Yale)",
    group: "riset",
    site: "100 seri kuliah universitas gratis \xB7 MIT OCW, Open Yale Courses, Stanford, Harvard, NYU Stern, Berkeley \xB7 Keuangan & Teori Permainan, AI & Ilmu Komputer, Psikologi & Neurosains, Sejarah & Filsafat, Matematika & Statistik, Fisika & Sains \xB7 ringkasan silabus ID",
    date: "100 kuliah",
    href: `./pages/573ada42-c919-48ec-b020-4dace3110af2.html`,
    mark: "KU",
    keywords: "kuliah umum universitas gratis open course ocw mit opencourseware yale stanford harvard nyu stern berkeley damodaran teori permainan game theory ben polak shiller keuangan ekonomi ai machine learning cs229 cs231n cs50 deep learning psikologi sapolsky paul bloom sejarah filsafat keadilan sandel matematika aljabar linear gilbert strang probabilitas fisika walter lewin biologi kuliah terbuka"
  },
  {
    title: "Daftar Pustaka Pidato & Ceramah Klasik Terbaik",
    group: "riset",
    site: "102 naskah lengkap pidato, pidato wisuda, ceramah & kuliah \xB7 76 pembicara (Munger, Buffett, Steve Jobs, Feynman, Hamming, Martin Luther King Jr., Churchill, Lincoln, Mandela, dll.) \xB7 6 tema \xB7 28 \u2605 Wajib Baca \xB7 ringkasan & pesan inti ID \xB7 tautan naskah lengkap",
    date: "102 pidato",
    href: `./pages/5d21b6e5-e33a-49f6-ae66-2000c1a670ec.html`,
    mark: "PC",
    keywords: "pidato ceramah klasik terbaik speech commencement wisuda kuliah transkrip naskah charlie munger psikologi salah kaprah warren buffett superinvestors steve jobs stanford jeff bezos princeton bill gates harvard richard feynman cargo cult science hamming you and your research david foster wallace this is water randy pausch neil gaiman jk rowling martin luther king i have a dream lincoln gettysburg churchill winston roosevelt kennedy mandela pericles sejarah kepemimpinan sains sastra"
  },
  {
    title: "Daftar Pustaka Episode Podcast & Wawancara Terbaik",
    group: "riset",
    site: "104 episode & wawancara pilihan \xB7 9 podcast (Acquired, Founders, Invest Like the Best, Dwarkesh, Huberman Lab, Lex Fridman, The Knowledge Project, Conversations with Tyler, Tim Ferriss) \xB7 6 kategori \xB7 25 \u2605 Wajib Dengar \xB7 ringkasan & poin utama ID \xB7 tautan episode resmi",
    date: "104 episode",
    href: `./pages/9f579780-3a90-44b7-927a-9312b0790e97.html`,
    mark: "PD",
    keywords: "podcast wawancara episode terbaik acquired founders david senra invest like the best patrick o'shaughnessy dwarkesh patel huberman lab lex fridman knowledge project shane parrish conversations with tyler tim ferriss bisnis perusahaan investasi pasar modal pendiri biografi ai teknologi sains otak performa sejarah geopolitik cara berpikir wajib dengar"
  },
  {
    title: "Daftar Pustaka Sejarah Krisis Keuangan & Gelembung Pasar",
    group: "riset",
    site: "108 esai, kronik sejarah, naskah asli, laporan post-mortem & arsip studi kasus · Gelembung Klasik, 1929 & Abad 20, Krisis Mata Uang, Dot-com & Skandal, 2008 & Hedge Fund, Kripto · 29 ★ Wajib Baca · ringkasan & pelajaran pasar ID · baca langsung online",
    date: "108 naskah",
    href: `./pages/0f64efff-7f6f-44cd-88c4-aa6d2b9f5715.html`,
    mark: "KR",
    keywords: "krisis keuangan gelembung pasar sejarah esai arsip post mortem tulip mania south sea mississippi panic 1907 depresi besar 1929 black monday 1987 savings and loan jepang 1990 krisis asia 1997 rusia argentina yunani zona euro dot com enron worldcom wirecard theranos madoff barings ltcm subprime lehman brothers 2008 archegos silicon valley bank svb mt gox terra luna ftx three arrows celsius federal reserve history bis wajib baca"
  },
  {
    title: "Daftar Pustaka Esai Trading, Manajemen Risiko & Psikologi Pasar",
    group: "riset",
    site: "112 esai, catatan riset & makalah praktisi yang bisa dibaca penuh \xB7 Cliff Asness/AQR, Corey Hoffstein/Newfound, Lyn Alden, Arthur Hayes, Ray Dalio/Bridgewater, Ed Seykota, Mauboussin, Taleb, Man Institute, Verdad, GMO \xB7 6 tema \xB7 26 \u2605 Wajib Baca \xB7 ringkasan & inti esai ID \xB7 tautan naskah asli",
    date: "112 esai",
    href: `./pages/fd942a2d-12ad-40fb-a06f-86c19595d878.html`,
    mark: "ET",
    keywords: "esai trading manajemen risiko psikologi pasar ukuran posisi position sizing trend following momentum volatilitas fat tails tail risk lindung nilai leverage risk parity drawdown likuiditas cliff asness aqr corey hoffstein newfound lyn alden arthur hayes ray dalio bridgewater ed seykota mauboussin taleb man institute ahl verdad gmo kelly criterion timing luck wajib baca",
  },
  {
    title: "Daftar Pustaka Esai Geopolitik, Ekonomi Makro & Energi",
    group: "riset",
    site: "114 esai, analisis & laporan yang bisa dibaca penuh \xB7 Noah Smith, Tomas Pueyo, Adam Tooze, Brian Potter, Lyn Alden, Works in Progress, SemiAnalysis, Brookings, IMF, BIS, Kennan, Mackinder, Dalio \xB7 6 tema \xB7 28 \u2605 Wajib Baca \xB7 ringkasan & inti analisis ID \xB7 tautan naskah asli",
    date: "114 esai",
    href: `./pages/53e53e35-ec06-43a7-b45c-be3cc6692b8e.html`,
    mark: "GE",
    keywords: "esai geopolitik ekonomi makro energi geopolitic macro noah smith noahpinion lyn alden tomas pueyo uncharted territories adam tooze chartbook brian potter construction physics works in progress semianalysis brookings carnegie csis imf bis our world in data george kennan long telegram mackinder heartland ray dalio changing world order tiongkok china amerika eropa jepang india dolar utang fiskal petrodolar semikonduktor chip tsmc asml kapal industri rantai pasok demografi fertilitas perdagangan negara berkembang wajib baca"
  },
  {
    title: "Daftar Pustaka Esai Panjang Teknologi, AI & Strategi Bisnis",
    group: "riset",
    site: "115 esai panjang penting · 30 penulis & pemikir (Paul Graham, Ben Thompson/Stratechery, Marc Andreessen, Patrick McKenzie, Dario Amodei, Andrej Karpathy, Eugene Wei, Joel Spolsky, dll.) · Startup & Pendiri, AI & Masa Depan, Strategi Internet & Platform, Rekayasa Perangkat Lunak, Karier & Produktivitas, Ekonomi Digital · 34 ★ Wajib Baca · ringkasan & inti esai ID · tautan esai asli",
    date: "115 esai",
    href: `./pages/d887eb41-9569-405c-8f64-24d9a387c1c2.html`,
    mark: "ETK",
    keywords: "esai panjang teknologi ai strategi bisnis paul graham do things that don't scale founder mode ben thompson stratechery aggregation theory bill gates line marc andreessen software is eating the world techno optimist patrick mckenzie patio11 dario amodei machines of loving grace richard sutton bitter lesson andrej karpathy software 2.0 gwern scaling hypothesis tim urban wait but why vannevar bush eugene wei status as a service joel spolsky bret victor naval ravikant startup platform agregator rekayasa perangkat lunak produktivitas ekonomi digital wajib baca"
  },
  {
    title: "Daftar Pustaka Esai Pengambilan Keputusan & Model Mental",
    group: "riset",
    site: "114 esai lengkap yang bisa dibaca penuh · 11 penulis & sumber (Farnam Street/Shane Parrish, Scott Alexander, LessWrong/Eliezer Yudkowsky, Tim Urban/Wait But Why, Derek Sivers, Morgan Housel, James Clear, Cedric Chin/Commoncog, Donella Meadows, Venkatesh Rao, Paul Graham) · 6 tema · 30 ★ Wajib Baca · ringkasan & inti esai ID · tautan esai asli",
    date: "114 esai",
    href: `./pages/94f45664-cd96-4bd7-9bcc-3395bbcf3c77.html`,
    mark: "EM",
    keywords: "esai pengambilan keputusan model mental probabilitas bias kognitif rasionalitas berpikir sistem insentif produktivitas fokus psikologi sosial dinamika kelompok farnam street shane parrish scott alexander slate star codex astral codex ten lesswrong eliezer yudkowsky tim urban wait but why derek sivers morgan housel james clear cedric chin commoncog donella meadows leverage points venkatesh rao ribbonfarm gervais principle paul graham inversi first principles second order thinking bayes moloch wajib baca"
  },
  {
    title: "Daftar Pustaka Surat Pendiri Perusahaan & Memo Internal Legendaris",
    group: "riset",
    site: "103 surat pemegang saham, surat pendiri saat IPO & memo internal yang bisa dibaca penuh · Jeff Bezos & Andy Jassy/Amazon, Larry Page & Sergey Brin/Google, Jamie Dimon/JPMorgan, Satya Nadella & Bill Gates/Microsoft, Mark Leonard/Constellation, Elon Musk/Tesla, Steve Jobs, Netflix, Valve, Stripe, Airbnb, Spotify, dan surat IPO pendiri · 6 tema · 30 ★ Wajib Baca · ringkasan & inti surat ID · tautan naskah asli",
    date: "103 naskah",
    href: `./pages/a5f1fe64-2052-4592-bb18-da1969f019f0.html`,
    mark: "SP",
    keywords: "surat pendiri memo internal legendaris founder letter shareholder letter jeff bezos andy jassy amazon day 1 larry page sergey brin google alphabet owners manual jamie dimon jpmorgan satya nadella microsoft bill gates internet tidal wave trustworthy computing mark leonard constellation software elon musk tesla master plan steve jobs thoughts on flash thoughts on music reed hastings netflix culture valve handbook patrick collison stripe tobi lutke shopify brian chesky airbnb mark zuckerberg meta year of efficiency howard schultz starbucks daniel ek spotify ipo s-1 wajib baca"
  },
  {
    title: "Riset LP Gacor di X: Akun Terverifikasi & Bedah Strategi Asli",
    group: "riset",
    site: "16 akun X + 10 wallet on-chain \xB7 Kerangka anti-LARP, bedah strategi Meteora DLMM & EVM",
    date: "Laporan riset",
    href: `./pages/325b071e-7fa3-44eb-8754-2db0163288ae.html`,
    mark: "LP",
    keywords: "lp liquidity pool meteora dlmm solana evm uniswap larp profit on-chain strategi bid-ask x twitter"
  },
  {
    title: "Dashboard Chart & Analisis @buzysqw",
    group: "riset",
    site: "1.164 gambar chart \xB7 5 tema \xD7 2 bagian (40 chart resolusi penuh/tema) \xB7 arsip 5.221 postingan",
    date: "Dashboard",
    href: `./pages/24fe6901-b240-4201-8bd5-3e7d8db018d7.html`,
    mark: "BZ",
    keywords: "buzysqw polaris xux bitcoin ethereum altcoin near sol hype saham makro chart dashboard x twitter"
  },
  {
    title: "Dashboard Chart & Analisis @wick_btc",
    group: "riset",
    site: "1.898 gambar chart \xB7 7 tema (BTC, ETH, Altcoin, Dominasi, Makro) \xB7 bandingkan berdampingan",
    date: "Dashboard",
    href: `./pages/ccdcf4e6-71ae-4e1f-a95f-4538477b7359.html`,
    mark: "WK",
    keywords: "wick_btc wick btc bitcoin ethereum altcoin zec hype sol neowave elliott chart dashboard x twitter"
  },
  {
    title: "Dashboard Chart & Analisis @vinnydif",
    group: "riset",
    site: "Arsip & perbandingan chart crypto dari X @vinnydif (termasuk halaman Bitcoin)",
    date: "Dashboard",
    href: `./pages/292b7644-8208-48d1-b9a4-003d7c9d9899.html`,
    mark: "VN",
    keywords: "vinnydif chart bitcoin crypto dashboard x twitter analisis"
  },
  {
    title: "Simulasi Peradaban GENESIS \u2014 Pulau Karang",
    group: "riset",
    site: "Simulasi harian gaya Lord of the Flies (diperbarui rutin tiap 08:00 WIB)",
    date: "Simulasi harian",
    href: `./pages/f8f925ee-3909-4e33-9891-e2e46ab472b9.html`,
    mark: "GN",
    keywords: "genesis pulau karang simulasi peradaban lord of the flies harian"
  },
  {
    title: "Ensiklopedia Pola Trading Lengkap",
    group: "riset",
    site: "469 pola \xB7 Elliott Wave, Harmonic, Chart Pattern & statistik Bulkowski, Candlestick, Wyckoff/SMC/ICT, Price Action & Volume, Orderflow & Derivatif Kripto, Market Profile & Al Brooks, Fibonacci/Ichimoku/Gann/P&F, Indikator (MACD, RSI, dll.), Katalog Lengkap Bulkowski \xB7 diagram & sumber tertaut",
    date: "10 kategori",
    href: `./pages/2835f961-ad34-46a3-8ecc-06e374ed4eef.html`,
    mark: "PT",
    keywords: "ensiklopedia pola trading pattern elliott wave harmonic gartley expanded flat fibonacci ichimoku gann point figure chart pattern candlestick bulkowski wyckoff smc ict price action supply demand volume divergence orderflow footprint cvd market profile tpo al brooks indikator macd rsi bollinger stochastic adx supertrend pivot wyckoff 2.0 tradingwyckoff hukum wyckoff fase order book market buy market sell maker counterparty re-distribusi"
  },
  {
    title: "Pemindai Pola Chart (Harmonic, Elliott Wave & Chart Pattern)",
    group: "riset",
    site: "Alat trading/analisis \xB7 upload screenshot lalu tap titik swing, atau scan candle Binance (sampel) / CSV \xB7 Gartley, Bat, Butterfly, Crab, Cypher, Shark, AB=CD, Wave 4, ABC, Wedge, Triangle, H&S",
    date: "Pemindai",
    href: `./pages/ace49eb2-97b0-4304-88e0-1206ec2af825.html`,
    mark: "PP",
    keywords: "pemindai scanner scan chart pola trading analisis harmonic gartley bat butterfly crab cypher shark abcd elliott wave 4 flat zigzag wedge triangle channel double top head shoulders screenshot csv crypto btc"
  },
  {
    title: "Playbook Konfluensi Multi-Aliran & Manajemen Risiko",
    group: "riset",
    site: "Pendamping Ensiklopedia Pola Trading \xB7 kerangka top-down multi-timeframe \xB7 8 resep konfluensi (termasuk ala @JTheretohelp1) \xB7 kalkulator position sizing & risk-reward \xB7 checklist pre-trade \xB7 aturan drawdown",
    date: "Playbook",
    href: `./pages/5f04c088-ac16-4322-ab2c-5d7a73e30aed.html`,
    mark: "PK",
    keywords: "playbook konfluensi multi aliran manajemen risiko position sizing risk reward expectancy checklist pre-trade drawdown multi timeframe mtf jttheretohelp 7th key"
  }
];
const SECTIONS = [
  {
    id: "keuangan",
    heading: "YouTube \u2014 Crypto, Keuangan & Makro",
    caption: "9 perpustakaan video kurasi dengan filter bahasa dan catatan topik bahasa Indonesia."
  },
  {
    id: "ai",
    heading: "YouTube \u2014 AI, Coding & Kreatif",
    caption: "7 perpustakaan seputar AI, vibe coding, produksi video, storytelling, dan animasi gambar asli."
  },
  {
    id: "gl",
    heading: "Komik, Animasi, Novel & Fanfic Yuri / GL",
    caption: "11 rak koleksi manga/manhwa/manhua murni GL, animasi, novel 52shuku (termasuk rak khusus mirip \u300A\u9006\u5149[\u91CD\u751F]\u300B), mesin pencari novel GL serupa untuk seluruh katalog 52shuku, Daftar Pustaka · Koleksi Baihe (10.156 judul dalam 117 rak + 5 penjelajah + Favorit Baihe Link), serta fanfic pilihan dari AO3 dan FF.net."
  },
  {
    id: "riset",
    heading: "Buku, Riset & Simulasi Interaktif",
    caption: "20 halaman khusus: rak buku f15library.com, Daftar Pustaka Memo & Esai Investor Legendaris, Daftar Pustaka Surat Pendiri Perusahaan & Memo Internal Legendaris, Daftar Pustaka Buku Psikologi, Strategi & Pengambilan Keputusan, Daftar Pustaka Kuliah Umum Universitas Gratis, Daftar Pustaka Pidato & Ceramah Klasik Terbaik, Daftar Pustaka Episode Podcast & Wawancara Terbaik, Daftar Pustaka Sejarah Krisis Keuangan & Gelembung Pasar, Daftar Pustaka Esai Trading, Manajemen Risiko & Psikologi Pasar, Daftar Pustaka Esai Panjang Teknologi, AI & Strategi Bisnis, Daftar Pustaka Esai Geopolitik, Ekonomi Makro & Energi, Daftar Pustaka Esai Pengambilan Keputusan & Model Mental, riset LP X anti-LARP, analisis chart @buzysqw, @wick_btc, @vinnydif, simulasi harian GENESIS, serta Ensiklopedia Pola Trading Lengkap, Playbook, dan Pemindai Pola Chart."
  }
];
function App() {
  const [group, setGroup] = useState("semua");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIBRARIES.filter((item) => {
      if (group !== "semua" && item.group !== group) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.site.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q);
    });
  }, [group, query]);
  const counts = useMemo(
    () => ({
      semua: LIBRARIES.length,
      keuangan: LIBRARIES.filter((i) => i.group === "keuangan").length,
      ai: LIBRARIES.filter((i) => i.group === "ai").length,
      gl: LIBRARIES.filter((i) => i.group === "gl").length,
      riset: LIBRARIES.filter((i) => i.group === "riset").length
    }),
    []
  );
  const visibleSections = useMemo(
    () => SECTIONS.map((sec) => ({
      ...sec,
      items: filtered.filter((item) => item.group === sec.id)
    })).filter((sec) => sec.items.length > 0),
    [filtered]
  );
  return /* @__PURE__ */ jsxDEV(
    Page,
    {
      title: "Daftar Pustaka Utama",
      summary: "Indeks satu pintu untuk seluruh 36 perpustakaan YouTube, rak buku, komik, animasi, novel, fanfic, dashboard riset, dan simulasi yang sudah dibuat.",
      width: "column",
      children: [
        /* @__PURE__ */ jsxDEV(Section, { heading: "Cari & Saring Koleksi", children: [
          /* @__PURE__ */ jsxDEV(
            Input,
            {
              label: "Cari rak atau topik",
              placeholder: "Ketik misal: makro, meteora, cursor, yuri, caitlyn, oversimplified...",
              value: query,
              onChange: (v) => setQuery(v)
            },
            void 0,
            false,
            {
              fileName: "source.canvas.tsx",
              lineNumber: 419,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            Segmented,
            {
              value: group,
              onChange: (v) => setGroup(v),
              options: [
                { value: "semua", label: "Semua", count: counts.semua },
                { value: "keuangan", label: "Crypto & Makro", count: counts.keuangan },
                { value: "ai", label: "AI & Kreatif", count: counts.ai },
                { value: "gl", label: "Yuri & GL", count: counts.gl },
                { value: "riset", label: "Riset & Simulasi", count: counts.riset }
              ]
            },
            void 0,
            false,
            {
              fileName: "source.canvas.tsx",
              lineNumber: 425,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(Text, { children: [
            "Menampilkan ",
            filtered.length,
            " dari ",
            LIBRARIES.length,
            " rak. Ketuk kartu mana saja untuk langsung membuka berandanya."
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 436,
            columnNumber: 9
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 418,
          columnNumber: 7
        }, this),
        visibleSections.map((sec) => /* @__PURE__ */ jsxDEV(Section, { heading: sec.heading, caption: sec.caption, children: /* @__PURE__ */ jsxDEV(
          LinkCards,
          {
            links: sec.items.map((item) => ({
              title: item.title,
              site: item.site,
              date: item.date,
              href: item.href,
              mark: item.mark
            }))
          },
          void 0,
          false,
          {
            fileName: "source.canvas.tsx",
            lineNumber: 443,
            columnNumber: 11
          },
          this
        ) }, sec.id, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 442,
          columnNumber: 9
        }, this)),
        /* @__PURE__ */ jsxDEV(BackToTop, { label: "Kembali ke atas" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 455,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "source.canvas.tsx",
      lineNumber: 413,
      columnNumber: 5
    },
    this
  );
}
export {
  App as default
};
