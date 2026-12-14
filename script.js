const SERVER_IP = 'Oyna.doruqmc.site';
const GITHUB_REPO = 'ormanabi/doruq-launcher';
const SUPPORTED_WEB_LANGS = ['tr', 'en', 'de', 'ru', 'az'];

const WEB_I18N = {
  tr: {
    navFeatures: 'Özellikler',
    navMods: 'Modlar',
    navSetup: 'Kurulum',
    navFaq: 'SSS',
    navDownload: 'İndir',
    heroTitle: 'DoruqMC için<br /><span>özel başlatıcı.</span>',
    heroDesc: 'Tek tıkla doğrudan Oyna.doruqmc.site sunucusuna bağlanır. Çoklu dil desteği, otomatik sistem dili algılama, Modrinth mağazası ve oyun içi Ş ayar menüsü ile Windows ve Android üzerinde çalışır.',
    dlWinMain: 'Windows İçin İndir',
    dlWinSub: 'Kurulum (.exe) • {size}',
    dlApkMain: 'Android İçin İndir',
    dlApkSub: 'Mobil (.apk) • {size}',
    releaseNotesLink: 'Sürüm Notları ↗',
    mockTabHome: 'Ana Sayfa',
    mockTabPerf: 'Oyun Ayarları (Ş)',
    mockTabMods: 'Modrinth & Paket',
    mockPlayersLbl: 'AKTİF OYUNCULAR',
    mockPlatformsLbl: 'PLATFORMLAR',
    previewCaption: 'Önizleme sekmelerine tıklayarak başlatıcı yapısını inceleyebilirsin.',
    featEyebrow: 'ÖZELLİKLER',
    featTitle: 'Bilgisayar ve mobilde tek ekosistem.',
    featSub: 'Windows kurulum sihirbazı (.exe) ve Android uygulaması (.apk) ile istediğin cihazdan bağlan.',
    f1Title: 'Windows (.exe) & Android (.apk)',
    f1Desc: 'PC üzerinde doğrudan Oyna.doruqmc.site sunucusuna bağlanır; Android APK sürümünde ise tek dokunuşla Java 1.21.11 mobil çalışma ortamını kurup sunucuya geçiş sağlar.',
    f2Title: 'Çoklu Dil & Otomatik Sistem Dili',
    f2Desc: 'Türkçe, İngilizce, Almanca, Rusça ve Azerbaycan dil seçenekleriyle çalışır. Kurulumda dil seçilmezse cihazın sistem dilini otomatik algılar.',
    f3Title: 'Oyun İçi Ş Menüsü',
    f3Desc: 'Oyundayken Ş tuşuyla hava durumunu, bulutları, yaprak saydamlığını, parçacıkları, görüş mesafesini ve gece görüşünü anında değiştir.',
    f4Title: 'Modrinth & Otomatik Paketler',
    f4Desc: '1.21.11 uyumlu modları ve resource packleri uygulama içinden indir. İndirilen kaynak paketleri oyuna girerken otomatik seçili başlar.',
    modsSecTitle: 'Kurulu gelen mod ve paketler.',
    modsSecSub: 'Tüm modlar ilk açılışta otomatik doğrulanır; istediğini başlatıcıdan açıp kapatabilirsin.',
    setupEyebrow: 'KURULUM REHBERİ',
    setupTitle: 'Windows ve Android kurulumu.',
    s1Title: 'Kurulum Sihirbazını Çalıştır',
    s1Desc: 'DoruqLauncher-Kurulum.exe dosyasını indirip aç, dilini seç (veya sistem dilinde devam et). Windows SmartScreen çıkarsa Ek bilgi → Yine de çalıştır seçeneğine tıkla.',
    s2Title: 'APK Dosyasını Telefona Kur',
    s2Desc: 'DoruqLauncher-Android.apk dosyasını telefonuna indirip yükle. Uygulama içinden tek dokunuşla Java 1.21.11 mobil motorunu kurup sunucuya bağlanabilirsin.',
    s3Title: 'Kullanıcı Adınla Giriş Yap',
    s3Desc: 'Kullanıcı adını yaz ve Oyna butonuna tıkla. Java 21, modlar ve kaynak paketleri otomatik hazırlanarak sunucuya bağlanır.',
    faqEyebrow: 'SIKÇA SORULAN SORULAR',
    faqTitle: 'Merak edilenler.',
    q1: 'Dil seçimini kurulumdan sonra değiştirebilir miyim?',
    a1: 'Evet. Kurulumda veya ilk açılışta dil seçmezsen sistem dilin otomatik algılanır. Daha sonra üst çubuktaki dil seçicisinden veya Ayarlar sekmesinden istediğin an değiştirebilirsin.',
    q2: 'Android APK sürümü nasıl çalışır?',
    a2: 'DoruqLauncher-Android.apk telefonunda canlı sunucu durumunu, Modrinth 1.21.11 içeriklerini ve hesap bilgilerini yönetir; cihazında Java 1.21.11 mobil motoru kurulu değilse tek dokunuşla indirip Oyna.doruqmc.site adresine bağlanmanı sağlar.',
    q3: 'Bilgisayarda Java yüklü olması gerekiyor mu?',
    a3: 'Hayır. Windows başlatıcısı uyumlu taşınabilir Java 21 LTS çalışma ortamını, Minecraft 1.21.11 dosyalarını ve modları otomatik indirip kurar.',
    copiedIp: 'Sunucu adresi kopyalandı: Oyna.doruqmc.site',
    onlineBadge: 'Aktif'
  },
  en: {
    navFeatures: 'Features',
    navMods: 'Mods',
    navSetup: 'Setup',
    navFaq: 'FAQ',
    navDownload: 'Download',
    heroTitle: 'Dedicated launcher<br /><span>for DoruqMC.</span>',
    heroDesc: 'Connects directly to Oyna.doruqmc.site in one click. Available on Windows and Android with multi-language support, automatic system language detection, built-in Modrinth store, and in-game settings.',
    dlWinMain: 'Download for Windows',
    dlWinSub: 'Installer (.exe) • {size}',
    dlApkMain: 'Download for Android',
    dlApkSub: 'Mobile (.apk) • {size}',
    releaseNotesLink: 'Release Notes ↗',
    mockTabHome: 'Home',
    mockTabPerf: 'Game Settings',
    mockTabMods: 'Modrinth & Packs',
    mockPlayersLbl: 'ONLINE PLAYERS',
    mockPlatformsLbl: 'PLATFORMS',
    previewCaption: 'Click the preview tabs above to explore the launcher layout.',
    featEyebrow: 'FEATURES',
    featTitle: 'One ecosystem across PC and Mobile.',
    featSub: 'Join from your computer with the Windows installer (.exe) or from your phone with the Android app (.apk).',
    f1Title: 'Windows (.exe) & Android (.apk)',
    f1Desc: 'Launches straight into Oyna.doruqmc.site on Windows, and sets up the Java 1.21.11 mobile runtime in one tap on Android.',
    f2Title: 'Multi-Language & System Detection',
    f2Desc: 'Supports Turkish, English, German, Russian, and Azerbaijani. Automatically detects your OS language if no language is chosen during setup.',
    f3Title: 'In-Game Settings Menu',
    f3Desc: 'Press Ş (;) in-game to toggle weather, clouds, fast leaves, particles, view distance, and fullbright on the fly.',
    f4Title: 'Modrinth & Auto Resource Packs',
    f4Desc: 'Install 1.21.11 mods and resource packs directly inside the launcher. Resource packs start active automatically.',
    modsSecTitle: 'Pre-installed mods & packs.',
    modsSecSub: 'All performance and gameplay mods are verified on first launch and can be toggled individually.',
    setupEyebrow: 'SETUP GUIDE',
    setupTitle: 'Windows & Android installation.',
    s1Title: 'Run the Windows Installer',
    s1Desc: 'Download and run DoruqLauncher-Kurulum.exe, pick your language (or use system language). If SmartScreen appears, click More info → Run anyway.',
    s2Title: 'Install the Android APK',
    s2Desc: 'Download DoruqLauncher-Android.apk on your phone. Inside the app, install the Java 1.21.11 mobile engine in one tap and connect.',
    s3Title: 'Sign In & Play',
    s3Desc: 'Enter your in-game username and hit Play. Java 21, mods, and resource packs are configured automatically.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Common questions.',
    q1: 'Can I change the language after installation?',
    a1: 'Yes. If skipped during setup, your device language is selected automatically. You can switch languages anytime from the top bar or Settings.',
    q2: 'How does the Android APK version work?',
    a2: 'DoruqLauncher-Android.apk manages live server status, Modrinth 1.21.11 downloads, and your account, and downloads/launches the Java 1.21.11 mobile runtime in one tap.',
    q3: 'Do I need Java pre-installed on my PC?',
    a3: 'No. Doruq Launcher automatically downloads and configures a portable Java 21 LTS runtime.',
    copiedIp: 'Copied server IP: Oyna.doruqmc.site',
    onlineBadge: 'Online'
  },
  de: {
    navFeatures: 'Funktionen',
    navMods: 'Mods',
    navSetup: 'Installation',
    navFaq: 'FAQ',
    navDownload: 'Laden',
    heroTitle: 'Eigener Launcher<br /><span>für DoruqMC.</span>',
    heroDesc: 'Verbindet sich mit einem Klick direkt mit Oyna.doruqmc.site. Verfügbar für Windows und Android mit Mehrsprachigkeit, automatischer Systemsprachenerkennung und Modrinth-Store.',
    dlWinMain: 'Für Windows laden',
    dlWinSub: 'Installer (.exe) • {size}',
    dlApkMain: 'Für Android laden',
    dlApkSub: 'Mobil (.apk) • {size}',
    releaseNotesLink: 'Versionshinweise ↗',
    mockTabHome: 'Startseite',
    mockTabPerf: 'Spieloptionen',
    mockTabMods: 'Modrinth & Pakete',
    mockPlayersLbl: 'SPIELER ONLINE',
    mockPlatformsLbl: 'PLATTFORMEN',
    previewCaption: 'Klicke auf die Vorschau-Tabs, um den Launcher anzusehen.',
    featEyebrow: 'FUNKTIONEN',
    featTitle: 'PC und Mobil vereint.',
    featSub: 'Spiele über den Windows-Installer (.exe) oder die Android-App (.apk).',
    f1Title: 'Windows (.exe) & Android (.apk)',
    f1Desc: 'Direktverbindung auf dem PC sowie 1-Klick-Setup für die mobile Java 1.21.11 Engine auf Android.',
    f2Title: 'Mehrsprachig & Systemsprache',
    f2Desc: 'Unterstützt Türkisch, Englisch, Deutsch, Russisch und Aserbaidschanisch mit automatischer Systemsprachenerkennung.',
    f3Title: 'Im-Spiel-Menü',
    f3Desc: 'Wetter, Wolken, schnelle Blätter, Partikel, Sichtweite und Nachtsicht direkt im Spiel umschalten.',
    f4Title: 'Modrinth & Auto-Pakete',
    f4Desc: 'Mods und Resource Packs für 1.21.11 direkt im Launcher laden. Resource Packs starten automatisch aktiv.',
    modsSecTitle: 'Vorinstallierte Mods & Pakete.',
    modsSecSub: 'Alle enthaltenen Mods können einzeln ein- oder ausgeschaltet werden.',
    setupEyebrow: 'INSTALLATION',
    setupTitle: 'Windows & Android Einrichtung.',
    s1Title: 'Windows-Installer starten',
    s1Desc: 'DoruqLauncher-Kurulum.exe laden und ausführen. Bei SmartScreen auf Weitere Informationen → Trotzdem ausführen klicken.',
    s2Title: 'Android-APK installieren',
    s2Desc: 'DoruqLauncher-Android.apk auf dem Smartphone installieren und die Java 1.21.11 Engine mit einem Tippen einrichten.',
    s3Title: 'Anmelden & Spielen',
    s3Desc: 'Spielernamen eingeben und starten. Java 21 und Mods werden automatisch eingerichtet.',
    faqEyebrow: 'HÄUFIGE FRAGEN',
    faqTitle: 'Fragen & Antworten.',
    q1: 'Kann ich die Sprache später ändern?',
    a1: 'Ja. Ohne Auswahl wird die Systemsprache genutzt; ein Wechsel ist jederzeit oben in der Leiste oder in den Einstellungen möglich.',
    q2: 'Wie funktioniert die Android-APK?',
    a2: 'Die App zeigt den Live-Serverstatus, lädt 1.21.11 Modrinth-Inhalte und installiert/startet die mobile Java 1.21.11 Engine.',
    q3: 'Muss Java auf dem PC installiert sein?',
    a3: 'Nein, Java 21 LTS wird automatisch heruntergeladen.',
    copiedIp: 'Kopiert: Oyna.doruqmc.site',
    onlineBadge: 'Online'
  },
  ru: {
    navFeatures: 'Функции',
    navMods: 'Моды',
    navSetup: 'Установка',
    navFaq: 'FAQ',
    navDownload: 'Скачать',
    heroTitle: 'Лаунчер для<br /><span>DoruqMC.</span>',
    heroDesc: 'Прямое подключение к Oyna.doruqmc.site в один клик. Доступен для Windows и Android с выбором языка, автоопределением языка системы и каталогом Modrinth.',
    dlWinMain: 'Скачать для Windows',
    dlWinSub: 'Установщик (.exe) • {size}',
    dlApkMain: 'Скачать для Android',
    dlApkSub: 'Мобильный (.apk) • {size}',
    releaseNotesLink: 'Список изменений ↗',
    mockTabHome: 'Главная',
    mockTabPerf: 'Настройки игры',
    mockTabMods: 'Modrinth и паки',
    mockPlayersLbl: 'ИГРОКИ ОНЛАЙН',
    mockPlatformsLbl: 'ПЛАТФОРМЫ',
    previewCaption: 'Нажимайте на вкладки макета для просмотра интерфейса.',
    featEyebrow: 'ВОЗМОЖНОСТИ',
    featTitle: 'На ПК и смартфонах.',
    featSub: 'Установщик Windows (.exe) и приложение Android (.apk).',
    f1Title: 'Windows (.exe) и Android (.apk)',
    f1Desc: 'Автоматический вход на ПК и установка мобильного движка Java 1.21.11 в одно касание на Android.',
    f2Title: 'Мультиязычность и язык системы',
    f2Desc: 'Поддержка турецкого, английского, немецкого, русского и азербайджанского языков с автоопределением системного языка.',
    f3Title: 'Игровое меню настроек',
    f3Desc: 'Отключение погоды, облаков, быстрой листвы, частиц, настройка прорисовки и яркости прямо в игре.',
    f4Title: 'Modrinth и авто-ресурспаки',
    f4Desc: 'Установка модов и ресурспаков 1.21.11 прямо из лаунчера с автоматической активацией.',
    modsSecTitle: 'Встроенные моды и пакеты.',
    modsSecSub: 'Все моды проверяются автоматически и могут переключаться в лаунчере.',
    setupEyebrow: 'УСТАНОВКА',
    setupTitle: 'Запуск на Windows и Android.',
    s1Title: 'Установщик Windows',
    s1Desc: 'Скачайте и запустите DoruqLauncher-Kurulum.exe. При окне SmartScreen нажмите Подробнее → Выполнить в любом случае.',
    s2Title: 'Установка APK на Android',
    s2Desc: 'Скачайте DoruqLauncher-Android.apk на телефон и установите мобильный движок Java 1.21.11 внутри приложения.',
    s3Title: 'Введите ник и играйте',
    s3Desc: 'Java 21, моды и ресурспаки настраиваются автоматически.',
    faqEyebrow: 'ВОПРОСЫ И ОТВЕТЫ',
    faqTitle: 'Частые вопросы.',
    q1: 'Можно ли сменить язык после установки?',
    a1: 'Да. Если пропустить выбор, определится язык системы, а переключить его можно в любой момент в верхней панели.',
    q2: 'Как работает Android APK?',
    a2: 'Приложение показывает онлайн сервера, загружает моды Modrinth 1.21.11 и устанавливает/запускает мобильный движок Java 1.21.11.',
    q3: 'Нужно ли отдельно ставить Java на ПК?',
    a3: 'Нет, портативная Java 21 LTS скачивается автоматически.',
    copiedIp: 'Скопировано: Oyna.doruqmc.site',
    onlineBadge: 'Онлайн'
  },
  az: {
    navFeatures: 'Özəlliklər',
    navMods: 'Modlar',
    navSetup: 'Quraşdırma',
    navFaq: 'SSS',
    navDownload: 'Yüklə',
    heroTitle: 'DoruqMC üçün<br /><span>xüsusi başladıcı.</span>',
    heroDesc: 'Tək kliklə birbaşa Oyna.doruqmc.site serverinə qoşulur. Çoxdilli dəstək, avtomatik sistem dili aşkarlama və Modrinth mağazası ilə Windows və Android-də işləyir.',
    dlWinMain: 'Windows Üçün Yüklə',
    dlWinSub: 'Quraşdırma (.exe) • {size}',
    dlApkMain: 'Android Üçün Yüklə',
    dlApkSub: 'Mobil (.apk) • {size}',
    releaseNotesLink: 'Yeniliklər ↗',
    mockTabHome: 'Ana Səhifə',
    mockTabPerf: 'Oyun Ayarları (Ş)',
    mockTabMods: 'Modrinth & Paket',
    mockPlayersLbl: 'AKTİV OYUNÇULAR',
    mockPlatformsLbl: 'PLATFORMALAR',
    previewCaption: 'Başladıcı quruluşuna baxmaq üçün bölmələrə klikləyin.',
    featEyebrow: 'ÖZƏLLİKLƏR',
    featTitle: 'Kompüter və mobildə tək sistem.',
    featSub: 'Windows quraşdırıcısı (.exe) və Android tətbiqi (.apk) ilə istədiyin cihazdan qoşul.',
    f1Title: 'Windows (.exe) & Android (.apk)',
    f1Desc: 'PC-də birbaşa serverə daxil olur; Android APK-da isə tək toxunuşla Java 1.21.11 mobil mühərrikini qurub serverə keçid edir.',
    f2Title: 'Çoxlu Dil & Avtomatik Sistem Dili',
    f2Desc: 'Türk, İngilis, Alman, Rus və Azərbaycan dillərini dəstəkləyir. Seçim edilmədikdə cihazın sistem dilini avtomatik seçir.',
    f3Title: 'Oyundaxili Ş Menyusu',
    f3Desc: 'Oyunda Ş düyməsi ilə hava şəraitini, buludları, sürətli yarpaqları, məsafəni və gecə görüşünü anında dəyiş.',
    f4Title: 'Modrinth & Avtomatik Paketlər',
    f4Desc: '1.21.11 uyğun mod və resource packləri birbaşa yüklə; qaynaq paketləri oyunda avtomatik aktiv başlayır.',
    modsSecTitle: 'Hazır gələn mod və paketlər.',
    modsSecSub: 'Bütün modlar ilk açılışda yoxlanılır və istəyə görə açılıb-bağlana bilər.',
    setupEyebrow: 'QURAŞDIRMA',
    setupTitle: 'Windows və Android quraşdırılması.',
    s1Title: 'Windows Quraşdırıcısını Aç',
    s1Desc: 'DoruqLauncher-Kurulum.exe faylını yükləyib çalışdır, dilini seç (və ya sistem dilində davam et).',
    s2Title: 'APK Faylını Telefona Qur',
    s2Desc: 'DoruqLauncher-Android.apk faylını telefona yüklə və tətbiq daxilindən tək toxunuşla Java 1.21.11 mühərrikini qur.',
    s3Title: 'İstifadəçi Adınla Daxil Ol',
    s3Desc: 'Adını yaz və Oyna düyməsinə bas. Bütün fayllar avtomatik hazırlanır.',
    faqEyebrow: 'TEZ-TEZ VERİLƏN SUALLAR',
    faqTitle: 'Suallar.',
    q1: 'Dili quraşdırmadan sonra dəyişə bilərəm?',
    a1: 'Bəli. Dil seçməsən sistem dilin istifadə olunur və sonradan yuxarı paneldən istədiyin an dəyişə bilərsən.',
    q2: 'Android APK necə işləyir?',
    a2: 'Tətbiq canlı server sayını və Modrinth 1.21.11 yükləmələrini idarə edir, Java 1.21.11 mobil mühərrikini tək toxunuşla qurub başladır.',
    q3: 'Kompüterdə Java yüklü olmalıdır?',
    a3: 'Xeyr, Java 21 LTS avtomatik yüklənib qurulur.',
    copiedIp: 'Kopyalandı: Oyna.doruqmc.site',
    onlineBadge: 'Aktiv'
  }
};

let currentLang = 'tr';
let winSizeStr = '87.2 MB';
let apkSizeStr = 'Android 8.0+';

function detectBrowserLang() {
  try {
    const saved = localStorage.getItem('doruq_web_lang');
    if (saved && SUPPORTED_WEB_LANGS.includes(saved)) return saved;
  } catch (_) {}

  const list = navigator.languages || [navigator.language || 'tr'];
  for (const raw of list) {
    const code = String(raw || '').toLowerCase().split(/[-_]/)[0];
    if (SUPPORTED_WEB_LANGS.includes(code)) return code;
  }
  return 'en';
}

function wt(key) {
  return WEB_I18N[currentLang]?.[key] || WEB_I18N.tr[key] || key;
}

function applyWebLanguage(lang) {
  currentLang = SUPPORTED_WEB_LANGS.includes(lang) ? lang : 'tr';
  document.documentElement.lang = currentLang;
  const sel = document.getElementById('webLangSelect');
  if (sel) sel.value = currentLang;

  document.getElementById('heroTitleHtml').innerHTML = wt('heroTitle');
  document.querySelectorAll('[data-w18n]').forEach((node) => {
    const key = node.getAttribute('data-w18n');
    if (key) node.textContent = wt(key);
  });

  document.getElementById('releaseSizeLabel').textContent = wt('dlWinSub').replace('{size}', winSizeStr);
  document.getElementById('apkSizeLabel').textContent = wt('dlApkSub').replace('{size}', apkSizeStr);
}

const FALLBACK_ICON =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#0c0c0f"/>
      <rect x="3" y="3" width="58" height="58" rx="12" fill="none" stroke="#ffffff" stroke-opacity="0.24" stroke-width="2"/>
      <path d="M18 16H26V48H18V16Z" fill="#ffffff"/>
      <path d="M29 16H34C43.2 16 49.5 22.5 49.5 32C49.5 41.5 43.2 48 34 48H29V40.5H33.5C38.6 40.5 41.6 37.1 41.6 32C41.6 26.9 38.6 23.5 33.5 23.5H29V16Z" fill="#ffffff"/>
    </svg>
  `);

const FALLBACK_HEAD =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" fill="#141418"/>
      <rect x="8" y="8" width="48" height="16" fill="#f4f4f6"/>
      <rect x="16" y="24" width="32" height="28" fill="#9d9da8"/>
      <rect x="16" y="32" width="8" height="6" fill="#050506"/>
      <rect x="40" y="32" width="8" height="6" fill="#050506"/>
    </svg>
  `);

let toastTimeout = null;
function showToast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('visible');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.remove('visible'), 2400);
}

async function copyText(val, message) {
  try {
    await navigator.clipboard.writeText(val);
    showToast(message);
  } catch (_) {
    const area = document.createElement('textarea');
    area.value = val;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
    showToast(message);
  }
}

function initPreviewTabs() {
  const buttons = document.querySelectorAll('.mock-nav');
  const panes = document.querySelectorAll('.mock-pane');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.preview;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      panes.forEach((p) => p.classList.toggle('active', p.id === `preview-${target}`));
    });
  });
}

async function fetchLiveServerStatus() {
  const navDot = document.getElementById('navLiveDot');
  const navCount = document.getElementById('navPlayerCount');
  const mockDot = document.getElementById('mockStatusDot');
  const mockPlayersVal = document.getElementById('mockPlayersVal');
  const mockServerIcon = document.getElementById('mockServerIcon');
  const mockServerMotd = document.getElementById('mockServerMotd');
  const mockHeads = document.getElementById('mockPlayerHeads');
  const mockUserAvatar = document.getElementById('mockUserAvatar');
  const mockUserName = document.getElementById('mockUserName');

  mockServerIcon.src = FALLBACK_ICON;
  mockUserAvatar.src = FALLBACK_HEAD;

  try {
    const res = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(SERVER_IP)}`);
    if (!res.ok) throw new Error('status error');
    const data = await res.json();

    if (data && data.online) {
      const online = data.players?.online ?? 0;
      const max = data.players?.max ?? 0;
      navDot.classList.add('online');
      mockDot.classList.add('online');
      navCount.textContent = `${online} ${wt('onlineBadge')}`;
      mockPlayersVal.textContent = `${online} / ${max}`;

      if (data.icon) mockServerIcon.src = data.icon;
      if (Array.isArray(data.motd?.clean) && data.motd.clean.length) {
        mockServerMotd.textContent = `${data.motd.clean.join(' • ').trim()} • ${SERVER_IP}`;
      }

      const list = Array.isArray(data.players?.list) ? data.players.list : [];
      mockHeads.innerHTML = '';
      for (const p of list.slice(0, 5)) {
        if (!p.name) continue;
        const img = document.createElement('img');
        img.alt = p.name;
        img.title = p.name;
        img.src = `https://mc-heads.net/avatar/${encodeURIComponent(p.name)}/32`;
        img.onerror = () => { img.src = FALLBACK_HEAD; };
        mockHeads.appendChild(img);
      }

      if (list[0]?.name) {
        mockUserName.textContent = list[0].name;
        mockUserAvatar.src = `https://mc-heads.net/avatar/${encodeURIComponent(list[0].name)}/56`;
        mockUserAvatar.onerror = () => { mockUserAvatar.src = FALLBACK_HEAD; };
      }
    }
  } catch (_) {
    navCount.textContent = '1.21.11';
  }
}

async function fetchLatestRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    if (!res.ok) return;
    const rel = await res.json();

    if (rel.tag_name) {
      document.getElementById('releaseVersionLabel').textContent = rel.tag_name;
    }

    const assets = rel.assets || [];
    const exeAsset = assets.find((a) => a.name.toLowerCase().endsWith('.exe'));
    const apkAsset = assets.find((a) => a.name.toLowerCase().endsWith('.apk'));

    if (exeAsset) {
      winSizeStr = `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB`;
      document.getElementById('mainDownloadBtn').href = exeAsset.browser_download_url;
    }
    if (apkAsset) {
      apkSizeStr = `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB`;
      document.getElementById('apkDownloadBtn').href = apkAsset.browser_download_url;
    }

    // Smart navbar download button: points to .apk on Android devices, .exe on desktop
    if (/android/i.test(navigator.userAgent) && apkAsset) {
      document.getElementById('navDownloadBtn').href = apkAsset.browser_download_url;
    } else if (exeAsset) {
      document.getElementById('navDownloadBtn').href = exeAsset.browser_download_url;
    }

    applyWebLanguage(currentLang);
  } catch (_) {}
}

function initAmbientParticles() {
  const canvas = document.getElementById('ambientCanvas');
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const dots = Array.from({ length: 30 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.4 + 0.5,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -Math.random() * 0.24 - 0.05,
    a: Math.random() * 0.32 + 0.08
  }));

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -8) { d.y = h + 8; d.x = Math.random() * w; }
      if (d.x < -8) d.x = w + 8;
      if (d.x > w + 8) d.x = -8;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${d.a})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  applyWebLanguage(detectBrowserLang());
  initAmbientParticles();
  initPreviewTabs();
  fetchLiveServerStatus();
  fetchLatestRelease();

  document.getElementById('webLangSelect').addEventListener('change', (e) => {
    const val = e.target.value;
    try { localStorage.setItem('doruq_web_lang', val); } catch (_) {}
    applyWebLanguage(val);
    fetchLiveServerStatus();
  });

  document.getElementById('navCopyIp').addEventListener('click', () => {
    copyText(SERVER_IP, wt('copiedIp'));
  });
  document.getElementById('heroCopyIp').addEventListener('click', () => {
    copyText(SERVER_IP, wt('copiedIp'));
  });
});
