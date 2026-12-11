(() => {
  "use strict";

  const I18N = {
    en: {
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.hire": "Get in Touch",

      "hero.badge": "Open to Software & Mobile Engineering Opportunities",
      "hero.greeting": "Hi, I'm",
      "hero.role": "Computer Engineering Student · Mobile & AI Developer",
      "hero.summary":
        "Third-year Computer Engineering student at Karabük University passionate about crafting responsive cross-platform mobile apps with React Native & Expo, exploring artificial intelligence and computer vision, and building practical software in collaborative teams.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Contact Me",
      "hero.m1": "Mobile Dev Intern",
      "hero.m2": "GitHub Projects",
      "hero.m3": "R&D & AI Experience",
      "hero.location": "Istanbul / Karabük, Türkiye",
      "hero.universityLabel": "University",
      "hero.universityName": "Karabük Univ.",
      "hero.focusLabel": "Focus",
      "hero.focusValue": "Mobile & AI",

      "about.kicker": "01 / Background",
      "about.title": "About & Education",
      "about.profileTitle": "Profile",
      "about.p1":
        "I am a third-year Computer Engineering student with a strong focus on software development, artificial intelligence, and mobile application development. I thrive in collaborative engineering teams where clean architecture, thoughtful UI/UX, and practical problem-solving come together.",
      "about.p2":
        "From shipping cross-platform mobile experiences during my internship at Enoca to training object detection pipelines for Teknofest and contributing to R&D initiatives at Huawei Student Developers, my goal is to bridge academic foundations with real-world impact.",
      "about.langLabel": "Languages",
      "about.langValue": "Turkish (Native) · English (Professional)",
      "about.softLabel": "Core Strengths",
      "about.softValue": "Team Collaboration · Communication · Analytical Thinking",
      "about.eduDegree": "B.Sc. in Computer Engineering",
      "about.edu1":
        "Learned C programming during undergraduate coursework with emphasis on algorithmic problem-solving and software fundamentals.",
      "about.edu2":
        "Studied Java programming focusing on Object-Oriented Programming (OOP) principles and modular design.",
      "about.edu3":
        "Implemented fundamental data structures including arrays, linked lists, stacks, queues, and trees.",
      "about.edu4":
        "Completed Logic Circuits coursework covering digital logic, Boolean algebra, and combinational circuits.",

      "common.present": "Present",

      "exp.kicker": "02 / Journey",
      "exp.title": "Experience & Leadership",
      "exp.e1Role": "Mobile Application Development Intern",
      "exp.e1b1":
        "Worked on cross-platform mobile application development using React Native and Expo.",
      "exp.e1b2":
        "Integrated RESTful APIs and managed application state to deliver responsive UI/UX features.",
      "exp.e2Role": "R&D and Project Committee Member",
      "exp.e2b1":
        "Took an active role in developing innovative projects within the R&D and Project Committee and participated in technical competitions.",
      "exp.e3Role": "Event and Organization Coordinator",
      "exp.e3b1":
        "Supported the organization and coordination of academic events and workshops, contributing to team collaboration and effective event management.",
      "exp.e4Role": "Team Member",
      "exp.e4b1":
        "Worked on object detection projects, utilizing Roboflow for dataset management and model training.",
      "exp.e4b2":
        "Worked on communication aspects of the project, including basic wireless data transmission and system coordination.",

      "proj.kicker": "03 / Portfolio",
      "proj.title": "Featured Projects",
      "proj.filterAll": "All",
      "proj.filterMobile": "Mobile",
      "proj.filterAi": "AI & Vision",
      "proj.filterWeb": "Web & Core CS",
      "proj.viewAll": "View All 26 Repositories on GitHub →",
      "proj.details": "Details",
      "proj.code": "GitHub",
      "proj.demo": "Live Demo",

      "skills.kicker": "04 / Toolkit",
      "skills.title": "Technical Skills",
      "skills.catMobile": "Mobile Development",
      "skills.catLang": "Programming Languages",
      "skills.catAi": "AI & Computer Vision",
      "skills.catTools": "Web, Data & Tools",

      "contact.kicker": "05 / Let's Connect",
      "contact.title": "Get in Touch",
      "contact.desc":
        "I'm actively looking for software engineering and mobile development internships or junior opportunities. Feel free to reach out via email or LinkedIn!",
      "contact.emailLabel": "Email",
      "contact.copy": "Copy",
      "contact.open": "Open",

      "modal.features": "Key Highlights",
      "modal.stack": "Tech Stack",

      "footer.built": "Designed & crafted with care",
      "footer.top": "Back to top ↑",

      "toast.copied": "Copied to clipboard!",
      "toast.langChanged": "Language switched to English",
      "toast.themeDark": "Midnight Berry theme enabled",
      "toast.themeLight": "Blush Pink theme enabled"
    },
    tr: {
      "nav.about": "Hakkımda",
      "nav.experience": "Deneyim",
      "nav.projects": "Projeler",
      "nav.skills": "Yetenekler",
      "nav.contact": "İletişim",
      "nav.hire": "İletişime Geç",

      "hero.badge": "Yazılım & Mobil Geliştirme Fırsatlarına Açık",
      "hero.greeting": "Merhaba, ben",
      "hero.role": "Bilgisayar Mühendisliği Öğrencisi · Mobil & Yapay Zeka Geliştiricisi",
      "hero.summary":
        "Karabük Üniversitesi 3. sınıf Bilgisayar Mühendisliği öğrencisiyim. React Native ve Expo ile çok platformlu mobil uygulamalar geliştiriyor, yapay zeka ve bilgisayarlı görü projeleri üretiyor ve ekip çalışmalarında değer yaratmayı seviyorum.",
      "hero.ctaProjects": "Projeleri İncele",
      "hero.ctaContact": "İletişime Geç",
      "hero.m1": "Mobil Geliştirme Stajyeri",
      "hero.m2": "GitHub Projesi",
      "hero.m3": "Ar-Ge & Yapay Zeka",
      "hero.location": "İstanbul / Karabük, Türkiye",
      "hero.universityLabel": "Üniversite",
      "hero.universityName": "Karabük Üniv.",
      "hero.focusLabel": "Odak",
      "hero.focusValue": "Mobil & AI",

      "about.kicker": "01 / Özgeçmiş",
      "about.title": "Hakkımda & Eğitim",
      "about.profileTitle": "Profil",
      "about.p1":
        "Yazılım geliştirme, yapay zeka ve mobil uygulama geliştirme alanlarına odaklanan 3. sınıf Bilgisayar Mühendisliği öğrencisiyim. Temiz kod, kullanıcı dostu arayüzler ve analitik problem çözmenin birleştiği ekip projelerinde üretmeyi seviyorum.",
      "about.p2":
        "Enoca'daki mobil geliştirme stajımdan Teknofest nesne tespiti çalışmalarına ve Huawei Student Developers Ar-Ge komitesi projelerine kadar akademik bilgimi gerçek dünya deneyimiyle birleştiriyorum.",
      "about.langLabel": "Diller",
      "about.langValue": "Türkçe (Ana Dil) · İngilizce (Profesyonel)",
      "about.softLabel": "Kişisel Yetkinlikler",
      "about.softValue": "Takım Çalışması · Etkili İletişim · Analitik Problem Çözme",
      "about.eduDegree": "Bilgisayar Mühendisliği Lisans",
      "about.edu1":
        "Lisans dersleri kapsamında problem çözme ve temel yazılım geliştirme odaklı C programlama eğitimi.",
      "about.edu2":
        "Nesne Yönelimli Programlama (OOP) prensipleri odaklı Java programlama çalışmaları.",
      "about.edu3":
        "Diziler, bağlı listeler, yığınlar (stack), kuyruklar (queue) ve ağaçlar gibi temel veri yapıları uygulamaları.",
      "about.edu4":
        "Sayısal mantık, Boole cebri ve birleşik devreleri kapsayan Mantık Devreleri dersi.",

      "common.present": "Devam Ediyor",

      "exp.kicker": "02 / Yolculuk",
      "exp.title": "Deneyim & Topluluklar",
      "exp.e1Role": "Mobil Uygulama Geliştirme Stajyeri",
      "exp.e1b1":
        "React Native ve Expo kullanarak çapraz platform mobil uygulama geliştirme süreçlerinde görev aldım.",
      "exp.e1b2":
        "RESTful API entegrasyonları ve durum yönetimi (state management) ile duyarlı UI/UX özellikleri geliştirdim.",
      "exp.e2Role": "Ar-Ge ve Proje Komitesi Üyesi",
      "exp.e2b1":
        "Ar-Ge ve Proje Komitesi bünyesinde yenilikçi projeler geliştirme ve teknik yarışmalara katılma süreçlerinde aktif rol aldım.",
      "exp.e3Role": "Etkinlik ve Organizasyon Koordinatörü",
      "exp.e3b1":
        "Akademik etkinlik ve atölyelerin planlama ve koordinasyon süreçlerini yürüterek ekip içi iş birliğine katkı sağladım.",
      "exp.e4Role": "Takım Üyesi",
      "exp.e4b1":
        "Roboflow ile veri seti yönetimi ve model eğitimi yaparak nesne tespiti projelerinde çalıştım.",
      "exp.e4b2":
        "Kablosuz veri iletimi ve sistem koordinasyonu dahil olmak üzere projenin haberleşme modüllerine katkı sağladım.",

      "proj.kicker": "03 / Portfolyo",
      "proj.title": "Öne Çıkan Projeler",
      "proj.filterAll": "Tümü",
      "proj.filterMobile": "Mobil",
      "proj.filterAi": "Yapay Zeka & Görü",
      "proj.filterWeb": "Web & Temel CS",
      "proj.viewAll": "GitHub'daki Tüm 26 Repoyu Gör →",
      "proj.details": "Detaylar",
      "proj.code": "GitHub",
      "proj.demo": "Canlı Demo",

      "skills.kicker": "04 / Araç Seti",
      "skills.title": "Teknik Yetenekler",
      "skills.catMobile": "Mobil Geliştirme",
      "skills.catLang": "Programlama Dilleri",
      "skills.catAi": "Yapay Zeka & Bilgisayarlı Görü",
      "skills.catTools": "Web, Veri & Araçlar",

      "contact.kicker": "05 / Bağlantı",
      "contact.title": "İletişime Geç",
      "contact.desc":
        "Yazılım mühendisliği ve mobil geliştirme alanlarında staj ve junior pozisyonları için aktif olarak görüşüyorum. E-posta veya LinkedIn üzerinden bana ulaşabilirsiniz!",
      "contact.emailLabel": "E-posta",
      "contact.copy": "Kopyala",
      "contact.open": "Aç",

      "modal.features": "Öne Çıkan Özellikler",
      "modal.stack": "Kullanılan Teknolojiler",

      "footer.built": "Özenle tasarlandı ve geliştirildi",
      "footer.top": "Yukarı çık ↑",

      "toast.copied": "Panoya kopyalandı!",
      "toast.langChanged": "Dil Türkçe olarak değiştirildi",
      "toast.themeDark": "Gece Pembesi teması aktif",
      "toast.themeLight": "Açık Pembe tema aktif"
    }
  };

  const PROJECTS = [
    {
      id: "event-explorer",
      emoji: "🎟️",
      category: "mobile",
      catLabel: { en: "Mobile · React Native", tr: "Mobil · React Native" },
      title: "EventExplorer",
      desc: {
        en: "Location-aware event discovery app powered by Ticketmaster API with interactive maps, digital QR passes, and device calendar reminders.",
        tr: "Ticketmaster API destekli; interaktif harita, dijital QR bilet ve takvim hatırlatıcısı sunan konum tabanlı etkinlik keşif uygulaması."
      },
      features: {
        en: [
          "Live concert, theater, and sports discovery via Ticketmaster Discovery API",
          "GPS-based nearby event detection & interactive map pins",
          "Dynamic digital QR pass generation and local favorites storage",
          "Native device calendar sync with 24-hour advance reminders"
        ],
        tr: [
          "Ticketmaster Discovery API ile güncel konser, tiyatro ve spor etkinlikleri",
          "GPS tabanlı yakındaki etkinlikleri bulma ve harita üzerinde görüntüleme",
          "Biletler için dinamik dijital QR kod oluşturma ve favori yönetimi",
          "Cihaz takvimine kaydetme ve 24 saat öncesi için hatırlatıcı"
        ]
      },
      stack: ["React Native", "Expo SDK", "Ticketmaster API", "GPS & Maps", "QR Code"],
      github: "https://github.com/unlneslihan/EventExplorer",
      demo: null
    },
    {
      id: "expense-tracker",
      emoji: "💰",
      category: "mobile",
      catLabel: { en: "Mobile · TypeScript", tr: "Mobil · TypeScript" },
      title: "ExpenseTracker",
      desc: {
        en: "Offline-first personal finance & budget manager built with Expo SDK 54, TypeScript, SQLite, interactive pie charts, and live currency conversion.",
        tr: "Expo SDK 54, TypeScript ve SQLite ile geliştirilmiş; kategori grafikleri, canlı döviz kuru ve JSON yedekleme sunan çevrimdışı bütçe uygulaması."
      },
      features: {
        en: [
          "Fast income & expense logging with category breakdown pie charts",
          "100% offline persistence powered by Expo SQLite & AsyncStorage",
          "Live USD/EUR exchange rate integration with caching via ExchangeRate-API",
          "One-tap JSON backup export and sharing"
        ],
        tr: [
          "Kategorilere göre pasta grafik analizi ile gelir-gider takibi",
          "Expo SQLite ve AsyncStorage ile tamamen çevrimdışı veri saklama",
          "ExchangeRate-API üzerinden canlı Dolar/Euro kuru takibi ve önbellekleme",
          "Tek dokunuşla JSON yedek dışa aktarma ve paylaşma"
        ]
      },
      stack: ["React Native", "Expo SDK 54", "TypeScript", "expo-sqlite", "Gifted Charts"],
      github: "https://github.com/unlneslihan/ExpenseTracker",
      demo: null
    },
    {
      id: "moviehub",
      emoji: "🎬",
      category: "mobile",
      catLabel: { en: "Mobile · API Integration", tr: "Mobil · API Entegrasyonu" },
      title: "MovieHub Mobile",
      desc: {
        en: "Cinema and TV series discovery app integrating TMDB API, infinite horizontal scrolling, YouTube trailers, and local watchlists.",
        tr: "TMDB API kullanan; yatay sonsuz kaydırma, YouTube fragman oynatıcı ve izleme listesi özellikli film/dizi keşif uygulaması."
      },
      features: {
        en: [
          "Trending movies, TV shows, and genre-based horizontal infinite lists",
          "Real-time multi-search across movies, series, and cast members",
          "Embedded YouTube trailer playback right inside detail screens",
          "Persistent favorites and watchlist stored locally with AsyncStorage"
        ],
        tr: [
          "Trend filmler, diziler ve türlere özel yatay sonsuz kaydırma listeleri",
          "Film, dizi ve oyuncular arasında anlık çoklu arama",
          "Detay ekranında YouTube entegrasyonu ile resmi fragman oynatma",
          "AsyncStorage ile kalıcı favori ve izleme listesi yönetimi"
        ]
      },
      stack: ["React Native", "Expo", "React Navigation", "TMDB API", "Axios"],
      github: "https://github.com/unlneslihan/MovieHub-Mobile",
      demo: null
    },
    {
      id: "parkmate",
      emoji: "🅿️",
      category: "mobile",
      catLabel: { en: "Mobile · Location & Maps", tr: "Mobil · Konum & Harita" },
      title: "ParkMate",
      desc: {
        en: "Smart parking assistant built with Expo SDK 54 combining geolocation, interactive maps, photo notes, and timed parking notifications.",
        tr: "Expo SDK 54 ile geliştirilmiş; GPS konum, interaktif harita, fotoğraf notu ve zamanlı bildirimler sunan akıllı park asistanı."
      },
      features: {
        en: [
          "Save parked vehicle coordinates with Expo Location & React Native Maps",
          "Attach parking spot photos using Expo Image Picker",
          "Schedule meter expiration reminders via Expo Notifications",
          "Persistent local state with AsyncStorage"
        ],
        tr: [
          "Expo Location ve React Native Maps ile park konumu kaydetme",
          "Expo Image Picker ile park yeri fotoğrafı ekleme",
          "Expo Notifications ile park süresi hatırlatma bildirimleri",
          "AsyncStorage ile yerel veri kalıcılığı"
        ]
      },
      stack: ["React Native", "Expo SDK 54", "react-native-maps", "expo-location", "expo-notifications"],
      github: "https://github.com/unlneslihan/ParkMate",
      demo: null
    },
    {
      id: "pet-adoption",
      emoji: "🐾",
      category: "mobile",
      catLabel: { en: "Mobile · State Management", tr: "Mobil · Durum Yönetimi" },
      title: "PetAdoption",
      desc: {
        en: "Cross-platform pet adoption mobile app featuring Zustand state management, stack & tab navigation, and location-aware shelter maps.",
        tr: "Zustand durum yönetimi, Stack/Tab navigasyon ve konum tabanlı harita özellikleri sunan evcil hayvan sahiplendirme uygulaması."
      },
      features: {
        en: [
          "Clean global state management using Zustand",
          "Nested Bottom Tabs & Native Stack navigation architecture",
          "Location integration with expo-location and react-native-maps",
          "RESTful networking with Axios and local persistence"
        ],
        tr: [
          "Zustand ile temiz ve hafif global durum yönetimi",
          "Bottom Tabs ve Native Stack ile çok katmanlı navigasyon",
          "expo-location ve react-native-maps ile konum/harita desteği",
          "Axios ile API iletişimi ve yerel veri saklama"
        ]
      },
      stack: ["React Native", "Expo 54", "Zustand", "React Navigation", "Axios"],
      github: "https://github.com/unlneslihan/PetAdoption",
      demo: null
    },
    {
      id: "webcam-detector",
      emoji: "🎥",
      category: "ai",
      catLabel: { en: "AI & Computer Vision", tr: "Yapay Zeka & Görü" },
      title: "Real-Time YOLOv8 Detector",
      desc: {
        en: "Lightweight real-time object detection pipeline processing live webcam streams using Ultralytics YOLOv8 Nano and OpenCV.",
        tr: "Ultralytics YOLOv8 Nano modeli ve OpenCV kullanarak web kamerasından gerçek zamanlı nesne tespiti yapan bilgisayarlı görü projesi."
      },
      features: {
        en: [
          "Real-time bounding-box detection & class labeling on webcam feeds",
          "Optimized with YOLOv8n (Nano) for smooth CPU/GPU inference",
          "Minimal dependencies and clean modular Python script"
        ],
        tr: [
          "Canlı kamera akışı üzerinde anlık nesne tespiti ve etiketleme",
          "CPU/GPU üzerinde akıcı performans için hafif yolov8n.pt modeli",
          "Sade Python mimarisi ve kolay kurulum"
        ]
      },
      stack: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
      github: "https://github.com/unlneslihan/webcam-detector",
      demo: null
    },
    {
      id: "telemetry-video",
      emoji: "📡",
      category: "ai",
      catLabel: { en: "Systems & Vision", tr: "Sistem & Görüntü Aktarımı" },
      title: "Telemetry Video Server",
      desc: {
        en: "Low-latency TCP socket video streamer capturing OpenCV frames, serializing matrices, and framing packets with struct headers for telemetry clients.",
        tr: "OpenCV ile yakalanan kamera karelerini serileştirip struct başlıklarıyla TCP soketleri üzerinden yerel ağa aktaran telemetri video sunucusu."
      },
      features: {
        en: [
          "Live frame capture via OpenCV (cv2.VideoCapture)",
          "Binary serialization of NumPy matrices with Python pickle",
          "Reliable packet boundary framing using struct.pack('Q', len(data))",
          "Built as the streaming module for a Telemetry Client-Server ecosystem"
        ],
        tr: [
          "OpenCV (cv2.VideoCapture) ile anlık görüntü yakalama",
          "NumPy matrislerinin pickle ile ikili bayt verisine dönüştürülmesi",
          "struct.pack('Q', len(data)) paket başlığı ile kesintisiz TCP soket yayını",
          "Telemetry Client-Server mimarisinin görüntü aktarım modülü"
        ]
      },
      stack: ["Python", "OpenCV", "TCP Sockets", "Pickle & Struct"],
      github: "https://github.com/unlneslihan/Telemetry-Video-Server",
      demo: null
    },
    {
      id: "teknolocia",
      emoji: "🧊",
      category: "web",
      catLabel: { en: "Web & 3D Graphics", tr: "Web & 3D Grafik" },
      title: "Teknolocia 3D Showcase",
      desc: {
        en: "Interactive web experience rendering a 3D GLB model directly in the browser with custom JavaScript controls and live Vercel deployment.",
        tr: "Tarayıcıda 3D GLB modeli görüntüleyen, özel JavaScript etkileşimlerine sahip ve Vercel üzerinde yayında olan web projesi."
      },
      features: {
        en: [
          "Interactive 3D GLB model integration on the web",
          "Custom responsive styling and modular JavaScript interactions",
          "Deployed live on Vercel for instant browser preview"
        ],
        tr: [
          "Web ortamında etkileşimli 3D GLB model entegrasyonu",
          "Özel duyarlı tasarım ve modüler JavaScript etkileşimleri",
          "Vercel üzerinde canlı yayınlanan önizleme"
        ]
      },
      stack: ["JavaScript", "HTML5", "CSS3", "GLB 3D", "Vercel"],
      github: "https://github.com/unlneslihan/teknolocia",
      demo: "https://demo-three-iota-41.vercel.app"
    },
    {
      id: "data-structures",
      emoji: "🌲",
      category: "web",
      catLabel: { en: "Core CS · C", tr: "Temel Bilgisayar Bilimleri · C" },
      title: "Data Structures in C",
      desc: {
        en: "10-week undergraduate implementation series covering foundational algorithms and memory-safe pointer manipulation in C.",
        tr: "C dilinde bellek yönetimi ve temel algoritmalar üzerine 10 haftalık veri yapıları uygulama serisi."
      },
      features: {
        en: [
          "Arrays, singly/doubly linked lists, stacks, and queues",
          "Tree traversal and algorithmic problem-solving exercises",
          "Pointer arithmetic and dynamic memory allocation practice"
        ],
        tr: [
          "Diziler, tek/çift yönlü bağlı listeler, yığınlar ve kuyruklar",
          "Ağaç yapıları ve algoritmik problem çözme alıştırmaları",
          "İşaretçi (pointer) ve dinamik bellek yönetimi pratikleri"
        ]
      },
      stack: ["C", "Data Structures", "Algorithms", "Memory Management"],
      github: "https://github.com/unlneslihan/Data_Structures",
      demo: null
    }
  ];

  const STORAGE_KEYS = {
    theme: "neslihan_portfolio_theme",
    lang: "neslihan_portfolio_lang"
  };

  function safeGetStorage(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  let currentLang = safeGetStorage(STORAGE_KEYS.lang, "en");
  let currentTheme = safeGetStorage(STORAGE_KEYS.theme, "light");
  let currentFilter = "all";
  let lastFocusedEl = null;

  const htmlEl = document.documentElement;
  const projectsGrid = document.getElementById("projectsGrid");
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const toastEl = document.getElementById("toast");
  const avatarImg = document.getElementById("avatarImg");
  const avatarFallback = document.getElementById("avatarFallback");
  const yearEl = document.getElementById("year");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", currentTheme);
    safeSetStorage(STORAGE_KEYS.theme, currentTheme);
  }

  function applyLanguage(lang) {
    currentLang = lang === "tr" ? "tr" : "en";
    htmlEl.setAttribute("lang", currentLang);
    safeSetStorage(STORAGE_KEYS.lang, currentLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    if (langToggle) {
      const ind = langToggle.querySelector(".lang-indicator");
      if (ind) ind.textContent = currentLang === "en" ? "TR" : "EN";
    }

    renderProjects();
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered =
      currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    projectsGrid.innerHTML = "";

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "glass-card project-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${project.title} — ${t("proj.details")}`);

      const top = document.createElement("div");
      top.className = "project-top";

      const emoji = document.createElement("div");
      emoji.className = "project-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = project.emoji;

      const catChip = document.createElement("span");
      catChip.className = "chip chip-rose";
      catChip.textContent = project.catLabel[currentLang];

      top.append(emoji, catChip);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.desc[currentLang];

      const tags = document.createElement("div");
      tags.className = "tag-row";
      project.stack.slice(0, 3).forEach((tech) => {
        const span = document.createElement("span");
        span.className = "tech-tag";
        span.textContent = tech;
        tags.appendChild(span);
      });

      const bodyWrap = document.createElement("div");
      bodyWrap.append(top, title, desc, tags);

      const bottom = document.createElement("div");
      bottom.className = "project-bottom";

      const detailBtn = document.createElement("span");
      detailBtn.className = "link-pill";
      detailBtn.textContent = t("proj.details");

      const links = document.createElement("div");
      links.className = "project-links";

      const ghLink = document.createElement("a");
      ghLink.href = project.github;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      ghLink.className = "link-pill";
      ghLink.textContent = t("proj.code");
      ghLink.addEventListener("click", (e) => e.stopPropagation());
      links.appendChild(ghLink);

      if (project.demo) {
        const demoLink = document.createElement("a");
        demoLink.href = project.demo;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.className = "link-pill";
        demoLink.textContent = t("proj.demo");
        demoLink.addEventListener("click", (e) => e.stopPropagation());
        links.appendChild(demoLink);
      }

      bottom.append(detailBtn, links);
      card.append(bodyWrap, bottom);

      card.addEventListener("click", () => openModal(project));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(project);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  function openModal(project) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;

    document.getElementById("modalCategory").textContent = project.catLabel[currentLang];
    document.getElementById("modalTitle").textContent = `${project.emoji} ${project.title}`;
    document.getElementById("modalDesc").textContent = project.desc[currentLang];

    const featList = document.getElementById("modalFeatures");
    featList.innerHTML = "";
    project.features[currentLang].forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      featList.appendChild(li);
    });

    const stackRow = document.getElementById("modalStack");
    stackRow.innerHTML = "";
    project.stack.forEach((tech) => {
      const tag = document.createElement("span");
      tag.className = "tech-tag";
      tag.textContent = tech;
      stackRow.appendChild(tag);
    });

    const actions = document.getElementById("modalActions");
    actions.innerHTML = "";

    const ghBtn = document.createElement("a");
    ghBtn.href = project.github;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    ghBtn.className = "btn btn-primary btn-sm";
    ghBtn.textContent = `${t("proj.code")} →`;
    actions.appendChild(ghBtn);

    if (project.demo) {
      const demoBtn = document.createElement("a");
      demoBtn.href = project.demo;
      demoBtn.target = "_blank";
      demoBtn.rel = "noopener noreferrer";
      demoBtn.className = "btn btn-secondary btn-sm";
      demoBtn.textContent = `${t("proj.demo")} ↗`;
      actions.appendChild(demoBtn);
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(
        () => showToast(t("toast.copied")),
        () => fallbackCopy(value)
      );
    } else {
      fallbackCopy(value);
    }
  }

  function fallbackCopy(value) {
    const temp = document.createElement("textarea");
    temp.value = value;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(t("toast.copied"));
    } catch {
      showToast(value);
    }
    document.body.removeChild(temp);
  }

  function setupObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = document.querySelectorAll("main section[id]");
      const navLinks = document.querySelectorAll(".nav-links a");
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function init() {
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    applyTheme(currentTheme);
    applyLanguage(currentLang);
    setupObservers();

    if (avatarImg && avatarFallback) {
      avatarImg.addEventListener("error", () => {
        avatarImg.hidden = true;
        avatarFallback.hidden = false;
      });
    }

    if (langToggle) {
      langToggle.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "tr" : "en");
        showToast(t("toast.langChanged"));
      });
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next = currentTheme === "light" ? "dark" : "light";
        applyTheme(next);
        showToast(next === "dark" ? t("toast.themeDark") : t("toast.themeLight"));
      });
    }

    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      });

      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.hidden = true;
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.getAttribute("data-filter") || "all";
        renderProjects();
      });
    });

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy");
        if (val) copyText(val);
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
