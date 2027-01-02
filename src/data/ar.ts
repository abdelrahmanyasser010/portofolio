import type { Lang } from '@/context/LanguageContext';
import type { Hotspot, Project } from './projects';

export const UI_TEXT = {
  en: {
    nav: {
      stage: 'Stage',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      whatsapp: 'WhatsApp',
      downloadCv: 'Download CV',
      switchLang: 'عربي',
      switchLangAria: 'Switch language to Arabic',
    },
    hero: {
      availability: 'Available for projects & full-time roles',
      location: 'Cairo, Egypt · Remote',
      firstName: 'Abdelrahman',
      lastName: 'Yasser.',
      title: 'Software Engineer',
      pitch:
        'I build POS & ERP systems and mobile apps that keep working offline — and sync when the connection returns.',
      supportLine:
        '14 shipped products across Android, iOS, Windows, and Web — including a POS ecosystem serving ~300 annual business subscribers.',
      seeWork: 'See the work',
      downloadCv: 'Download CV',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      email: 'Email',
    },
    stage: {
      userView: 'User View',
      devXRay: 'Dev X-Ray',
      devXRayOn: 'Dev X-Ray ON',
      expandDetails: 'Expand Details',
      details: 'Details',
      fullScreen: 'Full Screen & X-Ray',
      screen: 'Screen',
      xrayNode: 'X-Ray Node',
      xrayHint:
        'Click any pulsing numbered node on the screen to inspect its architecture.',
      offlineBadge: 'Offline SQLite · 27 Tables',
      previewNote: 'Interactive preview of real product screens',
      keysHint: 'Keys: ←/→ Screens · ↑/↓ Apps · X X-Ray',
      swipeHint: '← Swipe screens →',
      swipeMobileHint: 'Swipe screens or switch editions',
      prevScreen: 'Previous screen',
      nextScreen: 'Next screen',
      more: 'More',
      less: 'Less',
      copyLink: 'Copy link',
      copied: 'Link copied',
      windowsPosLabel: 'Windows POS Terminal',
      webBrowserLabel: 'macOS Browser View',
      androidLabel: 'Android Flagship',
      compact: 'Compact',
      expand: 'Expand',
      dragUpHint: 'Drag up for tech details',
      selectedXrayNode: 'Selected X-Ray Node',
    },
    bento: {
      kicker: '02 · Shipped Portfolio',
      heading: (count: number) => `${count} Shipped Products`,
      subtitle:
        'Click any flagship card or compact row to load it directly into the Interactive Stage with Dev X-Ray architecture inspection.',
      all: 'All',
      mobile: 'Mobile Apps',
      desktop: 'Windows POS',
      web: 'Web Platforms',
      flagships: 'Flagship Systems',
      moreShipped: 'More Shipped Products',
      showMoreMobile: (n: number) => `Show ${n} more shipped products`,
      hideMoreMobile: 'Show fewer products',
      preview: 'Preview',
      quickOverview: 'Quick Overview · Press ESC to close',
      selectProduct: 'Select a Product to Inspect',
      close: 'Close',
    },
    drawer: {
      activeXray: 'Active X-Ray Node',
      overview: 'Product Overview',
      myContribution: 'My Contribution',
      architecture: 'Engineering & Architecture Highlights',
      xrayComponents: 'X-Ray Components',
      stack: 'Stack & Tools',
      role: 'Role',
      close: 'Close details drawer',
    },
    experience: {
      kicker: '03 · Track Record',
      heading: 'Experience & Education',
      subtitle:
        'Production delivery across retail POS terminals, Gulf service marketplaces, legal consulting, and enterprise logistics.',
    },
    skills: {
      kicker: '04 · Capabilities',
      heading: 'Skills & Architecture Stack',
    },
    contact: {
      kicker: '05 · Contact',
      heading: "Let's work together.",
      subtitle:
        'Need a reliable POS/ERP system, an offline-capable Flutter app, or an experienced engineer on your team? Reach out directly.',
      downloadCv: 'Download CV',
      whatsappDirect: 'WhatsApp Direct',
      chatWhatsapp: 'Chat on WhatsApp',
      linkedinLabel: 'LinkedIn',
      linkedinValue: 'linkedin.com/in/abdelrahman-yasser-749ab5222',
      githubLabel: 'GitHub',
      footerLocation: 'Software Engineer · Cairo, Egypt',
    },
    mobileNav: {
      stage: 'Stage',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
  },
  ar: {
    nav: {
      stage: 'العرض',
      projects: 'المشاريع',
      experience: 'الخبرات',
      skills: 'المهارات',
      contact: 'تواصل',
      whatsapp: 'واتساب',
      downloadCv: 'السيرة الذاتية',
      switchLang: 'EN',
      switchLangAria: 'التبديل إلى اللغة الإنجليزية',
    },
    hero: {
      availability: 'متاح لمشاريع العملاء والعمل بدوام كامل',
      location: 'القاهرة، مصر · عن بُعد',
      firstName: 'عبدالرحمن',
      lastName: 'ياسر.',
      title: 'مهندس برمجيات · Software Engineer',
      pitch:
        'أبني أنظمة نقاط بيع (POS) وإدارة موارد (ERP) وتطبيقات موبايل تعمل بدون إنترنت — وتزامن بياناتها تلقائياً فور عودة الاتصال.',
      supportLine:
        '14 منتجاً فعلياً على Android وiOS وWindows والويب — منها منظومة طوق لنقاط البيع التي تخدم ~300 نشاط تجاري مشترك سنوياً.',
      seeWork: 'استعرض الأعمال',
      downloadCv: 'تحميل السيرة الذاتية',
      whatsapp: 'تواصل واتساب',
      linkedin: 'لينكدإن',
      github: 'جيت هاب',
      email: 'البريد',
    },
    stage: {
      userView: 'عرض المستخدم',
      devXRay: 'الفحص التقني X-Ray',
      devXRayOn: 'X-Ray مُفعّل',
      expandDetails: 'تفاصيل المشروع',
      details: 'التفاصيل',
      fullScreen: 'شاشة كاملة و X-Ray',
      screen: 'شاشة',
      xrayNode: 'نقطة فحص',
      xrayHint:
        'اضغط على أي نقطة مرقّمة على الشاشة لاستعراض البنية التقنية الخاصة بها.',
      offlineBadge: 'SQLite أوفلاين · 27 جدولاً',
      previewNote: 'معاينة تفاعلية لشاشات حقيقية من التطبيقات المنشورة',
      keysHint: 'الاختصارات: ←/→ الشاشات · ↑/↓ المشاريع · X للفحص التقني',
      swipeHint: '← اسحب لتقليب الشاشات →',
      swipeMobileHint: 'اسحب الشاشة يميناً أو يساراً للتقليب',
      prevScreen: 'الشاشة السابقة',
      nextScreen: 'الشاشة التالية',
      more: 'المزيد',
      less: 'أقل',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ',
      windowsPosLabel: 'كاشير ويندوز POS',
      webBrowserLabel: 'عرض متصفح الويب',
      androidLabel: 'تطبيق موبايل',
      compact: 'تصغير',
      expand: 'توسيع',
      dragUpHint: 'اسحب للأعلى للتفاصيل التقنية',
      selectedXrayNode: 'نقطة الفحص المحددة',
    },
    bento: {
      kicker: '02 · معرض الأعمال المنشورة',
      heading: (count: number) => `${count} منتجاً حقيقياً في الإنتاج`,
      subtitle:
        'اضغط على أي مشروع لمعاينته فوراً على المسرح التفاعلي مع تفاصيل البنية التقنية والربط.',
      all: 'الكل',
      mobile: 'تطبيقات الموبايل',
      desktop: 'كاشير ويندوز',
      web: 'منصات الويب',
      flagships: 'المشاريع الرئيسية',
      moreShipped: 'مشاريع منشورة أخرى',
      showMoreMobile: (n: number) => `عرض ${n} مشاريع أخرى منشورة`,
      hideMoreMobile: 'إخفاء المشاريع الإضافية',
      preview: 'معاينة',
      quickOverview: 'نظرة سريعة · اضغط ESC للإغلاق',
      selectProduct: 'اختر مشروعاً للمعاينة',
      close: 'إغلاق',
    },
    drawer: {
      activeXray: 'نقطة الفحص النشطة',
      overview: 'نبذة عن المنتج',
      myContribution: 'دوري ومساهمتي الفعلية',
      architecture: 'أبرز التفاصيل الهندسية والمعمارية',
      xrayComponents: 'نقاط الفحص التقني',
      stack: 'التقنيات والأدوات',
      role: 'الدور',
      close: 'إغلاق التفاصيل',
    },
    experience: {
      kicker: '03 · الخبرة والتعليم',
      heading: 'الخبرة العملية والتعليم',
      subtitle:
        'خبرة عملية في تسليم أنظمة نقاط البيع للتجزئة والمطاعم، تطبيقات الخدمات في الخليج، الاستشارات القانونية، واللوجستيات.',
    },
    skills: {
      kicker: '04 · القدرات التقنية',
      heading: 'المهارات والبنية التقنية',
    },
    contact: {
      kicker: '05 · تواصل معي',
      heading: 'خلينا نشتغل سوا.',
      subtitle:
        'محتاج نظام كاشير وERP يعتمد عليه، تطبيق Flutter يعمل أوفلاين، أو مهندس برمجيات ينضم لفريقك؟ تواصل معي مباشرة.',
      downloadCv: 'تحميل السيرة الذاتية',
      whatsappDirect: 'واتساب مباشر',
      chatWhatsapp: 'محادثة مباشرة على واتساب',
      linkedinLabel: 'لينكدإن',
      linkedinValue: 'linkedin.com/in/abdelrahman-yasser-749ab5222',
      githubLabel: 'جيت هاب',
      footerLocation: 'مهندس برمجيات · القاهرة، مصر',
    },
    mobileNav: {
      stage: 'العرض',
      projects: 'المشاريع',
      experience: 'الخبرة',
      contact: 'تواصل',
    },
  },
} as const;

export const HERO_STATS_AR = [
  { value: '+3', label: 'سنوات خبرة' },
  { value: '14', label: 'منتجاً منشوراً' },
  { value: '4', label: 'منصات (موبايل/ويندوز/ويب)' },
  { value: '~300', label: 'مشترك POS سنوياً' },
];

export const EXPERIENCE_AR = [
  {
    role: 'مهندس برمجيات · أنظمة نقاط البيع والـ ERP',
    company: 'منارة العصر (Manarat Elasr)',
    type: 'دوام كامل · عن بُعد',
    period: 'أكتوبر 2023 – الآن',
    bullets: [
      'بناء وتطوير منظومة طوق (TOG POS & ERP) التي تخدم ~300 نشاط تجاري مشترك سنوياً عبر تطبيق الكاشير السحابي للأندرويد، والنسخة المحلية الأوفلاين، ونسخة سطح المكتب Windows.',
      'ربط المبيعات والمخزون والطلبات والحسابات مع تخزين محلي سريع بـ Hive ومزامنة سحابية، وإصدار فواتير هيئة الزكاة والضريبة (ZATCA)، والطباعة الحرارية العربية عبر USB وBluetooth وLAN.',
      'تصميم وبناء نسخة طوق المحلي (TOG Local) بالكامل للعمل بدون إنترنت على قاعدة بيانات SQLite من 27 جدولاً مع النسخ الاحتياطي والاستعادة والتفعيل المحلي.',
    ],
  },
  {
    role: 'مهندس برمجيات (Flutter)',
    company: 'Believe Agency',
    type: 'دوام جزئي · بالتوازي',
    period: 'نوفمبر 2025 – أغسطس 2026',
    bullets: [
      'بناء مكالمات الصوت والفيديو المباشرة عبر Agora RTC والمحادثات الفورية بـ Socket.IO وLaravel Echo وتأمين الاتصال بـ SSL Certificate Pinning لتطبيق حجة للاستشارات القانونية في عُمان.',
      'تطوير محرك بحث وفلترة متقدم بـ BLoC وآلة حالات الحجوزات لتطبيق BÜB للصالونات والعيادات على iOS وAndroid.',
      'ربط تطبيقات Flutter مع واجهات البرمجة الخلفية ولوحات تحكم مقدمي الخدمات لإدارة الحجوزات، الجداول، والاستشارات.',
    ],
  },
];

export const EDUCATION_AR = [
  {
    degree: 'بكالوريوس نظم المعلومات (Information Systems)',
    faculty: 'كلية الحاسبات والمعلومات، جامعة بني سويف',
    period: '2018 – 2023',
  },
];

export const SKILL_GROUPS_AR = [
  {
    category: 'الأساسيات والمنصات',
    items: ['Dart', 'Flutter (Android, iOS, Windows, Web)', 'Next.js', 'TypeScript'],
  },
  {
    category: 'الهندسة وإدارة الحالة',
    items: ['Clean Architecture', 'MVVM', 'BLoC / Cubit', 'Provider', 'GetX', 'GetIt DI', 'In-App Purchases'],
  },
  {
    category: 'الخلفية والاتصال اللحظي',
    items: ['REST APIs / Dio', 'Firebase (FCM, Firestore)', 'Socket.IO', 'Laravel Echo / Pusher', 'Agora RTC'],
  },
  {
    category: 'التخزين والخرائط',
    items: ['SQLite (Offline-First)', 'Hive Offline Queue', 'Mapbox', 'Google Maps', 'Background GPS'],
  },
  {
    category: 'نقاط البيع والعتاد (POS)',
    items: ['Windows Desktop', 'ESC/POS Thermal Printers (USB/BT/LAN)', 'ZATCA TLV QR', 'Barcode & Label Printing', 'Local Backup & Restore'],
  },
  {
    category: 'الجودة والأمان',
    items: ['DRM (screen_protector)', 'SSL Certificate Pinning', 'Flutter Secure Storage', 'Git & GitHub Actions', 'Unit & Widget Testing'],
  },
];

export const LANGUAGES_AR = [
  { name: 'العربية', level: 'اللغة الأم' },
  { name: 'الإنجليزية', level: 'احترافية للعمل' },
];

interface StageViewArOverride {
  label?: string;
  name?: string;
  tagline?: string;
  statusBarNote?: string;
  screenCaptions?: Record<string, string>;
}

interface ProjectArOverride {
  name?: string;
  shortName?: string;
  tagline: string;
  category: string;
  role: string;
  compactBadge?: string;
  distributionBadge?: string;
  metrics: { label: string; value: string }[];
  summary: string;
  myContribution: string[];
  architectureNotes: string[];
  screenCaptions?: Record<string, string>;
  stageViews?: Record<string, StageViewArOverride>;
}

export const PROJECTS_AR: Record<string, ProjectArOverride> = {
  tog: {
    name: 'منظومة طوق (TOG POS & ERP)',
    shortName: 'طوق',
    tagline: 'كاشير سحابي · نسخة SQLite أوفلاين · كاشير ويندوز',
    category: 'موبايل · أوفلاين SQLite · ويندوز POS',
    role: 'مهندس برمجيات · أنظمة POS وERP · منارة العصر',
    metrics: [
      { label: 'قاعدة العملاء', value: '~300 مشترك سنوياً' },
      { label: 'الإصدارات', value: 'سحابي · أوفلاين · ويندوز' },
      { label: 'الطباعة الحرارية', value: 'USB / Bluetooth / LAN' },
    ],
    summary:
      'منظومة نقاط بيع وERP متكاملة للتجزئة والمطاعم منشورة في 3 إصدارات: كاشير الموبايل السحابي وكاشير ويندوز بتخزين محلي Hive ومزامنة سحابية فورية، بالإضافة إلى نسخة طوق المحلي التي تعمل بالكامل بدون إنترنت على قاعدة SQLite من 27 جدولاً مع النسخ الاحتياطي والتفعيل المحلي، ودعم كامل لطابعات الإيصالات والباركود وفواتير ZATCA.',
    myContribution: [
      'بناء وتطوير كاشير الموبايل السحابي (Android) ونسخة Microsoft Store لنظام Windows بتخزين محلي Hive ومزامنة فورية مع ERP السحابي لخدمة ~300 نشاط تجاري سنوياً.',
      'تصميم وبناء نسخة طوق المحلي (TOG Local) من الصفر على قاعدة بيانات SQLite من 27 جدولاً تضمن المعاملات الذرية والنسخ الاحتياطي والاستعادة والتفعيل دون إنترنت.',
      'هندسة محرك طباعة حرارية عربي موحّد (RTL ESC/POS) لإيصالات 58/80mm وملصقات الباركود عبر USB وBluetooth وLAN مع توليد رمز QR متوافق مع هيئة الزكاة والضريبة (ZATCA TLV).',
    ],
    architectureNotes: [
      'الكاشير السحابي وويندوز: تخزين محلي بـ Hive مع مزامنة سحابية فورية لإدارة الفروع والمبيعات والمخزون والطلبات والحسابات.',
      'طوق المحلي (SQLite): قاعدة بيانات محلية من 27 جدولاً تدعم تعليق الفواتير والمرتجعات وكشوف حسابات العملاء والنسخ الاحتياطي والاستعادة بدون إنترنت.',
      'طباعة حرارية شاملة: دعم طابعات USB وBluetooth وLAN/IP وأجهزة Sunmi V2s مع فواتير ZATCA TLV Base64 QR.',
    ],
    screenCaptions: {
      'tog-online-ui-1': 'شاشة الكاشير السريع: الفاتورة النشطة، الأصناف بالصور، والسداد بلمسة واحدة',
      'tog-online-checkout': 'شاشة إتمام الفاتورة مع حساب ضريبة 15% وتوليد رمز ZATCA QR',
      'tog-online-ui-3': 'كتالوج المنتجات السحابي مع البحث السريع وتحديث الأسعار والمخزون',
      'tog-online-ui-4': 'إعداد الطابعات الحرارية عبر USB وBluetooth وLAN (58/80mm)',
      'tog-online-ui-2': 'ملخص المبيعات اليومي والمقبوضات والمصروفات والمرتجعات',
    },
    stageViews: {
      'cloud-mobile': {
        label: 'موبايل سحابي',
        name: 'طوق السحابي (Cloud Mobile)',
        tagline: 'تخزين محلي Hive ومزامنة ERP · طباعة USB/BT/LAN',
        screenCaptions: {
          'tog-online-ui-1': 'شاشة الكاشير السريع: الفاتورة النشطة، الأصناف بالصور، والسداد بلمسة واحدة',
          'tog-online-checkout': 'شاشة إتمام الفاتورة مع حساب ضريبة 15% وتوليد رمز ZATCA QR',
          'tog-online-ui-3': 'كتالوج المنتجات السحابي مع البحث السريع وتحديث الأسعار والمخزون',
          'tog-online-ui-4': 'إعداد الطابعات الحرارية عبر USB وBluetooth وLAN (58/80mm)',
          'tog-online-ui-2': 'ملخص المبيعات اليومي والمقبوضات والمصروفات والمرتجعات',
        },
      },
      'offline-sqlite': {
        label: 'أوفلاين SQLite',
        name: 'طوق المحلي · Offline POS',
        tagline: 'يعمل بالكامل أوفلاين على 27 جدول SQLite مع نسخ احتياطي واستعادة',
        screenCaptions: {
          'tog-local-ui-1': 'كاشير طوق المحلي أوفلاين على 27 جدول SQLite مع تعليق الفواتير',
          'tog-local-ui-2': 'إتمام الفاتورة أوفلاين بحساب ضريبة 15% ورمز ZATCA QR',
          'tog-local-ui-3': 'تقارير حركة المبيعات والضريبة والأرباح مباشرة من الجهاز',
          'tog-local-ui-4': 'كشوف حسابات العملاء وسندات القبض والمديونيات بدون إنترنت',
        },
      },
      'windows-pos': {
        label: 'كاشير ويندوز',
        name: 'طوق ويندوز POS',
        tagline: 'كاشير سطح مكتب للويندوز · مزامنة سحابية · طابعات USB/BT/LAN',
        statusBarNote: 'Hive Cache · مزامنة سحابية · متصل',
        screenCaptions: {
          'tog-win-1': 'شاشة كاشير ويندوز الحقيقية: سلة المبيعات وشبكة الأصناف والسداد السريع',
          'tog-win-2': 'قائمة الطلبات المباشرة والمطبخ بجانب شاشة البيع النشطة',
          'tog-win-3': 'ملخص المبيعات اليومية ولوحة إدارة عمليات الـ ERP',
          'tog-win-4': 'إدارة المنتجات والأقسام والإضافات وطباعة ملصقات الباركود',
        },
      },
    },
  },
  roadik: {
    name: 'روديك (Roadik)',
    shortName: 'روديك',
    tagline: 'تطبيق سيارات متكامل ومنصة معارض ومراكز صيانة',
    category: 'تطبيق سيارات متكامل',
    role: 'مهندس معماري لتطبيقات Flutter',
    metrics: [
      { label: 'المنصات', value: 'Android & iOS' },
      { label: 'التجربة', value: 'ريلز · خرائط · دردشة' },
      { label: 'البنية', value: 'Clean Arch + BLoC' },
    ],
    summary:
      'منصة سيارات شاملة تجمع بين ريلز الفيديو القصيرة، دليل المعارض وورش الصيانة الموثّقة، خريطة تفاعلية بـ Mapbox، ومحادثات فورية مع التجار.',
    myContribution: [
      'قيادة البنية المعمارية لتطبيق Flutter باستخدام Clean Architecture وBLoC وGetIt عبر iOS وAndroid.',
      'بناء تجربة ريلز سيارات سريعة التحميل مع بطاقات البيع والخدمات، ودليل بحث موثق بالخرائط والتقييمات.',
      'إعداد خط بناء iOS وTestFlight عبر Codemagic ودمج إشعارات FCM والمشاركة العميقة (Share Extension).',
    ],
    architectureNotes: [
      'بنية Clean Architecture مقسمة حسب المزايا (Feature-first) مع BLoC/Cubit وDio Interceptors لتجديد التوكن تلقائياً.',
      'خرائط تفاعلية لتحديد المعارض والورش القريبة مع فلاتر نوع النشاط والتقييمات.',
      'مشغل ريلز فيديو مُحسّن مع ذاكرة مؤقتة وتفاعلات فورية ومشاركة مباشرة.',
    ],
    screenCaptions: {
      'roadik-ui-dir': 'دليل المعارض وورش ومراكز الصيانة الموثّقة بالتقييمات والبحث السريع',
      'roadik-ui-reels': 'ريلز السيارات التفاعلية مع شارات البيع والخدمات والتواصل المباشر',
      'roadik-ui-map': 'الخريطة التفاعلية لاكتشاف أقرب المعارض والورش ومراكز الخدمة',
      'roadik-ui-splash': 'هوية التطبيق وشاشة الترحيب لنظام روديك للسيارات',
    },
  },
  medskai: {
    name: 'MedSkAi',
    shortName: 'MedSkAi',
    tagline: 'منصة تعليم طبي مع حماية DRM واشتراكات المتاجر',
    category: 'تطبيق تعليم طبي',
    role: 'مهندس تطبيقات Flutter',
    metrics: [
      { label: 'التغطية', value: '+12 تخصصاً طبياً' },
      { label: 'الحماية', value: 'منع التصوير DRM' },
      { label: 'الاشتراكات', value: 'Play & Apple IAP' },
    ],
    summary:
      'منصة تعليمية طبية تخدم طلاب الطب والخريجين بمحاضرات محمية من التسجيل، كورسات صوتية في الخلفية، اختبارات تقييم، وإصدار شهادات PDF تلقائياً.',
    myContribution: [
      'تفعيل حماية المحتوى المدفوع ضد لقطات الشاشة وتسجيل الفيديو (FLAG_SECURE وحماية iOS) باستخدام screen_protector.',
      'دمج الشراء داخل التطبيق عبر Google Play Billing وApple In-App Purchases مع التحقق من الإيصالات على السيرفر.',
      'بناء مشغل المحاضرات الصوتية في الخلفية بـ just_audio مع نظام الاختبارات وتوليد شهادات PDF.',
    ],
    architectureNotes: [
      'حماية مدمجة على مستوى النظام تمنع تصوير الشاشة وتسجيل المحاضرات الطبية المدفوعة.',
      'ربط اشتراكات المتاجر الرسمية (Google Play & Apple IAP) بمزامنة الصلاحيات مع الباك إند.',
      'تشغيل صوتي مستمر في الخلفية مع اختبارات تقييم وإصدار فوري لشهادات الإتمام.',
    ],
    screenCaptions: {
      'medskai-home': 'مناهج منظمة لأكثر من 12 تخصصاً طبياً ومحاضرات محمية',
      'medskai-community': 'مجتمع طبي تفاعلي ومحتوى صوتي يعمل في الخلفية',
      'medskai-courses': 'متابعة التقدم والاختبارات وإصدار الشهادات بصيغة PDF',
    },
  },
  myfanni: {
    name: 'ماي فني (My Fanni)',
    shortName: 'ماي فني',
    tagline: 'خدمات منزلية وتتبع مباشر للفنيين (الكويت)',
    category: 'خدمات منزلية عند الطلب',
    compactBadge: 'الكويت · +1,000 تحميل',
    role: 'مهندس تطبيقات Flutter',
    metrics: [
      { label: 'التحميلات', value: '+1,000 تحميل' },
      { label: 'السوق', value: 'الكويت (iOS & Android)' },
      { label: 'التجربة', value: 'تتبع لحظي وضمان' },
    ],
    summary:
      'تطبيق حجز خدمات الصيانة المنزلية في الكويت مع تسعير شفاف للخدمات، جدولة فورية، تتبع موقع الفني على الخريطة، وضمان على الخدمة.',
    myContribution: [
      'تطوير مسار حجز الخدمات المنزلية وتحديد الموقع والتسعير الفوري على iOS وAndroid.',
      'بناء شاشات تتبع حالة الطلب والفني وإدارة الضمان وتقييمات الخدمة.',
      'تحسين الأداء وتجربة المستخدم العربية والإنجليزية لتسهيل الطلب في أقل عدد خطوات.',
    ],
    architectureNotes: [
      'تصفح سريع لأقسام الصيانة المنزلية مع تسعير واضح قبل تأكيد الطلب.',
      'تتبع مباشر لحالة الطلب وموقع الفني وإشعارات فورية بكل تحديث.',
      'نظام تقييمات وضمان مدمج لرفع ثقة العملاء في السوق الكويتي.',
    ],
  },
  hogga: {
    name: 'حجة (Hogga)',
    shortName: 'حجة',
    tagline: 'استشارات قانونية بمكالمات صوت وفيديو (عُمان)',
    category: 'تطبيق تقنية قانونية',
    role: 'مهندس تطبيقات Flutter · Believe Agency',
    metrics: [
      { label: 'الاتصال', value: 'مكالمات Agora RTC' },
      { label: 'الأمان', value: 'SSL Pinning' },
      { label: 'السوق', value: 'سلطنة عُمان' },
    ],
    summary:
      'تطبيق استشارات قانونية يربط العملاء بمحامين معتمدين في سلطنة عُمان عبر مكالمات صوت وفيديو مشفّرة ومحادثات فورية ومحفظة إلكترونية.',
    myContribution: [
      'هندسة مكالمات الصوت والفيديو الفورية عبر Agora RTC مع إدارة الصلاحيات وجودة الاتصال.',
      'بناء شات الاستشارات اللحظي باستخدام Socket.IO وLaravel Echo ومزامنة الملفات.',
      'تأمين اتصالات التطبيق القانوني الحساس باستخدام SSL Certificate Pinning وتخزين آمن للتوكن.',
    ],
    architectureNotes: [
      'مكالمات استشارية حية بالصوت والفيديو عبر Agora RTC مرتبطة بمدة الجلسة والمحفظة.',
      'دردشة فورية بـ Laravel Echo وSocket.IO لتبادل المستندات القانونية بأمان.',
      'طبقة أمان SSL Certificate Pinning لحماية خصوصية بيانات الموكلين.',
    ],
  },
  'gear-rider': {
    name: 'جير راكب (Gear Rider)',
    shortName: 'جير راكب',
    tagline: 'تطبيق توصيل ركاب، سفر بين المدن وتأجير سيارات',
    category: 'تنقل ذكي · تطبيق الركاب',
    compactBadge: 'Google Play',
    role: 'مهندس تطبيقات Flutter',
    metrics: [
      { label: 'الخدمات', value: 'توصيل · سفر · تأجير' },
      { label: 'الخرائط', value: 'تتبع لحظي للمسار' },
      { label: 'النشر', value: 'Google Play' },
    ],
    summary:
      'تطبيق تنقل متكامل للركاب يتيح حجز الرحلات اليومية والسفر بين المدن وتأجير السيارات مع تسعير مباشر وتتبع لحظي للكابتن على الخريطة.',
    myContribution: [
      'بناء واجهة الخريطة التفاعلية وتحديد نقاط الالتقاط والوصول وحساب المسار والتسعير المباشر.',
      'دمج التتبع اللحظي لحركة الكابتن وتحديثات حالة الرحلة والإشعارات الفورية.',
      'تنفيذ مسارات حجز الرحلات بين المدن وتأجير السيارات في تجربة موحّدة.',
    ],
    architectureNotes: [
      'خرائط تفاعلية مع رسم المسار وتحديث فوري لموقع السائق ووقت الوصول المتوقع.',
      'دعم أنماط تنقل متعددة (رحلات داخل المدينة، بين المدن، وتأجير سيارات).',
      'تواصل لحظي عبر WebSockets وإشعارات FCM طوال دورة الرحلة.',
    ],
  },
  'gear-captain': {
    name: 'جير كابتن (Gear Captain)',
    shortName: 'جير كابتن',
    tagline: 'تطبيق الكباتن: استقبال الطلبات، GPS بالخلفية والأرباح',
    category: 'تنقل ذكي · تطبيق السائق',
    compactBadge: 'Google Play',
    role: 'مهندس تطبيقات Flutter',
    metrics: [
      { label: 'التتبع', value: 'Background GPS' },
      { label: 'الطلبات', value: 'توزيع لحظي' },
      { label: 'النشر', value: 'Google Play' },
    ],
    summary:
      'تطبيق السائقين المرافق لمنظومة جير مع استقبال طلبات الرحلات فورياً، بث الموقع في الخلفية بكفاءة بطارية، ولوحة واضحة للأرباح والرحلات.',
    myContribution: [
      'بناء خدمة تتبع الموقع في الخلفية (Background GPS) لإرسال إحداثيات السائق بثبات طوال الرحلة.',
      'تطوير شاشة استقبال وقبول الرحلات وتحديث مراحل التنقل من الانطلاق حتى إنهاء الرحلة.',
      'تجهيز لوحة الأرباح اليومية والأسبوعية وسجل الرحلات والتحقق من مستندات الكابتن.',
    ],
    architectureNotes: [
      'خدمة Background Location مستقرة تبث موقع الكابتن لحظياً دون استنزاف مفرط للبطارية.',
      'إدارة حالات الرحلة خطوة بخطوة مع تنبيهات فورية للطلبات القريبة.',
      'لوحة متابعة مالية واضحة للأرباح اليومية والرصيد وسجل المشاوير.',
    ],
  },
  'deliver-it': {
    name: 'Deliver It (Trust)',
    shortName: 'Deliver It',
    tagline: 'منظومة لوجستيات وشحن (تطبيق المندوب + بوابة التاجر)',
    category: 'لوجستيات شركات',
    compactBadge: 'توزيع خاص / APK مباشر',
    distributionBadge: 'توزيع مؤسسي خاص (APK)',
    role: 'مهندس Flutter ولوجستيات',
    metrics: [
      { label: 'المنظومة', value: 'موبايل + ويب' },
      { label: 'المسح', value: 'باركود الشحنات' },
      { label: 'التسليم', value: 'إثبات استلام وتحصيل' },
    ],
    summary:
      'منظومة شحن ولوجستيات للشركات تضم تطبيق المناديب وبوابة التجار لإدارة الشحنات ومسح الباركود وتحصيل الدفع عند الاستلام وإثبات التسليم.',
    myContribution: [
      'تطوير تطبيق المندوب لمتابعة خطوط السير ومسح باركود الطرود وتحديث حالات التسليم.',
      'ربط التطبيق مع لوحة التجار لتتبع الشحنات والتسويات المالية وتقارير التحصيل.',
      'تحسين العمل الميداني للمناديب مع توثيق التسليم وتقليل الأخطاء اليدوية.',
    ],
    architectureNotes: [
      'مسح باركود سريع للشحنات مع تحديث فوري لحالة الطرد في بوابة التاجر.',
      'إدارة تحصيل الدفع عند الاستلام (COD) وتقارير التسوية اليومية للمندوب.',
      'منظومة متكاملة تجمع تطبيق الموبايل الميداني مع منصة الويب الإدارية.',
    ],
  },
  diafa: {
    name: 'ضيافة العرب (Diafa Al-Arab)',
    shortName: 'ضيافة العرب',
    tagline: 'متجر مطاعم مربوط لحظياً بمنظومة طوق ERP وPOS',
    category: 'مطاعم وضيافة',
    compactBadge: 'ربط لحظي مع TOG POS',
    role: 'مهندس Flutter · منارة العصر',
    metrics: [
      { label: 'التكامل', value: 'ربط مباشر مع TOG ERP' },
      { label: 'المنصات', value: 'iOS & Android' },
      { label: 'الطلبات', value: 'مزامنة فورية للكاشير' },
    ],
    summary:
      'تطبيق طلبات مطاعم مربوط مباشرة بنظام كاشير طوق، حيث تنزل طلبات العملاء تلقائياً على شاشة الكاشير والمطبخ مع مزامنة الأسعار والأصناف.',
    myContribution: [
      'بناء تجربة تصفح المنيو والإضافات وسلة الطلبات والربط المباشر مع منظومة طوق POS.',
      'مزامنة الأسعار والأصناف المتاحة وتوجيه الطلبات تلقائياً لشاشة الكاشير والمطبخ.',
      'دعم iOS وAndroid بواجهة عربية سريعة ومناسبة لطلبات الطعام اليومية.',
    ],
    architectureNotes: [
      'ربط مباشر مع APIs طوق ERP لتحديث المنيو والأسعار وحالة توفر الأصناف تلقائياً.',
      'وصول فوري لطلبات التطبيق إلى قائمة طلبات كاشير ويندوز والأندرويد.',
      'تجربة طلب سريعة تدعم الإضافات والخيارات المخصصة لكل وجبة.',
    ],
  },
  muthamin: {
    name: 'مثمّن (Muthamin)',
    shortName: 'مثمّن',
    tagline: 'تطبيق تقييم وتثمين عقاري معتمد',
    category: 'تقنية عقارية',
    compactBadge: 'App Store & Google Play',
    role: 'مهندس تطبيقات Flutter',
    metrics: [
      { label: 'المنصات', value: 'iOS & Android' },
      { label: 'القطاع', value: 'التثمين العقاري' },
      { label: 'المخرجات', value: 'طلبات وتقارير معتمدة' },
    ],
    summary:
      'تطبيق لطلب ومتابعة تقارير التثمين العقاري المعتمد مع رفع المستندات وتحديد الموقع الجغرافي ومتابعة حالة التقييم خطوة بخطوة.',
    myContribution: [
      'بناء مسار تقديم طلبات التقييم العقاري ورفع المرفقات وتحديد إحداثيات العقار.',
      'تطوير شاشات متابعة حالة الطلب واستلام التقارير النهائية على iOS وAndroid.',
      'تنظيم حالة التطبيق بـ BLoC لضمان سلاسة النماذج متعددة الخطوات.',
    ],
    architectureNotes: [
      'نماذج طلب تقييم عقاري متعددة الخطوات مع تحقق دقيق ورفع للمستندات والصور.',
      'تحديد موقع العقار بدقة على الخريطة وتتبع مراحل المراجعة والاعتماد.',
      'نشر متكامل على App Store وGoogle Play.',
    ],
  },
  zone: {
    name: 'زون (Zone)',
    shortName: 'زون',
    tagline: 'سوق حجز الفعاليات والخدمات (الخليج)',
    category: 'سوق خدمات وحجوزات',
    compactBadge: 'App Store & Google Play',
    role: 'مهندس تطبيقات Flutter',
    metrics: [
      { label: 'المنصات', value: 'iOS & Android' },
      { label: 'السوق', value: 'الخليج' },
      { label: 'الميزة', value: 'حجوزات وفعاليات' },
    ],
    summary:
      'منصة حجز فعاليات وخدمات تتيح استكشاف العروض ومقدمي الخدمات والحجز الفوري مع تجربة استخدام مرنة على iOS وAndroid.',
    myContribution: [
      'تطوير شاشات استعراض الفعاليات والخدمات والفلترة وسير عمل الحجز.',
      'ربط واجهات التطبيق مع الخدمات الخلفية وإدارة الإشعارات وحالات الحجز.',
      'تحسين سرعة العرض وسلاسة التصفح على مختلف مقاسات الشاشات.',
    ],
    architectureNotes: [
      'تجربة استكشاف وحجز خدمات منظمة مع فلاتر ذكية وعرض واضح للباقات.',
      'إدارة حالات الحجز والتنبيهات الفورية للمستخدمين.',
      'تطبيق منشور على متجري Apple وGoogle Play.',
    ],
  },
  bub: {
    name: 'BÜB',
    shortName: 'BÜB',
    tagline: 'منصة حجز صالونات التجميل والعيادات',
    category: 'سوق حجوزات',
    compactBadge: 'App Store & Google Play',
    role: 'مهندس Flutter · Believe Agency',
    metrics: [
      { label: 'المنصات', value: 'iOS & Android' },
      { label: 'الحجوزات', value: 'موافقة ومواعيد' },
      { label: 'البنية', value: 'BLoC Multi-Filter' },
    ],
    summary:
      'تطبيق حجز صالونات التجميل والعيادات مع فلاتر متعددة لاكتشاف الخدمات ونظام مواعيد وموافقات متكامل مع لوحة مقدم الخدمة.',
    myContribution: [
      'بناء محرك البحث والفلترة التفاعلي بـ BLoC لاكتشاف الصالونات والعيادات والخدمات.',
      'تطوير تدفق الحجز بنظام الموافقة المسبقة وربطه مع جداول مقدمي الخدمات.',
      'تجهيز واجهات سريعة الاستجابة ومربوطة بـ REST APIs للوحة التحكم.',
    ],
    architectureNotes: [
      'فلترة متقدمة حسب الخدمة والموقع والتقييم باستخدام BLoC.',
      'آلة حالات للحجز (قيد المراجعة، مؤكد، مكتمل) متزامنة مع مقدم الخدمة.',
      'منشور على iOS وAndroid.',
    ],
  },
  zdraft: {
    name: 'Z DRAFT',
    shortName: 'Z DRAFT',
    tagline: 'منصة ويب ذكية لصياغة ومراجعة العقود القانونية',
    category: 'منصة ويب قانونية',
    compactBadge: 'صياغة العقود القانونية · zdraft.tech',
    role: 'مهندس ويب (Next.js)',
    metrics: [
      { label: 'المنصة', value: 'Next.js Web App' },
      { label: 'القوالب', value: 'عربي / ثنائي اللغة' },
      { label: 'المخرجات', value: 'تصدير PDF تلقائي' },
    ],
    summary:
      'منصة تقنية قانونية عربية وثنائية اللغة (اسم البراند Z DRAFT من صياغة العقود Drafting) تضم معالجاً ذكياً لإنشاء العقود ومراجعتها من محامين وتصديرها بصيغة PDF.',
    myContribution: [
      'تطوير واجهة Next.js ثنائية اللغة (عربي RTL / إنجليزي LTR) لمعالج صياغة العقود متعدد الخطوات.',
      'ربط قوالب العقود القانونية بحقول ديناميكية مع مسار طلب المراجعة من محامٍ مختص.',
      'ضبط تنسيق الخطوط العربية والترويسة الرسمية لتصدير ملفات PDF جاهزة للتوقيع.',
    ],
    architectureNotes: [
      'معالج عقود شرطي متعدد الخطوات يجمع البنود والأطراف بدقة خلال دقائق.',
      'مكتبة قوالب قانونية عربية وثنائية اللغة بصياغة مهنية منظمة.',
      'مسار تصعيد لمحامٍ مرخّص مع تصدير فوري لملف PDF عالي الجودة.',
    ],
    screenCaptions: {
      'zd-1': 'بوابة Z DRAFT الذكية لصياغة العقود القانونية بالعربية والإنجليزية',
      'zd-2': 'باقات الصياغة الذاتية أو الصياغة والمراجعة عبر محامٍ معتمد',
      'zd-3': 'معالج إعداد بنود العقد ومراجعة البيانات خطوة بخطوة',
      'zd-5': 'لوحة متابعة حالة العقود وطلبات المراجعة وتصدير PDF',
    },
  },
  canary: {
    name: 'كناري (Canary)',
    shortName: 'كناري',
    tagline: 'تطبيق إعلانات مبوبة وسوق محلي للبيع والشراء في مصر',
    category: 'سوق إعلانات مبوبة',
    compactBadge: 'Google Play',
    role: 'مهندس Flutter وBackend',
    metrics: [
      { label: 'المتجر', value: 'منشور على Google Play' },
      { label: 'الخلفية', value: 'Supabase RLS + Firebase' },
      { label: 'المدفوعات', value: 'Paymob HMAC' },
    ],
    summary:
      'منصة إعلانات مبوبة عربية RTL منشورة على Google Play لبيع وشراء السيارات والعقارات والأجهزة والخدمات داخل السوق المصري. يجمع التطبيق بين Flutter وFirebase Auth وإشعارات FCM v1، ومدفوعات Paymob المحمية بالتحقق من توقيع HMAC-SHA512، وتنظيف تلقائي للإعلانات المنتهية، وقاعدة Supabase Postgres مع Row Level Security وEdge Functions لرفع الصور بروابط موقّعة.',
    myContribution: [
      'بناء واجهة Flutter عربية RTL تشمل التصنيفات، محافظات مصر، المفضلة، نشر الإعلانات بنظام المراجعة، والدردشة المباشرة بين البائع والمشتري.',
      'تطوير دوال السيرفر (Cloud Functions) للتنظيف المجدول للإعلانات المنتهية، وتكامل Paymob مع التحقق من توقيع HMAC-SHA512، وإشعارات FCM الفورية.',
      'تصميم مخطط قاعدة Supabase Postgres بـ Row Level Security (RLS) على 8 جداول مع Edge Functions تتحقق من Firebase ID Token لإصدار روابط رفع صور مؤقتة وموقّعة.',
    ],
    architectureNotes: [
      'نظام إعلانات بمراجعة مسبقة: تُنشأ الإعلانات بحالة انتظار الموافقة مع قصر القراءة العامة على الإعلانات المعتمدة وتنظيف مجدول تلقائي بعد 7 أيام.',
      'حماية مزدوجة للرفع والمدفوعات: تتحقق Edge Functions من Firebase ID Token عبر Google JWKS قبل إصدار روابط رفع موقّعة، وتتحقق Webhooks الخاصة بـ Paymob من توقيع HMAC-SHA512 بمقارنة آمنة زمنياً.',
      'قاعدة Supabase Postgres من 8 جداول تطبّق Row Level Security (RLS) عبر المستخدمين والإعلانات والمحادثات والإشعارات والبلاغات والتحليلات والإعدادات.',
    ],
    screenCaptions: {
      'canary-ui-1': 'شاشة المفضلة والإعلانات المحلية بالمحافظات المصرية مع تنويه الحذف التلقائي بعد 7 أيام',
      'canary-ui-2': 'شاشة تسجيل الدخول العربية RTL بهوية كناري عبر Firebase Auth',
      'canary-ui-3': 'قائمة الحساب والخصوصية والتحكم في كتم صوت الإشعارات',
      'canary-ui-4': 'شاشة الملف الشخصي وإدارة بيانات التواصل',
    },
  },
};

export const HOTSPOTS_AR: Record<
  string,
  { label: string; shortTag: string; detail: string }
> = {
  'tog-m-cashier': {
    label: 'شاشة كاشير POS سريعة ومرئية',
    shortTag: 'محرك الكاشير',
    detail:
      'إضافة الأصناف بلمسة واحدة مع حساب إجمالي الفاتورة لحظياً وبحث عربي فوري وتخزين محلي عبر Hive مع مزامنة تلقائية مع Cloud ERP.',
  },
  'tog-m-base': {
    label: 'تخزين Hive المحلي ومزامنة Cloud ERP',
    shortTag: 'ذاكرة Hive المحلية',
    detail:
      'يعمل بسلاسة وقت الذروة اليومية ويزامن بيانات الفروع والمطاعم والمتاجر لـ ~300 مشترك سنوي.',
  },
  'tog-m-checkout': {
    label: 'محرك إنهاء البيع وضريبة القيمة المضافة',
    shortTag: 'الضريبة وZATCA QR',
    detail:
      'يحفظ الطلب محلياً بضغطة واحدة، يحسب ضريبة 15% والخصومات، يولّد رمز ZATCA TLV QR، ويرسل أوامر الطباعة الحرارية.',
  },
  'tog-m-products': {
    label: 'واجهة الباركود ومزامنة المخزون',
    shortTag: 'مزامنة المخزون',
    detail:
      'بحث عربي فوري وإدارة مخزون بالباركود متزامنة بين أجهزة Android ونقاط بيع Windows عبر واجهات Dio REST.',
  },
  'tog-m-printers': {
    label: 'طباعة حرارية ESC/POS عبر USB وBluetooth وLAN',
    shortTag: 'كل الطابعات الحرارية',
    detail:
      'تعريف طباعة حرارية موحّد بالعربية RTL يدعم طابعات الإيصالات عبر USB وBluetooth وLAN/IP بمقاسَي 58mm و80mm وطباعة ملصقات الباركود.',
  },
  'togl-escpos': {
    label: 'طباعة حرارية ESC/POS عبر USB وBluetooth وLAN',
    shortTag: 'كل الطابعات الحرارية',
    detail:
      'طباعة إيصالات برمز ZATCA TLV Base64 QR محلياً على الجهاز عبر USB وBluetooth وLAN/IP بمقاسَي 58mm و80mm مع ملصقات الباركود بعد الدفع مباشرة.',
  },
  'togl-backup': {
    label: 'نسخ احتياطي واستعادة محلية + تقرير Z',
    shortTag: 'نسخ احتياطي واستعادة',
    detail:
      'حماية كاملة لقاعدة SQLite بالنسخ الاحتياطي والاستعادة المحلية، مع ملخص فوري للضريبة وصافي الربح والمبيعات والمرتجعات لتقارير نهاية الوردية.',
  },
  'togl-ledger': {
    label: 'كشف حساب عميل مترابط مع الطباعة',
    shortTag: 'دفتر SQLite',
    detail:
      'كشوف حسابات فورية قابلة للطباعة تجمع الأرصدة الافتتاحية وسندات القبض والصرف والفواتير والمرتجعات من جداول SQLite المحلية.',
  },
  'togl-sqlite': {
    label: 'قاعدة SQLite من 27 جدولاً بمعاملات ذرية',
    shortTag: 'معاملات SQLite ذرية',
    detail:
      'قاعدة SQLite محلية منظّمة من 27 جدولاً تضمن سلامة عمليات البيع والفواتير المعلّقة (تعليق 0/5) والمرتجعات دون فقدان بيانات ودون إنترنت.',
  },
  'togl-license': {
    label: 'الترخيص والتفعيل دون إنترنت',
    shortTag: 'الترخيص والدخول',
    detail:
      'نظام دخول محلي مقترن بشراء ترخيص وتفعيل الجهاز دون إنترنت لتعمل المتاجر بشكل مستقل تماماً عن الخوادم السحابية.',
  },
  'tog-d-win': {
    label: 'واجهة كاشير Win32 بوضع Kiosk مع Hive',
    shortTag: 'واجهة Win32',
    detail:
      'نقطة بيع Windows مبنية بـ Flutter ومهيّأة عبر window_manager للعمل اليومي بوضع Kiosk مع تخزين محلي سريع عبر Hive.',
  },
  'tog-d-escpos': {
    label: 'طباعة ESC/POS عبر USB وBluetooth وLAN',
    shortTag: 'كل الطابعات الحرارية',
    detail:
      'طباعة حرارية مباشرة بالعربية RTL عبر USB وBluetooth وLAN/IP لإيصالات 58mm و80mm وملصقات الباركود.',
  },
  'tog-d-orders': {
    label: 'مزامنة Cloud ERP متعددة الفروع',
    shortTag: 'مزامنة Cloud ERP',
    detail:
      'إدارة لحظية للطلبات الواردة متزامنة بين تطبيقات Android وقوائم الطلب الإلكترونية وأجهزة الكاشير في الفروع.',
  },
  'tog-d-reports': {
    label: 'تسوية الورديات ومركز تقارير ERP',
    shortTag: 'ملخص الدفاتر',
    detail:
      'تجميع مركزي للمبيعات اليومية والمرتجعات والمصروفات وسندات القبض والفروع والموردين وتقارير متوافقة مع ZATCA.',
  },
  'tog-d-catalog': {
    label: 'كتالوج موحّد وملصقات باركود',
    shortTag: 'الكتالوج والملصقات',
    detail:
      'إدارة المنتجات والأقسام والإضافات وشرائح الأسعار وقوالب ملصقات الباركود مع مزامنتها عبر جميع الأجهزة بـ Hive وAPIs السحابية.',
  },
  'rk-arch': {
    label: 'معمارية نظيفة مع BLoC/Cubit',
    shortTag: 'معمارية BLoC',
    detail:
      'تصفّح معارض السيارات والورش ومراكز الخدمة الموثّقة مع التقييمات وفلاتر التصنيفات وإدارة حالة منظّمة عبر BLoC/Cubit.',
  },
  'rk-dio': {
    label: 'وسيط Dio لدمج جلسة الزائر بالحساب',
    shortTag: 'دمج جلسة Dio',
    detail:
      'عميل Dio ApiClient مزوّد بـ Interceptors لإدارة جلسة التصفح كزائر ودمجها بسلاسة مع حساب المستخدم فور تسجيل الدخول.',
  },
  'rk-reels': {
    label: 'ذاكرة تخزين مؤقت على القرص لريلز الفيديو',
    shortTag: 'كاش الريلز',
    detail:
      'موجز فيديوهات قصيرة (Reels) مع تخزين مخصص على القرص وتحميل مسبق وتحرير آمن لمفكّكات الفيديو خارج الشاشة.',
  },
  'rk-map': {
    label: 'تجميع علامات الفروع على خريطة Mapbox',
    shortTag: 'تجميع Mapbox',
    detail:
      'استكشاف الفروع حسب الموقع على Mapbox مع فلاتر التصنيفات وتجميع ديناميكي للعلامات وبطاقات تفاصيل التاجر.',
  },
  'rk-overview': {
    label: 'واجهة API للتجار متعددة الفروع',
    shortTag: 'GetIt DI + بوابة',
    detail:
      'إضافة الفروع وتوثيقها وإدارة فواتيرها ذاتياً بتكامل سلس مع صفحات الاستكشاف والريلز والخريطة.',
  },
  'ms-drm': {
    label: 'حماية DRM للشاشة عبر screen_protector',
    shortTag: 'قفل DRM للشاشة',
    detail:
      'تفعيل FLAG_SECURE على Android وتمويه لقطات الشاشة على iOS لحماية الفيديوهات الطبية المدفوعة وملفات PDF.',
  },
  'ms-iap': {
    label: 'دفع Google Play وApple IAP',
    shortTag: 'المشتريات داخل التطبيق',
    detail:
      'إدارة موحّدة لفتح الكورسات والاشتراكات مع مطابقة إيصالات المتاجر الأصلية مع صلاحيات المستخدم على السيرفر.',
  },
  'ms-audio': {
    label: 'مشغّل الصوت بالخلفية عبر just_audio',
    shortTag: 'بث just_audio',
    detail:
      'تحكم كامل بتشغيل الصوت في الخلفية باستخدام just_audio مع إصدار تلقائي لشهادات PDF بعد اجتياز الاختبار.',
  },
  'ms-cert': {
    label: 'محرك شهادات PDF على جهاز المستخدم',
    shortTag: 'تصدير شهادة PDF',
    detail:
      'إنشاء فوري لملف PDF موثّق ببيانات المتعلم فور تحقيق نسبة النجاح المطلوبة في الاختبار.',
  },
  'mf-nav': {
    label: 'القائمة الجانبية والفواتير',
    shortTag: 'قائمة الحساب والطلبات',
    detail:
      'قائمة تنقل عربية RTL موحّدة تربط الطلبات النشطة وعروض الأسعار والفواتير الرقمية ورصيد المحفظة والمحادثات ومطالبات ضمان الـ 30 يوماً.',
  },
  'mf-pricing': {
    label: 'كتالوج أسعار مفصّل عبر REST API',
    shortTag: 'واجهة التسعير',
    detail:
      'عرض شفاف لأسعار خدمات الكهرباء حسب البند يتيح لأصحاب المنازل مراجعة التكلفة وتعديل الكميات قبل الحجز.',
  },
  'mf-warranty': {
    label: 'دورة حالة ضمان 30 يوماً',
    shortTag: 'نظام الضمان',
    detail:
      'ربط متكامل بين اعتماد عرض السعر والفواتير الرقمية والدفع من المحفظة وتفعيل ضمان متابعة لمدة 30 يوماً تلقائياً.',
  },
  'hg-rtc': {
    label: 'محرك مكالمات الصوت والفيديو Agora RTC',
    shortTag: 'مكالمات Agora RTC',
    detail:
      'غرف استشارات موثّقة بـ Token عبر Agora RTC مع كتم الصوت ومكبر الصوت وتبديل الكاميرا وإعادة الاتصال المرن.',
  },
  'hg-sec': {
    label: 'تثبيت شهادة SSL (Certificate Pinning)',
    shortTag: 'تثبيت SSL',
    detail:
      'تثبيت شهادة TLS لمنع التنصّت مع حفظ مشفّر لتوكن الجلسة داخل Keychain/Keystore في الجهاز.',
  },
  'hg-wallet': {
    label: 'دفتر تسويات مالية عبر REST API',
    shortTag: 'واجهة التسويات',
    detail:
      'مطابقة فورية للأرصدة تفصل بين الرصيد المتاح والتسويات المعلّقة وسجل السحوبات.',
  },
  'hg-echo': {
    label: 'محادثات لحظية بـ Socket.IO وLaravel Echo',
    shortTag: 'Socket.IO + Echo',
    detail:
      'قنوات استشارة منخفضة التأخير لمزامنة مؤشر الكتابة وإيصالات الاستلام وتنبيهات تحديث حالة القضية.',
  },
  'hg-pin': {
    label: 'خزنة حفظ آمنة عبر Flutter Secure Storage',
    shortTag: 'تخزين آمن',
    detail:
      'تنزيل محمي للمستندات القانونية وبيانات الاستشارات الموثّقة ضد الشهادات المثبّتة.',
  },
  'gr-maps': {
    label: 'مسارات Google Maps وحساب وقت الوصول ETA',
    shortTag: 'مسارات الخرائط',
    detail:
      'رسم ديناميكي للمسارات وإعادة حساب وقت الوصول المتوقع مع تنبيهات OneSignal وتسوية المدفوعات عبر Razorpay.',
  },
  'gr-rider': {
    label: 'حالة الرحلة الحية عبر Socket.IO',
    shortTag: 'رحلة حية Socket.IO',
    detail:
      'واجهة حجز موحّدة تدعم المشاوير الفورية والسفر بين المدن والإيجار بالساعة وتوصيل الطرود عبر اتصالات حية.',
  },
  'gr-instant': {
    label: 'تحديد العنوان وحساب الأجرة التقديرية',
    shortTag: 'تقدير الأجرة',
    detail:
      'تحديد نقطة الانطلاق بالـ GPS مع اختيار فئة السيارة وعرض الأجرة المحسوبة من السيرفر مباشرة.',
  },
  'gr-intercity': {
    label: 'قواعد وتعرفة السفر بين المدن',
    shortTag: 'قواعد بين المدن',
    detail:
      'شرائح تسعير مخصصة للرحلات بين المدن مع التحقق من نقطتَي الانطلاق والوصول وعدد الركاب.',
  },
  'gr-rental': {
    label: 'محرك تسعير الإيجار بالساعة',
    shortTag: 'تعرفة الإيجار',
    detail:
      'حجز المركبات لفترات زمنية محددة مع خيار حدود المدينة ومعاينة فورية للسعر الإجمالي.',
  },
  'gc-gps': {
    label: 'بث موقع GPS في الواجهة والخلفية',
    shortTag: 'GPS في الخلفية',
    detail:
      'تدفق مستمر من Geolocator يرسل تحديثات موقع الكابتن لحظياً إلى قنوات التوزيع أثناء الرحلات.',
  },
  'gc-socket': {
    label: 'عروض الرحلات والتوزيع عبر Socket.IO',
    shortTag: 'توزيع Socket.IO',
    detail:
      'دورة حياة ثنائية الاتجاه للرحلة عبر Socket.IO لمزامنة طلبات المشاوير والسحب للقبول واحتساب مستحقات الإتمام.',
  },
  'gc-wallet': {
    label: 'دفتر العمولات والنقدية',
    shortTag: 'دفتر المحفظة',
    detail:
      'يفصل بين إجمالي الكاش المحصّل ورسوم المنصة وصافي أرباح الكابتن القابلة للسحب لكل رحلة.',
  },
  'di-dual': {
    label: 'تطبيقا المندوب والتاجر بـ Flutter',
    shortTag: 'باركود + إثبات تسليم',
    detail:
      'تطبيقان مخصصان للمندوب والتاجر لإدارة مسح الباركود وتأكيد الاستلام وإيصالات عهدة الدفع عند الاستلام (COD).',
  },
  'di-hive': {
    label: 'طابور Hive دون إنترنت + منع تزييف GPS',
    shortTag: 'طابور Hive المحلي',
    detail:
      'يعيد طابور Hive المحلي إرسال أحداث الشحنات فور عودة الاتصال بينما يمنع Anti-Mock-GPS تزوير موقع التسليم.',
  },
  'di-ledger': {
    label: 'دفتر COD بدون احتساب مزدوج',
    shortTag: 'دفتر عهدة COD',
    detail:
      'دفتر عهدة للتحصيل عند الاستلام يمنع الاحتساب المزدوج ويفصل بين الكاش بيد المندوب ومستحقات التجار والإقفال الشهري.',
  },
  'di-ops': {
    label: 'طابور توزيع المسارات ومراقبة SLA',
    shortTag: 'مراقبة SLA التوزيع',
    detail:
      'يتابع الشحنات العالقة وتحويل المسارات ومؤقتات التزام المناديب بالـ SLA في الوقت الفعلي.',
  },
  'di-ship': {
    label: 'مسار مزامنة الباركود وExcel',
    shortTag: 'مزامنة Excel',
    detail:
      'عرض سريع ومقسّم لصفحات الشحنات الكثيفة مع الاستيراد المجمّع والتصفية ومطابقة تحصيلات COD.',
  },
  'di-acct': {
    label: 'محرك تسويات آمن للعكس المحاسبي',
    shortTag: 'تسويات ذرية',
    detail:
      'يفصل بين عهدة الكاش وأرصدة التجار والعمولات وقيود العكس مع سجل تدقيق محاسبي كامل.',
  },
  'da-rtl': {
    label: 'مزامنة مباشرة مع TOG ERP وPOS',
    shortTag: 'مزامنة TOG ERP',
    detail:
      'تطبيق متجر متكامل مع منظومة TOG ERP وPOS من منارة العصر — تتحدث القوائم والأصناف والأسعار مباشرة مع تخصيص الوجبات بالعربية RTL.',
  },
  'da-order': {
    label: 'حاسبة تسعير الإضافات والخيارات',
    shortTag: 'محرك حالة السلة',
    detail:
      'حساب فوري لأسعار الإضافات والتحكم في الكميات والمجموع الفرعي بمزامنة مباشرة مع السلة.',
  },
  'da-track': {
    label: 'ربط توجيه الطلبات إلى نقطة البيع',
    shortTag: 'واجهة مزامنة الطلبات',
    detail:
      'تصل طلبات العملاء مباشرة إلى منظومة TOG ERP وPOS مع توجيه الاستلام من الفرع أو التوصيل للعنوان.',
  },
  'da-cart': {
    label: 'حساب الضريبة والخصومات عند الدفع',
    shortTag: 'محرك حساب الضريبة',
    detail:
      'ملخص فاتورة واضح يوضح الحجم والمقبلات والخصومات وإجمالي ضريبة القيمة المضافة النهائي.',
  },
  'mt-compare': {
    label: 'محرك تصفية المكاتب المعتمدة',
    shortTag: 'ترتيب المقيّمين',
    detail:
      'مقارنة منظّمة بين مكاتب التقييم العقاري المعتمدة حسب سرعة الاستجابة والتقييم ونطاق المعاينة.',
  },
  'mt-orders': {
    label: 'دورة حياة طلب المعاينة والتقييم',
    shortTag: 'نظام المعاينة',
    detail:
      'تتبع مواعيد المعاينة والرسوم المعروضة وتسليم التقارير للأراضي والشقق والفلل.',
  },
  'mt-roles': {
    label: 'توجيه الصلاحيات حسب نوع الحساب',
    shortTag: 'توجيه RBAC',
    detail:
      'فصل واضح بين مسارات ملّاك العقارات ومكاتب التقييم المعتمدة بحيث يدخل كل طرف إلى سير عمله المخصص.',
  },
  'mt-auth': {
    label: 'جلسة توثيق الهاتف عبر OTP',
    shortTag: 'توثيق OTP',
    detail:
      'تسجيل دخول سريع وموثّق برقم الهاتف لحماية مستندات العقارات وطلبات التقييم.',
  },
  'zn-bookings': {
    label: 'دورة حجز ثنائية الطرف',
    shortTag: 'نظام الحجوزات',
    detail:
      'تربط طلبات الحجز من العميل مباشرة بتأكيد مزوّد الخدمة ومتابعة التنفيذ والإنجاز.',
  },
  'zn-cat': {
    label: 'واجهة API لإدارة عمليات المزوّد',
    shortTag: 'واجهة المزوّد',
    detail:
      'وصول سريع للخدمات والحجوزات ومواعيد التوفر والدعم الفني داخل واجهة عربية متكاملة.',
  },
  'zn-schedule': {
    label: 'محرك جدولة الورديات والاستراحات',
    shortTag: 'توافر المواعيد',
    detail:
      'ضبط الورديات الأسبوعية وأيام الإجازة وفترات الاستراحة بمزامنة مباشرة مع مواعيد الحجز للعملاء.',
  },
  'bub-filter': {
    label: 'نظام فلاتر متعدد عبر BLoC',
    shortTag: 'فلاتر BLoC',
    detail:
      'تدفق فلاتر تفاعلي يجمع بين نطاق الموقع وشرائح التقييم والمفضلة والمقارنة جنباً إلى جنب.',
  },
  'bub-flow': {
    label: 'حجز قائم على الموافقة المسبقة',
    shortTag: 'حجز بالموافقة',
    detail:
      'يمنع الحجز المزدوج باشتراط موافقة الصالون الصريحة على الموعد قبل تحويل الطلب إلى حالة الدفع.',
  },
  'bub-sync': {
    label: 'إشعارات FCM ومطابقة المواعيد',
    shortTag: 'مزامنة FCM',
    detail:
      'تنبيهات Firebase الفورية ومطابقة مواعيد التقويم متزامنة مباشرة مع لوحة موظفي مزوّد الخدمة.',
  },
  'zd-wizard': {
    label: 'معالج بنود شرطي ديناميكي',
    shortTag: 'معالج العقود',
    detail:
      'منشئ بنود ديناميكي يرشد المؤسسين والفرق لإدخال بيانات قانونية صحيحة خلال دقائق.',
  },
  'zd-templates': {
    label: 'محرك قوالب عربية وثنائية اللغة RTL',
    shortTag: 'محرك القوالب',
    detail:
      'قوالب قانونية منظّمة بالعربية وثنائية اللغة تُملأ ديناميكياً من بيانات النموذج بعد التحقق منها.',
  },
  'zd-services': {
    label: 'توجيه قانوني من 3 مستويات',
    shortTag: 'مسار المراجعة',
    detail:
      'يدعم الصياغة الذاتية الآلية والصياغة المخصصة عبر محامٍ والمراجعة السريعة للعقود الحالية.',
  },
  'zd-audit': {
    label: 'تصعيد لمحامٍ وواجهة تصدير PDF',
    shortTag: 'واجهة تصدير PDF',
    detail:
      'تصعيد بضغطة واحدة إلى محامين مرخّصين مع إنشاء ملف PDF عالي الجودة جاهز للتوقيع.',
  },
  'zd-pdf': {
    label: 'محرك تصيير PDF عربي RTL',
    shortTag: 'تصيير PDF عربي',
    detail:
      'تنسيق ثابت للخطوط العربية RTL والترويسة الرسمية داخل ملفات العقود المصدّرة بصيغة PDF.',
  },
  'cn-expiry': {
    label: 'تنظيف تلقائي للإعلانات المنتهية',
    shortTag: 'تنظيف مجدول',
    detail:
      'دالة سحابية مجدولة تحذف الإعلانات المعتمدة المنتهية صلاحيتها تلقائياً للحفاظ على حداثة عروض السوق.',
  },
  'cn-rls': {
    label: 'إعلانات محمية بـ Supabase RLS',
    shortTag: 'Supabase RLS',
    detail:
      'تعرض الإعلانات التصنيف والمحافظة والسعر بالجنيه وعدد المشاهدات مع عزل تعديل المالك وقصر القراءة العامة على الإعلانات المعتمدة.',
  },
  'cn-auth': {
    label: 'مصادقة Firebase والتحقق عبر JWKS',
    shortTag: 'Firebase JWT',
    detail:
      'يسجّل المستخدم الدخول عبر Firebase Auth، وتتحقق Edge Functions من الـ ID Token عبر Google JWKS قبل إصدار روابط رفع صور مؤقتة وموقّعة.',
  },
  'cn-fcm': {
    label: 'إشعارات FCM والتحكم في الصوت',
    shortTag: 'FCM v1 Push',
    detail:
      'إرسال إشعارات فورية عبر Firebase Cloud Messaging وSupabase Edge Functions مع خيار كتم صوت الإشعارات للمستخدم.',
  },
  'cn-profile': {
    label: 'مدفوعات Paymob موثّقة بـ HMAC',
    shortTag: 'Paymob Webhook',
    detail:
      'شحن رصيد إدارة الإعلانات عبر Paymob مع تحقق سيرفر-سايد من توقيع HMAC-SHA512 بمقارنة آمنة ضد هجمات التوقيت.',
  },
};

export function getLocalizedProject(project: Project, lang: Lang): Project {
  if (lang === 'en') return project;
  const ar = PROJECTS_AR[project.id];
  if (!ar) return project;

  const localizeHotspots = (hotspots: Hotspot[]): Hotspot[] =>
    hotspots.map((spot) => {
      const hsAr = HOTSPOTS_AR[spot.id];
      if (!hsAr) return spot;
      return {
        ...spot,
        label: hsAr.label,
        shortTag: hsAr.shortTag,
        detail: hsAr.detail,
      };
    });

  const localizedScreens = project.screens.map((scr) => ({
    ...scr,
    caption: ar.screenCaptions?.[scr.id] ?? scr.caption,
    hotspots: localizeHotspots(scr.hotspots),
  }));

  const localizedStageViews = project.stageViews?.map((view) => {
    const viewAr = ar.stageViews?.[view.id];
    if (!viewAr) {
      return {
        ...view,
        screens: view.screens.map((scr) => ({
          ...scr,
          hotspots: localizeHotspots(scr.hotspots),
        })),
      };
    }
    return {
      ...view,
      label: viewAr.label ?? view.label,
      name: viewAr.name ?? view.name,
      tagline: viewAr.tagline ?? view.tagline,
      statusBarNote: viewAr.statusBarNote ?? view.statusBarNote,
      screens: view.screens.map((scr) => ({
        ...scr,
        caption: viewAr.screenCaptions?.[scr.id] ?? scr.caption,
        hotspots: localizeHotspots(scr.hotspots),
      })),
    };
  });

  return {
    ...project,
    name: ar.name ?? project.name,
    shortName: ar.shortName ?? project.shortName,
    tagline: ar.tagline,
    category: ar.category,
    role: ar.role,
    compactBadge: ar.compactBadge ?? project.compactBadge,
    distributionBadge: ar.distributionBadge ?? project.distributionBadge,
    metrics: ar.metrics,
    summary: ar.summary,
    myContribution: ar.myContribution,
    architectureNotes: ar.architectureNotes,
    screens: localizedScreens,
    stageViews: localizedStageViews,
  };
}
