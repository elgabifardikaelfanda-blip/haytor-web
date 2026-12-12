
function getIconPrefix() {
  var p = window.location.pathname || '';
  if (/\/(Katalog|Dapur-Kita|Tutorial|Privacy|Terms)(\/|$)/i.test(p)) return '../';
  return '';
}
function renderCustomEmojis(str) {
  var map = {
    '🐱': 'assets/icons/cat_face.gif', '👻': 'assets/ghost.gif', '🦇': 'assets/bat.gif',
    '🐾': 'assets/icons/paw.gif', '🛒': 'assets/icons/cart.gif', '💵': 'assets/icons/money.gif',
    '💬': 'assets/icons/chat_tg.gif', '🟢': 'assets/icons/chat_wa.gif', '⚡': 'assets/icons/bolt.gif',
    '🔒': 'assets/icons/lock.gif', '📁': 'assets/icons/folder.gif', '🕷': 'assets/icons/spider.gif', '🎮': 'assets/icons/gamepad.gif',
    '📝': 'assets/icons/register.gif', '📱': 'assets/icons/phone.gif', '🌐': 'assets/icons/globe.gif', '🤖': 'assets/icons/robot.gif',
    '⭐': 'assets/icons/crown.gif', '📢': 'assets/icons/megaphone.gif', '👑': 'assets/icons/crown.gif', '🔍': 'assets/icons/search.gif',
    '🤝': 'assets/icons/handshake.gif', '📺': 'assets/icons/tv.gif', '📸': 'assets/icons/phone.gif', '🎬': 'assets/icons/tv.gif'
  };
  var pref = getIconPrefix();
  return str.replace(/\ufe0f/g, '').replace(/(🐱|👻|🦇|🐾|🛒|💵|💬|🟢|⚡|🔒|📁|🕷|🎮|📝|📱|🌐|🤖|⭐|📢|👑|🔍|🤝|📺|📸|🎬)/g, function(m) {
    var f = map[m];
    return f ? '<img src="' + pref + f + '" alt="" width="18" height="18" class="emoji-ico">' : m;
  });
}

(function(){ 
  var t = document.getElementById('marquee-track'); 
  if(t) t.innerHTML += t.innerHTML; 
})();

var I18N_EN = {
  // --- Global Nav & Meta ---
  meta_title: "HAYTOR STORE — Digital Software & License Solutions",
  meta_title_catalog: "Product Catalog — HAYTOR STORE",
  meta_title_tutorial: "Video Tutorials — HAYTOR STORE",
  nav_services: "Features", 
  nav_packages: "Products", 
  nav_dapur_kita: "Dapur Kita",
  nav_video: "Video Tutorials",
  nav_order: "How to Order", 
  nav_testi: "Testimonials", 
  nav_contact: "Contact",

  // --- Hero Section ---
  hero_badge: "🐾 Digital Dark Arts Solution 🐱",
  hero_title: "Digital Software & License Solutions.",
  hero_desc: "Center for digital dark arts applications, message integration scripts, and licenses. Suitable for educational purposes against scammers, mobile phone wiretapping, and mobile phone tracking.",
  cta_packages: "🛒 VIEW CATALOG 🛒",
  cta_finance: "💵 FINANCIAL CATALOG 💵",
  cta_telegram: "💬 Official Telegram",
  cta_wa: "🟢 Admin WhatsApp",
  chip1: "⚡ Super Fast Process",
  chip2: "🔒 Safe & Trusted Transactions",
  chip3: "📁 Guides & Full Support",

  // --- Services / Fitur Utama ---
  services_badge: "MAIN FEATURES",
  services_title: "Featured Services & Modules",
  services_sub: "Complete automation and digital system testing solutions in one hand.",
  svc1_title: "System Disruption (Bug)",
  svc1_desc: "System gap exploitation, forced closure of hidden apps (Android & iOS), extreme delay times, and target network pressure.",
  svc2_title: "Remote Controller (RAT)",
  svc2_desc: "Complete remote control features: camera access, flashlight, GPS location, read SMS/Gmail, gallery, to device locking.",
  svc3_title: "Network Tools",
  svc3_desc: "Server resilience testing (DDoS), internet network analysis, public information tracker, and server route scanner.",
  svc4_title: "Automation & Utility",
  svc4_desc: "Automatic sequential message sender, Telegram Bot integration, AI assistant, automatic media downloader, and digital bookkeeping.",

  // --- Order Section ---
  order_badge: "TRANSACTION GUIDE",
  order_title: "5 Practical Ordering Steps",
  order_sub: "No hassle — fast process and delivered directly by the admin.",
  step1_title: "Choose Service",
  step1_desc: "Select the product and pricing package you want to buy via the Product Catalog page.",
  step2_title: "Choose Contact",
  step2_desc: "Choose WhatsApp chat or Telegram via the interactive popup that appears.",
  step3_title: "Payment",
  step3_desc: "Make payment according to the method provided by the admin.",
  step4_title: "ID Activation",
  step4_desc: "Wait a few minutes for the application license/ID to be activated.",
  step5_title: "Ready to Use",
  step5_desc: "Log in to the application and enjoy all its complete features!",

  // --- Testimonials & Channels ---
  testi_badge: "OFFICIAL CHANNELS & TESTIMONIALS",
  testi_title: "Transaction Proof & Official Channels",
  testi_sub: "Join our official WhatsApp channel for app release info and thousands of proofs.",
  testi1_quote: "“Trusted buyer transaction proof channel and regular feature updates.”",
  btn_testi1: "⭐ WA Testimonial Channel",
  testi2_quote: "“Official information channel for product releases, app updates, and license promos.”",
  btn_testi2: "📢 Official HAYTOR Channel",

  // --- Contact Section ---
  contact_title: "Need Help / Want to Buy?",
  contact_desc: "Contact admin directly via Telegram or WhatsApp. Fast Response!",

  // --- Katalog Produk (Header & Tag) ---
  packages_badge: "PRODUCT CATALOG",
  packages_title: "Applications & License Packages",
  packages_sub: "Click directly on the pricing package below to place an instant order.",
  tag_no_tg: "⚡ Without Telegram (WA Only)",
  tag_req_tg: "🤖 Telegram Required",
  tag_popular: "⭐ POPULAR",
  tag_new: "🐾 NEW RELEASE",

  // --- Durasi & Tombol Paket ---
  pkg_basic_1d: "Basic 1 Day",
  pkg_basic_7d: "Basic 7 Days",
  pkg_1d: "1 Day",
  pkg_5d: "5 Days",
  pkg_7d: "7 Days",
  pkg_1w: "1 Week",
  pkg_1m: "1 Month",
  pkg_30d: "30 Days",
  pkg_perm: "Permanent",
  pkg_reseller: "Reseller",
  pkg_partner: "Partner",
  pkg_right_hand: "Right Hand",
  pkg_private_pt: "Private PT",
  pkg_fullup: "Full Up",
  pkg_full_update: "Full Update",
  pkg_tk_staff: "TK / Staff",
  pkg_vip: "VIP",
  pkg_admin: "Admin",
  pkg_owner: "Owner",

  // --- Detail & Deskripsi Produk 1 - 6 ---
  p1_desc: "System bug application and complete supporting utilities, using WhatsApp only.",
  lbl_bug: "SYSTEM DISRUPTION (BUG):",
  p1_bug_desc: "Latest system gap exploitation, forced closure of hidden apps for Android & iOS, extreme delay times, target UI blackout, network pressure, and global/group chat disruption.",
  lbl_tools: "TOOLS & ENTERTAINMENT:",
  p1_tool_desc: "Domain reports, network path scanner, theme manager, AI assistant, global message sender, digital Al-Qur'an, comic reader, anime/drama player, social media downloader, and QR Code generator.",
  btn_order_admin_p1: "Order Holow V14 via Admin",
  sum_p1: "🔍 View Holow V14 Feature Details",

  p2_desc: "High-speed digital tool and network testing tools via WhatsApp.",
  lbl_util_net: "UTILITY & NETWORK:",
  p2_util_desc: "Server resilience testing (DDoS), internet network analysis, public information tracker, automatic media downloader, sequential message sender, mini games, data format changer, and shortcut menu.",
  btn_order_admin_p2: "Order Vilian Crash via Admin",
  sum_p2: "🔍 View Vilian Crash Feature Details",

  p3_desc: "Message automation engine and complete RAT features with Telegram bot integration.",
  lbl_bug_rat: "SYSTEM DISRUPTION & RAT:",
  p3_bug_desc: "Sending empty number delays, hidden iOS force closes, consecutive calls, remote control (RAT), wiretapping features, and massive link registration.",
  lbl_supp_tools: "SUPPORTING TOOLS:",
  p3_tool_desc: "Financial bookkeeping, AI assistant, network analysis, public data tracker, automatic downloader, and auto bot installer.",
  btn_order_admin_p3: "Order Mantax X Rat via Admin",
  sum_p3: "🔍 View Mantax X Rat Feature Details",

  p4_desc: "Complete application containing bug systems, wiretapping, and multi-RAT in one hand via WhatsApp.",
  lbl_bug_tools: "BUG & TOOLS:",
  p4_desc_det: "Force close WA Android/Business/iOS, automatic calls, group neutralization, digital finance, AI assistant, VPS management, and management of 3 RAT systems in 1 APK.",
  btn_order_admin_p4: "Order Syam X Rat via Admin",
  sum_p4: "🔍 View Syam X Rat Feature Details",

  p5_desc: "Remote control application (RAT) and advanced system disruption features without Telegram.",
  lbl_bug_rat_spy: "DISRUPTION & SPY RAT:",
  p5_desc_det: "Flashlight control, camera, HP locker, location tracker, live monitoring, screenshot, read contacts/Gmail/SMS/Gallery, turn off WiFi, to remote shutdown HP.",
  btn_order_admin_p5: "Order X - Far X Rat via Admin",
  sum_p5: "🔍 View X - Far X Rat Feature Details",

  p6_tag: "⚡ WhatsApp Attack Menu & Rat",
  p6_desc: "Comprehensive bug attack application with member, reseller, to founder options.",
  pkg_mem_30d: "Member 30 Days",
  pkg_mem_100d: "Member 100 Days",
  pkg_mem_perm: "Member Permanent",
  pkg_res_365d: "Reseller 365 Days",
  pkg_res_perm: "Reseller Permanent",
  pkg_vip_perm: "VIP Permanent",
  pkg_owner_perm: "Owner Permanent",
  pkg_helper_perm: "Helper Permanent",
  pkg_admin_perm: "Admin Permanent",
  pkg_pt_perm: "PT Permanent",
  pkg_founder_perm: "Founder Permanent",
  sum_p6: "🔍 View X•Miyabi V7 Feature Details",
  lbl_wa_attack: "WHATSAPP ATTACK MENU:",
  p6_attack_desc: "Bug One (Entry-Level), Custom Bug, Group Bug (Crash Group), and Ban Group.",
  lbl_bug_module: "BUGS MODULE:",
  p6_mod_desc: "FC Invisible, FC Click, Bulod Crash Delay, Crash C1 Pack, Delay Frazer, Delay Hard Try, Blank Click, Crash Notif, Delay X Forceclose, Crash UI Chat, Crash Spam, Drain Quota, Crash Android, Crash Home, Delay Invisible.",
  btn_order_admin_p6: "Order X•Miyabi V7 via Admin",

  // --- Label Badge Tiap Produk 7 - 11 ---
  p7_tag: "⚡ Bug Apps & Rat/Spy Features",
  p8_tag: "⚡ Full Bug & Media Downloader",
  p9_tag: "⚡ Tools & Prank Utility",
  p10_tag: "⚡ Gacor WhatsApp Bug X Wiretap",
  p11_tag: "⚡ New Release Sale",

  // --- Deskripsi Produk 7 - 11 ---
  p7_desc: "Combination of bug apps features, RAT/wiretapping, global sender, and Osint tools.",
  p8_desc: "Most complete features ranging from freeze, force close, RAT/wiretapping to entertainment.",
  p9_desc: "Multifunctional application for system testing, spamming, and digital utilities.",
  p10_desc: "Fast high-penetration bug application equipped with wiretapping features.",
  p11_desc: "Premium bug application with a new look, RAT features, and AM Mod integration.",

  // --- Nama Paket / Durasi / Tombol Kategori Lainnya ---
  pkg_member: "Member",
  pkg_moderator: "Moderator",
  pkg_exec_pt: "Executive PT",
  pkg_elite_pt: "Elite PT",
  pkg_sup_pt: "Supreme PT",
  pkg_1d_trial: "1 Day Trial",
  pkg_1m_trial: "1 Month Trial",
  pkg_permanent: "Permanent",
  pkg_mem_1m: "Member 1 Month",
  pkg_res_1m: "Reseller 1 Month",
  pkg_mem_fullup: "Member Full Up",

  // --- Tombol Detail Fitur Produk 7 - 11 ---
  sum_p7: "🔍 View Oxva Bug X Rat Feature Details",
  sum_p8: "🔍 View Red Bull Feature Details",
  sum_p9: "🔍 View Nexsus Feature Details",
  sum_p10: "🔍 View Bumble Bie Feature Details",
  sum_p11: "🔍 View Viper Bugs Feature Details",

  // --- Detail Konten Produk 7 - 11 ---
  lbl_bug_apps: "BUG APPS FEATURES:",
  p7_bug_desc: "Forclose Invisible, Delay Hit, Delay Invisible, Blank Hard, Spam UI, Crash Hard, Loca Hard.",
  lbl_utility: "UTILITY FEATURES:",
  p7_util_desc: "RAT / Wiretap, Global Sender, DDoS Lag Server Free Fire, Domain Osint Tools, WhatsApp Group Bug.",

  lbl_bug_menu: "BUG MENU:",
  p8_bug_desc: "Freeze Home, Blank Screen, Delay Invisible, Freeze Invisible, Force Close iPhone, Force Close Android.",
  lbl_other_features: "OTHER FEATURES:",
  p8_other_desc: "Rat / Wiretap, Global Sender, Stream Anime, Manage Server, Al-Qur'an, DDoS Tools, Watch Dracin, Killer Wifi, Osint Tools, Downloader, Utilities, Read News, Social Media Features.",

  p9_bug_desc: "Crash Msg Andro, Delay Invisible, Prank Spam Porn, Prank Spam Alert, Banned WhatsApp Group.",
  p9_other_desc: "Spam Pair, AM Prem, Spam NGL, Web To Apk, QR Generator, Check Banned WA, Enc JavaScript, Media Downloader, Search Script Mobile Legends, Netflix Streaming Token.",

  p10_bug_desc: "Forclose Invisible Work All, Forclose One Msg Hard, Forclose Video All Android, Forclose Image Work All WA, Crash Invisible No Click, Crash Visible Auto C1, Freeze Chat Brutal, Blank Android No Click, Forclose New V2, Delay Hard, Crash UI System.",
  p11_bug_desc: "Create AM Mod, Spam OTP, Global Chat, Cool Design + Unique, All Bug Work, RAT (Wiretap), Anti Ampos.",

  lbl_viper_features: "V1PER BUGS FEATURES:",

  // --- Viper Apps & Lennox Spy (Produk 12 & 13) ---
  viper_tag: "⚡ Fast Bug & License",
  viper_desc: "Complete duration Viper application for various system needs.",
  btn_order_admin_viper: "Order Viper Apps via Admin",
  
  lennox_tag: "⚡ Without Using Telegram Also Works",
  lennox_desc: "Advanced system testing application complete with RAT and DDoS panel features.",
  sum_lennox: "🔍 View Lennox Spy Feature Details",
  lbl_lennox_bug: "LENNOX BUG MENU:",
  lennox_bug_desc: "Crash IOS, Crash UI, Blank Click, Spam Porn, Prank Spam Alert, Crash Frame Android, Delay & Freeze Invis, Spam Alert Group, Banned Group New, Blank Click Group, Spam Porn Group.",
  lbl_lennox_feat: "OTHER LENNOX FEATURES:",
  lennox_feat_desc: "RAT / Wiretap, Sender Glob, Lennox AI, Spam NGL, Wifi Killer, NIK Detail, Add Client, Global Chat, Domain OSINT, Check WA Band, Spam OTP WA, Spam Report WA, Media Download, Read Comics, DDoS Attack Panel.",
  btn_order_admin_lennox: "Order Lennox Spy via Admin",

  // --- Tombol Order Admin Katalog ---
  btn_order_admin_p7: "Order Oxva Bug X Rat via Admin",
  btn_order_admin_p8: "Order Red Bull via Admin",
  btn_order_admin_p9: "Order Nexsus via Admin",
  btn_order_admin_p10: "Order Bumble Bie via Admin",
  btn_order_admin_p11: "Order Viper Bugs via Admin",

  // --- Kotak Pengingat / Bantuan di Bagian Bawah Katalog ---
  catalog_help_title: "📺 Confused How to Use It?",
  catalog_help_desc: "Watch complete guides and app usage demonstrations through our video tutorial page!",
  catalog_help_btn: "▶ Watch Video Tutorial Now",

// --- Dapur Kita Page (Bilingual additions) ---
  dapur_tag_app: "⚡ POS Cashier App & Bookkeeping",
  dapur_desc: "Versatile UMKM Cashier application for stalls, cafes, and kitchen culinary businesses. Officially released with complete features.",
  dapur_status_title: "Project Status",
  dapur_status_val: "New Release",
  dapur_sum: "🔍 View Feature Details",
  dapur_lbl_feat1: "CASHIER & STOCK FEATURES:",
  dapur_feat1_desc: "Fast transaction recording, kitchen menu & recipe management, raw material stock management, Bluetooth Thermal Printer Support.",
  dapur_lbl_feat2: "REPORTS & FINANCE:",
  dapur_feat2_desc: "Automatic profit and loss reports, daily/monthly sales recap, Excel/PDF export, and multi-cashier/employee features.",
  dapur_lbl_feat3: "NOTE:",
  dapur_feat3_desc: "Max login 3 Devices. Unregistered accounts will not be able to log in.",
  btn_order_admin_dapur: "Order Dapur Kita via Admin",
  dapur_gallery_title: "📱 System Documentation & Preview",
  dapur_gallery_sub: "Scroll down on the gallery box to view app screenshots. Click the photo to enlarge.",
  dapur_gallery_box: "📸 Interface Gallery (Scroll Down)",
  dapur_video_title: "🎬 System Demo Video",
  dapur_video_sub: "Direct preview of cashier application usage.",

  // --- Video Tutorial Page ---
  video_badge: "VIDEO & DEMO CENTER",
  video_title: "Usage Guide Videos & Bug Results",
  video_sub: "Watch usage methods and application performance proofs. If opening via Chrome from a Personal Computer (PC) click PLAY then click three dots lanjut picture in picture.",

  footer_privacy: "Privacy Policy",
  footer_terms: "Terms of Service",
  modal_title: "Select Ordering Channel",
  modal_sub: "Please choose a platform to continue ordering with an automated message format:",

  // --- NamXO Banner & Product ---
  namxo_badge: "🐾 NEW RELEASE • HAYTOR STORE",
  namxo_title: "APK NamXO",
  namxo_sub: "Full Bug Max + Complete Controller • Global Sender • Auto Update",
  namxo_chip_trial: "Trial 1 Day <b>Rp2.000</b>",
  namxo_chip_vip: "VIP Permanent <b>Rp40.000</b>",
  namxo_chip_reseller: "Reseller <b>Rp60.000</b>",
  namxo_cta_catalog: "🛒 View Catalog",
  namxo_cta_order: "🟢 Order Now",
  namxo_cta_pricelist: "🛒 View Price List",
  namxo_slide1_title: "⚡ Bug Max Features",
  namxo_slide1_desc: "BUG MAX (Delay, Crash, Freeze, 18+ Content), FROST MAX, SHADOW MODE, VIPER, ECHO MAX, STEALTH MODE, GRUP MAXI, CUSTOM PRO/MAX, SUITE, MEGA FLOOD, LOCKDOWN, WA KIT",
  namxo_slide2_title: "🎮 Full Controller",
  namxo_slide2_desc: "Live Screen V2, Front & Back Camera, Block Touch, Hang, CPU Burn, Ghost Touch, Jumpscare, Custom Lock, Mic, Phone, Gmail, Contacts, Gallery, Location, Reboot, Messages",
  namxo_slide3_title: "🕷 Benefits & Roles",
  namxo_slide3_desc: "Global Sender (VIP 2/day • Reseller 5/day • Partner 10/day), WA Pairing, Account Reselling, Data Download (Partner), AI Chat, Auto APK Update, Bug Stats, Full Guide",
  flagship_section_badge: "👑 OFFICIAL FLAGSHIP PRODUCT • HAYTOR STORE",
  tag_flagship: "👑 HAYTOR STORE FLAGSHIP",
  namxo_card_title: "1. APK NamXO (Official)",
  namxo_register_btn: "📝 Register NamXO Account",
  partner_section_badge: "🤝 PARTNER & THIRD-PARTY APPLICATIONS",
  partner_section_sub: "Curated external applications & partner licenses available through Haytor Store.",
  namxo_prod_tag: "⚡ Official Haytor Store • Full Bug + Controller",
  namxo_prod_desc: "Official flagship application created by Haytor Store. Bug Max + full Controller, global sender, WA pairing, auto update, and reseller/partner benefits.",
  namxo_detail_sum: "🔍 View NamXO Feature Details",
  namxo_order_btn: "Order NamXO via Admin",
  namxo_pkg_trial1: "Member Trial 1 Day",
  namxo_pkg_trial7: "Member Trial 7 Days",
  namxo_pkg_trial30: "Member Trial 30 Days",
  namxo_pkg_vip: "VIP Permanent",
  namxo_pkg_reseller: "Reseller Permanent",
  namxo_pkg_partner: "Partner Permanent",
  namxo_pkg_owner: "Owner Permanent"
};

var ID_DEFAULTS = {};

document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){ 
    ID_DEFAULTS[el.getAttribute('data-i18n')] = el.innerHTML; 
  });
});

function setLang(lang){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k = el.getAttribute('data-i18n');
    if(lang === 'en' && I18N_EN[k]){
      el.innerHTML = renderCustomEmojis(I18N_EN[k]);
    } else if (ID_DEFAULTS[k]) {
      el.innerHTML = ID_DEFAULTS[k];
    }
  });
  document.documentElement.lang = lang;
  
  var btnId = document.getElementById('btn-id');
  var btnEn = document.getElementById('btn-en');
  if(btnId && btnEn){
    btnId.classList.toggle('active', lang === 'id');
    btnEn.classList.toggle('active', lang === 'en');
  }
  
  try{ localStorage.setItem('haytor-lang', lang); }catch(e){}
}

(function(){
  var saved = 'id';
  try{ saved = localStorage.getItem('haytor-lang') || 'id'; }catch(e){}
  if(saved === 'en'){
    window.addEventListener('DOMContentLoaded', function(){ setLang('en'); });
  }
})();

// Modal Popup Handler
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('orderModal');
  const closeModal = document.getElementById('closeModal');
  const modalProductInfo = document.getElementById('modalProductInfo');
  const modalWaBtn = document.getElementById('modalWaBtn');
  const modalTgBtn = document.getElementById('modalTgBtn');

  const triggers = document.querySelectorAll('.order-trigger');

  triggers.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const product = this.getAttribute('data-product');
      const pkg = this.getAttribute('data-package');
      const price = this.getAttribute('data-price');

      let message = "";
      if(price === "Info") {
        message = `Halo Admin, saya mau tanya mengenai produk *${product}*`;
      } else {
        message = `Halo Admin, saya mau order *${product}* paket *${pkg}* seharga *${price}*`;
      }

      if(modalProductInfo) modalProductInfo.textContent = `${product} — ${pkg} (${price})`;

      const waUrl = `https://wa.me/6285770059860?text=${encodeURIComponent(message)}`;
      const tgUrl = `https://t.me/cacihama?text=${encodeURIComponent(message)}`;

      if(modalWaBtn) modalWaBtn.href = waUrl;
      if(modalTgBtn) modalTgBtn.href = tgUrl;

      if(modal) modal.style.display = 'flex';
    });
  });

  if(closeModal) {
    closeModal.addEventListener('click', function() {
      if(modal) modal.style.display = 'none';
    });
  }

  window.addEventListener('click', function(e) {
    if(e.target === modal) {
      modal.style.display = 'none';
    }
  });
});

// Script Pembersih URL Universal (Bebas Bug Hash & Index.html)
document.addEventListener('DOMContentLoaded', function() {
  // Tangkap semua klik ke link internal berpola # / /#
  document.querySelectorAll('nav a, .cta-row a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href) return;
      
      const hashIndex = href.indexOf('#');
      
      // Jika link mengandung tanda hashtag # (layanan, order, kontak, dll)
      if (hashIndex !== -1) {
        const targetId = href.substring(hashIndex);
        const targetElement = document.querySelector(targetId);
        
        // Jika elemen target ada di halaman saat ini
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
          
          // Bersihkan URL address bar secara mulus tanpa mengotori URL
          if (window.history.pushState) {
            window.history.pushState("", "", "/");
          }
        }
      }
    });
  });

  // Jika halaman pertama dibuka dengan bawaan hashtag (misal dari bookmark)
  if (window.location.hash) {
    setTimeout(function() {
      if (window.history.pushState) {
        window.history.pushState("", "", "/");
      }
    }, 100);
  }
});

// ===== NamXO Feature Slider =====
(function(){
  function initSlider(slidesId, prevId, nextId, dotsContainer) {
    var slides = document.getElementById(slidesId);
    if (!slides) return;
    var total = 3;
    var current = 0;
    var autoTimer = null;

    function goTo(idx) {
      current = (idx + total) % total;
      slides.style.transform = 'translateX(-' + (current * 33.333) + '%)';
      var dots = document.querySelectorAll((dotsContainer || '') + ' .namxo-dot');
      if (!dots.length && dotsContainer) {
        var parent = document.getElementById(dotsContainer);
        if (parent) dots = parent.querySelectorAll('.namxo-dot');
      }
      // fallback: find nearest dots
      if (!dots.length) {
        var wrap = slides.closest('.namxo-content');
        if (wrap) dots = wrap.querySelectorAll('.namxo-dot');
      }
      dots.forEach(function(d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    var prevBtn = document.getElementById(prevId);
    var nextBtn = document.getElementById(nextId);
    if (prevBtn) prevBtn.addEventListener('click', function(){ prev(); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function(){ next(); resetAuto(); });

    // dots click
    var wrap = slides.closest('.namxo-content');
    if (wrap) {
      wrap.querySelectorAll('.namxo-dot').forEach(function(dot) {
        dot.addEventListener('click', function() {
          goTo(parseInt(this.getAttribute('data-idx'), 10));
          resetAuto();
        });
      });
    }

    // touch swipe
    var startX = 0;
    slides.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
    slides.addEventListener('touchend', function(e){
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        if (dx < 0) next(); else prev();
        resetAuto();
      }
    }, {passive:true});

    function resetAuto() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(next, 4500);
    }
    resetAuto();
  }

  document.addEventListener('DOMContentLoaded', function(){
    initSlider('namxoSlides', 'namxoPrev', 'namxoNext', null);
    initSlider('namxoSlidesHome', 'namxoPrevHome', 'namxoNextHome', 'namxoDotsHome');
  });
})();

// ===== NamXO media strip: autoplay muted videos =====
(function(){
  function startMediaVids() {
    document.querySelectorAll('.namxo-media-vid').forEach(function(v){
      v.muted = true;
      v.playsInline = true;
      var p = v.play();
      if (p && p.catch) p.catch(function(){});
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startMediaVids);
  } else {
    startMediaVids();
  }
  // retry after short delay for slow loads
  setTimeout(startMediaVids, 800);
})();


// ===== LIVE ANIMATED CYBER BACKGROUND ENGINE (AUTO-FALLBACK IF NO MP4) =====
(function(){
  function initLiveBg() {
    var vid = document.getElementById('liveBgVideo');
    var canvas = document.getElementById('liveBgCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    // If custom MP4 loads successfully, let MP4 take center stage and keep subtle particles
    var hasCustomVideo = false;
    if (vid) {
      vid.addEventListener('loadeddata', function() {
        hasCustomVideo = true;
      });
      vid.addEventListener('error', function() {
        vid.style.display = 'none';
      }, true);
      var srcEl = vid.querySelector('source');
      if (srcEl) {
        srcEl.addEventListener('error', function() {
          vid.style.display = 'none';
        });
      }
    }

    var w, h, dpr;
    var particles = [];
    var pulses = [];
    var colors = ['#ff5d8f', '#ffc53d', '#2ec4b6', '#7b5cff', '#3ddc84'];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    var count = Math.min(55, Math.max(25, Math.floor(window.innerWidth / 24)));
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.75,
        vy: -0.35 - Math.random() * 0.85,
        r: 1.8 + Math.random() * 2.8,
        c: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2
      });
    }

    for (var j = 0; j < 6; j++) {
      pulses.push({
        x: Math.random() * w,
        y: Math.random() * h,
        rad: 90 + Math.random() * 160,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        c: colors[j % colors.length]
      });
    }

    var gridOffset = 0;
    var t = 0;

    function draw() {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      // 1. Moving perspective cyber-grid floor & ceiling glow
      gridOffset = (gridOffset + 0.65) % 48;
      ctx.strokeStyle = hasCustomVideo ? 'rgba(255, 255, 255, 0.04)' : 'rgba(123, 92, 255, 0.16)';
      ctx.lineWidth = 1;
      for (var gx = -48; gx < w + 48; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx + gridOffset * 0.5, 0);
        ctx.lineTo(gx + gridOffset * 0.5, h);
        ctx.stroke();
      }
      for (var gy = -48; gy < h + 48; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy + gridOffset);
        ctx.lineTo(w, gy + gridOffset);
        ctx.stroke();
      }

      // 2. Drifting neon aura orbs
      if (!hasCustomVideo) {
        for (var k = 0; k < pulses.length; k++) {
          var orb = pulses[k];
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < -orb.rad) orb.x = w + orb.rad;
          if (orb.x > w + orb.rad) orb.x = -orb.rad;
          if (orb.y < -orb.rad) orb.y = h + orb.rad;
          if (orb.y > h + orb.rad) orb.y = -orb.rad;

          var grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.rad);
          grad.addColorStop(0, orb.c + '33');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(orb.x, orb.y, orb.rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Connected neon nodes + rising energy sparks
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx + Math.sin(t + p.phase) * 0.25;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        // Connect close particles
        for (var j = i + 1; j < particles.length; j++) {
          var p2 = particles[j];
          var dx = p.x - p2.x;
          var dy = p.y - p2.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            ctx.strokeStyle = 'rgba(46, 196, 182, ' + (0.22 * (1 - dist / 115)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.c;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLiveBg);
  } else {
    initLiveBg();
  }
})();


// ===== INTERACTIVE TYPEWRITER ENGINE =====
(function(){
  var el = document.getElementById('heroTypewriter');
  if (!el) return;

  var phrasesId = [
    "APK NamXO Official — Bug Max + Full Controller",
    "Proses Otomatis & Fast Respon Admin < 2 Menit",
    "Tanpa Telegram (WA Only) & Multi-RAT Lengkap",
    "Full Panduan Video + Support Sampai Bisa"
  ];
  var phrasesEn = [
    "APK NamXO Official — Bug Max + Full Controller",
    "Automated Process & Fast Admin Response < 2 Mins",
    "No Telegram Needed (WA Only) & Multi-RAT Ready",
    "Full Video Tutorials + Dedicated Support"
  ];

  var pIdx = 0;
  var cIdx = 0;
  var deleting = false;

  function tick() {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'id';
    var list = lang === 'en' ? phrasesEn : phrasesId;
    var current = list[pIdx % list.length];

    if (!deleting) {
      cIdx++;
      el.textContent = current.slice(0, cIdx);
      if (cIdx >= current.length) {
        deleting = true;
        setTimeout(tick, 1900);
        return;
      }
      setTimeout(tick, 42);
    } else {
      cIdx--;
      el.textContent = current.slice(0, cIdx);
      if (cIdx <= 0) {
        deleting = false;
        pIdx++;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 22);
    }
  }
  tick();
})();

// ===== COPY ORDER FORMAT IN MODAL =====
document.addEventListener('DOMContentLoaded', function() {
  var copyBtn = document.getElementById('modalCopyBtn');
  var infoEl = document.getElementById('modalProductInfo');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', function() {
    var info = infoEl ? infoEl.textContent : 'Produk HAYTOR STORE';
    var text = 'Halo Admin HAYTOR STORE, saya mau order: ' + info;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function() {
        var orig = copyBtn.textContent;
        copyBtn.textContent = 'Format Order Tersalin!';
        copyBtn.style.background = 'var(--yellow)';
        setTimeout(function() {
          copyBtn.textContent = orig;
          copyBtn.style.background = '';
        }, 1800);
      });
    }
  });
});

// ===== NAMXO MEDIA LIGHTBOX PREVIEW =====
document.addEventListener('DOMContentLoaded', function() {
  var lightbox = document.getElementById('mediaLightbox');
  var lbBody = document.getElementById('lightboxBody');
  var lbTitle = document.getElementById('lightboxTitle');
  var lbClose = document.getElementById('closeLightbox');
  if (!lightbox || !lbBody) return;

  document.querySelectorAll('.namxo-media-card').forEach(function(card) {
    card.addEventListener('click', function() {
      var labelEl = card.querySelector('.namxo-media-label');
      var vid = card.querySelector('video');
      var img = card.querySelector('img');
      if (lbTitle) lbTitle.textContent = 'Preview: ' + (labelEl ? labelEl.textContent : 'NamXO');
      lbBody.innerHTML = '';

      if (vid) {
        var v = document.createElement('video');
        v.src = vid.getAttribute('src');
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        lbBody.appendChild(v);
      } else if (img) {
        var im = document.createElement('img');
        im.src = img.getAttribute('src');
        im.alt = img.alt || 'Preview';
        lbBody.appendChild(im);
      }
      lightbox.style.display = 'flex';
    });
  });

  function closeLb() {
    lightbox.style.display = 'none';
    lbBody.innerHTML = '';
  }
  if (lbClose) lbClose.addEventListener('click', closeLb);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLb();
  });
});

// ===== FLOATING SCROLL-TO-TOP & LIVE ACTIVITY TOAST =====
document.addEventListener('DOMContentLoaded', function() {
  var topBtn = document.getElementById('scrollTopBtn');
  if (topBtn) {
    topBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var toast = document.getElementById('liveOrderToast');
  var toastDesc = document.getElementById('toastDesc');
  var closeToast = document.getElementById('closeLiveToast');
  if (!toast || !toastDesc) return;

  var dismissed = false;
  if (closeToast) {
    closeToast.addEventListener('click', function() {
      dismissed = true;
      toast.style.display = 'none';
    });
  }

  var events = [
    "0857-xxxx mengaktifkan APK NamXO (VIP Permanent)",
    "0812-xxxx mengaktifkan HOLOW V14 (Permanen)",
    "0896-xxxx mengaktifkan APK NamXO (Reseller)",
    "0821-xxxx mengaktifkan X - FAR X RAT (VIP)",
    "0878-xxxx mengaktifkan LENNOX SPY (Permanent)",
    "0838-xxxx mengaktifkan MANTA'X X RAT (Full Update)"
  ];
  var idx = 0;

  function showNextToast() {
    if (dismissed) return;
    toastDesc.textContent = events[idx % events.length];
    idx++;
    toast.style.display = 'flex';
    setTimeout(function() {
      if (!dismissed) toast.style.display = 'none';
    }, 5200);
  }

  setTimeout(showNextToast, 4500);
  setInterval(showNextToast, 15000);
});

// ===== SUBTLE 3D TILT ON PRODUCT CARDS (DESKTOP) =====
document.addEventListener('DOMContentLoaded', function() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.price-card').forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(900px) rotateY(' + (x * 4) + 'deg) rotateX(' + (-y * 4) + 'deg) translateY(-2px)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
    });
  });
});
