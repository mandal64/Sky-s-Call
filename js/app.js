// Put your game executable (.exe) inside the "download/" folder.
// You can add or rename filenames in the lists below.
const DOWNLOAD_CONFIG = {
  autoCandidates: [
    { url: "./download/SkysCall.exe", fileName: "SkysCall.exe" },
    { url: "./download/oyun.exe", fileName: "oyun.exe" }
  ],
  primary: { url: "./download/SkysCall.exe", fileName: "SkysCall.exe" },
  mirror: { url: "./download/oyun.exe", fileName: "oyun.exe" }
};

const CONTROLS_DATA = {
  en: {
    move: {
      badge: "W A S D",
      name: "Move",
      desc: "Walk and steer smoothly across floating islands and narrow ledges."
    },
    jump: {
      badge: "Space",
      name: "Jump",
      desc: "Leap between platforms and chain jumps to keep your momentum flowing."
    },
    sprint: {
      badge: "Shift",
      name: "Sprint",
      desc: "Build extra speed for wider gaps across the sky course."
    },
    look: {
      badge: "Mouse",
      name: "Camera Look",
      desc: "Aim your next jump cleanly and scan the islands ahead."
    },
    menu: {
      badge: "ESC",
      name: "Pause / Back",
      desc: "Open the in-game menu or go back cleanly at any time."
    }
  },
  tr: {
    move: {
      badge: "W A S D",
      name: "Hareket",
      desc: "Uçan adaların ve dar platformların üzerinde rahatça yönlen."
    },
    jump: {
      badge: "Space",
      name: "Zıpla",
      desc: "Platformlar arası atla ve hızını koruyarak seri zıplamalar yap."
    },
    sprint: {
      badge: "Shift",
      name: "Hızlan",
      desc: "Geniş boşlukları geçmek için ekstra hız kazan."
    },
    look: {
      badge: "Fare",
      name: "Kamera Kontrolü",
      desc: "Bir sonraki zıplayışını hedefle ve önündeki parkuru gör."
    },
    menu: {
      badge: "ESC",
      name: "Duraklat / Geri",
      desc: "İstediğin an oyun içi menüyü aç veya geri dön."
    }
  }
};

const I18N = {
  en: {
    navFeatures: "Features",
    navControls: "Controls",
    navDownloads: "Downloads",
    navFaq: "FAQ",
    eyebrow: "Singleplayer Windows Parkour Game",
    heroSub: "Leap across sunlit floating islands, chain smooth jumps, and climb through the clouds. Lightweight, clean, and ready to launch straight from a single executable.",
    btnHeroDownload: "Download (.exe)",
    btnExplore: "Explore the Game",
    pillNoInstall: "No Installer",
    pillDirect: "Direct .exe",
    scrollLabel: "Scroll",
    featKicker: "Highlights",
    featTitle: "Pure Sky Parkour",
    featSub: "Built to stay clean, responsive, and fast — just open the game and start jumping.",
    f1Title: "Fluid Movement",
    f1Desc: "Tight air control and satisfying jumps designed for clean momentum across floating platforms.",
    f2Title: "Lightweight & Fast",
    f2Desc: "Crafted in C++ with Raylib so it runs smoothly even on older Windows laptops.",
    f3Title: "Zero Setup",
    f3Desc: "No launchers, no accounts, and no installer wizard. Download the file and jump right in.",
    f4Title: "Bright Sky Atmosphere",
    f4Desc: "Open blue skies, gentle drifting clouds, and a calm visual style that keeps focus on the path.",
    ctrlKicker: "Interactive Guide",
    ctrlTitle: "Simple Controls",
    ctrlSub: "Click or tap any key below to see what it does inside Sky’s Call.",
    keyMouse: "Mouse Look",
    ctrlMoveName: "Move",
    ctrlMoveDesc: "Walk and steer smoothly across floating islands and narrow ledges.",
    dlKicker: "Get the Game",
    dlTitle: "Direct Downloads",
    dlSub: "Downloads are fetched straight from the download/ folder. If no .exe is placed there yet, an error message is shown.",
    dlTagPrimary: "Recommended",
    dlPrimaryDesc: "Checks for SkysCall.exe inside the download/ folder and starts downloading immediately.",
    dlPrimaryCta: "Download SkysCall.exe",
    dlTagMirror: "Alternative",
    dlMirrorTitle: "Backup Executable",
    dlMirrorDesc: "Checks for oyun.exe inside the download/ folder and downloads it directly.",
    dlMirrorCta: "Download oyun.exe",
    reqOsLabel: "System",
    reqModeLabel: "Mode",
    reqModeVal: "Singleplayer",
    reqFormatLabel: "Format",
    reqFormatVal: "Portable .exe",
    reqHardwareLabel: "Hardware",
    reqHardwareVal: "Low-end friendly",
    faqKicker: "Help",
    faqTitle: "Quick Questions",
    q1: "Windows shows a SmartScreen warning. Is that normal?",
    a1: "Yes, independent unsigned executables can trigger Windows SmartScreen on first launch. Click <strong>More info</strong> and then <strong>Run anyway</strong> to open the game.",
    q2: "Do I need to install anything else?",
    a2: "No. Download the <span class=\"code-inline\">.exe</span> file, double-click it, and start playing right away.",
    q3: "Will it run on an older laptop?",
    a3: "Yes. Sky’s Call is built with C++ and Raylib using lightweight graphics so it stays smooth on older Windows 8.1+ machines.",
    footerTag: "Simple Sky Parkour",
    btnCredits: "Credits",
    btnSetup: "GitHub Pages Setup",
    backTop: "Back to top",
    creditsHeading: "Credits & Info",
    creditsText: "<strong>Sky’s Call</strong> is a lightweight singleplayer parkour game built with C++ and Raylib, crafted for crisp movement and relaxed sky-island vibes.",
    creditsNote: "Platform: <strong>Windows 8.1 / 10 / 11</strong> · Direct portable executable.",
    setupHeading: "GitHub Pages Setup",
    setup1: "Upload all files from this folder (<span class=\"code-inline\">index.html</span>, <span class=\"code-inline\">css/</span>, <span class=\"code-inline\">js/</span>, <span class=\"code-inline\">assets/</span>, <span class=\"code-inline\">download/</span>) to your GitHub repo.",
    setup2: "Put your <span class=\"code-inline\">SkysCall.exe</span> (or <span class=\"code-inline\">oyun.exe</span>) inside the <span class=\"code-inline\">download/</span> folder. The empty <span class=\"code-inline\">keep.txt</span> keeps the folder on GitHub until you add it.",
    setup3: "Open <strong>Settings → Pages</strong>, pick branch <strong>main</strong>, and save.",
    setupNote: "Tip: If you rename your file, update <span class=\"code-inline\">DOWNLOAD_CONFIG</span> in <span class=\"code-inline\">js/app.js</span>.",
    checking: "Checking...",
    downloading: "Downloading {file}...",
    dlSuccess: "Started downloading {file}!",
    dlMissing: "Error: No .exe file found inside the download/ folder.",
    dlMissingSpecific: "Error: {file} was not found in the download/ folder."
  },
  tr: {
    navFeatures: "Özellikler",
    navControls: "Kontroller",
    navDownloads: "İndir",
    navFaq: "SSS",
    eyebrow: "Tek Oyunculu Windows Parkur Oyunu",
    heroSub: "Güneşli uçan adalardan atla, akıcı zıplamalar yap ve bulutların arasında yüksel. Hafif, sade ve tek bir .exe dosyasından anında açılmaya hazır.",
    btnHeroDownload: "İndir (.exe)",
    btnExplore: "Oyunu Keşfet",
    pillNoInstall: "Kurulum Yok",
    pillDirect: "Direkt .exe",
    scrollLabel: "Kaydır",
    featKicker: "Öne Çıkanlar",
    featTitle: "Saf Gökyüzü Parkuru",
    featSub: "Sade, hızlı ve akıcı olacak şekilde tasarlandı — indir, aç ve direkt zıplamaya başla.",
    f1Title: "Akıcı Hareket",
    f1Desc: "Yüzen platformlarda hızını korumanı sağlayan tepkisel hava kontrolü ve keyifli zıplama hissi.",
    f2Title: "Hafif ve Hızlı",
    f2Desc: "C++ ve Raylib ile geliştirildiği için eski Windows dizüstü bilgisayarlarda bile akıcı çalışır.",
    f3Title: "Sıfır Kurulum",
    f3Desc: "Başlatıcı yok, hesap yok, kurulum sihirbazı yok. Dosyayı indirip hemen oyna.",
    f4Title: "Ferah Gökyüzü",
    f4Desc: "Açık mavi gökyüzü, süzülen bulutlar ve dikkati parkurda tutan temiz görsel tarz.",
    ctrlKicker: "Etkileşimli Rehber",
    ctrlTitle: "Basit Kontroller",
    ctrlSub: "Sky’s Call’da ne işe yaradığını görmek için aşağıdaki tuşlara tıkla.",
    keyMouse: "Fare Bakışı",
    ctrlMoveName: "Hareket",
    ctrlMoveDesc: "Uçan adaların ve dar platformların üzerinde rahatça yönlen.",
    dlKicker: "Oyunu Al",
    dlTitle: "Direkt İndirmeler",
    dlSub: "İndirme doğrudan download/ klasöründen yapılır. Klasörde .exe dosyası yoksa hata mesajı gösterilir.",
    dlTagPrimary: "Önerilen",
    dlPrimaryDesc: "download/ klasöründe SkysCall.exe dosyasını kontrol eder ve varsa hemen indirir.",
    dlPrimaryCta: "SkysCall.exe İndir",
    dlTagMirror: "Alternatif",
    dlMirrorTitle: "Yedek Dosya",
    dlMirrorDesc: "download/ klasöründe oyun.exe dosyasını kontrol eder ve doğrudan indirir.",
    dlMirrorCta: "oyun.exe İndir",
    reqOsLabel: "Sistem",
    reqModeLabel: "Mod",
    reqModeVal: "Tek Oyunculu",
    reqFormatLabel: "Biçim",
    reqFormatVal: "Taşınabilir .exe",
    reqHardwareLabel: "Donanım",
    reqHardwareVal: "Düşük sistem dostu",
    faqKicker: "Yardım",
    faqTitle: "Sık Sorulanlar",
    q1: "Windows SmartScreen uyarısı çıkarsa normal mi?",
    a1: "Evet, bağımsız imzasız .exe dosyalarında ilk açılışta Windows SmartScreen uyarısı çıkabilir. <strong>Ek bilgi</strong> → <strong>Yine de çalıştır</strong> seçerek açabilirsin.",
    q2: "Ekstra bir program kurmam gerekiyor mu?",
    a2: "Hayır. <span class=\"code-inline\">.exe</span> dosyasını indir, çift tıkla ve hemen oynamaya başla.",
    q3: "Eski bilgisayarda çalışır mı?",
    a3: "Evet. C++ ve Raylib ile hafif grafikler kullanılarak geliştirildiği için Windows 8.1+ eski bilgisayarlarda da akıcı çalışır.",
    footerTag: "Sade Gökyüzü Parkuru",
    btnCredits: "Hakkında",
    btnSetup: "GitHub Pages Kurulumu",
    backTop: "Yukarı çık",
    creditsHeading: "Hakkında",
    creditsText: "<strong>Sky’s Call</strong>, C++ ve Raylib ile geliştirilen, akıcı hareket ve ferah gökyüzü adası atmosferi sunan hafif bir tek oyunculu parkur oyunudur.",
    creditsNote: "Platform: <strong>Windows 8.1 / 10 / 11</strong> · Direkt taşınabilir .exe.",
    setupHeading: "GitHub Pages Kurulumu",
    setup1: "Bu klasördeki tüm dosyaları (<span class=\"code-inline\">index.html</span>, <span class=\"code-inline\">css/</span>, <span class=\"code-inline\">js/</span>, <span class=\"code-inline\">assets/</span>, <span class=\"code-inline\">download/</span>) GitHub repona yükle.",
    setup2: "<span class=\"code-inline\">SkysCall.exe</span> (veya <span class=\"code-inline\">oyun.exe</span>) dosyanı <span class=\"code-inline\">download/</span> klasörünün içine koy. Boş <span class=\"code-inline\">keep.txt</span> dosyası klasörün GitHub’da silinmemesini sağlar.",
    setup3: "<strong>Settings → Pages</strong> kısmından <strong>main</strong> dalını seçip kaydet.",
    setupNote: "İpucu: Dosya adını değiştirirsen <span class=\"code-inline\">js/app.js</span> içindeki <span class=\"code-inline\">DOWNLOAD_CONFIG</span> bölümünü güncelle.",
    checking: "Kontrol ediliyor...",
    downloading: "{file} indiriliyor...",
    dlSuccess: "{file} indirmesi başlatıldı!",
    dlMissing: "Hata: download/ klasöründe .exe dosyası bulunamadı.",
    dlMissingSpecific: "Hata: download/ klasöründe {file} bulunamadı."
  }
};

let currentLang = "en";
let activeCtrl = "move";
let toastTimer = null;

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.getElementById("langEn").classList.toggle("active", lang === "en");
  document.getElementById("langTr").classList.toggle("active", lang === "tr");

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  updateControlReadout(activeCtrl);

  try {
    localStorage.setItem("skyscall_lang", lang);
  } catch (err) {
    // Ignore storage issues in restricted previews.
  }
}

function updateControlReadout(key) {
  activeCtrl = key;
  const data = CONTROLS_DATA[currentLang][key];
  if (!data) return;
  document.getElementById("ctrlBadge").textContent = data.badge;
  document.getElementById("ctrlName").textContent = data.name;
  document.getElementById("ctrlDesc").textContent = data.desc;

  document.querySelectorAll(".keycap").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-ctrl") === key);
  });
}

function showToast(message, variant = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast show" + (variant === "error" ? " error" : variant === "ok" ? " ok" : "");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3800);
}

function setInlineStatus(message, variant) {
  const box = document.getElementById("dlStatus");
  if (!box) return;
  box.textContent = message;
  box.className = "dl-status show " + variant;
}

async function fileExists(url) {
  try {
    const res = await fetch(url, { method: "HEAD", cache: "no-store" });
    return res.ok;
  } catch (err) {
    return false;
  }
}

function triggerDownload(url, fileName) {
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function handleExeDownload(button, candidates, missingSpecificFile = null) {
  if (!button || button.classList.contains("is-loading")) return;
  const originalHTML = button.innerHTML;
  const dict = I18N[currentLang];

  button.classList.remove("is-error", "is-success");
  button.classList.add("is-loading");
  button.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${dict.checking}</span>`;

  let found = null;
  for (const item of candidates) {
    if (await fileExists(item.url)) {
      found = item;
      break;
    }
  }

  button.classList.remove("is-loading");

  if (found) {
    button.classList.add("is-success");
    button.innerHTML = originalHTML;
    triggerDownload(found.url, found.fileName);
    const okMsg = dict.dlSuccess.replace("{file}", found.fileName);
    showToast(okMsg, "ok");
    setInlineStatus(okMsg, "ok");
    setTimeout(() => button.classList.remove("is-success"), 1800);
  } else {
    button.innerHTML = originalHTML;
    // Re-trigger shake animation cleanly
    void button.offsetWidth;
    button.classList.add("is-error");
    const errMsg = missingSpecificFile
      ? dict.dlMissingSpecific.replace("{file}", missingSpecificFile)
      : dict.dlMissing;
    showToast(errMsg, "error");
    setInlineStatus(errMsg, "error");
    setTimeout(() => button.classList.remove("is-error"), 900);
  }
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("open");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

function buildAtmosphere() {
  const container = document.getElementById("atmosphere");

  for (let i = 0; i < 6; i++) {
    const cloud = document.createElement("div");
    cloud.className = "cloud";
    const w = 180 + Math.random() * 230;
    cloud.style.width = w + "px";
    cloud.style.height = (w * 0.42) + "px";
    cloud.style.top = (10 + Math.random() * 72) + "%";
    cloud.style.animationDuration = (34 + Math.random() * 26) + "s";
    cloud.style.animationDelay = (-Math.random() * 40) + "s";
    container.appendChild(cloud);
  }

  for (let i = 0; i < 4; i++) {
    const bird = document.createElement("div");
    bird.className = "bird";
    bird.style.top = (10 + Math.random() * 28) + "%";
    bird.style.animationDuration = (20 + Math.random() * 14) + "s";
    bird.style.animationDelay = (-Math.random() * 24) + "s";
    bird.innerHTML = '<svg viewBox="0 0 24 12" fill="none"><path d="M2 8C5 3 9 3 12 7C15 3 19 3 22 8" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>';
    container.appendChild(bird);
  }

  for (let i = 0; i < 8; i++) {
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.style.left = (Math.random() * 96) + "%";
    leaf.style.animationDuration = (11 + Math.random() * 10) + "s";
    leaf.style.animationDelay = (-Math.random() * 15) + "s";
    leaf.innerHTML = '<svg viewBox="0 0 16 16" fill="none"><path d="M14 2C8 2 3 6 2 14C10 13 14 8 14 2Z" fill="rgba(128, 224, 134, 0.85)" stroke="rgba(255,255,255,0.62)" stroke-width="0.8"/></svg>';
    container.appendChild(leaf);
  }

  for (let i = 0; i < 20; i++) {
    const dot = document.createElement("span");
    dot.className = "mote";
    const size = 3 + Math.random() * 5;
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = (25 + Math.random() * 72) + "%";
    dot.style.animationDuration = (7 + Math.random() * 10) + "s";
    dot.style.animationDelay = (-Math.random() * 12) + "s";
    container.appendChild(dot);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  buildAtmosphere();

  let savedLang = "en";
  try {
    const stored = localStorage.getItem("skyscall_lang");
    if (stored === "en" || stored === "tr") savedLang = stored;
  } catch (err) {
    savedLang = "en";
  }
  setLanguage(savedLang);

  // Language switcher
  document.getElementById("langEn").addEventListener("click", () => setLanguage("en"));
  document.getElementById("langTr").addEventListener("click", () => setLanguage("tr"));

  // Mobile nav menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });
  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });

  // Download button checks inside download/ folder
  document.getElementById("heroDownloadBtn").addEventListener("click", (e) => {
    handleExeDownload(e.currentTarget, DOWNLOAD_CONFIG.autoCandidates, null);
  });
  document.getElementById("cardPrimaryBtn").addEventListener("click", (e) => {
    handleExeDownload(e.currentTarget, [DOWNLOAD_CONFIG.primary], DOWNLOAD_CONFIG.primary.fileName);
  });
  document.getElementById("cardMirrorBtn").addEventListener("click", (e) => {
    handleExeDownload(e.currentTarget, [DOWNLOAD_CONFIG.mirror], DOWNLOAD_CONFIG.mirror.fileName);
  });

  // Interactive controls keycaps
  document.querySelectorAll(".keycap").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateControlReadout(btn.getAttribute("data-ctrl"));
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const wrap = item.querySelector(".faq-a-wrap");
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-a-wrap").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        wrap.style.maxHeight = wrap.scrollHeight + "px";
      }
    });
  });

  // Modals
  document.getElementById("openCreditsBtn").addEventListener("click", () => openModal("creditsModal"));
  document.getElementById("openSetupBtn").addEventListener("click", () => openModal("setupModal"));
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    }
  });

  // Scroll progress bar & navbar glass state
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 36);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    progressBar.style.width = pct.toFixed(2) + "%";
  }, { passive: true });

  // Mouse parallax + card spotlight hover effect
  if (window.matchMedia("(pointer: fine)").matches) {
    const skyBg = document.getElementById("skyBg");
    document.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -16;
      const y = (e.clientY / window.innerHeight - 0.5) * -11;
      skyBg.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }, { passive: true });

    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(0)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(0)}px`);
      }, { passive: true });
    });
  }

  // Scroll reveal observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
