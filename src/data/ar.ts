import type { Lang } from '@/context/LanguageContext';
import type { Project } from './projects';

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
        '13 shipped products across Android, iOS, Windows, and Web — including a POS ecosystem serving ~300 annual business subscribers.',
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
        '13 منتجاً فعلياً على Android وiOS وWindows والويب — منها منظومة طوق لنقاط البيع التي تخدم ~300 نشاط تجاري مشترك سنوياً.',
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
  { value: '13', label: 'منتجاً منشوراً' },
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
};

export function getLocalizedProject(project: Project, lang: Lang): Project {
  if (lang === 'en') return project;
  const ar = PROJECTS_AR[project.id];
  if (!ar) return project;

  const localizedScreens = project.screens.map((scr) => ({
    ...scr,
    caption: ar.screenCaptions?.[scr.id] ?? scr.caption,
  }));

  const localizedStageViews = project.stageViews?.map((view) => {
    const viewAr = ar.stageViews?.[view.id];
    if (!viewAr) return view;
    return {
      ...view,
      label: viewAr.label ?? view.label,
      name: viewAr.name ?? view.name,
      tagline: viewAr.tagline ?? view.tagline,
      statusBarNote: viewAr.statusBarNote ?? view.statusBarNote,
      screens: view.screens.map((scr) => ({
        ...scr,
        caption: viewAr.screenCaptions?.[scr.id] ?? scr.caption,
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
