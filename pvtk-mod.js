(function(){
  var PRIMARY_JSON = "https://raw.githubusercontent.com/giing21/update.json/main/update.json";
  var FALLBACK_JSON = "https://cdn.jsdelivr.net/gh/giing21/update.json@main/update.json";

  var DEFAULT_DATA = {
    version_name: "v11.2 FREE",
    changelog: "- 100% GRATIS semua fitur dengan Free Redeem Code (aktif 3 hari)\n- Tersedia 2 Versi In-Game: Bahasa Indonesia & English (+ Clone .e2)\n- 3 Bahasa Menu Mod (INDO / ENG / VIET)\n- 15 Karyawan AI + SQLite BFS Lintas Map + Auto-Escape v2.1\n- 130 Audio HD + Iklan Shopee Non-Blocking ramah AFK",
    download_url: "https://giing.mobie.in/PVTK-MOD",
    changelog_history: [{"ver": "v11.2 FREE", "tag": "Terbaru", "items": ["Admin Code Permanen bebas iklan terkunci HWID perangkat (SHA-256 + XOR)", "Masking password otomatis (👁/🙈) & tombol 1-klik salin ID Perangkat di dialog Redeem", "Sinkronisasi live halaman web giing.mobie.in/PVTK-MOD & audit forensik v13.4"]}, {"ver": "v11.0 FREE", "tag": "Dual-Lang", "items": ["Semua fitur resmi 100% GRATIS lewat Free Redeem Code online (update.json)", "Tersedia 2 versi in-game: Bahasa Indonesia (15.974 baris terkurasi) & English + Clone (.e2)", "3 bahasa menu mod (INDO / ENG / VIET), 130 Audio HD, & iklan Shopee non-blocking ramah AFK"]}, {"ver": "v10.20", "tag": "Master Fix", "items": ["Pelindung transisi map WorldStateGate & 1-Gate Heal anti boros potion", "Auto-Escape v2.1 di Game Thread (kabur instan dari Boss kuat tanpa mati)", "Normalisasi aksen Vietnam (G.foldVietnamese), anti nyasar Home City, & watchdog Receive Data"]}, {"ver": "v10.0 – v10.18", "tag": "15 AI + HD-2D", "items": ["15 Karyawan AI + SQLite Brain dengan rute BFS lintas map otomatis", "Mode visual OpenGL ES HD-2D / HD-2.5D anti-blur & AfkWatchdogModule 60 FPS", "Sistem proteksi integritas sertifikat anti-repack (ProIntegrityGuard)"]}, {"ver": "v8.0 – v9.0", "tag": "Headless", "items": ["Headless Battle Engine (0x30d6) & SoftSync untuk farming instan tanpa lag animasi", "QuestPopupHandler otomatis konfirmasi dialog, terima, dan setor misi", "Otomatisasi kompilasi & audit smali langsung lewat GitHub Actions"]}, {"ver": "v7.0 – v7.5 Clean", "tag": "Arsitektur DEX", "items": ["Pemisahan total modul mod ke classes2.dex bersih & UI melayang GiiNG Mod", "Nearest Auto-Farm, RNG Seed Finder, Auto-Sell, Auto-Claim, Pet Auto-Heal, & Auto-Repair", "Quick Mission Auto-Path, Background AFK, & 6 tingkat Speed Booster 60 FPS"]}, {"ver": "v6.0", "tag": "Bundel", "items": ["Penggabungan seluruh modul stabil ke dalam 1 APK terpadu anti force close", "Auto-target musuh otomatis, optimasi PvE aman, & penghematan skill"]}, {"ver": "v1.0 – v5.0", "tag": "Fondasi", "items": ["Rilis awal PVTK GiiNG Mod dengan menu melayang (Floating Menu) toggleable", "Implementasi awal Auto-Farm stasioner, Auto-Heal dasar, & penyesuaian PvE aman"]}],
    downloads: {
      id_apk: "https://github.com/giing21/update.json/releases/latest/download/PVTK_Mod_ID_Universal.apk",
      en_apk: "https://github.com/giing21/update.json/releases/latest/download/PVTK_Mod_EN_Universal.apk",
      clone_apk: "https://github.com/giing21/update.json/releases/latest/download/PVTK_Mod_ID_Clone.apk"
    },
    redeem: {
      require_code: true,
      codes: ["GIING-V11-3HARI", "PVTK-FREE-2026"],
      duration_hours: 72,
      info_id: "100% GRATIS untuk semua pemain! Salin kode di atas lalu tempel di menu MOD dalam game.",
      info_en: "100% FREE for all players! Copy the code above and paste it in the in-game MOD menu.",
      info_vi: "MIỄN PHÍ 100% cho mọi người! Sao chép mã ở trên rồi dán vào menu MOD trong game."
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
      heroSub: "Semua fitur 100% GRATIS tanpa VIP! Tersedia versi Bahasa Indonesia, English, dan Clone (.e2).",
      redeemHeading: "🎁 Free Redeem Code Aktif",
      codeLbl: "Kode Utama Hari Ini",
      copyBtn: "📋 Salin Kode Redeem",
      altLbl: "Kode cadangan:",
      altCopy: "Salin",
      freeNote: "✅ 100% Gratis",
      noCode: "MODE BEBAS KODE AKTIF",
      durFmt: function(h){ return "⏱ Masa aktif: " + h + " jam (" + Math.round(h / 24) + " hari)"; },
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
        "Unduh dan instal salah satu APK di atas (ID, EN, atau Clone).",
        "Buka game lalu ketuk tombol bulat <strong>MOD</strong> di layar.",
        "Ketuk banner <strong>Free Redeem Code</strong>, tempel kode yang sudah disalin, lalu tekan <strong>Tukar Kode</strong>.",
        "Semua fitur (15 AI, Headless, Auto-Escape, Profit, Booster) langsung aktif!"
      ],
      afkTip: "⚙️ <strong>Tips AFK Stabil:</strong> Buka Tab <strong>Set</strong> di menu MOD → ketuk <strong>Izin Baterai</strong> → pilih <strong>Tidak Dibatasi (Unrestricted)</strong> agar bot tetap berjalan di latar belakang.",
      chgHeading: "📜 Riwayat Update (v1.0 – v11.2)",
      verShowAll: "Lihat Semua Versi (v1.0 – v11.2)",
      verHideOld: "Sembunyikan Versi Lama",
      copied: "✅ Kode berhasil disalin: ",
      liveOk: "● Sinkron Live",
      liveCache: "● Mode Siaga"
    },
    en: {
      heroTitle: "Free Redeem Code & APK Download",
      heroSub: "All features 100% FREE with no VIP paywall! Available in English, Indonesian, and Clone (.e2).",
      redeemHeading: "🎁 Active Free Redeem Code",
      codeLbl: "Today's Main Code",
      copyBtn: "📋 Copy Redeem Code",
      altLbl: "Backup code:",
      altCopy: "Copy",
      freeNote: "✅ 100% Free",
      noCode: "FREE EVENT — NO CODE NEEDED",
      durFmt: function(h){ return "⏱ Duration: " + h + " hours (" + Math.round(h / 24) + " days)"; },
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
        "Download and install your preferred APK above (EN, ID, or Clone).",
        "Launch the game and tap the floating <strong>MOD</strong> bubble.",
        "Tap the <strong>Free Redeem Code</strong> banner, paste the copied code, and tap <strong>Redeem Now</strong>.",
        "All features (15 AI, Headless, Auto-Escape, Profit, Booster) unlock immediately!"
      ],
      afkTip: "⚙️ <strong>AFK Tip:</strong> Open the <strong>Set</strong> tab in MOD → tap <strong>Battery Opt</strong> → choose <strong>Unrestricted</strong> so Android never kills background farming.",
      chgHeading: "📜 Update History (v1.0 – v11.2)",
      verShowAll: "Show All Versions (v1.0 – v11.2)",
      verHideOld: "Hide Older Versions",
      copied: "✅ Code copied: ",
      liveOk: "● Live Synced",
      liveCache: "● Fallback Mode"
    },
    vi: {
      heroTitle: "Mã Miễn Phí & Tải APK",
      heroSub: "Mở khóa 100% MIỄN PHÍ tất cả tính năng! Có bản Tiếng Anh, Indonesia và Clone (.e2).",
      redeemHeading: "🎁 Mã Miễn Phí Đang Hoạt Động",
      codeLbl: "Mã Chính Hôm Nay",
      copyBtn: "📋 Sao Chép Mã Miễn Phí",
      altLbl: "Mã dự phòng:",
      altCopy: "Chép",
      freeNote: "✅ Miễn Phí 100%",
      noCode: "SỰ KIỆN MỞ KHÓA TỰ DO",
      durFmt: function(h){ return "⏱ Thời hạn: " + h + " giờ (" + Math.round(h / 24) + " ngày)"; },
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
        "Tải và cài đặt phiên bản APK bạn muốn ở trên (EN, ID hoặc Clone).",
        "Mở game và nhấn vào nút tròn <strong>MOD</strong> trên màn hình.",
        "Nhấn thanh <strong>Nhập Mã Miễn Phí</strong>, dán mã vừa sao chép rồi nhấn <strong>Nhập Mã</strong>.",
        "Toàn bộ tính năng (15 AI, Headless, Chạy Trốn Boss, Lợi Ích) sẽ mở ngay lập tức!"
      ],
      afkTip: "⚙️ <strong>Mẹo Treo Máy Ổn Định:</strong> Vào tab <strong>Cài Đặt</strong> trong MOD → nhấn <strong>Cài Đặt Pin</strong> → chọn <strong>Không Hạn Chế</strong> để chạy nền mượt mà.",
      chgHeading: "📜 Lịch Sử Cập Nhật (v1.0 – v11.2)",
      verShowAll: "Xem Tất Cả Phiên Bản (v1.0 – v11.2)",
      verHideOld: "Ẩn Phiên Bản Cũ",
      copied: "✅ Đã sao chép mã: ",
      liveOk: "● Trực Tuyến",
      liveCache: "● Dự Phòng"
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
    +   '<span class="pill" id="verPill">PVTK / The World Online • v11.2 FREE</span>'
    +   '<h1 id="heroTitle">Free Redeem Code &amp; Download APK</h1>'
    +   '<p class="sub" id="heroSub"></p>'
    +   '<div class="badges">'
    +     '<span class="b-tag">🤖 15 AI Auto-Quest</span>'
    +     '<span class="b-tag">🛡 Auto-Escape v2.1</span>'
    +     '<span class="b-tag">🌐 3 Bahasa Mod</span>'
    +     '<span class="b-tag">🔊 130 Audio HD</span>'
    +   '</div>'
    + '</section>'
    + '<section class="card">'
    +   '<div class="sec-title"><span id="redeemHeading"></span><span class="status-dot" id="syncStatus">● Live</span></div>'
    +   '<div class="redeem-box">'
    +     '<div class="code-lbl" id="codeLbl"></div>'
    +     '<div class="code-val" id="mainCode">GIING-V11-3HARI</div>'
    +     '<button class="btn btn-copy" id="copyMainBtn" onclick="copyCode(0)"></button>'
    +     '<div class="meta-row"><span id="durText"></span><span id="freeNote"></span></div>'
    +     '<div class="alt-code" id="altWrap" style="display:none">'
    +       '<span><span id="altLbl"></span> <code id="altCode"></code></span>'
    +       '<button class="mini-copy" id="altCopyBtn" onclick="copyCode(1)"></button>'
    +     '</div>'
    +   '</div>'
    +   '<p id="redeemInfo" style="font-size:12px;color:#94a3b8"></p>'
    + '</section>'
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
    + '<div class="footer">© 2026 <strong>GiiNG Mod</strong> • <a href="https://giing.mobie.in/">giing.mobie.in</a></div>'
    + '<div class="toast" id="toast">Kode disalin!</div>';

  var curLang = "id";
  var curData = DEFAULT_DATA;
  var curCodes = ["GIING-V11-3HARI", "PVTK-FREE-2026"];
  var isLive = false;

  function $(id){ return document.getElementById(id); }
  function esc(s){
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function safeUrl(u, fb){
    return (typeof u === "string" && (u.indexOf("https://") === 0 || u.indexOf("http://") === 0)) ? u : fb;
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

  window.copyCode = function(idx){
    var code = curCodes[idx] || curCodes[0] || "";
    if(!code) return;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(code).then(function(){
        showToast(I18N[curLang].copied + code);
      }, function(){ fallbackCopy(code); });
    } else {
      fallbackCopy(code);
    }
  };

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

  var showAllHistory = false;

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
    var ver = d.version_name || "v11.2 FREE";

    $("verPill").textContent = "PVTK / The World Online • " + ver;
    $("dlVer").textContent = ver;
    $("heroTitle").textContent = L.heroTitle;
    $("heroSub").textContent = L.heroSub;
    $("redeemHeading").textContent = L.redeemHeading;
    $("syncStatus").textContent = isLive ? L.liveOk : L.liveCache;
    $("codeLbl").textContent = L.codeLbl;
    $("copyMainBtn").textContent = L.copyBtn;
    $("freeNote").textContent = L.freeNote;
    $("altLbl").textContent = L.altLbl;
    $("altCopyBtn").textContent = L.altCopy;

    curCodes = [];
    if(Array.isArray(rd.codes)){
      for(var i = 0; i < rd.codes.length; i++){
        var c = String(rd.codes[i] || "").trim().toUpperCase();
        if(c) curCodes.push(c);
      }
    }
    if(curCodes.length === 0 && rd.code) curCodes.push(String(rd.code).trim().toUpperCase());
    if(curCodes.length === 0) curCodes = ["GIING-V11-3HARI"];

    if(rd.require_code === false){
      $("mainCode").textContent = L.noCode;
      $("copyMainBtn").style.display = "none";
      $("altWrap").style.display = "none";
    } else {
      $("mainCode").textContent = curCodes[0];
      $("copyMainBtn").style.display = "inline-flex";
      if(curCodes.length > 1){
        $("altCode").textContent = curCodes[1];
        $("altWrap").style.display = "flex";
      } else {
        $("altWrap").style.display = "none";
      }
    }

    var hrs = parseInt(rd.duration_hours, 10) || 72;
    $("durText").textContent = L.durFmt(hrs);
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
