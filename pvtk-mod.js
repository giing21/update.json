(function(){
  var PRIMARY_JSON = "https://raw.githubusercontent.com/giing21/update.json/main/update.json";
  var FALLBACK_JSON = "https://cdn.jsdelivr.net/gh/giing21/update.json@main/update.json";

  var DEFAULT_DATA = {
    version_name: "v11.4 FREE",
    changelog: "- Redeem Code 3 Hari, 7 Hari & 14 Hari (wajib lihat & klik iklan)\n- Anti-Cracker v2.0 + Kode Spesial 7 Hari + Mode Admin Permanen",
    download_url: "https://giing.mobie.in/PVTK-MOD",
    changelog_history: [{"ver": "v11.4 FREE", "tag": "Terbaru", "items": ["Pilihan Redeem Code 3 Hari (G3), 7 Hari (G7), & 14 Hari (G14) di website dengan syarat wajib lihat & klik iklan", "Anti-Cracker v2.0: CSPRNG Server-Side Supabase (anti-keygen), Anti-Hook memori, Anti-Debugger, & Anti-Rollback Jam HP", "Mode Admin Permanen bebas popup iklan (HWID-locked) + Kode Spesial 7 Hari (1x per HWID, iklan tetap muncul)"]}, {"ver": "v11.3 FREE", "tag": "Click-Gate", "items": ["Wajib klik tombol '1. Buka Link' di dalam game (Click-Gate aman) & otomatis meneruskan HWID ke website", "Sistem Anti-Share Kode Unik Per-HWID (GM-XXXX-XXXX) berbasis SHA-256 — kode HP lain otomatis ditolak", "Website siap 5 slot banner Adsterra (320x50, 300x250, Native Banner), Social Bar, Smartlink rotator, & Popup pasca-loading"]}, {"ver": "v11.2 FREE", "tag": "Admin HWID", "items": ["Admin Code Permanen bebas iklan terkunci HWID perangkat (SHA-256 + XOR)", "Masking password otomatis (👁/🙈) & tombol 1-klik salin ID Perangkat di dialog Redeem", "Sinkronisasi live halaman web giing.mobie.in/PVTK-MOD & audit forensik v13.4"]}, {"ver": "v11.0 FREE", "tag": "Dual-Lang", "items": ["Semua fitur resmi 100% GRATIS lewat Free Redeem Code online (update.json)", "Tersedia 2 versi in-game: Bahasa Indonesia (15.974 baris terkurasi) & English + Clone (.e2)", "3 bahasa menu mod (INDO / ENG / VIET), 130 Audio HD, & iklan Shopee non-blocking ramah AFK"]}, {"ver": "v10.20", "tag": "Master Fix", "items": ["Pelindung transisi map WorldStateGate & 1-Gate Heal anti boros potion", "Auto-Escape v2.1 di Game Thread (kabur instan dari Boss kuat tanpa mati)", "Normalisasi aksen Vietnam (G.foldVietnamese), anti nyasar Home City, & watchdog Receive Data"]}, {"ver": "v10.0 – v10.18", "tag": "15 AI + HD-2D", "items": ["15 Karyawan AI + SQLite Brain dengan rute BFS lintas map otomatis", "Mode visual OpenGL ES HD-2D / HD-2.5D anti-blur & AfkWatchdogModule 60 FPS", "Sistem proteksi integritas sertifikat anti-repack (ProIntegrityGuard)"]}, {"ver": "v8.0 – v9.0", "tag": "Headless", "items": ["Headless Battle Engine (0x30d6) & SoftSync untuk farming instan tanpa lag animasi", "QuestPopupHandler otomatis konfirmasi dialog, terima, dan setor misi", "Otomatisasi kompilasi & audit smali langsung lewat GitHub Actions"]}, {"ver": "v7.0 – v7.5 Clean", "tag": "Arsitektur DEX", "items": ["Pemisahan total modul mod ke classes2.dex bersih & UI melayang GiiNG Mod", "Nearest Auto-Farm, RNG Seed Finder, Auto-Sell, Auto-Claim, Pet Auto-Heal, & Auto-Repair", "Quick Mission Auto-Path, Background AFK, & 6 tingkat Speed Booster 60 FPS"]}, {"ver": "v6.0", "tag": "Bundel", "items": ["Penggabungan seluruh modul stabil ke dalam 1 APK terpadu anti force close", "Auto-target musuh otomatis, optimasi PvE aman, & penghematan skill"]}, {"ver": "v1.0 – v5.0", "tag": "Fondasi", "items": ["Rilis awal PVTK GiiNG Mod dengan menu melayang (Floating Menu) toggleable", "Implementasi awal Auto-Farm stasioner, Auto-Heal dasar, & penyesuaian PvE aman"]}],
    web_ads: {"enabled": true, "provider": "adsterra_monetag", "watch_seconds": 15, "display_slot_count": 4, "popup_after_redeem": true, "popup_close_delay_sec": 3, "direct_link": "https://ardance.org/4/8be3c5a40f20701da659e6fab89151a0", "smartlinks": ["https://ardance.org/4/8be3c5a40f20701da659e6fab89151a0", "https://uplcm.com/4/12522266"], "direct_link_banners": true, "global_scripts": [{"src": "https://bellnewyork.org/14/52fcd6a2ad2efe200dd7862c9cbb5754", "zone": ""}], "adsterra_native": {"script_url": "https://bellnewyork.org/21/86f8a0ab30726eb58cdfc320fe550e49", "container_id": "container-86f8a0ab30726eb58cdfc320fe550e49"}, "banners": {"top": {"key": "d3e1affa9cead6008be79f5b9d288a43", "script_url": "https://bellnewyork.org/22/d3e1affa9cead6008be79f5b9d288a43", "host": "bellnewyork.org", "width": 320, "height": 50}, "gate": {"key": "256bc9c736722b2caacc9e281d940a74", "script_url": "https://bellnewyork.org/22/256bc9c736722b2caacc9e281d940a74", "host": "bellnewyork.org", "width": 300, "height": 250}, "mid": {"key": "", "script_url": "", "host": "bellnewyork.org", "width": 300, "height": 250}, "bottom": {"key": "d3e1affa9cead6008be79f5b9d288a43", "script_url": "https://bellnewyork.org/22/d3e1affa9cead6008be79f5b9d288a43", "host": "bellnewyork.org", "width": 320, "height": 50}, "popup": {"key": "256bc9c736722b2caacc9e281d940a74", "script_url": "https://bellnewyork.org/22/256bc9c736722b2caacc9e281d940a74", "host": "bellnewyork.org", "width": 300, "height": 250}}},
    web_redeem: {"supabase_url": "https://ofghwhcypxuhsazzenic.supabase.co", "supabase_anon_key": "sb_publishable_F7GDpAvk1qCri4Os6Rh1mQ_nx2S8m04", "require_click_to_reveal": true, "tiers": [{"days": 3, "wait_sec": 15, "req_clicks": 1, "badge": "CEPAT"}, {"days": 7, "wait_sec": 20, "req_clicks": 2, "badge": "POPULER"}, {"days": 14, "wait_sec": 30, "req_clicks": 3, "badge": "TERLAMA"}]},
    downloads: {
      id_apk: "https://github.com/giing21/update.json/releases/latest/download/PVTK_Mod_ID_Universal.apk",
      en_apk: "https://github.com/giing21/update.json/releases/latest/download/PVTK_Mod_EN_Universal.apk",
      clone_apk: "https://github.com/giing21/update.json/releases/latest/download/PVTK_Mod_ID_Clone.apk"
    },
    redeem: {
      require_code: true,
      hwid_token_mode: true,
      codes: [],
      duration_hours: 72,
      info_id: "100% GRATIS! Pilih paket 3 / 7 / 14 Hari, lihat & klik iklan sponsor, lalu masukkan HWID HP Anda untuk membuka kode unik Anti-Share.",
      info_en: "100% FREE! Choose 3 / 7 / 14 Days, view & click sponsor ads, then enter your device HWID to unlock your unique Anti-Share code.",
      info_vi: "MIỄN PHÍ 100%! Chọn gói 3 / 7 / 14 Ngày, xem & nhấp quảng cáo tài trợ, sau đó nhập HWID máy để mở mã riêng."
    },
    ads: {
      enabled: true,
      items: [
        {
          badge: "SHOPEE XTRA",
          title: "Pendingin Ponsel NEIKU Z3 — 3 Level AI & LED RGB",
          desc: "Atur suhu otomatis pakai AI Smart Chip, support magnetik & clip, ringan untuk Android & iPhone. AFK tetap adem!",
          price_tag: "Mode AI • Type-C",
          cta: "Beli Sekarang di Shopee",
          image_url: "",
          target_url: "https://s.shopee.co.id/6q38ztbOdO?exp_info=tt_zw3qGdxm"
        },
        {
          badge: "HARGA HEMAT",
          title: "Fan Cooler HP Gaming Magnetic 3 Mode AI RGB LED",
          desc: "Pendingin ponsel Type-C ekonomis dengan 3 mode AI & lampu RGB. Cocok buat farming PVTK seharian.",
          price_tag: "Rp35.000",
          cta: "Cek di Shopee",
          image_url: "",
          target_url: "https://s.shopee.co.id/7VIpnM6ni2"
        },
        {
          badge: "PRO GAMER",
          title: "FLYDIGI Vader 5 Pro PC Controller Hall Joystick",
          desc: "Force Adjustment Lever Joystick Hall & Micro 2-in-1 Triggers untuk kontrol presisi kelas pro.",
          price_tag: "Rp1.350.000",
          cta: "Lihat di Shopee",
          image_url: "",
          target_url: "https://s.shopee.co.id/6AnSD5iPzc"
        }
      ]
    }
  };

  var I18N = {
    id: {
      heroTitle: "Free Redeem Code & Download APK",
      heroSub: "Pilih paket 3, 7, atau 14 Hari — 100% GRATIS! Tersedia versi Bahasa Indonesia, English, & Clone (.e2).",
      redeemHeading: "🎁 Ambil Free Redeem Code (3 / 7 / 14 Hari)",
      step1: "1. Lihat & Klik QC",
      step2: "2. Input HWID",
      step3: "3. Kode Terbuka",
      tierDaysLbl: function(d){ return d + " Hari"; },
      tierReqLbl: function(w, c){ return w + "d • " + c + "x Klik"; },
      gateHead: "📺 Wajib Lihat & Klik Iklan Sebelum Input HWID",
      gateDesc: "Pilih durasi kode di atas, lalu selesaikan timer lihat iklan & klik iklan sponsor untuk membuka kolom HWID.",
      reqWatchWait: function(rem){ return "👁 Lihat Iklan: " + rem + "d lagi"; },
      reqWatchOk: "✅ Lihat Iklan: Selesai",
      reqClickNeed: function(done, req){ return "👆 Klik Iklan: " + done + "/" + req + " wajib"; },
      reqClickOk: function(req){ return "✅ Klik Iklan: " + req + "/" + req; },
      gateStartBtn: function(w, c){ return "▶ Mulai Lihat (" + w + "d) & Klik Iklan (1/" + c + ")"; },
      gateClickMoreBtn: function(done, req){ return "🔥 Wajib Klik Iklan Berikutnya (" + (done + 1) + "/" + req + ")"; },
      gateClickCoolBtn: function(s){ return "⏳ Tunggu " + s + " detik untuk klik berikutnya..."; },
      gateContinueBtn: "✅ Syarat Terpenuhi — Lanjut Input HWID",
      gateRunning: function(s){ return "⏳ Menonton iklan... tersisa " + s + " detik"; },
      gateNeedClicks: function(done, req){ return "⚠️ Timer selesai! Selesaikan " + (req - done) + " klik iklan lagi untuk lanjut."; },
      gatePaused: "⚠️ Timer dijeda saat tab lain dibuka tanpa klik sponsor.",
      gateDone: "✅ Lihat & klik iklan terpenuhi! Membuka input HWID...",
      hwidLbl: "📋 ID Perangkat (HWID) dari Dialog Redeem Game:",
      hwidPh: "Contoh: E8EE-CEB8-E20F-7A91",
      hwidHint: "Buka game → MOD → Free Redeem Code → ketuk '1. Buka Link' agar HWID otomatis terisi di sini.",
      hwidBtn: function(d){ return "🔓 Verifikasi HWID & Buat Kode " + d + " Hari"; },
      hwidErrEmpty: "Masukkan ID Perangkat (HWID) minimal 8 huruf/angka.",
      hwidErrServer: "Gagal memverifikasi sesi server. Ulangi syarat lihat & klik iklan.",
      loadTitle: "Memproses HWID & Menerbitkan Redeem Code Aman...",
      loadSteps: [
        "Memvalidasi format & keamanan HWID...",
        "Memeriksa bukti lihat & klik iklan...",
        "Menerbitkan kode unik Anti-Share...",
        "Selesai! Menyiapkan Redeem Code..."
      ],
      changeHwid: "Ubah Paket / HWID",
      codeLbl: function(d){ return "Kode Unik Perangkat Anda (" + d + " Hari)"; },
      revealNote: "🔒 Kode wajib dilihat & diklik: ketuk tombol di bawah untuk membuka tampilan kode + sponsor.",
      revealBtn: "👁 Lihat & Buka Kode Redeem",
      copyBtn: "📋 Salin Kode Redeem",
      freeNote: "✅ 100% Gratis • Anti-Share",
      durFmt: function(d){ return "⏱ Masa aktif: " + (d * 24) + " jam (" + d + " hari)"; },
      dlHeading: "📦 Download APK PVTK GiiNG Mod",
      dlBtn: "Unduh",
      dlDescId: "Teks in-game full Bahasa Indonesia + 15 AI + 130 Audio HD",
      dlDescEn: "Teks in-game English + 15 AI Director + 130 Audio HD",
      dlDescClone: "Bisa dipasang berdampingan dengan versi Utama (2 akun 1 HP)",
      promoHeading: "🛒 Rekomendasi Gear AFK & Promo Shopee",
      promoSub: "Dukung mod ini tetap 100% gratis dengan cek promo perlengkapan gaming pilihan di bawah:",
      promoCta: "Cek di Shopee",
      howHeading: "📖 Cara Menggunakan Free Redeem Code",
      howSteps: [
        "Dari dalam game, ketuk <strong>MOD</strong> → <strong>Free Redeem Code</strong> → ketuk <strong>🔗 1. Buka Link</strong>.",
        "Pilih paket durasi <strong>3 Hari</strong>, <strong>7 Hari</strong>, atau <strong>14 Hari</strong>, lalu selesaikan syarat <strong>lihat & klik iklan</strong>.",
        "Tunggu animasi loading HWID selesai 100% dan tutup popup iklan.",
        "Ketuk <strong>👁 Lihat & Buka Kode</strong> → <strong>📋 Salin Kode</strong> → kembali ke game dan tekan <strong>✅ 2. Tukar Kode</strong>!"
      ],
      afkTip: "⚙️ <strong>Tips AFK Stabil:</strong> Buka Tab <strong>Set</strong> di menu MOD → ketuk <strong>Izin Baterai</strong> → pilih <strong>Tidak Dibatasi (Unrestricted)</strong> agar bot tetap berjalan di latar belakang.",
      chgHeading: "📜 Riwayat Update (v1.0 – v11.4)",
      verShowAll: "Lihat Semua Versi (v1.0 – v11.4)",
      verHideOld: "Sembunyikan Versi Lama",
      copied: "✅ Kode berhasil disalin: ",
      liveOk: "● Sinkron Live",
      liveCache: "● Mode Siaga",
      adLabel: "Iklan Sponsor",
      popupPill: "IKLAN • KODE SIAP",
      popupMsg: "🎉 Verifikasi HWID & iklan selesai! Tutup popup ini untuk melihat & menyalin kode Anda.",
      popupWait: function(s){ return "Tutup (" + s + "d)"; },
      popupClose: "✕ Tutup & Lihat Kode"
    },
    en: {
      heroTitle: "Free Redeem Code & APK Download",
      heroSub: "Choose 3, 7, or 14 Days — 100% FREE! Available in English, Indonesian, and Clone (.e2).",
      redeemHeading: "🎁 Get Free Redeem Code (3 / 7 / 14 Days)",
      step1: "1. View & Click Ad",
      step2: "2. Enter HWID",
      step3: "3. Code Ready",
      tierDaysLbl: function(d){ return d + " Days"; },
      tierReqLbl: function(w, c){ return w + "s • " + c + "x Click"; },
      gateHead: "📺 Mandatory Ad View & Click Before HWID",
      gateDesc: "Select your code duration above, then complete both the ad watch timer and required sponsor ad click(s).",
      reqWatchWait: function(rem){ return "👁 View Ad: " + rem + "s left"; },
      reqWatchOk: "✅ View Ad: Done",
      reqClickNeed: function(done, req){ return "👆 Click Ad: " + done + "/" + req + " req"; },
      reqClickOk: function(req){ return "✅ Click Ad: " + req + "/" + req; },
      gateStartBtn: function(w, c){ return "▶ Start View (" + w + "s) & Click Ad (1/" + c + ")"; },
      gateClickMoreBtn: function(done, req){ return "🔥 Required Next Ad Click (" + (done + 1) + "/" + req + ")"; },
      gateClickCoolBtn: function(s){ return "⏳ Wait " + s + "s for next click..."; },
      gateContinueBtn: "✅ Requirements Met — Continue to HWID",
      gateRunning: function(s){ return "⏳ Watching ad... " + s + " seconds left"; },
      gateNeedClicks: function(done, req){ return "⚠️ Timer done! Complete " + (req - done) + " more ad click(s) to continue."; },
      gatePaused: "⚠️ Timer paused while tab is hidden.",
      gateDone: "✅ Ad view & click completed! Opening HWID input...",
      hwidLbl: "📋 Device ID (HWID) from In-Game Redeem Dialog:",
      hwidPh: "Example: E8EE-CEB8-E20F-7A91",
      hwidHint: "Open game → MOD → Free Redeem Code → tap '1. Open Link' to auto-fill your HWID here.",
      hwidBtn: function(d){ return "🔓 Verify HWID & Issue " + d + "-Day Code"; },
      hwidErrEmpty: "Please enter a valid Device ID (at least 8 letters/numbers).",
      hwidErrServer: "Server session check failed. Please complete ad view & click again.",
      loadTitle: "Verifying HWID & Issuing Secure Redeem Code...",
      loadSteps: [
        "Validating device HWID security...",
        "Checking ad view & click proof...",
        "Issuing unique Anti-Share code...",
        "Done! Preparing your Redeem Code..."
      ],
      changeHwid: "Change Plan / HWID",
      codeLbl: function(d){ return "Your Unique Device Code (" + d + " Days)"; },
      revealNote: "🔒 Tap below to reveal your code and confirm sponsor view.",
      revealBtn: "👁 Reveal Redeem Code",
      copyBtn: "📋 Copy Redeem Code",
      freeNote: "✅ 100% Free • Anti-Share",
      durFmt: function(d){ return "⏱ Duration: " + (d * 24) + " hours (" + d + " days)"; },
      dlHeading: "📦 Download PVTK GiiNG Mod APK",
      dlBtn: "Download",
      dlDescId: "Full Indonesian in-game text + 15 AI + 130 HD Audio",
      dlDescEn: "Original English in-game text + 15 AI Director + 130 HD Audio",
      dlDescClone: "Side-by-side install with Main APK (dual account on 1 phone)",
      promoHeading: "🛒 AFK Gear & Featured Shopee Deals",
      promoSub: "Support keeping this mod 100% free by checking out these gaming gear deals:",
      promoCta: "View on Shopee",
      howHeading: "📖 How to Use the Free Redeem Code",
      howSteps: [
        "In-game, tap <strong>MOD</strong> → <strong>Free Redeem Code</strong> → tap <strong>🔗 1. Open Link</strong>.",
        "Pick <strong>3 Days</strong>, <strong>7 Days</strong>, or <strong>14 Days</strong>, then complete the <strong>ad view & click</strong>.",
        "Wait for HWID loading 100% and close the ad popup.",
        "Tap <strong>👁 Reveal Code</strong> → <strong>📋 Copy</strong> → return to game and tap <strong>✅ 2. Redeem</strong>!"
      ],
      afkTip: "⚙️ <strong>AFK Tip:</strong> Open the <strong>Set</strong> tab in MOD → tap <strong>Battery Opt</strong> → choose <strong>Unrestricted</strong> so Android never kills background farming.",
      chgHeading: "📜 Update History (v1.0 – v11.4)",
      verShowAll: "Show All Versions (v1.0 – v11.4)",
      verHideOld: "Hide Older Versions",
      copied: "✅ Code copied: ",
      liveOk: "● Live Synced",
      liveCache: "● Fallback Mode",
      adLabel: "Sponsored Ad",
      popupPill: "AD • CODE READY",
      popupMsg: "🎉 HWID & ad verified! Close this popup to reveal & copy your code.",
      popupWait: function(s){ return "Close (" + s + "s)"; },
      popupClose: "✕ Close & View Code"
    },
    vi: {
      heroTitle: "Mã Miễn Phí & Tải APK",
      heroSub: "Chọn gói 3, 7 hoặc 14 Ngày — MIỄN PHÍ 100%! Có bản Tiếng Anh, Indonesia và Clone (.e2).",
      redeemHeading: "🎁 Nhận Mã Miễn Phí (3 / 7 / 14 Ngày)",
      step1: "1. Xem & Nhấp QC",
      step2: "2. Nhập HWID",
      step3: "3. Mở Mã",
      tierDaysLbl: function(d){ return d + " Ngày"; },
      tierReqLbl: function(w, c){ return w + "g • " + c + " lần nhấp"; },
      gateHead: "📺 Bắt Buộc Xem & Nhấp Quảng Cáo Trước Khi Nhập HWID",
      gateDesc: "Chọn thời hạn mã ở trên rồi hoàn tất đồng hồ xem QC và số lần nhấp quảng cáo bắt buộc.",
      reqWatchWait: function(rem){ return "👁 Xem QC: còn " + rem + "g"; },
      reqWatchOk: "✅ Xem QC: Xong",
      reqClickNeed: function(done, req){ return "👆 Nhấp QC: " + done + "/" + req; },
      reqClickOk: function(req){ return "✅ Nhấp QC: " + req + "/" + req; },
      gateStartBtn: function(w, c){ return "▶ Bắt Đầu Xem (" + w + "g) & Nhấp QC (1/" + c + ")"; },
      gateClickMoreBtn: function(done, req){ return "🔥 Nhấp Quảng Cáo Tiếp Theo (" + (done + 1) + "/" + req + ")"; },
      gateClickCoolBtn: function(s){ return "⏳ Chờ " + s + "g cho lượt nhấp tiếp..."; },
      gateContinueBtn: "✅ Đã Đủ Điều Kiện — Nhập HWID",
      gateRunning: function(s){ return "⏳ Đang xem quảng cáo... còn " + s + " giây"; },
      gateNeedClicks: function(done, req){ return "⚠️ Hết giờ! Cần thêm " + (req - done) + " lượt nhấp quảng cáo để tiếp tục."; },
      gatePaused: "⚠️ Tạm dừng đếm ngược khi chuyển tab.",
      gateDone: "✅ Hoàn tất xem & nhấp quảng cáo! Đang mở ô HWID...",
      hwidLbl: "📋 ID Thiết Bị (HWID) từ Bảng Nhập Mã Trong Game:",
      hwidPh: "Ví dụ: E8EE-CEB8-E20F-7A91",
      hwidHint: "Mở game → MOD → Nhập Mã Miễn Phí → nhấn '1. Mở Link' để tự điền HWID.",
      hwidBtn: function(d){ return "🔓 Xác Minh HWID & Tạo Mã " + d + " Ngày"; },
      hwidErrEmpty: "Vui lòng nhập ID Thiết Bị (HWID) hợp lệ (ít nhất 8 ký tự).",
      hwidErrServer: "Xác minh máy chủ thất bại. Vui lòng xem & nhấp quảng cáo lại.",
      loadTitle: "Đang xác minh HWID & tạo Mã Bảo Mật...",
      loadSteps: [
        "Kiểm tra định dạng & bảo mật HWID...",
        "Xác nhận lượt xem & nhấp quảng cáo...",
        "Tạo mã riêng chống chia sẻ...",
        "Hoàn tất! Đang chuẩn bị mã..."
      ],
      changeHwid: "Đổi Gói / HWID",
      codeLbl: function(d){ return "Mã Riêng Cho Máy Của Bạn (" + d + " Ngày)"; },
      revealNote: "🔒 Nhấn nút bên dưới để hiện mã & xác nhận xem tài trợ.",
      revealBtn: "👁 Hiện Mã Miễn Phí",
      copyBtn: "📋 Sao Chép Mã Miễn Phí",
      freeNote: "✅ Miễn Phí 100% • Chống Chia Sẻ",
      durFmt: function(d){ return "⏱ Thời hạn: " + (d * 24) + " giờ (" + d + " ngày)"; },
      dlHeading: "📦 Tải APK PVTK GiiNG Mod",
      dlBtn: "Tải Về",
      dlDescId: "Giao diện game Tiếng Indonesia + 15 AI + 130 Âm thanh HD",
      dlDescEn: "Giao diện game Tiếng Anh + 15 AI + 130 Âm thanh HD",
      dlDescClone: "Cài song song với bản Chính (chơi 2 tài khoản trên 1 máy)",
      promoHeading: "🛒 Phụ Kiện Chơi Game & Ưu Đãi Shopee",
      promoSub: "Ủng hộ mod luôn miễn phí 100% bằng cách xem các ưu đãi phụ kiện bên dưới:",
      promoCta: "Xem trên Shopee",
      howHeading: "📖 Cách Nhập Mã Miễn Phí",
      howSteps: [
        "Trong game, nhấn <strong>MOD</strong> → <strong>Nhập Mã Miễn Phí</strong> → nhấn <strong>🔗 1. Mở Link</strong>.",
        "Chọn gói <strong>3 Ngày</strong>, <strong>7 Ngày</strong> hoặc <strong>14 Ngày</strong> rồi hoàn tất <strong>xem & nhấp QC</strong>.",
        "Chờ loading HWID 100% và đóng popup quảng cáo.",
        "Nhấn <strong>👁 Hiện Mã</strong> → <strong>📋 Sao Chép</strong> → quay lại game nhấn <strong>✅ 2. Nhập Mã</strong>!"
      ],
      afkTip: "⚙️ <strong>Mẹo Treo Máy Ổn Định:</strong> Vào tab <strong>Cài Đặt</strong> trong MOD → nhấn <strong>Cài Đặt Pin</strong> → chọn <strong>Không Hạn Chế</strong> để chạy nền mượt mà.",
      chgHeading: "📜 Lịch Sử Cập Nhật (v1.0 – v11.4)",
      verShowAll: "Xem Tất Cả Phiên Bản (v1.0 – v11.4)",
      verHideOld: "Ẩn Phiên Bản Cũ",
      copied: "✅ Đã sao chép mã: ",
      liveOk: "● Trực Tuyến",
      liveCache: "● Dự Phòng",
      adLabel: "Quảng Cáo Tài Trợ",
      popupPill: "QUẢNG CÁO • ĐÃ MỞ MÃ",
      popupMsg: "🎉 Xác minh HWID & QC thành công! Đóng cửa sổ này để hiện & sao chép mã.",
      popupWait: function(s){ return "Đóng (" + s + "g)"; },
      popupClose: "✕ Đóng & Xem Mã"
    }
  };

  var SHELL_HTML = ''
    + '<div class="topbar">'
    +   '<div class="brand"><span class="brand-dot"></span><span>GiiNG Mod Hub</span></div>'
    +   '<div class="lang-sw" role="group" aria-label="Language">'
    +     '<button class="lang-btn active" data-lang="id" onclick="setLang(\'id\')">INDO</button>'
    +     '<button class="lang-btn" data-lang="en" onclick="setLang(\'en\')">ENG</button>'
    +     '<button class="lang-btn" data-lang="vi" onclick="setLang(\'vi\')">VIET</button>'
    +   '</div>'
    + '</div>'
    + '<section class="hero">'
    +   '<span class="pill" id="verPill">PVTK / The World Online • v11.4 FREE</span>'
    +   '<h1 id="heroTitle">Free Redeem Code &amp; Download APK</h1>'
    +   '<p class="sub" id="heroSub"></p>'
    +   '<div class="badges">'
    +     '<span class="b-tag">🔐 3 / 7 / 14 Hari</span>'
    +     '<span class="b-tag">🛡 Anti-Cracker v2</span>'
    +     '<span class="b-tag">🤖 15 AI Auto-Quest</span>'
    +     '<span class="b-tag">🔊 130 Audio HD</span>'
    +   '</div>'
    + '</section>'
    + '<div class="ad-slot-box" id="adSlotTop" style="display:none"></div>'
    + '<section class="card">'
    +   '<div class="sec-title"><span id="redeemHeading"></span><span class="status-dot" id="syncStatus">● Live</span></div>'
    +   '<div class="step-bar">'
    +     '<div class="step-chip active" id="stChip1"></div>'
    +     '<div class="step-chip" id="stChip2"></div>'
    +     '<div class="step-chip" id="stChip3"></div>'
    +   '</div>'
    +   '<div class="gate-box" id="stageGate">'
    +     '<div class="hwid-auto-pill" id="hwidAutoPill"></div>'
    +     '<div class="tier-grid" id="tierGrid"></div>'
    +     '<div class="gate-head" id="gateHead"></div>'
    +     '<div class="gate-desc" id="gateDesc"></div>'
    +     '<div class="gate-ad-wrap" id="adSlotGate"></div>'
    +     '<div class="req-row">'
    +       '<div class="req-pill need" id="reqWatchPill"></div>'
    +       '<div class="req-pill need" id="reqClickPill"></div>'
    +     '</div>'
    +     '<div class="gate-prog-wrap"><div class="gate-prog-bar" id="gateProgBar"></div></div>'
    +     '<div class="gate-timer-txt" id="gateTimerTxt"></div>'
    +     '<button class="btn btn-blue" id="gateStartBtn" type="button" onclick="startAdGate()"></button>'
    +     '<button class="btn btn-amber" id="gateClickMoreBtn" type="button" onclick="clickMandatoryAd()" style="display:none;margin-top:7px"></button>'
    +     '<button class="btn btn-copy" id="gateContinueBtn" type="button" onclick="proceedToHwid()" style="display:none;margin-top:7px"></button>'
    +     '<div class="gate-paused" id="gatePausedTxt"></div>'
    +   '</div>'
    +   '<div class="hwid-box" id="stageHwid" style="display:none">'
    +     '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'
    +       '<span class="tier-pill-badge" id="selectedTierBadge"></span>'
    +       '<button class="mini-copy" id="backToGateBtn" type="button" onclick="resetToGate()"></button>'
    +     '</div>'
    +     '<label class="hwid-lbl" for="hwidInput" id="hwidLbl"></label>'
    +     '<input class="hwid-input" id="hwidInput" type="text" maxlength="24" autocomplete="off" spellcheck="false">'
    +     '<div class="hwid-err" id="hwidErr"></div>'
    +     '<div class="hwid-hint" id="hwidHint"></div>'
    +     '<button class="btn btn-copy" id="hwidSubmitBtn" type="button" onclick="submitHwid()"></button>'
    +   '</div>'
    +   '<div class="load-box" id="stageLoading" style="display:none">'
    +     '<div class="spinner-wrap"><div class="spin-ring"></div><div class="spin-ring-inner"></div><div class="spin-pct" id="loadPct">0%</div></div>'
    +     '<div class="load-title" id="loadTitle"></div>'
    +     '<div class="load-hwid-tag" id="loadHwidTag"></div>'
    +     '<div class="load-bar-bg"><div class="load-bar-fill" id="loadBarFill"></div></div>'
    +     '<ul class="load-logs" id="loadLogs"></ul>'
    +   '</div>'
    +   '<div id="stageUnlocked" style="display:none">'
    +     '<div class="unlocked-hwid-bar"><span>HWID: <code id="verifiedHwidTxt"></code></span><button class="mini-copy" id="changeHwidBtn" type="button" onclick="resetToGate()"></button></div>'
    +     '<div class="redeem-box">'
    +       '<div class="code-lbl" id="codeLbl"></div>'
    +       '<div class="code-val blurred" id="mainCode">G3-••••-••••</div>'
    +       '<div class="reveal-note" id="revealNote"></div>'
    +       '<button class="btn btn-amber" id="revealCodeBtn" type="button" onclick="revealRedeemCode()"></button>'
    +       '<button class="btn btn-copy" id="copyMainBtn" type="button" onclick="copyCode()" style="display:none"></button>'
    +       '<div class="meta-row"><span id="durText"></span><span id="freeNote"></span></div>'
    +     '</div>'
    +   '</div>'
    +   '<p id="redeemInfo" style="font-size:12px;color:#94a3b8"></p>'
    + '</section>'
    + '<div class="ad-slot-box" id="adSlotMid" style="display:none"></div>'
    + '<section class="card">'
    +   '<div class="sec-title"><span id="dlHeading"></span><span style="font-size:11px;color:#93c5fd" id="dlVer"></span></div>'
    +   '<div class="dl-list">'
    +     '<div class="dl-item"><div class="dl-info"><div class="dl-name">🇮🇩 PVTK Mod Indonesia (Utama)</div><div class="dl-desc" id="dlDescId"></div></div><a class="dl-btn id-main" id="linkId" href="#" target="_blank" rel="noopener noreferrer"></a></div>'
    +     '<div class="dl-item"><div class="dl-info"><div class="dl-name">🇬🇧 PVTK Mod English (Main)</div><div class="dl-desc" id="dlDescEn"></div></div><a class="dl-btn" id="linkEn" href="#" target="_blank" rel="noopener noreferrer"></a></div>'
    +     '<div class="dl-item"><div class="dl-info"><div class="dl-name">📱 PVTK Mod Indonesia Clone (.e2)</div><div class="dl-desc" id="dlDescClone"></div></div><a class="dl-btn clone" id="linkClone" href="#" target="_blank" rel="noopener noreferrer"></a></div>'
    +   '</div>'
    + '</section>'
    + '<section class="card" id="promoSection">'
    +   '<div class="sec-title"><span id="promoHeading"></span><span style="font-size:11px;color:#fbbf24">Shopee Affiliate</span></div>'
    +   '<p id="promoSub" style="font-size:12px;color:#94a3b8;margin-bottom:10px"></p>'
    +   '<div class="promo-list" id="promoList"></div>'
    + '</section>'
    + '<section class="card">'
    +   '<div class="sec-title"><span id="howHeading"></span></div>'
    +   '<ol class="steps" id="howSteps"></ol>'
    +   '<div class="tip" id="afkTip"></div>'
    + '</section>'
    + '<section class="card">'
    +   '<div class="sec-title"><span id="chgHeading"></span></div>'
    +   '<div class="chg" id="chgBox"></div>'
    + '</section>'
    + '<div class="ad-slot-box" id="adSlotBottom" style="display:none"></div>'
    + '<div class="footer">© 2026 <strong>GiiNG Mod</strong> • <a href="https://giing.mobie.in/">giing.mobie.in</a></div>'
    + '<div class="toast" id="toast">Kode disalin!</div>'
    + '<div class="ad-modal-backdrop" id="adPopupBackdrop" role="dialog" aria-modal="true">'
    +   '<div class="ad-modal">'
    +     '<div class="ad-modal-top">'
    +       '<span class="ad-modal-pill" id="popupPill"></span>'
    +       '<button class="ad-modal-close" id="popupCloseBtn" type="button" onclick="closeAdPopup()" disabled></button>'
    +     '</div>'
    +     '<div class="ad-modal-msg" id="popupMsg"></div>'
    +     '<div class="ad-modal-slot" id="adSlotPopup"></div>'
    +     '<div id="popupShopeeBox"></div>'
    +   '</div>'
    + '</div>';

  var curLang = "id";
  var curData = DEFAULT_DATA;
  var isLive = false;
  var showAllHistory = false;

  // State machine: "gate" | "hwid" | "loading" | "unlocked"
  var curStage = "gate";
  var selectedDays = 3;
  var gateStarted = false;
  var gateRemaining = 15;
  var gateTotal = 15;
  var clicksDone = 0;
  var reqClicks = 1;
  var clickCooldownSec = 0;
  var gateTimerId = null;
  var clickCoolTimerId = null;
  var loadTimerId = null;
  var popupTimerId = null;
  var verifiedHwid = "";
  var issuedCode = "";
  var codeRevealed = false;
  var supaSessionId = "";

  var loadedGlobalScripts = {};
  var mountedAdSlots = {};
  var popupRotationIdx = 0;
  var smartlinkIdx = 0;
  var urlHwidCaptured = "";
  var openedSponsorTab = false;
  var HWID_TOKEN_SECRET = "G#2026#FREE";

  function $(id){ return document.getElementById(id); }
  function esc(s){
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function safeUrl(u, fb){
    if(typeof u !== "string") return fb;
    var s = u.trim();
    if(s.indexOf("//") === 0) s = "https:" + s;
    if(/^https:\/\//i.test(s)) return "https://" + s.slice(8);
    if(/^http:\/\//i.test(s)) return "http://" + s.slice(7);
    return fb;
  }
  function clamp(v, lo, hi){
    var n = parseInt(v, 10);
    if(isNaN(n)) return lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function getWebAds(){
    return (curData && curData.web_ads) ? curData.web_ads : DEFAULT_DATA.web_ads;
  }
  function getWebRedeem(){
    return (curData && curData.web_redeem) ? curData.web_redeem : DEFAULT_DATA.web_redeem;
  }
  function getTiers(){
    var wr = getWebRedeem();
    if(Array.isArray(wr.tiers) && wr.tiers.length) return wr.tiers;
    return DEFAULT_DATA.web_redeem.tiers;
  }
  function getTierCfg(days){
    var list = getTiers();
    for(var i = 0; i < list.length; i++){
      if(parseInt(list[i].days, 10) === days) return list[i];
    }
    return list[0];
  }
  function isSupaWebEnabled(){
    var wr = getWebRedeem();
    var u = safeUrl(wr.supabase_url || "", "");
    var k = String(wr.supabase_anon_key || "").trim();
    return u.indexOf("https://") === 0 && k.length >= 20;
  }
  function callSupaRpc(fnName, bodyObj, onDone){
    var wr = getWebRedeem();
    var base = safeUrl(wr.supabase_url || "", "").replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
    var key = String(wr.supabase_anon_key || "").trim();
    var hdrs = {
      "apikey": key,
      "Content-Type": "application/json",
      "Accept": "application/json"
    };
    // Kunci sb_publishable_* bukan JWT -> hanya tambahkan Authorization Bearer untuk kunci JWT legacy (eyJ...)
    if(key.indexOf("eyJ") === 0 && key.split(".").length === 3){
      hdrs["Authorization"] = "Bearer " + key;
    }
    fetch(base + "/rest/v1/rpc/" + fnName, {
      method: "POST",
      headers: hdrs,
      body: JSON.stringify(bodyObj || {})
    }).then(function(r){
      if(!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function(j){
      if(onDone) onDone(null, j);
    }).catch(function(err){
      if(onDone) onDone(err, null);
    });
  }

  function sha256Hex(str){
    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = [];
    for(var i = 0; i < str.length; i++){
      var c = str.charCodeAt(i);
      if(c < 0x80){ bytes.push(c); }
      else if(c < 0x800){ bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f)); }
      else { bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f)); }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while((bytes.length % 64) !== 56) bytes.push(0);
    var hi = Math.floor(bitLen / 0x100000000);
    var lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
    bytes.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

    var W = new Array(64);
    for(var off = 0; off < bytes.length; off += 64){
      for(var t = 0; t < 16; t++){
        var j = off + t * 4;
        W[t] = ((bytes[j] << 24) | (bytes[j+1] << 16) | (bytes[j+2] << 8) | bytes[j+3]) >>> 0;
      }
      for(var t2 = 16; t2 < 64; t2++){
        var x1 = W[t2 - 15], x2 = W[t2 - 2];
        var s0 = ((x1 >>> 7) | (x1 << 25)) ^ ((x1 >>> 18) | (x1 << 14)) ^ (x1 >>> 3);
        var s1 = ((x2 >>> 17) | (x2 << 15)) ^ ((x2 >>> 19) | (x2 << 13)) ^ (x2 >>> 10);
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], cc = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for(var r = 0; r < 64; r++){
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[r] + W[r]) >>> 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var maj = (a & b) ^ (a & cc) ^ (b & cc);
        var temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = cc; cc = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + cc) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    var out = "";
    for(var z = 0; z < 8; z++) out += ("00000000" + H[z].toString(16)).slice(-8);
    return out;
  }

  function computeOfflineTierCode(rawHwid, days){
    var norm = String(rawHwid || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if(norm.length < 8) return "";
    var d = (days === 7 || days === 14) ? days : 3;
    var durMs = d * 24 * 3600000;
    var win = Math.floor(Date.now() / durMs);
    var dig = sha256Hex("PVTK_TIER_" + d + "|" + norm + "|" + win + "|" + HWID_TOKEN_SECRET).toUpperCase();
    return "G" + d + "-" + dig.slice(0, 4) + "-" + dig.slice(4, 8);
  }

  function formatHwidDisplay(raw){
    var clean = String(raw || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if(clean.length === 16){
      return clean.slice(0,4) + "-" + clean.slice(4,8) + "-" + clean.slice(8,12) + "-" + clean.slice(12,16);
    }
    return String(raw || "").trim().toUpperCase();
  }

  function readUrlHwid(){
    try{
      var q = window.location.search || "";
      var m = q.match(/[?&]hwid=([^&#]+)/i);
      if(m && m[1]){
        var dec = decodeURIComponent(m[1]).trim();
        var clean = dec.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
        if(clean.length >= 8) return formatHwidDisplay(dec);
      }
    }catch(e){}
    return "";
  }

  function getNextSmartlink(){
    var wa = getWebAds();
    var list = [];
    if(Array.isArray(wa.smartlinks)){
      for(var i = 0; i < wa.smartlinks.length; i++){
        var u = safeUrl(wa.smartlinks[i], "");
        if(u && list.indexOf(u) === -1) list.push(u);
      }
    }
    var dl = safeUrl(wa.direct_link || "", "");
    if(dl && list.indexOf(dl) === -1) list.push(dl);
    if(list.length === 0) return "";
    var pick = list[smartlinkIdx % list.length];
    smartlinkIdx++;
    return pick;
  }

  function isValidBannerKey(k){
    return typeof k === "string" && /^[A-Za-z0-9]{16,64}$/.test(k.trim());
  }
  function sanitizeHost(h){
    var s = String(h || "www.highperformanceformat.com").trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
    return /^[a-zA-Z0-9.-]+$/.test(s) ? s : "www.highperformanceformat.com";
  }

  function injectGlobalAdScripts(){
    var wa = getWebAds();
    if(wa.enabled === false || !Array.isArray(wa.global_scripts)) return;
    for(var i = 0; i < wa.global_scripts.length; i++){
      var entry = wa.global_scripts[i];
      var src = "";
      var zone = "";
      if(typeof entry === "string") src = safeUrl(entry, "");
      else if(entry && typeof entry === "object"){
        src = safeUrl(entry.src || entry.url || "", "");
        zone = entry.zone ? String(entry.zone).trim() : "";
      }
      if(!src) continue;
      var sig = src + "|" + zone;
      if(loadedGlobalScripts[sig]) continue;
      loadedGlobalScripts[sig] = true;
      var sc = document.createElement("script");
      sc.async = true;
      sc.setAttribute("data-cfasync", "false");
      if(zone) sc.setAttribute("data-zone", zone);
      sc.src = src;
      (document.body || document.head).appendChild(sc);
    }
  }

  function getPromoItem(idx){
    var items = (curData && curData.ads && Array.isArray(curData.ads.items) && curData.ads.items.length)
      ? curData.ads.items
      : DEFAULT_DATA.ads.items;
    if(!items || !items.length) return null;
    return items[Math.abs(idx) % items.length];
  }

  function buildFallbackAdHtml(idx){
    var it = getPromoItem(idx);
    if(!it) return "";
    var url = safeUrl(it.target_url, "https://giing.mobie.in/PVTK-MOD");
    return '<a class="ad-fb-card" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">'
      + '<div class="ad-fb-meta">'
      +   '<div class="ad-fb-title">' + esc(it.title) + '</div>'
      +   '<div class="ad-fb-sub">' + esc(it.price_tag ? (it.price_tag + " • " + (it.badge || "Shopee")) : (it.desc || "")) + '</div>'
      + '</div>'
      + '<span class="ad-fb-cta">🛒 ' + esc(it.cta || I18N[curLang].promoCta) + '</span>'
      + '</a>';
  }

  var DL_PRESETS = {
    id: {
      top:    { ico: "🔥", tag: "SPONSOR", title: "Penawaran Eksklusif Partner GiiNG Mod", sub: "Klik untuk membuka promo spesial sponsor hari ini.", cta: "Buka Promo" },
      gate:   { ico: "🎁", tag: "WAJIB KLIK SPONSOR", title: "Dukung PVTK GiiNG Mod Tetap 100% Gratis", sub: "Wajib lihat & klik iklan sponsor di bawah untuk membuka Redeem Code 3 / 7 / 14 Hari.", cta: "Buka Iklan Sponsor" },
      mid:    { ico: "⚡", tag: "REKOMENDASI", title: "Promo Pilihan Terbaik Untuk Gamer Mobile", sub: "Temukan penawaran menarik dari jaringan sponsor resmi kami.", cta: "Lihat Promo" },
      bottom: { ico: "🌟", tag: "PARTNER", title: "Penawaran Spesial Hari Ini Tersedia", sub: "Ketuk untuk melihat penawaran terbaru dari partner sponsor.", cta: "Cek Sekarang" },
      popup:  { ico: "🎯", tag: "SPONSOR RESMI", title: "Redeem Code Anda Sudah Siap!", sub: "Kunjungi sponsor di bawah ini, lalu tutup popup dan ketuk 'Lihat Kode' untuk menyalin.", cta: "🔥 Buka Penawaran Sponsor" }
    },
    en: {
      top:    { ico: "🔥", tag: "SPONSORED", title: "Exclusive Partner Offer — GiiNG Mod", sub: "Tap to view today's featured sponsor deal.", cta: "Open Offer" },
      gate:   { ico: "🎁", tag: "REQUIRED SPONSOR", title: "Support Keeping PVTK GiiNG Mod 100% Free", sub: "Complete ad view & sponsor click below to unlock your 3 / 7 / 14-Day code.", cta: "Visit Sponsor" },
      mid:    { ico: "⚡", tag: "FEATURED", title: "Top Pick Offer for Mobile Gamers", sub: "Explore featured deals from our official ad partner.", cta: "View Deal" },
      bottom: { ico: "🌟", tag: "PARTNER", title: "Today's Special Partner Offer", sub: "Tap to explore the latest sponsor recommendation.", cta: "Check Now" },
      popup:  { ico: "🎯", tag: "OFFICIAL SPONSOR", title: "Your Redeem Code Is Ready!", sub: "Visit our sponsor below, then close this popup and tap Reveal Code.", cta: "🔥 Open Sponsor Offer" }
    },
    vi: {
      top:    { ico: "🔥", tag: "TÀI TRỢ", title: "Ưu Đãi Độc Quyền Từ Đối Tác GiiNG Mod", sub: "Nhấn để xem chương trình khuyến mãi hôm nay.", cta: "Mở Ưu Đãi" },
      gate:   { ico: "🎁", tag: "BẮT BUỘC NHẤP", title: "Ủng Hộ PVTK GiiNG Mod Luôn Miễn Phí 100%", sub: "Xem & nhấp quảng cáo tài trợ bên dưới để mở mã 3 / 7 / 14 Ngày.", cta: "Xem Quảng Cáo" },
      mid:    { ico: "⚡", tag: "ĐỀ XUẤT", title: "Ưu Đãi Nổi Bật Cho Game Thủ Di Động", sub: "Khám phá ưu đãi mới nhất từ đối tác quảng cáo của chúng tôi.", cta: "Xem Ngay" },
      bottom: { ico: "🌟", tag: "ĐỐI TÁC", title: "Ưu Đãi Đặc Biệt Hôm Nay Đang Mở", sub: "Nhấn để xem đề xuất tài trợ mới nhất.", cta: "Kiểm Tra" },
      popup:  { ico: "🎯", tag: "TÀI TRỢ CHÍNH THỨC", title: "Mã Miễn Phí Đã Sẵn Sàng!", sub: "Xem ưu đãi tài trợ bên dưới rồi đóng cửa sổ này để hiện mã.", cta: "🔥 Mở Ưu Đãi Tài Trợ" }
    }
  };

  function buildDirectLinkBannerHtml(slotKey, dLink){
    var langMap = DL_PRESETS[curLang] || DL_PRESETS.id;
    var p = langMap[slotKey] || langMap.top;
    var isBig = (slotKey === "gate" || slotKey === "popup");
    var clickAttr = (slotKey === "gate") ? ' onclick="onGateBannerClicked()"' : '';
    return '<a class="ad-dl-card' + (isBig ? ' big' : '') + '" href="' + esc(dLink) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + '>'
      + '<div class="ad-dl-ico">' + p.ico + '</div>'
      + '<div class="ad-dl-body">'
      +   '<span class="ad-dl-tag">' + esc(p.tag) + '</span>'
      +   '<div class="ad-dl-title">' + esc(p.title) + '</div>'
      +   '<div class="ad-dl-sub">' + esc(p.sub) + '</div>'
      + '</div>'
      + '<span class="ad-dl-cta">' + esc(p.cta) + '</span>'
      + '</a>';
  }

  function buildAdsterraIframe(cfg){
    var key = cfg.key.trim();
    var host = sanitizeHost(cfg.host);
    var scriptSrc = safeUrl(cfg.script_url || "", "") || ("https://" + host + "/" + key + "/invoke.js");
    var w = clamp(cfg.width || 300, 120, 728);
    var h = clamp(cfg.height || 250, 50, 400);
    var srcdoc = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center;align-items:center;width:100%;height:100%}</style></head><body>'
      + '<script>atOptions={"key":"' + key + '","format":"iframe","height":' + h + ',"width":' + w + ',"params":{}};<\/script>'
      + '<script data-cfasync="false" src="' + esc(scriptSrc) + '"><\/script>'
      + '</body></html>';
    var ifr = document.createElement("iframe");
    ifr.width = String(w);
    ifr.height = String(h);
    ifr.style.width = w + "px";
    ifr.style.height = h + "px";
    ifr.setAttribute("scrolling", "no");
    ifr.setAttribute("frameborder", "0");
    ifr.setAttribute("allowtransparency", "true");
    ifr.srcdoc = srcdoc;
    return ifr;
  }

  function mountAdInto(containerEl, slotKey, fbIdx, isBox){
    if(!containerEl) return;
    var wa = getWebAds();
    if(wa.enabled === false){
      if(isBox) containerEl.style.display = "none";
      return;
    }
    if(isBox) containerEl.style.display = "block";

    var nat = wa.adsterra_native || {};
    var natSrc = safeUrl(nat.script_url || "", "");
    var natCid = (nat.container_id || "").trim();
    if(slotKey === "mid" && natSrc && natCid){
      var natSig = "native:" + natSrc + "|" + natCid;
      if(mountedAdSlots[slotKey] === natSig) return;
      mountedAdSlots[slotKey] = natSig;
      containerEl.innerHTML = (isBox ? '<div class="ad-slot-lbl"><span>' + esc(I18N[curLang].adLabel) + '</span><span>Adsterra Native</span></div>' : '')
        + '<div class="ad-slot-inner" style="width:100%"><div id="' + esc(natCid) + '"></div></div>';
      var nsc = document.createElement("script");
      nsc.async = true;
      nsc.setAttribute("fetchpriority", "high");
      nsc.setAttribute("data-cfasync", "false");
      nsc.src = natSrc;
      containerEl.appendChild(nsc);
      return;
    }

    var bMap = wa.banners || {};
    var bCfg = bMap[slotKey];
    var useBanner = bCfg && isValidBannerKey(bCfg.key);
    var dLink = getNextSmartlink();
    var useDirectBanner = !useBanner && !!dLink && wa.direct_link_banners !== false;
    var sig = slotKey + ":" + (useBanner
      ? (bCfg.key.trim() + "@" + (safeUrl(bCfg.script_url || "", "") || sanitizeHost(bCfg.host)) + "_" + (bCfg.width || 300) + "x" + (bCfg.height || 250))
      : (useDirectBanner ? ("dl:" + dLink + "_" + curLang) : ("fb_" + fbIdx + "_" + curLang)));
    if(mountedAdSlots[slotKey] === sig) return;
    mountedAdSlots[slotKey] = sig;

    if(useBanner){
      containerEl.innerHTML = "";
      if(isBox){
        var lbl = document.createElement("div");
        lbl.className = "ad-slot-lbl";
        lbl.innerHTML = '<span>' + esc(I18N[curLang].adLabel) + '</span><span>Adsterra</span>';
        containerEl.appendChild(lbl);
      }
      var wrap = document.createElement("div");
      wrap.className = "ad-iframe-wrap";
      wrap.appendChild(buildAdsterraIframe(bCfg));
      containerEl.appendChild(wrap);
    } else if(useDirectBanner){
      var lblDl = isBox ? '<div class="ad-slot-lbl"><span>' + esc(I18N[curLang].adLabel) + '</span><span>Sponsor</span></div>' : '';
      containerEl.innerHTML = lblDl + '<div class="ad-slot-inner" style="width:100%">' + buildDirectLinkBannerHtml(slotKey, dLink) + '</div>';
    } else {
      var lblFb = isBox ? '<div class="ad-slot-lbl"><span>' + esc(I18N[curLang].adLabel) + '</span><span>Partner</span></div>' : '';
      containerEl.innerHTML = lblFb + '<div class="ad-slot-inner" style="width:100%">' + buildFallbackAdHtml(fbIdx) + '</div>';
    }
  }

  function renderWebAdSlots(){
    injectGlobalAdScripts();
    var wa = getWebAds();
    var count = clamp(wa.display_slot_count || 4, 3, 5);
    mountAdInto($("adSlotTop"), "top", 0, true);
    mountAdInto($("adSlotGate"), "gate", 1, false);
    if(count >= 3) mountAdInto($("adSlotMid"), "mid", 2, true);
    else if($("adSlotMid")) $("adSlotMid").style.display = "none";
    if(count >= 4) mountAdInto($("adSlotBottom"), "bottom", 0, true);
    else if($("adSlotBottom")) $("adSlotBottom").style.display = "none";
  }

  function showToast(msg){
    var t = $("toast");
    if(!t) return;
    t.textContent = msg;
    t.className = "toast show";
    clearTimeout(window.__tTimer);
    window.__tTimer = setTimeout(function(){ t.className = "toast"; }, 2200);
  }

  function fallbackCopy(txt){
    try{
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(I18N[curLang].copied + txt);
    }catch(e){
      prompt("Copy code:", txt);
    }
  }

  window.copyCode = function(){
    if(!issuedCode || !codeRevealed) return;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(issuedCode).then(function(){
        showToast(I18N[curLang].copied + issuedCode);
      }, function(){ fallbackCopy(issuedCode); });
    } else {
      fallbackCopy(issuedCode);
    }
  };

  window.selectTier = function(days){
    if(gateStarted) return;
    var cfg = getTierCfg(days);
    selectedDays = parseInt(cfg.days, 10) || 3;
    gateTotal = clamp(cfg.wait_sec || 15, 10, 30);
    gateRemaining = gateTotal;
    reqClicks = clamp(cfg.req_clicks || 1, 1, 5);
    clicksDone = 0;
    clickCooldownSec = 0;
    supaSessionId = "";
    updateStageUI();
  };

  function renderTierButtons(){
    var grid = $("tierGrid");
    if(!grid) return;
    var L = I18N[curLang];
    var tiers = getTiers();
    var html = "";
    for(var i = 0; i < tiers.length; i++){
      var t = tiers[i];
      var d = parseInt(t.days, 10) || 3;
      var w = clamp(t.wait_sec || 15, 10, 30);
      var c = clamp(t.req_clicks || 1, 1, 5);
      var active = (d === selectedDays) ? " active" : "";
      var dis = gateStarted ? " disabled" : "";
      html += '<button type="button" class="tier-btn' + active + '"' + dis + ' onclick="selectTier(' + d + ')">'
        + '<span class="tier-tag">' + esc(t.badge || (d + "D")) + '</span>'
        + '<span class="tier-days">' + esc(L.tierDaysLbl(d)) + '</span>'
        + '<span class="tier-req">' + esc(L.tierReqLbl(w, c)) + '</span>'
        + '</button>';
    }
    grid.innerHTML = html;
  }

  function startClickCooldown(sec){
    clearInterval(clickCoolTimerId);
    clickCooldownSec = sec;
    updateStageUI();
    clickCoolTimerId = setInterval(function(){
      clickCooldownSec--;
      if(clickCooldownSec <= 0){
        clickCooldownSec = 0;
        clearInterval(clickCoolTimerId);
      }
      updateStageUI();
    }, 1000);
  }

  function registerOneAdClick(openTab){
    if(openTab){
      var dLink = getNextSmartlink();
      if(dLink){
        openedSponsorTab = true;
        try{ window.open(dLink, "_blank", "noopener,noreferrer"); }catch(e){}
      }
    }
    if(clicksDone < reqClicks){
      clicksDone++;
      if(supaSessionId && isSupaWebEnabled()){
        callSupaRpc("record_ad_click", { p_session_id: supaSessionId });
      }
      if(clicksDone < reqClicks){
        startClickCooldown(4);
      }
    }
    checkGateCompletion();
  }

  window.onGateBannerClicked = function(){
    if(!gateStarted){
      window.startAdGate(false);
    } else if(clickCooldownSec <= 0 && clicksDone < reqClicks){
      registerOneAdClick(false);
    }
  };

  window.startAdGate = function(shouldOpenTab){
    if(gateStarted || curStage !== "gate") return;
    var cfg = getTierCfg(selectedDays);
    gateTotal = clamp(cfg.wait_sec || 15, 10, 30);
    reqClicks = clamp(cfg.req_clicks || 1, 1, 5);
    gateRemaining = gateTotal;
    clicksDone = 0;
    gateStarted = true;
    openedSponsorTab = false;

    if(shouldOpenTab !== false){
      var dLink = getNextSmartlink();
      if(dLink){
        openedSponsorTab = true;
        try{ window.open(dLink, "_blank", "noopener,noreferrer"); }catch(e){}
      }
    }

    // Klik pertama langsung tercatat dari interaksi tombol Mulai & Klik Iklan
    clicksDone = 1;
    if(clicksDone < reqClicks) startClickCooldown(4);

    if(isSupaWebEnabled()){
      callSupaRpc("start_ad_session", {
        p_hwid: urlHwidCaptured || "PENDING",
        p_tier_days: selectedDays
      }, function(err, res){
        if(!err && res && res.status === "ok" && res.session_id){
          supaSessionId = res.session_id;
          // Catat klik pertama ke server segera setelah session dibuat
          callSupaRpc("record_ad_click", { p_session_id: supaSessionId });
        }
      });
    }

    $("gateProgBar").style.width = "4%";
    updateStageUI();

    clearInterval(gateTimerId);
    gateTimerId = setInterval(function(){
      if(document.hidden && !openedSponsorTab){
        $("gatePausedTxt").style.display = "block";
        return;
      }
      $("gatePausedTxt").style.display = "none";
      if(gateRemaining > 0) gateRemaining--;
      var pct = Math.min(100, Math.round(((gateTotal - gateRemaining) / gateTotal) * 100));
      $("gateProgBar").style.width = pct + "%";
      updateStageUI();
      if(gateRemaining <= 0){
        clearInterval(gateTimerId);
        checkGateCompletion();
      }
    }, 1000);
  };

  window.clickMandatoryAd = function(){
    if(!gateStarted || curStage !== "gate") return;
    if(clickCooldownSec > 0 || clicksDone >= reqClicks) return;
    registerOneAdClick(true);
  };

  function checkGateCompletion(){
    updateStageUI();
    if(gateStarted && gateRemaining <= 0 && clicksDone >= reqClicks){
      setTimeout(function(){
        if(curStage === "gate" && gateRemaining <= 0 && clicksDone >= reqClicks){
          window.proceedToHwid();
        }
      }, 500);
    }
  }

  window.proceedToHwid = function(){
    if(gateRemaining > 0 || clicksDone < reqClicks) return;
    curStage = "hwid";
    updateStageUI();
    var inp = $("hwidInput");
    if(inp){
      try{
        var prev = localStorage.getItem("giing_pvtk_hwid");
        if(prev && !inp.value) inp.value = prev;
      }catch(e){}
      inp.focus();
    }
  };

  window.resetToGate = function(){
    clearInterval(gateTimerId);
    clearInterval(clickCoolTimerId);
    clearInterval(loadTimerId);
    gateStarted = false;
    supaSessionId = "";
    issuedCode = "";
    codeRevealed = false;
    curStage = "gate";
    var cfg = getTierCfg(selectedDays);
    gateTotal = clamp(cfg.wait_sec || 15, 10, 30);
    gateRemaining = gateTotal;
    reqClicks = clamp(cfg.req_clicks || 1, 1, 5);
    clicksDone = 0;
    clickCooldownSec = 0;
    updateStageUI();
  };

  window.submitHwid = function(){
    var inp = $("hwidInput");
    var errEl = $("hwidErr");
    var raw = inp ? inp.value.trim() : "";
    var clean = raw.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if(clean.length < 8){
      if(errEl) errEl.textContent = I18N[curLang].hwidErrEmpty;
      if(inp) inp.focus();
      return;
    }
    if(errEl) errEl.textContent = "";
    verifiedHwid = formatHwidDisplay(raw);
    try{ localStorage.setItem("giing_pvtk_hwid", verifiedHwid); }catch(e){}

    // Mulai Animasi Loading HWID 0-100% + Panggil Server Supabase bila aktif
    curStage = "loading";
    codeRevealed = false;
    issuedCode = "";
    updateStageUI();
    $("loadHwidTag").textContent = "HWID: " + verifiedHwid + " • " + selectedDays + "D";

    var serverDone = !isSupaWebEnabled() || !supaSessionId;
    var serverCode = "";
    var serverFailed = false;

    if(!serverDone){
      callSupaRpc("complete_ad_session", {
        p_session_id: supaSessionId,
        p_hwid: verifiedHwid
      }, function(err, res){
        serverDone = true;
        if(!err && res && res.status === "ok" && res.code){
          serverCode = String(res.code).trim().toUpperCase();
        } else {
          serverFailed = true;
        }
      });
    }

    var L = I18N[curLang];
    var steps = L.loadSteps;
    var ul = $("loadLogs");
    ul.innerHTML = "";
    for(var i = 0; i < steps.length; i++){
      var li = document.createElement("li");
      li.id = "lstep_" + i;
      li.textContent = "○ " + steps[i];
      ul.appendChild(li);
    }

    var pct = 0;
    clearInterval(loadTimerId);
    loadTimerId = setInterval(function(){
      if(pct < 92){
        pct = Math.min(92, pct + 4);
      } else if(serverDone){
        pct = 100;
      }
      $("loadPct").textContent = pct + "%";
      $("loadBarFill").style.width = pct + "%";

      var activeIdx = pct < 28 ? 0 : (pct < 58 ? 1 : (pct < 86 ? 2 : 3));
      for(var k = 0; k < steps.length; k++){
        var elLi = $("lstep_" + k);
        if(!elLi) continue;
        if(k < activeIdx || pct >= 100){
          elLi.className = "ok";
          elLi.textContent = "✓ " + steps[k];
        } else if(k === activeIdx){
          elLi.className = "cur";
          elLi.textContent = "◉ " + steps[k];
        } else {
          elLi.className = "";
          elLi.textContent = "○ " + steps[k];
        }
      }

      if(pct >= 100){
        clearInterval(loadTimerId);
        if(serverCode){
          issuedCode = serverCode;
        } else if(isSupaWebEnabled() && supaSessionId && serverFailed){
          curStage = "hwid";
          updateStageUI();
          if($("hwidErr")) $("hwidErr").textContent = I18N[curLang].hwidErrServer;
          return;
        } else {
          issuedCode = computeOfflineTierCode(verifiedHwid, selectedDays);
        }
        setTimeout(function(){
          var wr = getWebRedeem();
          codeRevealed = (wr.require_click_to_reveal === false);
          curStage = "unlocked";
          updateStageUI();
          openPostRedeemPopup();
        }, 350);
      }
    }, 120);
  };

  window.revealRedeemCode = function(){
    if(!issuedCode) return;
    // Membuka sponsor link 1x saat user menekan Lihat & Buka Kode agar iklan pasti diklik
    if(!codeRevealed){
      var dLink = getNextSmartlink();
      if(dLink){
        try{ window.open(dLink, "_blank", "noopener,noreferrer"); }catch(e){}
      }
      codeRevealed = true;
      updateStageUI();
    }
  };

  function openPostRedeemPopup(){
    var wa = getWebAds();
    if(wa.enabled === false || wa.popup_after_redeem === false) return;
    var bd = $("adPopupBackdrop");
    if(!bd) return;
    var L = I18N[curLang];
    $("popupPill").textContent = L.popupPill;
    $("popupMsg").textContent = L.popupMsg;

    delete mountedAdSlots["popup"];
    popupRotationIdx++;
    mountAdInto($("adSlotPopup"), "popup", popupRotationIdx, false);

    var pCfg = (wa.banners && wa.banners.popup) ? wa.banners.popup : null;
    var dLinkPop = safeUrl(wa.direct_link || "", "");
    var shBox = $("popupShopeeBox");
    if((pCfg && isValidBannerKey(pCfg.key)) || (dLinkPop && wa.direct_link_banners !== false)){
      shBox.innerHTML = buildFallbackAdHtml(popupRotationIdx + 1);
    } else {
      shBox.innerHTML = "";
    }

    var closeBtn = $("popupCloseBtn");
    var waitSec = clamp(wa.popup_close_delay_sec != null ? wa.popup_close_delay_sec : 3, 0, 15);
    clearInterval(popupTimerId);
    if(waitSec <= 0){
      closeBtn.disabled = false;
      closeBtn.className = "ad-modal-close ready";
      closeBtn.textContent = L.popupClose;
    } else {
      closeBtn.disabled = true;
      closeBtn.className = "ad-modal-close";
      closeBtn.textContent = L.popupWait(waitSec);
      popupTimerId = setInterval(function(){
        waitSec--;
        if(waitSec > 0){
          closeBtn.textContent = I18N[curLang].popupWait(waitSec);
        } else {
          clearInterval(popupTimerId);
          closeBtn.disabled = false;
          closeBtn.className = "ad-modal-close ready";
          closeBtn.textContent = I18N[curLang].popupClose;
        }
      }, 1000);
    }
    bd.className = "ad-modal-backdrop open";
  }

  window.closeAdPopup = function(){
    var btn = $("popupCloseBtn");
    if(btn && btn.disabled) return;
    clearInterval(popupTimerId);
    var bd = $("adPopupBackdrop");
    if(bd) bd.className = "ad-modal-backdrop";
  };

  function updateStageUI(){
    var L = I18N[curLang];
    var cfg = getTierCfg(selectedDays);
    if(!gateStarted && curStage === "gate"){
      gateTotal = clamp(cfg.wait_sec || 15, 10, 30);
      gateRemaining = gateTotal;
      reqClicks = clamp(cfg.req_clicks || 1, 1, 5);
    }

    $("stChip1").textContent = L.step1;
    $("stChip2").textContent = L.step2;
    $("stChip3").textContent = L.step3;
    $("stChip1").className = "step-chip " + (curStage === "gate" ? "active" : "done");
    $("stChip2").className = "step-chip " + (curStage === "hwid" || curStage === "loading" ? "active" : (curStage === "unlocked" ? "done" : ""));
    $("stChip3").className = "step-chip " + (curStage === "unlocked" ? "done" : "");

    $("stageGate").style.display = curStage === "gate" ? "block" : "none";
    $("stageHwid").style.display = curStage === "hwid" ? "block" : "none";
    $("stageLoading").style.display = curStage === "loading" ? "block" : "none";
    $("stageUnlocked").style.display = curStage === "unlocked" ? "block" : "none";

    var pill = $("hwidAutoPill");
    if(pill){
      if(urlHwidCaptured){
        pill.className = "hwid-auto-pill show";
        pill.innerHTML = (curLang === "en" ? "✅ Device HWID detected from Game: " : (curLang === "vi" ? "✅ Đã nhận HWID từ Game: " : "✅ HWID otomatis terbaca dari Game: ")) + "<code>" + esc(urlHwidCaptured) + "</code>";
      } else {
        pill.className = "hwid-auto-pill";
      }
    }

    renderTierButtons();
    $("gateHead").textContent = L.gateHead;
    $("gateDesc").textContent = L.gateDesc;
    $("gatePausedTxt").textContent = L.gatePaused;

    var watchOk = gateStarted && gateRemaining <= 0;
    var clickOk = clicksDone >= reqClicks;
    $("reqWatchPill").className = "req-pill " + (watchOk ? "done" : "need");
    $("reqWatchPill").textContent = watchOk ? L.reqWatchOk : L.reqWatchWait(gateRemaining);
    $("reqClickPill").className = "req-pill " + (clickOk ? "done" : "need");
    $("reqClickPill").textContent = clickOk ? L.reqClickOk(reqClicks) : L.reqClickNeed(clicksDone, reqClicks);

    if(!gateStarted){
      $("gateTimerTxt").textContent = L.gateRunning(gateRemaining);
      $("gateStartBtn").textContent = L.gateStartBtn(gateTotal, reqClicks);
      $("gateStartBtn").style.display = "inline-flex";
      $("gateClickMoreBtn").style.display = "none";
      $("gateContinueBtn").style.display = "none";
      $("gateProgBar").style.width = "0%";
    } else {
      $("gateStartBtn").style.display = "none";
      if(watchOk && clickOk){
        $("gateTimerTxt").textContent = L.gateDone;
        $("gateClickMoreBtn").style.display = "none";
        $("gateContinueBtn").textContent = L.gateContinueBtn;
        $("gateContinueBtn").style.display = "inline-flex";
      } else {
        $("gateContinueBtn").style.display = "none";
        $("gateTimerTxt").textContent = watchOk ? L.gateNeedClicks(clicksDone, reqClicks) : L.gateRunning(gateRemaining);
        if(!clickOk){
          $("gateClickMoreBtn").style.display = "inline-flex";
          if(clickCooldownSec > 0){
            $("gateClickMoreBtn").disabled = true;
            $("gateClickMoreBtn").textContent = L.gateClickCoolBtn(clickCooldownSec);
          } else {
            $("gateClickMoreBtn").disabled = false;
            $("gateClickMoreBtn").textContent = L.gateClickMoreBtn(clicksDone, reqClicks);
          }
        } else {
          $("gateClickMoreBtn").style.display = "none";
        }
      }
    }

    $("selectedTierBadge").textContent = "🎁 " + L.tierDaysLbl(selectedDays) + " (" + (selectedDays * 24) + "h)";
    $("backToGateBtn").textContent = "← " + L.changeHwid;
    $("hwidLbl").textContent = L.hwidLbl;
    $("hwidInput").placeholder = L.hwidPh;
    $("hwidHint").textContent = L.hwidHint;
    $("hwidSubmitBtn").textContent = L.hwidBtn(selectedDays);
    $("loadTitle").textContent = L.loadTitle;
    $("changeHwidBtn").textContent = L.changeHwid;
    if(verifiedHwid) $("verifiedHwidTxt").textContent = verifiedHwid;

    $("codeLbl").textContent = L.codeLbl(selectedDays);
    $("durText").textContent = L.durFmt(selectedDays);
    $("freeNote").textContent = L.freeNote;
    $("revealNote").textContent = L.revealNote;
    $("revealCodeBtn").textContent = L.revealBtn;
    $("copyMainBtn").textContent = L.copyBtn;

    if(issuedCode){
      if(codeRevealed){
        $("mainCode").className = "code-val";
        $("mainCode").textContent = issuedCode;
        $("revealNote").style.display = "none";
        $("revealCodeBtn").style.display = "none";
        $("copyMainBtn").style.display = "inline-flex";
      } else {
        $("mainCode").className = "code-val blurred";
        $("mainCode").textContent = "G" + selectedDays + "-XXXX-XXXX";
        $("revealNote").style.display = "block";
        $("revealCodeBtn").style.display = "inline-flex";
        $("copyMainBtn").style.display = "none";
      }
    }
  }

  window.setLang = function(lang){
    if(!I18N[lang]) lang = "id";
    curLang = lang;
    try{ localStorage.setItem("giing_pvtk_lang", lang); }catch(e){}
    var btns = document.querySelectorAll(".lang-btn");
    for(var i = 0; i < btns.length; i++){
      btns[i].className = "lang-btn" + (btns[i].getAttribute("data-lang") === lang ? " active" : "");
    }
    render();
  };

  function renderHistory(d, L){
    var box = $("chgBox");
    if(!box) return;
    var hist = (Array.isArray(d.changelog_history) && d.changelog_history.length)
      ? d.changelog_history
      : DEFAULT_DATA.changelog_history;
    box.className = "ver-list";
    box.innerHTML = "";
    var limit = showAllHistory ? hist.length : Math.min(3, hist.length);
    for(var i = 0; i < limit; i++){
      var h = hist[i];
      var item = document.createElement("div");
      item.className = "ver-item" + (i === 0 ? " latest open" : "");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ver-head";
      btn.onclick = (function(elItem){
        return function(){ elItem.classList.toggle("open"); };
      })(item);
      var left = document.createElement("span");
      left.className = "ver-left";
      var vName = document.createElement("span");
      vName.textContent = h.ver || "";
      left.appendChild(vName);
      if(h.tag){
        var bdg = document.createElement("span");
        bdg.className = "ver-badge";
        bdg.textContent = h.tag;
        left.appendChild(bdg);
      }
      var arr = document.createElement("span");
      arr.className = "ver-arrow";
      arr.textContent = "▼";
      btn.appendChild(left);
      btn.appendChild(arr);
      item.appendChild(btn);

      var ul = document.createElement("ul");
      ul.className = "ver-body";
      var lines = Array.isArray(h.items) ? h.items : [];
      for(var k = 0; k < lines.length; k++){
        var li = document.createElement("li");
        li.textContent = lines[k];
        ul.appendChild(li);
      }
      item.appendChild(ul);
      box.appendChild(item);
    }
    if(hist.length > 3){
      var moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "btn btn-dark ver-more";
      moreBtn.textContent = showAllHistory ? L.verHideOld : L.verShowAll;
      moreBtn.onclick = function(){
        showAllHistory = !showAllHistory;
        renderHistory(curData || DEFAULT_DATA, I18N[curLang]);
      };
      box.appendChild(moreBtn);
    }
  }

  function render(){
    var L = I18N[curLang];
    var d = curData || DEFAULT_DATA;
    var rd = d.redeem || DEFAULT_DATA.redeem;
    var dl = d.downloads || DEFAULT_DATA.downloads;
    var ver = d.version_name || "v11.4 FREE";

    $("verPill").textContent = "PVTK / The World Online • " + ver;
    $("dlVer").textContent = ver;
    $("heroTitle").textContent = L.heroTitle;
    $("heroSub").textContent = L.heroSub;
    $("redeemHeading").textContent = L.redeemHeading;
    $("syncStatus").textContent = isLive ? L.liveOk : L.liveCache;

    var rInfo = curLang === "en" ? (rd.info_en || rd.info_id) : (curLang === "vi" ? (rd.info_vi || rd.info_en || rd.info_id) : rd.info_id);
    $("redeemInfo").textContent = rInfo || "";

    $("dlHeading").textContent = L.dlHeading;
    $("dlDescId").textContent = L.dlDescId;
    $("dlDescEn").textContent = L.dlDescEn;
    $("dlDescClone").textContent = L.dlDescClone;
    var fbDl = safeUrl(d.download_url, "https://giing.mobie.in/PVTK-MOD");
    $("linkId").href = safeUrl(dl.id_apk, fbDl);
    $("linkEn").href = safeUrl(dl.en_apk, fbDl);
    $("linkClone").href = safeUrl(dl.clone_apk, fbDl);
    $("linkId").textContent = L.dlBtn;
    $("linkEn").textContent = L.dlBtn;
    $("linkClone").textContent = L.dlBtn;

    $("promoHeading").textContent = L.promoHeading;
    $("promoSub").textContent = L.promoSub;
    var ads = (d.ads && d.ads.enabled !== false && Array.isArray(d.ads.items)) ? d.ads.items : [];
    var pList = $("promoList");
    if(ads.length === 0){
      $("promoSection").style.display = "none";
    } else {
      $("promoSection").style.display = "block";
      var html = "";
      for(var j = 0; j < ads.length; j++){
        var it = ads[j];
        var tUrl = safeUrl(it.target_url, "");
        if(!tUrl) continue;
        var imgUrl = safeUrl(it.image_url, "");
        html += '<div class="promo-card">'
          + '<div class="promo-top">'
          + '<span class="p-badge">' + esc(it.badge || "SHOPEE") + '</span>'
          + (it.price_tag ? '<span class="p-price">' + esc(it.price_tag) + '</span>' : '')
          + '</div>'
          + (imgUrl ? '<img class="p-img" loading="lazy" src="' + esc(imgUrl) + '" alt="' + esc(it.title) + '">' : '')
          + '<div class="p-title">' + esc(it.title) + '</div>'
          + (it.desc ? '<div class="p-desc">' + esc(it.desc) + '</div>' : '')
          + '<a class="btn btn-shopee" href="' + esc(tUrl) + '" target="_blank" rel="noopener noreferrer">🛒 ' + esc(it.cta || L.promoCta) + '</a>'
          + '</div>';
      }
      pList.innerHTML = html;
    }

    $("howHeading").textContent = L.howHeading;
    var stHtml = "";
    for(var s = 0; s < L.howSteps.length; s++) stHtml += "<li>" + L.howSteps[s] + "</li>";
    $("howSteps").innerHTML = stHtml;
    $("afkTip").innerHTML = L.afkTip;

    $("chgHeading").textContent = L.chgHeading;
    renderHistory(d, L);
    updateStageUI();
    renderWebAdSlots();
  }

  function loadJson(url, onOk, onErr){
    var sep = url.indexOf("?") === -1 ? "?t=" : "&t=";
    fetch(url + sep + Date.now(), { cache: "no-store" })
      .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(onOk)
      .catch(onErr);
  }

  function mount(){
    var root = $("pvtk-app");
    if(!root) return;
    root.innerHTML = SHELL_HTML;

    urlHwidCaptured = readUrlHwid();
    var inp = $("hwidInput");
    if(inp){
      if(urlHwidCaptured){
        inp.value = urlHwidCaptured;
        try{ localStorage.setItem("giing_pvtk_hwid", urlHwidCaptured); }catch(e){}
      }
      inp.addEventListener("keydown", function(ev){
        if(ev.key === "Enter"){ ev.preventDefault(); window.submitHwid(); }
      });
    }

    try{
      var saved = localStorage.getItem("giing_pvtk_lang");
      if(saved && I18N[saved]) curLang = saved;
    }catch(e){}
    window.setLang(curLang);

    loadJson(PRIMARY_JSON, function(j){
      curData = j; isLive = true; render();
    }, function(){
      loadJson(FALLBACK_JSON, function(j){
        curData = j; isLive = true; render();
      }, function(){
        isLive = false; render();
      });
    });
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
