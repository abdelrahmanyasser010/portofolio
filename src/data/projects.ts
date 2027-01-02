export type ProjectType = 'mobile' | 'desktop' | 'web';

export interface Hotspot {
  id: string;
  label: string;
  shortTag: string;
  detail: string;
  /** Percentage coordinates inside the screenshot viewport */
  x: number;
  y: number;
}

export interface ProjectScreen {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Natural image aspect ratio hints so hotspot pins stay aligned */
  naturalWidth: number;
  naturalHeight: number;
  fit?: 'contain' | 'cover';
  /** Optional viewport background color for contain mode (matches light/dark UI themes) */
  viewportBg?: string;
  hotspots: Hotspot[];
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'play' | 'apple' | 'microsoft' | 'web';
}

export interface ProjectStageView {
  id: string;
  label: string;
  type: ProjectType;
  iconKind?: 'mobile' | 'offline' | 'desktop' | 'web';
  name?: string;
  tagline?: string;
  summary?: string;
  urlDisplay?: string;
  statusBarNote?: string;
  screens: ProjectScreen[];
  links?: ProjectLink[];
}

export interface Project {
  id: string;
  name: string;
  shortName?: string;
  monogram: string;
  tagline: string;
  category: string;
  type: ProjectType;
  platforms: ProjectType[];
  featured?: boolean;
  compactBadge?: string;
  stageViews?: ProjectStageView[];
  brandColor: string;
  glowClass: string;
  accentBgClass: string;
  role: string;
  period?: string;
  urlDisplay?: string;
  distributionBadge?: string;
  metrics: { label: string; value: string }[];
  summary: string;
  myContribution: string[];
  architectureNotes: string[];
  tech: string[];
  iconImage?: string;
  /** Optional wide landscape image for Bento Grid preview cards */
  bentoImage?: string;
  /** Optional background color for Bento Grid preview cards */
  bentoBg?: string;
  /** Optional fit mode for Bento Grid preview cards */
  bentoFit?: 'cover' | 'contain';
  screens: ProjectScreen[];
  links: ProjectLink[];
}

export const PROFILE = {
  brand: 'AY.',
  name: 'Abdelrahman Yasser',
  title: 'Software Engineer',
  location: 'Cairo, Egypt',
  email: 'aboud.yasser901@gmail.com',
  whatsappUrl: 'https://wa.me/201023817658',
  cvUrl: '/Abdelrahman-Yasser-CV.pdf',
  linkedin: 'https://www.linkedin.com/in/abdelrahman-yasser-749ab5222/',
  github: 'https://github.com/abdelrahmanyasser010',
  avatar: '/assets/abdelrahman-yasser-studio-2x.webp',
  pitch:
    'I build POS & ERP systems and mobile apps that keep working offline — and sync when the connection returns.',
  supportLine:
    '14 shipped products across Android, iOS, Windows, and Web — including a POS ecosystem serving ~300 annual business subscribers.',
};

export const HERO_STATS = [
  { value: '3+', label: 'Years Experience' },
  { value: '14', label: 'Shipped Products' },
  { value: '4', label: 'Platforms' },
  { value: '~300', label: 'POS Subscribers' },
];

export const EXPERIENCE = [
  {
    role: 'Software Engineer · POS & ERP Systems',
    company: 'Manarat Elasr',
    type: 'Full Time · Remote',
    period: 'Oct 2023 – Present',
    bullets: [
      'Built and maintained the TOG POS & ERP ecosystem (~300 annual business subscribers) across Android cloud cashier, standalone offline edition, and Windows Desktop.',
      'Connected stores, sales, inventory, orders, and accounting with Hive cloud sync, ZATCA e-invoicing, and Arabic RTL ESC/POS thermal printing (USB / Bluetooth / LAN).',
      'Delivered the standalone offline POS edition (TOG Local — 27 SQLite tables, Backup & Restore, Offline Licensing) alongside the Microsoft Store Windows desktop POS release.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Believe Agency',
    type: 'Part Time · Parallel',
    period: 'Nov 2025 – Aug 2026',
    bullets: [
      'Engineered live Agora RTC audio/video consultation calls, Socket.IO & Laravel Echo real-time chat, and SSL certificate pinning for Hogga (Oman legal-tech app).',
      'Built reactive BLoC multi-filter discovery and approval-first booking state machines for BÜB (beauty salon & clinic marketplace across iOS & Android).',
      'Connected Flutter clients with provider back-office REST APIs and admin dashboards for bookings, legal consultations, staff schedules, and reporting.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor’s Degree in Information Systems',
    faculty: 'Faculty of Computers and Information, Beni-Suef University',
    period: '2018 – 2023',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Core & Platforms',
    items: ['Dart', 'Flutter (Android, iOS, Windows, Web)', 'Next.js', 'TypeScript'],
  },
  {
    category: 'Architecture & State',
    items: ['Clean Architecture', 'MVVM', 'BLoC / Cubit', 'Provider', 'GetX', 'GetIt DI', 'In-App Purchases'],
  },
  {
    category: 'Backend & Realtime',
    items: ['REST APIs / Dio', 'Firebase (FCM, Firestore)', 'Socket.IO', 'Laravel Echo / Pusher', 'Agora RTC'],
  },
  {
    category: 'Storage & Maps',
    items: ['SQLite (Offline-First)', 'Hive Offline Queue', 'Mapbox', 'Google Maps', 'Background GPS'],
  },
  {
    category: 'POS & Hardware',
    items: ['Windows Desktop', 'ESC/POS Thermal Printers (USB/BT/LAN)', 'ZATCA TLV QR', 'Barcode & Label Printing', 'Local Backup & Restore'],
  },
  {
    category: 'Quality & Security',
    items: ['DRM (screen_protector)', 'SSL Certificate Pinning', 'Flutter Secure Storage', 'Git & GitHub Actions', 'Unit & Widget Testing'],
  },
];

export const LANGUAGES = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Professional' },
];

export const PROJECTS: Project[] = [
  {
    id: 'tog',
    name: 'TOG POS & ERP Ecosystem',
    shortName: 'TOG',
    monogram: 'TG',
    tagline: 'Cloud Mobile · Offline SQLite · Windows POS',
    category: 'Mobile · Offline SQLite · Windows POS',
    type: 'mobile',
    platforms: ['mobile', 'desktop'],
    featured: true,
    brandColor: '#F59E0B',
    glowClass: 'from-amber-500/20 via-orange-500/10 to-transparent',
    accentBgClass: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    role: 'Software Engineer · POS & ERP Systems · Manarat Elasr',
    period: 'Oct 2023 – Present',
    urlDisplay: 'com.manaratalasr.apps.tog1_3',
    iconImage: '/assets/icons/tog.webp',
    bentoImage: '/assets/work/tog-online-ui-1.webp',
    bentoBg: '#14171C',
    bentoFit: 'contain',
    metrics: [
      { label: 'Active Base', value: '~300 Annual Subscribers' },
      { label: 'Editions', value: 'Cloud · Offline · Win' },
      { label: 'Printing', value: 'USB / Bluetooth / LAN' },
    ],
    summary:
      'Complete retail and hospitality POS & ERP suite shipped in three dedicated editions: Cloud Mobile & Windows POS powered by Hive local cache + real-time Cloud ERP sync, plus standalone offline SQLite (طوق المحلي) built on 27 tables with Backup & Restore and Offline Licensing. All editions support ZATCA e-invoicing and Arabic RTL thermal printing over USB, Bluetooth, and LAN/IP.',
    myContribution: [
      'Built Cloud Mobile (Android) and Microsoft Store Windows POS using Hive local caching and automatic Cloud ERP sync for ~300 annual subscribers.',
      'Architected the standalone offline edition (طوق المحلي) from scratch on a normalized 27-table SQLite schema with atomic transactions, Backup & Restore, and offline licensing.',
      'Engineered unified Arabic RTL ESC/POS thermal receipt & barcode label printing across USB, Bluetooth, and LAN/IP interfaces (58mm/80mm + Sunmi V2s) with ZATCA TLV Base64 QR encoding.',
    ],
    architectureNotes: [
      'Cloud Mobile & Windows POS: Hive local caching paired with automatic Cloud ERP sync for multi-branch sales, inventory, orders, and accounting.',
      'Offline SQLite (طوق المحلي): standalone 27-table SQLite schema guaranteeing atomic sales, held invoices, returns, customer ledgers, local Backup & Restore, and device licensing.',
      'Unified Printing Matrix: Arabic RTL ESC/POS receipts & barcode labels across USB, Bluetooth, and LAN/IP (58mm/80mm) plus on-device ZATCA TLV Base64 QR generation.',
    ],
    tech: ['Flutter', 'Windows Desktop', 'Hive', 'SQLite (27 Tables)', 'ESC/POS (USB/BT/LAN)', 'ZATCA TLV QR', 'Backup & Restore', 'Offline Licensing'],
    screens: [
      {
        id: 'tog-online-ui-1',
        src: '/assets/work/tog-online-ui-1.webp',
        alt: 'TOG Cloud Mobile live café POS cashier grid with active invoice and quick checkout',
        caption: 'Live mobile POS cashier: active invoice, visual product grid & instant checkout',
        naturalWidth: 720,
        naturalHeight: 1536,
        fit: 'cover',
        hotspots: [
          {
            id: 'tog-m-cashier',
            label: 'Fast Visual POS Checkout',
            shortTag: 'Cashier Engine',
            detail:
              'Single-tap item entry with live invoice totals, instant Arabic search, and Hive local caching synced automatically to Cloud ERP.',
            x: 50,
            y: 22,
          },
          {
            id: 'tog-m-base',
            label: 'Hive Cache + Cloud ERP Sync',
            shortTag: 'Hive Local Cache',
            detail:
              'Works smoothly during daily rush hours and syncs multi-branch retail & hospitality data for ~300 annual subscribers.',
            x: 50,
            y: 62,
          },
        ],
      },
      {
        id: 'tog-online-checkout',
        src: '/assets/work/tog-local-ui-2.webp',
        alt: 'TOG updated checkout invoice screen with 15% VAT breakdown',
        caption: 'Updated checkout invoice with live 15% VAT & ZATCA TLV QR',
        naturalWidth: 540,
        naturalHeight: 1192,
        fit: 'cover',
        hotspots: [
          {
            id: 'tog-m-checkout',
            label: 'Cloud ERP Checkout & VAT Engine',
            shortTag: 'VAT & ZATCA QR',
            detail:
              'Single-tap checkout caches orders locally, computes 15% VAT with discount breakdowns, generates ZATCA TLV QR, and dispatches thermal print queues.',
            x: 50,
            y: 76,
          },
        ],
      },
      {
        id: 'tog-online-ui-3',
        src: '/assets/work/tog-online-ui-3.webp',
        alt: 'TOG Online searchable product catalog and pricing screen',
        caption: 'Searchable cloud product catalog, stock & instant pricing',
        naturalWidth: 720,
        naturalHeight: 1536,
        fit: 'cover',
        hotspots: [
          {
            id: 'tog-m-products',
            label: 'Barcode & Stock Sync API',
            shortTag: 'Inventory Sync',
            detail:
              'Instant Arabic lookup and barcode stock management synced between Android handhelds and Windows terminals via Dio REST APIs.',
            x: 50,
            y: 38,
          },
        ],
      },
      {
        id: 'tog-online-ui-4',
        src: '/assets/work/tog-online-ui-4.webp',
        alt: 'TOG Online thermal printer setup for USB, Bluetooth, and LAN',
        caption: 'Thermal printer hub supporting USB, Bluetooth & LAN/IP (58/80mm)',
        naturalWidth: 720,
        naturalHeight: 1536,
        fit: 'cover',
        hotspots: [
          {
            id: 'tog-m-printers',
            label: 'USB / Bluetooth / LAN ESC/POS',
            shortTag: 'All Thermal Printers',
            detail:
              'Unified Arabic RTL thermal printing driver covering USB, Bluetooth, and LAN/IP receipt printers (58mm/80mm) plus barcode label printing.',
            x: 50,
            y: 44,
          },
        ],
      },
    ],
    stageViews: [
      {
        id: 'cloud-mobile',
        label: 'Cloud Mobile',
        type: 'mobile',
        iconKind: 'mobile',
        name: 'TOG Cloud Mobile',
        tagline: 'Hive local cache + Cloud ERP sync · USB/BT/LAN thermal printers',
        urlDisplay: 'com.manaratalasr.apps.tog1_3',
        links: [
          {
            label: 'Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.manaratalasr.apps.tog1_3',
            kind: 'play',
          },
        ],
        screens: [
          {
            id: 'tog-online-ui-1',
            src: '/assets/work/tog-online-ui-1.webp',
            alt: 'TOG Cloud Mobile live café POS cashier grid with active invoice and quick checkout',
            caption: 'Live mobile POS cashier: active invoice, visual product grid & instant checkout',
            naturalWidth: 720,
            naturalHeight: 1536,
            fit: 'cover',
            hotspots: [
              {
                id: 'tog-m-cashier',
                label: 'Fast Visual POS Checkout',
                shortTag: 'Cashier Engine',
                detail:
                  'Single-tap item entry with live invoice totals, instant Arabic search, and Hive local caching synced automatically to Cloud ERP.',
                x: 50,
                y: 22,
              },
              {
                id: 'tog-m-base',
                label: 'Hive Cache + Cloud ERP Sync',
                shortTag: 'Hive Local Cache',
                detail:
                  'Works smoothly during daily rush hours and syncs multi-branch retail & hospitality data for ~300 annual subscribers.',
                x: 50,
                y: 62,
              },
            ],
          },
          {
            id: 'tog-online-checkout',
            src: '/assets/work/tog-local-ui-2.webp',
            alt: 'TOG updated checkout invoice screen with 15% VAT breakdown',
            caption: 'Updated checkout invoice with live 15% VAT & ZATCA TLV QR',
            naturalWidth: 540,
            naturalHeight: 1192,
            fit: 'cover',
            hotspots: [
              {
                id: 'tog-m-checkout',
                label: 'Cloud ERP Checkout & VAT Engine',
                shortTag: 'VAT & ZATCA QR',
                detail:
                  'Single-tap checkout caches orders locally, computes 15% VAT with discount breakdowns, generates ZATCA TLV QR, and dispatches thermal print queues.',
                x: 50,
                y: 76,
              },
            ],
          },
          {
            id: 'tog-online-ui-3',
            src: '/assets/work/tog-online-ui-3.webp',
            alt: 'TOG Online searchable product catalog and pricing screen',
            caption: 'Searchable cloud product catalog, stock & instant pricing',
            naturalWidth: 720,
            naturalHeight: 1536,
            fit: 'cover',
            hotspots: [
              {
                id: 'tog-m-products',
                label: 'Barcode & Stock Sync API',
                shortTag: 'Inventory Sync',
                detail:
                  'Instant Arabic lookup and barcode stock management synced between Android handhelds and Windows terminals via Dio REST APIs.',
                x: 50,
                y: 38,
              },
            ],
          },
          {
            id: 'tog-online-ui-4',
            src: '/assets/work/tog-online-ui-4.webp',
            alt: 'TOG Online thermal printer setup for USB, Bluetooth, and LAN',
            caption: 'Thermal printer hub supporting USB, Bluetooth & LAN/IP (58/80mm)',
            naturalWidth: 720,
            naturalHeight: 1536,
            fit: 'cover',
            hotspots: [
              {
                id: 'tog-m-printers',
                label: 'USB / Bluetooth / LAN ESC/POS',
                shortTag: 'All Thermal Printers',
                detail:
                  'Unified Arabic RTL thermal printing driver covering USB, Bluetooth, and LAN/IP receipt printers (58mm/80mm) plus barcode label printing.',
                x: 50,
                y: 44,
              },
            ],
          },
        ],
      },
      {
        id: 'offline-sqlite',
        label: 'Offline SQLite',
        type: 'mobile',
        iconKind: 'offline',
        name: 'TOG Local · طوق المحلي',
        tagline: 'Works fully offline on 27-table SQLite · Backup & Restore · USB/BT/LAN Printers',
        urlDisplay: 'com.manarat.offline.tog1.offline',
        links: [
          {
            label: 'Google Play (Offline)',
            url: 'https://play.google.com/store/apps/details?id=com.manarat.offline.tog1.offline&hl=ar',
            kind: 'play',
          },
        ],
        screens: [
          {
            id: 'tog-local-ui-2',
            src: '/assets/work/tog-local-ui-2.webp',
            alt: 'TOG Local offline invoice checkout with 15% VAT breakdown',
            caption: 'Atomic offline checkout invoice with live 15% VAT & ZATCA TLV QR',
            naturalWidth: 540,
            naturalHeight: 1192,
            fit: 'cover',
            hotspots: [
              {
                id: 'togl-escpos',
                label: 'USB / Bluetooth / LAN ESC/POS',
                shortTag: 'All Thermal Printers',
                detail:
                  'On-device ZATCA TLV Base64 QR receipt printing over USB, Bluetooth, and LAN/IP (58mm/80mm + barcode labels) directly after checkout.',
                x: 50,
                y: 78,
              },
            ],
          },
          {
            id: 'tog-local-ui-3',
            src: '/assets/work/tog-local-ui-3.webp',
            alt: 'TOG Local sales movement, tax, and profit analytics screen',
            caption: 'On-device sales movement, tax, profits & Z-Report analytics',
            naturalWidth: 540,
            naturalHeight: 1192,
            fit: 'cover',
            hotspots: [
              {
                id: 'togl-backup',
                label: 'Local Backup & Restore + Z-Report',
                shortTag: 'Backup & Restore',
                detail:
                  'Full local SQLite backup/restore safeguard alongside instant tax, net profit, sales, and return rollups for shift Z-Reports.',
                x: 50,
                y: 44,
              },
            ],
          },
          {
            id: 'tog-local-ui-4',
            src: '/assets/work/tog-local-ui-4.webp',
            alt: 'TOG Local customer account statement and debt ledger screen',
            caption: 'Offline customer account statements, vouchers & debt ledger',
            naturalWidth: 540,
            naturalHeight: 1192,
            fit: 'cover',
            hotspots: [
              {
                id: 'togl-ledger',
                label: 'Atomic Customer Ledger & Print',
                shortTag: 'SQLite Ledger',
                detail:
                  'Instant printable statements aggregating opening balances, receipts, payment vouchers, invoices, and returns from local SQLite tables.',
                x: 50,
                y: 46,
              },
            ],
          },
          {
            id: 'tog-local-ui-1',
            src: '/assets/work/tog-local-ui-1.webp',
            alt: 'TOG Local updated offline POS terminal screen with held invoices',
            caption: 'TOG Local (طوق المحلي) · 27-table SQLite POS with held invoice queue',
            naturalWidth: 540,
            naturalHeight: 1192,
            fit: 'cover',
            hotspots: [
              {
                id: 'togl-sqlite',
                label: '27-Table SQLite Atomic Tx',
                shortTag: 'SQLite Atomic Tx',
                detail:
                  'Normalized 27-table local SQLite database guaranteeing atomic sales, held invoices (تعليق 0/5), returns, and zero data loss without internet.',
                x: 50,
                y: 20,
              },
              {
                id: 'togl-license',
                label: 'Offline Licensing & Activation',
                shortTag: 'License & Auth',
                detail:
                  'Local login flow paired with offline license purchase and device activation so stores operate independently of cloud servers.',
                x: 50,
                y: 52,
              },
            ],
          },
        ],
      },
      {
        id: 'windows-pos',
        label: 'Windows POS',
        type: 'desktop',
        iconKind: 'desktop',
        name: 'TOG Windows POS',
        tagline: 'Hive local cache + Cloud ERP sync · ZATCA e-invoicing · USB/BT/LAN Printers',
        urlDisplay: 'TOG POS Terminal · Windows x64',
        statusBarNote: 'Hive Cache · Cloud Sync · OK',
        links: [
          {
            label: 'Microsoft Store',
            url: 'https://apps.microsoft.com/detail/9NH0SMSJ01F1?hl=en-us&gl=EG&ocid=pdpshare',
            kind: 'microsoft',
          },
        ],
        screens: [
          {
            id: 'tog-win-1',
            src: '/assets/work/tog-win-1.webp',
            alt: 'TOG Online real Windows Desktop POS cashier terminal',
            caption: 'Real Windows POS terminal: live cart, product grid & quick checkout',
            naturalWidth: 1600,
            naturalHeight: 830,
            fit: 'contain',
            viewportBg: '#F6F7F8',
            hotspots: [
              {
                id: 'tog-d-win',
                label: 'Win32 Kiosk Shell & Hive Cache',
                shortTag: 'Win32 Shell',
                detail:
                  'Production Flutter Windows cashier terminal tuned with window_manager for kiosk-ready daily operations and Hive local caching.',
                x: 24,
                y: 36,
              },
              {
                id: 'tog-d-escpos',
                label: 'ESC/POS USB / Bluetooth / LAN',
                shortTag: 'All Thermal Printers',
                detail:
                  'Direct Arabic RTL thermal printing over USB, Bluetooth, and LAN/IP for 58mm/80mm receipts and barcode labels.',
                x: 72,
                y: 78,
              },
            ],
          },
          {
            id: 'tog-win-2',
            src: '/assets/work/tog-win-2.webp',
            alt: 'TOG Online Windows POS live orders queue drawer',
            caption: 'Live orders & kitchen queue drawer alongside active checkout',
            naturalWidth: 1600,
            naturalHeight: 830,
            fit: 'contain',
            viewportBg: '#F6F7F8',
            hotspots: [
              {
                id: 'tog-d-orders',
                label: 'Multi-Branch Cloud ERP Sync',
                shortTag: 'Cloud ERP Sync',
                detail:
                  'Real-time incoming order management synchronized with Android apps, storefront menus, and branch cashier terminals.',
                x: 78,
                y: 44,
              },
            ],
          },
          {
            id: 'tog-win-3',
            src: '/assets/work/tog-win-3.webp',
            alt: 'TOG Online Windows POS daily summary dashboard and ERP navigation',
            caption: 'Daily sales summary & full cloud ERP operations hub',
            naturalWidth: 1600,
            naturalHeight: 830,
            fit: 'contain',
            viewportBg: '#FAF9F6',
            hotspots: [
              {
                id: 'tog-d-reports',
                label: 'Shift Reconciliation & ERP Hub',
                shortTag: 'Ledger Summary',
                detail:
                  'Centralized rollups of daily sales, returns, expenses, receipts, branches, suppliers, and ZATCA-compliant reporting.',
                x: 68,
                y: 26,
              },
            ],
          },
          {
            id: 'tog-win-4',
            src: '/assets/work/tog-win-4.webp',
            alt: 'TOG Online Windows POS products, categories and additions hub',
            caption: 'Catalog hub: products, categories, additions & barcode options',
            naturalWidth: 1600,
            naturalHeight: 830,
            fit: 'contain',
            viewportBg: '#FAF9F6',
            hotspots: [
              {
                id: 'tog-d-catalog',
                label: 'Unified Catalog & Barcode Labels',
                shortTag: 'Catalog & Labels',
                detail:
                  'Manage products, categories, add-ons, pricing tiers, and barcode label templates synced across all terminals via Hive cache + cloud APIs.',
                x: 66,
                y: 46,
              },
            ],
          },
        ],
      },
    ],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.manaratalasr.apps.tog1_3',
        kind: 'play',
      },
      {
        label: 'Offline Edition',
        url: 'https://play.google.com/store/apps/details?id=com.manarat.offline.tog1.offline&hl=ar',
        kind: 'play',
      },
      {
        label: 'Microsoft Store',
        url: 'https://apps.microsoft.com/detail/9NH0SMSJ01F1?hl=en-us&gl=EG&ocid=pdpshare',
        kind: 'microsoft',
      },
    ],
  },
  {
    id: 'roadik',
    name: 'Roadik',
    monogram: 'RK',
    tagline: 'Automotive Super-App & Merchant Platform',
    category: 'Mobile Super-App',
    type: 'mobile',
    platforms: ['mobile'],
    featured: true,
    brandColor: '#EAB308',
    glowClass: 'from-yellow-500/20 via-amber-500/8 to-transparent',
    accentBgClass: 'bg-yellow-500/15 text-yellow-200 border-yellow-400/25',
    role: 'Flutter Architect',
    urlDisplay: 'com.goroadik.app',
    iconImage: '/assets/icons/roadik.webp',
    bentoImage: '/assets/work/roadik-cover.webp',
    metrics: [
      { label: 'Reels', value: 'Disk-Cached Feed' },
      { label: 'Discovery', value: 'Explore & Mapbox' },
      { label: 'Merchants', value: 'Multi-Branch Portal' },
    ],
    summary:
      'Automotive super-app uniting a disk-cached video Reels world, Explore & Discovery directory for verified showrooms and workshops, interactive Mapbox branch search, and a self-serve multi-branch Merchant Portal.',
    myContribution: [
      'Architected the Clean Architecture + BLoC/Cubit codebase with GetIt dependency injection and a custom Dio ApiClient supporting guest-to-auth session merge.',
      'Built the disk-cached short-form automotive Reels feed with off-screen decoder disposal and smooth preloading.',
      'Implemented the Mapbox branch directory, Explore & Discovery filters, and multi-branch Merchant Portal onboarding.',
    ],
    architectureNotes: [
      'Automotive Reels world delivering a smooth, preloaded short-form video feed with disk caching for dealers and service centers.',
      'Explore & Discovery page plus interactive Mapbox directory with category filtering, ratings, and location-aware branch clustering.',
      'Multi-branch Merchant Portal supporting self-serve onboarding, verification, billing, and custom Dio guest-to-auth session merge.',
    ],
    tech: ['Flutter', 'Clean Architecture', 'BLoC/Cubit', 'GetIt', 'Dio', 'Mapbox', 'Video Player', 'Firebase'],
    screens: [
      {
        id: 'roadik-ui-dir',
        src: '/assets/work/roadik-ui-directory.webp',
        alt: 'Roadik verified automotive directory mobile screen',
        caption: 'Explore & Discovery page for verified showrooms, workshops & service centers',
        naturalWidth: 580,
        naturalHeight: 1308,
        fit: 'cover',
        hotspots: [
          {
            id: 'rk-arch',
            label: 'BLoC/Cubit Clean Architecture',
            shortTag: 'Clean Arch + BLoC',
            detail:
              'Browse verified car showrooms, workshops, and service centers with ratings, category filtering, and clean BLoC/Cubit state management.',
            x: 50,
            y: 35,
          },
          {
            id: 'rk-dio',
            label: 'Dio Guest-to-Auth Interceptor',
            shortTag: 'Dio Session Merge',
            detail:
              'Interceptor-driven Dio ApiClient managing anonymous guest sessions and seamless account merge right after sign-in.',
            x: 50,
            y: 68,
          },
        ],
      },
      {
        id: 'roadik-ui-reels',
        src: '/assets/work/roadik-ui-reels.webp',
        alt: 'Roadik automotive short-form video Reels feed',
        caption: 'Automotive Reels world with disk caching & smooth playback',
        naturalWidth: 580,
        naturalHeight: 1306,
        fit: 'cover',
        hotspots: [
          {
            id: 'rk-reels',
            label: 'Video Reels Disk Cache Pool',
            shortTag: 'Reels Disk Cache',
            detail:
              'Short-form video reels feed with custom disk caching, preloading, and smooth off-screen decoder disposal.',
            x: 50,
            y: 52,
          },
        ],
      },
      {
        id: 'roadik-ui-map',
        src: '/assets/work/roadik-ui-map.webp',
        alt: 'Roadik interactive Mapbox branch clustering screen',
        caption: 'Interactive Map directory with Mapbox & category filtering',
        naturalWidth: 580,
        naturalHeight: 1308,
        fit: 'cover',
        hotspots: [
          {
            id: 'rk-map',
            label: 'Mapbox Marker Clustering',
            shortTag: 'Mapbox Clustering',
            detail:
              'Mapbox & location-aware branch discovery with category filtering, dynamic marker clustering, and merchant detail sheets.',
            x: 50,
            y: 48,
          },
        ],
      },
      {
        id: 'roadik-ui-splash',
        src: '/assets/work/roadik-ui-splash.webp',
        alt: 'Roadik automotive app splash screen',
        caption: 'Unified brand launch into Explore, Reels, Map & Merchant Portal',
        naturalWidth: 580,
        naturalHeight: 1264,
        fit: 'cover',
        hotspots: [
          {
            id: 'rk-overview',
            label: 'Multi-Branch Merchant API',
            shortTag: 'GetIt DI + Portal',
            detail:
              'Self-serve branch onboarding, verification, and billing seamlessly integrated with Explore, Reels, and Map experiences.',
            x: 50,
            y: 44,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.goroadik.app',
        kind: 'play',
      },
    ],
  },
  {
    id: 'medskai',
    name: 'MedSkAi',
    monogram: 'MS',
    tagline: 'Medical EdTech LMS with DRM & IAP',
    category: 'EdTech Mobile App',
    type: 'mobile',
    platforms: ['mobile'],
    featured: true,
    brandColor: '#38BDF8',
    glowClass: 'from-sky-500/20 via-cyan-500/8 to-transparent',
    accentBgClass: 'bg-sky-500/15 text-sky-200 border-sky-400/25',
    role: 'Flutter Engineer',
    urlDisplay: 'com.medskai.app',
    iconImage: '/assets/icons/medskai.webp',
    metrics: [
      { label: 'Coverage', value: '12+ Specialties' },
      { label: 'Security', value: 'DRM Protected' },
      { label: 'Billing', value: 'Play & Apple IAP' },
    ],
    summary:
      'Medical learning platform serving students, graduates, and healthcare professionals with protected lectures, audio courses, quizzes, and automated PDF certificates.',
    myContribution: [
      'Integrated hardware-level screenshot & screen-recording protection (FLAG_SECURE / iOS capture guard) via screen_protector for paid medical courses.',
      'Implemented Google Play Billing and Apple In-App Purchases with entitlement sync against backend receipt validation.',
      'Built background audio lecture playback (just_audio) alongside quiz evaluation and automated client-side PDF certificate generation.',
    ],
    architectureNotes: [
      'Hardware-level screen recording and screenshot blocking via screen_protector guarding paid lecture streams.',
      'Cross-platform monetization integrating Google Play Billing and Apple In-App Purchases with server receipt validation.',
      'Background audio course playback (just_audio) paired with competency quizzes and instant PDF certificate export.',
    ],
    tech: ['Flutter', 'GetX', 'MobX', 'just_audio', 'in_app_purchase', 'screen_protector', 'PDF Generation'],
    screens: [
      {
        id: 'medskai-home',
        src: '/assets/work/medskai-play-2.webp',
        alt: 'MedSkAi medical courses home dashboard',
        caption: 'Specialty-indexed curriculum for 12+ medical disciplines',
        naturalWidth: 632,
        naturalHeight: 1368,
        fit: 'cover',
        hotspots: [
          {
            id: 'ms-drm',
            label: 'screen_protector DRM Lock',
            shortTag: 'DRM Screen Lock',
            detail:
              'Native FLAG_SECURE (Android) and screen-capture blur listeners (iOS) guarding paid medical videos and PDFs.',
            x: 50,
            y: 38,
          },
          {
            id: 'ms-iap',
            label: 'Play Billing & Apple IAP',
            shortTag: 'In-App Purchases',
            detail:
              'Unified course unlock and subscription state machine syncing native store receipts with backend entitlements.',
            x: 50,
            y: 72,
          },
        ],
      },
      {
        id: 'medskai-community',
        src: '/assets/work/medskai-play-1.webp',
        alt: 'MedSkAi specialty community discussions screen',
        caption: 'Interactive specialty communities & peer discussions',
        naturalWidth: 632,
        naturalHeight: 1368,
        fit: 'cover',
        hotspots: [
          {
            id: 'ms-audio',
            label: 'just_audio Background Player',
            shortTag: 'just_audio Stream',
            detail:
              'Background audio controls built on just_audio alongside post-quiz automated PDF certificate generation.',
            x: 50,
            y: 50,
          },
        ],
      },
      {
        id: 'medskai-courses',
        src: '/assets/work/medskai-play-3.webp',
        alt: 'MedSkAi enrolled courses and progress view',
        caption: 'Course progress tracking, competency quizzes & PDF certificates',
        naturalWidth: 632,
        naturalHeight: 1368,
        fit: 'cover',
        hotspots: [
          {
            id: 'ms-cert',
            label: 'Client-Side PDF Cert Engine',
            shortTag: 'PDF Cert Export',
            detail:
              'Instant client-side PDF rendering with verified learner credentials once assessment thresholds pass.',
            x: 50,
            y: 58,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.medskai.app&hl=ar',
        kind: 'play',
      },
    ],
  },
  {
    id: 'myfanni',
    name: 'My Fanni',
    monogram: 'MF',
    tagline: 'Home Services & Live Technician Tracking (Kuwait)',
    category: 'On-Demand Services',
    type: 'mobile',
    platforms: ['mobile'],
    featured: true,
    compactBadge: 'Kuwait · 1,000+ Downloads',
    brandColor: '#2DD4BF',
    glowClass: 'from-teal-500/20 via-emerald-500/8 to-transparent',
    accentBgClass: 'bg-teal-500/15 text-teal-200 border-teal-400/25',
    role: 'Flutter Engineer',
    urlDisplay: 'com.elmrouj.my_fanny',
    iconImage: '/assets/icons/myfanni.webp',
    metrics: [
      { label: 'Downloads', value: '1,000+ Downloads' },
      { label: 'Region', value: 'Kuwait' },
      { label: 'Guarantee', value: '30-Day Warranty' },
    ],
    summary:
      'Home maintenance app serving Kuwait (1,000+ Downloads) connecting homeowners with verified HVAC, plumbing, and electrical technicians with upfront pricing, quotes, and live tracking.',
    myContribution: [
      'Built cross-platform iOS & Android Flutter flows for itemized service catalogs, upfront pricing, and technician booking.',
      'Integrated live technician arrival tracking, order timelines, digital quotes, invoices, and wallet history via REST APIs.',
      'Delivered the automated 30-day post-service warranty claim and follow-up flow serving 1,000+ Google Play downloads.',
    ],
    architectureNotes: [
      'Structured upfront category pricing catalog across AC, plumbing, electrical, and general home maintenance.',
      'Real-time technician dispatch tracking, pre-booking reviews, and embedded support.',
      'End-to-end quotes, invoices, wallet flows, and a 30-day service warranty tracker.',
    ],
    tech: ['Flutter', 'iOS & Android', 'REST APIs', 'Real-Time Tracking', 'Booking & Quotes'],
    screens: [
      {
        id: 'mf-ui-1',
        src: '/assets/work/myfanni-ui-1.webp',
        alt: 'My Fanni home maintenance navigation and orders menu',
        caption: 'Orders, quotes, invoices, wallet & support in one hub',
        naturalWidth: 554,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mf-nav',
            label: 'Navigation & Invoices Drawer',
            shortTag: 'Account & Orders Menu',
            detail:
              'Unified RTL navigation drawer linking active orders, price quotes, digital invoices, wallet balance, customer chat, and 30-day warranty claims.',
            x: 42,
            y: 44,
          },
        ],
      },
      {
        id: 'mf-ui-2',
        src: '/assets/work/myfanni-ui-2.webp',
        alt: 'My Fanni electrical services itemized pricing catalog',
        caption: 'Itemized electrical, HVAC & plumbing pricing catalog',
        naturalWidth: 554,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mf-pricing',
            label: 'Itemized Pricing REST Catalog',
            shortTag: 'Pricing API',
            detail:
              'Transparent itemized service rates allowing homeowners to inspect electrical service pricing and adjust quantities before booking.',
            x: 50,
            y: 46,
          },
        ],
      },
      {
        id: 'mf-ui-3',
        src: '/assets/work/myfanni-ui-3.webp',
        alt: 'My Fanni 30-day service warranty screen',
        caption: 'Verified technicians & automated 30-day service warranty',
        naturalWidth: 554,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mf-warranty',
            label: '30-Day Warranty State Machine',
            shortTag: 'Warranty FSM',
            detail:
              'Integrated quote approval, digital invoices, wallet payments, and automated 30-day follow-up warranty.',
            x: 50,
            y: 50,
          },
        ],
      },
    ],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/app/id6746807479',
        kind: 'apple',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.elmrouj.my_fanny',
        kind: 'play',
      },
    ],
  },
  {
    id: 'hogga',
    name: 'Hogga',
    monogram: 'HG',
    tagline: 'Legal Consulting with Agora RTC (Oman)',
    category: 'Legal-Tech Mobile',
    type: 'mobile',
    platforms: ['mobile'],
    featured: true,
    brandColor: '#C084FC',
    glowClass: 'from-purple-500/20 via-violet-500/8 to-transparent',
    accentBgClass: 'bg-purple-500/15 text-purple-200 border-purple-400/25',
    role: 'Flutter Engineer · Believe Agency',
    urlDisplay: 'com.hogga.app.hogga',
    iconImage: '/assets/icons/hogga.webp',
    metrics: [
      { label: 'Calls', value: 'Agora Live RTC' },
      { label: 'Chat', value: 'Socket.IO + Echo' },
      { label: 'Security', value: 'SSL Pinning' },
    ],
    summary:
      'Oman-market legal consulting platform connecting clients with verified lawyers for encrypted live audio/video consultations, real-time messaging, and document sharing.',
    myContribution: [
      'Delivered Flutter consultation modules for the Oman legal market at Believe Agency, connecting mobile flows with admin back-office REST APIs.',
      'Integrated token-authenticated Agora RTC live audio/video rooms with resilient reconnection and clean teardown.',
      'Implemented realtime messaging over Socket.IO / Laravel Echo / Pusher alongside SSL certificate pinning and Flutter Secure Storage.',
    ],
    architectureNotes: [
      'Real-time Agora RTC audio/video consultation sessions with adaptive call controls, reconnection handling, and clean teardown.',
      'Dual realtime chat & presence layer combining Socket.IO, Laravel Echo, and Pusher with read receipts.',
      'Hardened client security using Flutter Secure Storage for session tokens and SSL certificate pinning on all API traffic.',
    ],
    tech: ['Flutter', 'BLoC', 'Agora RTC', 'Socket.IO', 'Laravel Echo', 'Pusher', 'SSL Pinning', 'Secure Storage'],
    screens: [
      {
        id: 'hogga-ui-1',
        src: '/assets/work/hogga-ui-1.webp',
        alt: 'Hogga legal consulting onboarding screen',
        caption: 'Encrypted audio, video & in-person legal consultations (Oman)',
        naturalWidth: 555,
        naturalHeight: 1196,
        fit: 'cover',
        hotspots: [
          {
            id: 'hg-rtc',
            label: 'Agora RTC Audio/Video Engine',
            shortTag: 'Agora RTC Calls',
            detail:
              'Token-authenticated Agora RTC consultation rooms supporting mute, speaker, camera toggle, and resilient reconnects.',
            x: 50,
            y: 42,
          },
          {
            id: 'hg-sec',
            label: 'SSL Certificate Pinning',
            shortTag: 'SSL Cert Pinning',
            detail:
              'TLS leaf/root certificate pinning plus encrypted keychain/keystore session token storage.',
            x: 50,
            y: 74,
          },
        ],
      },
      {
        id: 'hogga-ui-2',
        src: '/assets/work/hogga-ui-2.webp',
        alt: 'Hogga lawyer wallet and transaction dashboard',
        caption: 'Wallet balance, payouts & transaction ledger tracking',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'hg-wallet',
            label: 'Settlement Ledger REST API',
            shortTag: 'Payout Ledger API',
            detail:
              'Real-time balance reconciliation separating available funds, pending settlements, and withdrawal history.',
            x: 50,
            y: 44,
          },
        ],
      },
      {
        id: 'hogga-ui-3',
        src: '/assets/work/hogga-ui-3.webp',
        alt: 'Hogga active cases search and filter view',
        caption: 'Active legal cases filtering with real-time status updates',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'hg-echo',
            label: 'Socket.IO + Laravel Echo',
            shortTag: 'Socket.IO + Echo',
            detail:
              'Low-latency consultation threads syncing typing indicators, delivery receipts, and case status pushes.',
            x: 50,
            y: 52,
          },
        ],
      },
      {
        id: 'hogga-ui-4',
        src: '/assets/work/hogga-ui-4.webp',
        alt: 'Hogga step-by-step legal case tracker',
        caption: 'Transparent step-by-step case progress & document uploads',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'hg-pin',
            label: 'Flutter Secure Storage Vault',
            shortTag: 'Secure Storage',
            detail:
              'Protected legal document downloads and authenticated consultation payloads verified against pinned certs.',
            x: 50,
            y: 46,
          },
        ],
      },
    ],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/hogga/id6785798483',
        kind: 'apple',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.hogga.app.hogga&hl=ar',
        kind: 'play',
      },
    ],
  },
  {
    id: 'gear-rider',
    name: 'Gear Rider',
    monogram: 'GR',
    tagline: 'Passenger Ride-Hailing, Intercity & Rentals App',
    category: 'Mobility · Rider App',
    type: 'mobile',
    platforms: ['mobile'],
    featured: true,
    compactBadge: 'Google Play',
    brandColor: '#60A5FA',
    glowClass: 'from-blue-500/20 via-sky-500/8 to-transparent',
    accentBgClass: 'bg-blue-500/15 text-blue-200 border-blue-400/25',
    role: 'Flutter Engineer',
    urlDisplay: 'com.gear.app',
    iconImage: '/assets/icons/gear.webp',
    bentoImage: '/assets/work/gear-cover.webp',
    metrics: [
      { label: 'Modes', value: 'Ride · Intercity · Rental' },
      { label: 'Routing', value: 'Google Maps Polylines' },
      { label: 'Payments', value: 'Razorpay Checkout' },
    ],
    summary:
      'Passenger Android app in the dual-app Gear mobility suite, supporting instant city rides, scheduled intercity trips, hourly car rentals, parcel delivery, live captain tracking, and fare settlement.',
    myContribution: [
      'Customized and shipped the Gear Rider Flutter client with GetX state management, dark/light map themes, and Google Maps route polylines.',
      'Integrated Socket.IO live trip state updates linking rider pickup requests directly with nearby captains.',
      'Wired OneSignal dispatch alerts, intercity/hourly tariff selectors, parcel mode, and Razorpay checkout.',
    ],
    architectureNotes: [
      'Google Maps SDK integration with dynamic route polylines, pickup/dropoff geocoding, and ETA recalculation.',
      'Socket.IO bidirectional trip state machine covering driver search, arrival triggers, live tracking, and cancellation.',
      'Unified booking modes across instant rides, scheduled intercity routes, hourly rentals, and parcel delivery.',
    ],
    tech: ['Flutter', 'GetX', 'Socket.IO', 'Google Maps', 'OneSignal', 'Razorpay'],
    screens: [
      {
        id: 'gear-rider-map',
        src: '/assets/work/gear-ui-rider-map.webp',
        alt: 'Gear Rider dark-mode live map booking screen',
        caption: 'Dark-mode live map for instant, intercity & rental rides',
        naturalWidth: 576,
        naturalHeight: 1272,
        fit: 'cover',
        hotspots: [
          {
            id: 'gr-maps',
            label: 'Google Maps Polylines & ETA',
            shortTag: 'Maps Polylines',
            detail:
              'Dynamic route polylines, ETA recalculation, OneSignal dispatch alerts, and Razorpay fare settlement.',
            x: 50,
            y: 44,
          },
          {
            id: 'gr-rider',
            label: 'Socket.IO Live Trip State',
            shortTag: 'Socket.IO Live Trip',
            detail:
              'Unified booking sheet supporting instant, intercity, hourly rental, and parcel delivery modes over live sockets.',
            x: 50,
            y: 78,
          },
        ],
      },
      {
        id: 'gear-rider-instant',
        src: '/assets/work/gear-ui-rider-instant.webp',
        alt: 'Gear Rider vehicle selector and destination search on live map',
        caption: 'Vehicle tier selector & instant destination geocoding',
        naturalWidth: 389,
        naturalHeight: 813,
        fit: 'cover',
        hotspots: [
          {
            id: 'gr-instant',
            label: 'Geocoding & Fare Estimate',
            shortTag: 'Fare Estimation',
            detail:
              'Live GPS pickup resolution paired with vehicle tier selection and server-calculated fare estimates.',
            x: 50,
            y: 66,
          },
        ],
      },
      {
        id: 'gear-rider-intercity',
        src: '/assets/work/gear-ui-rider-intercity.webp',
        alt: 'Gear Rider intercity trip scheduling screen',
        caption: 'Scheduled intercity trips across villages, centers & governorates',
        naturalWidth: 576,
        naturalHeight: 1250,
        fit: 'cover',
        hotspots: [
          {
            id: 'gr-intercity',
            label: 'Intercity Tariff Validation',
            shortTag: 'Intercity Rules',
            detail:
              'Dedicated intercity pricing tiers, pickup/dropoff validation, and passenger count scheduling.',
            x: 50,
            y: 52,
          },
        ],
      },
      {
        id: 'gear-rider-rental',
        src: '/assets/work/gear-ui-rider-rental.webp',
        alt: 'Gear Rider hourly car rental booking screen',
        caption: 'Flexible hourly car rental booking inside or outside the city',
        naturalWidth: 576,
        naturalHeight: 1280,
        fit: 'cover',
        hotspots: [
          {
            id: 'gr-rental',
            label: 'Hourly Rental Pricing Engine',
            shortTag: 'Rental Tariff API',
            detail:
              'Time-block vehicle reservation with city boundary toggles and live fare preview.',
            x: 50,
            y: 56,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.gear.app',
        kind: 'play',
      },
    ],
  },
  {
    id: 'gear-captain',
    name: 'Gear Captain',
    monogram: 'GC',
    tagline: 'Driver Dispatch, Background GPS & Earnings App',
    category: 'Mobility · Captain App',
    type: 'mobile',
    platforms: ['mobile'],
    featured: true,
    compactBadge: 'Google Play',
    brandColor: '#38BDF8',
    glowClass: 'from-sky-500/20 via-blue-500/8 to-transparent',
    accentBgClass: 'bg-sky-500/15 text-sky-200 border-sky-400/25',
    role: 'Flutter Engineer',
    urlDisplay: 'com.gearcaptain.app',
    iconImage: '/assets/icons/gear-captain.webp',
    metrics: [
      { label: 'Tracking', value: 'Background GPS' },
      { label: 'Dispatch', value: 'Socket.IO Live' },
      { label: 'Settlement', value: 'Wallet & Cash Ledger' },
    ],
    summary:
      'Dedicated Captain Android app paired with Gear Rider — streaming background GPS coordinates during active trips, handling live Socket.IO ride offers, and reconciling earnings and cash wallet payouts.',
    myContribution: [
      'Shipped the Gear Captain Flutter application featuring online/offline shift toggles, slide-to-accept dispatch offers, and live route navigation.',
      'Implemented persistent foreground/background GPS coordinate streaming via Geolocator during active rides.',
      'Built earnings rollups, commission breakdowns, cash-on-hand ledgers, and withdrawal requests inside the Captain wallet.',
    ],
    architectureNotes: [
      'Persistent Geolocator foreground/background GPS service broadcasting driver location deltas during active shifts.',
      'Socket.IO bidirectional dispatch handling offer timers, slide-to-accept handoffs, and arrival status transitions.',
      'Per-trip earnings ledger separating gross fare, platform commission, and cash wallet settlement.',
    ],
    tech: ['Flutter', 'GetX', 'Socket.IO', 'Background GPS', 'Geolocator', 'OneSignal'],
    screens: [
      {
        id: 'gear-captain-live',
        src: '/assets/work/gear-ui-captain-live.webp',
        alt: 'Gear Captain live trip offer and dispatch screen',
        caption: 'Real-time trip dispatch, online toggle & fare preview',
        naturalWidth: 474,
        naturalHeight: 1068,
        fit: 'cover',
        hotspots: [
          {
            id: 'gc-gps',
            label: 'Foreground/Background GPS Stream',
            shortTag: 'Background GPS',
            detail:
              'Persistent Geolocator stream publishing captain location deltas to active dispatch channels during trips.',
            x: 50,
            y: 35,
          },
        ],
      },
      {
        id: 'gear-captain-earn',
        src: '/assets/work/gear-ui-captain-earn.webp',
        alt: 'Gear Captain driver earnings and trip analytics',
        caption: 'Captain earnings dashboard, shift hours & scheduled offers',
        naturalWidth: 474,
        naturalHeight: 1068,
        fit: 'cover',
        hotspots: [
          {
            id: 'gc-socket',
            label: 'Socket.IO Dispatch Offers',
            shortTag: 'Socket.IO Dispatch',
            detail:
              'Bidirectional trip lifecycle over Socket.IO synchronizing ride offers, slide-to-accept, and completion payouts.',
            x: 50,
            y: 48,
          },
        ],
      },
      {
        id: 'gear-captain-wallet',
        src: '/assets/work/gear-ui-captain-wallet-pure.webp',
        alt: 'Gear Captain wallet balance, payouts and trip commission breakdown',
        caption: 'Wallet balance, withdrawal requests & per-trip fee breakdown',
        naturalWidth: 475,
        naturalHeight: 994,
        fit: 'cover',
        hotspots: [
          {
            id: 'gc-wallet',
            label: 'Commission & Cash Ledger',
            shortTag: 'Wallet Ledger API',
            detail:
              'Separates gross cash collected, platform admin fees, and net withdrawable captain earnings per trip ID.',
            x: 50,
            y: 42,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.gearcaptain.app',
        kind: 'play',
      },
    ],
  },
  {
    id: 'deliver-it',
    name: 'Deliver It (Trust)',
    shortName: 'Deliver It',
    monogram: 'DI',
    tagline: 'Enterprise Logistics Suite (Driver & Merchant)',
    category: 'Enterprise Logistics',
    type: 'web',
    platforms: ['mobile', 'web'],
    featured: false,
    compactBadge: 'Private / Direct APK',
    brandColor: '#818CF8',
    glowClass: 'from-indigo-500/20 via-blue-500/8 to-transparent',
    accentBgClass: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/25',
    role: 'Full-Stack / Flutter Logistics Engineer',
    urlDisplay: 'trustdashapp.com/landing',
    distributionBadge: 'Private / Direct APK Distribution',
    iconImage: '/assets/icons/deliver-it.webp',
    bentoImage: '/assets/work/deliver-it-ui-1.webp',
    metrics: [
      { label: 'Mobile Suite', value: 'Driver & Merchant Apps' },
      { label: 'Resilience', value: 'Hive Offline Queue' },
      { label: 'Security', value: 'Anti-Mock-GPS' },
    ],
    summary:
      'Enterprise parcel logistics suite pairing dual Flutter apps (Driver & Merchant) with multi-tenant operations and COD custody ledger workflows. Distributed privately via direct APK per client policy.',
    myContribution: [
      'Engineered dual Flutter mobile apps (Driver & Merchant) featuring barcode scanning, proof-of-delivery, and COD custody receipts.',
      'Built the Hive offline mutation queue with reconnect replay and Anti-Mock-GPS location validation for field couriers.',
      'Contributed to the multi-tenant operations dashboard and zero-double-counting COD settlement close workflows.',
    ],
    architectureNotes: [
      'Dual Flutter applications (Driver & Merchant) built for barcode shipment scanning, proof-of-delivery, and COD custody handoffs.',
      'Hive offline mutation queue preserving field updates in zero-signal zones with Anti-Mock-GPS tamper validation.',
      'Multi-tenant operations center tracking shipments, couriers, returns, and reconciled ledger settlements.',
    ],
    tech: ['Flutter', 'Hive Offline Queue', 'Anti-Mock-GPS', 'Barcode Scanning', 'FCM', 'REST APIs', 'Multi-Tenant Ledger'],
    screens: [
      {
        id: 'di-ui-overview',
        src: '/assets/work/deliver-it-ui-1.webp',
        alt: 'Deliver It multi-tenant operations overview dashboard',
        caption: 'Multi-tenant operations dashboard powering Driver & Merchant Flutter apps',
        naturalWidth: 1600,
        naturalHeight: 1000,
        fit: 'contain',
        viewportBg: '#0B111A',
        hotspots: [
          {
            id: 'di-dual',
            label: 'Driver & Merchant Flutter SDKs',
            shortTag: 'Barcode + POD',
            detail:
              'Dedicated courier and merchant mobile apps handling barcode scans, pickup confirmation, and COD custody receipts.',
            x: 68,
            y: 34,
          },
          {
            id: 'di-hive',
            label: 'Hive Offline Queue + Anti-Mock-GPS',
            shortTag: 'Hive Offline Queue',
            detail:
              'Local Hive queue replays shipment events on reconnect while Anti-Mock-GPS blocks spoofed delivery locations.',
            x: 26,
            y: 44,
          },
          {
            id: 'di-ledger',
            label: 'Zero-Double-Count COD Ledger',
            shortTag: 'COD Custody Ledger',
            detail:
              'Zero-double-counting COD custody ledger separating courier cash on hand, merchant payouts, and monthly close.',
            x: 64,
            y: 74,
          },
        ],
      },
      {
        id: 'di-ui-ops',
        src: '/assets/work/deliver-it-ui-2.webp',
        alt: 'Deliver It live dispatch operations center',
        caption: 'Real-time dispatch operations center & courier assignment queue',
        naturalWidth: 1600,
        naturalHeight: 1000,
        fit: 'contain',
        viewportBg: '#0B111A',
        hotspots: [
          {
            id: 'di-ops',
            label: 'SLA Route Assignment Queue',
            shortTag: 'Dispatch SLA Queue',
            detail:
              'Monitors stuck shipments, route handoffs, and field driver SLA timers in real time.',
            x: 48,
            y: 46,
          },
        ],
      },
      {
        id: 'di-ui-shipments',
        src: '/assets/work/deliver-it-ui-3.webp',
        alt: 'Deliver It shipments management data grid',
        caption: 'Filterable shipment ledger, barcode lookup & status timeline',
        naturalWidth: 1600,
        naturalHeight: 1000,
        fit: 'contain',
        viewportBg: '#0B111A',
        hotspots: [
          {
            id: 'di-ship',
            label: 'Barcode & Excel Sync Pipeline',
            shortTag: 'Excel Sync Pipeline',
            detail:
              'High-volume paginated shipments view with bulk import, filtering, and COD reconciliation.',
            x: 52,
            y: 50,
          },
        ],
      },
      {
        id: 'di-ui-accounting',
        src: '/assets/work/deliver-it-ui-4.webp',
        alt: 'Deliver It COD custody and accounting close dashboard',
        caption: 'Zero-double-counting COD custody ledger & monthly settlement close',
        naturalWidth: 1600,
        naturalHeight: 1000,
        fit: 'contain',
        viewportBg: '#0B111A',
        hotspots: [
          {
            id: 'di-acct',
            label: 'Reversal-Safe Settlement Engine',
            shortTag: 'Atomic Settlement',
            detail:
              'Separates courier cash custody, merchant balances, commissions, and reversals with full audit trails.',
            x: 50,
            y: 48,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Product Page',
        url: 'https://trustdashapp.com/landing/',
        kind: 'web',
      },
    ],
  },
  {
    id: 'diafa',
    name: 'Diafa Al-Arab',
    monogram: 'DA',
    tagline: 'Restaurant Storefront Integrated with TOG ERP & POS',
    category: 'Food & Hospitality',
    type: 'mobile',
    platforms: ['mobile'],
    featured: false,
    compactBadge: 'TOG ERP & POS Sync',
    brandColor: '#FB923C',
    glowClass: 'from-orange-500/20 via-amber-500/8 to-transparent',
    accentBgClass: 'bg-orange-500/15 text-orange-200 border-orange-400/25',
    role: 'Flutter Engineer · Manarat Elasr',
    urlDisplay: 'com.manaratalasr.diafa',
    iconImage: '/assets/icons/diafa.webp',
    metrics: [
      { label: 'Ecosystem', value: 'TOG ERP & POS Sync' },
      { label: 'UX', value: 'Arabic RTL First' },
      { label: 'Platforms', value: 'iOS & Android' },
    ],
    summary:
      'Arabic RTL food ordering storefront complementing Manarat Elasr’s ecosystem and integrated directly with TOG ERP & POS — syncing menus, products, cart checkout, and live order status seamlessly.',
    myContribution: [
      'Built the customer-facing iOS & Android Flutter ordering storefront at Manarat Elasr integrated directly with TOG ERP & POS.',
      'Synced live menu categories, modifier groups, prices, and kitchen order status back into merchant POS terminals.',
      'Implemented Arabic RTL cart state recalculation, delivery vs. branch pickup routing, and push order updates.',
    ],
    architectureNotes: [
      'Direct integration with Manarat Elasr’s TOG ERP & POS so menus, products, pricing, and customer orders stay synchronized in real time.',
      'Arabic-first RTL menu navigation with modifier groups, add-ons, and instant cart total recalculation.',
      'REST-driven order lifecycle and push notification tracking from kitchen prep to doorstep delivery.',
    ],
    tech: ['Flutter', 'TOG ERP & POS', 'Arabic RTL', 'REST APIs', 'Cart & Modifiers', 'Push Notifications'],
    screens: [
      {
        id: 'diafa-ui-1',
        src: '/assets/work/diafa-ui-1.webp',
        alt: 'Diafa Al-Arab restaurant digital menu screen',
        caption: 'Arabic RTL digital menu synced with TOG ERP & POS',
        naturalWidth: 860,
        naturalHeight: 1864,
        fit: 'cover',
        hotspots: [
          {
            id: 'da-rtl',
            label: 'TOG ERP & POS Live Sync',
            shortTag: 'TOG ERP Live Sync',
            detail:
              'Storefront app integrated with Manarat Elasr’s TOG ERP & POS — menus, products, and prices update directly alongside Arabic RTL meal customization.',
            x: 50,
            y: 44,
          },
        ],
      },
      {
        id: 'diafa-ui-2',
        src: '/assets/work/diafa-ui-2.webp',
        alt: 'Diafa Al-Arab meal customization and order sheet',
        caption: 'Flexible add-ons, quantities & instant order summary',
        naturalWidth: 860,
        naturalHeight: 1864,
        fit: 'cover',
        hotspots: [
          {
            id: 'da-order',
            label: 'Modifier Pricing Calculator',
            shortTag: 'Cart State Engine',
            detail:
              'Real-time modifier pricing, quantity controls, and subtotal breakdown synced directly to the cart.',
            x: 50,
            y: 66,
          },
        ],
      },
      {
        id: 'diafa-ui-3',
        src: '/assets/work/diafa-ui-3.webp',
        alt: 'Diafa Al-Arab delivery and branch pickup selection',
        caption: 'Seamless delivery & branch pickup fulfillment selector',
        naturalWidth: 860,
        naturalHeight: 1864,
        fit: 'cover',
        hotspots: [
          {
            id: 'da-track',
            label: 'POS Order Routing Webhook',
            shortTag: 'Order Sync API',
            detail:
              'Customer orders flow directly into Manarat Elasr’s TOG ERP & POS with pickup or doorstep delivery routing.',
            x: 50,
            y: 72,
          },
        ],
      },
      {
        id: 'diafa-ui-4',
        src: '/assets/work/diafa-ui-4.webp',
        alt: 'Diafa Al-Arab shopping cart and pricing summary',
        caption: 'Live cart calculations, item customization & instant checkout',
        naturalWidth: 860,
        naturalHeight: 1864,
        fit: 'cover',
        hotspots: [
          {
            id: 'da-cart',
            label: 'VAT & Discount Checkout Calc',
            shortTag: 'VAT Calc Engine',
            detail:
              'Clear itemized summary reflecting size, side-dish selections, discounts, and final VAT total.',
            x: 50,
            y: 48,
          },
        ],
      },
    ],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/%D9%85%D8%B7%D8%B9%D9%85-%D8%B6%D9%8A%D8%A7%D9%81%D8%A9-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8/id6840745663',
        kind: 'apple',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.manaratalasr.diafa&hl=ar',
        kind: 'play',
      },
    ],
  },
  {
    id: 'muthamin',
    name: 'Muthamin',
    monogram: 'MT',
    tagline: 'Certified Real Estate Valuation & Appraisal App',
    category: 'Real Estate Tech',
    type: 'mobile',
    platforms: ['mobile'],
    featured: false,
    compactBadge: 'App Store & Google Play',
    brandColor: '#60A5FA',
    glowClass: 'from-blue-600/20 via-indigo-500/8 to-transparent',
    accentBgClass: 'bg-blue-500/15 text-blue-200 border-blue-400/25',
    role: 'Flutter Engineer',
    urlDisplay: 'com.muthamin.app.muthamin',
    iconImage: '/assets/icons/muthamin.webp',
    metrics: [
      { label: 'Market', value: 'Saudi & Gulf' },
      { label: 'Workflow', value: 'Appraisal & Reports' },
      { label: 'Platforms', value: 'iOS & Android' },
    ],
    summary:
      'Institutional-grade Flutter app connecting property owners and companies with certified real estate appraisers for digital valuation requests, inspection tracking, and report archiving.',
    myContribution: [
      'Built dual-role Flutter onboarding & auth flows separating property clients from accredited appraisal firms.',
      'Implemented accredited firm comparison, asset valuation intake checklists, and order status lifecycle screens.',
      'Integrated REST APIs for phone-verified login, quoted appraisal fees, and report delivery tracking on iOS & Android.',
    ],
    architectureNotes: [
      'Dedicated onboarding and sign-in entry points separating clients from accredited appraisal firms.',
      'Phone-verified login, session management, and structured asset intake checklists.',
      'Appraiser comparison flow factoring in response time, ratings, and live inspection status.',
    ],
    tech: ['Flutter', 'Real Estate Tech', 'REST APIs', 'Appraisal Flow'],
    screens: [
      {
        id: 'muthamin-ui-3',
        src: '/assets/work/muthamin-ui-3.webp',
        alt: 'Muthamin accredited appraisers comparison screen',
        caption: 'Compare accredited appraisal firms by response time & ratings',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mt-compare',
            label: 'Accredited Firm Filter Engine',
            shortTag: 'Appraiser Ranking',
            detail:
              'Structured comparison of certified valuation firms by response time, ratings, and inspection coverage.',
            x: 50,
            y: 46,
          },
        ],
      },
      {
        id: 'muthamin-ui-4',
        src: '/assets/work/muthamin-ui-4.webp',
        alt: 'Muthamin pending appraisal requests list',
        caption: 'Live valuation order tracking across pending, active & completed',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mt-orders',
            label: 'Inspection Lifecycle FSM',
            shortTag: 'Inspection FSM',
            detail:
              'Tracks property inspection dates, quoted fees, and report delivery across lands, apartments, and villas.',
            x: 50,
            y: 50,
          },
        ],
      },
      {
        id: 'muthamin-ui-1',
        src: '/assets/work/muthamin-ui-1.webp',
        alt: 'Muthamin client and certified appraisal firm sign-in screen',
        caption: 'Dedicated entry points for clients & certified appraisal firms',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mt-roles',
            label: 'Role-Gated Auth Routing',
            shortTag: 'RBAC Routing',
            detail:
              'Dedicated role separation routing property owners and accredited valuation firms into tailored workflows.',
            x: 50,
            y: 66,
          },
        ],
      },
      {
        id: 'muthamin-ui-2',
        src: '/assets/work/muthamin-ui-2.webp',
        alt: 'Muthamin phone-verified sign-in screen',
        caption: 'Phone-verified login & managed inspection sessions',
        naturalWidth: 555,
        naturalHeight: 1200,
        fit: 'cover',
        hotspots: [
          {
            id: 'mt-auth',
            label: 'OTP Phone Auth Session',
            shortTag: 'OTP Auth Session',
            detail:
              'Streamlined phone-verified authentication protecting property documents and valuation orders.',
            x: 50,
            y: 50,
          },
        ],
      },
    ],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/sa/app/muthamin-%D9%85%D8%AB%D9%85%D9%86/id6787793573',
        kind: 'apple',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.muthamin.app.muthamin',
        kind: 'play',
      },
    ],
  },
  {
    id: 'zone',
    name: 'Zone',
    monogram: 'ZN',
    tagline: 'Event & Services Booking Marketplace (Gulf)',
    category: 'Service Marketplace',
    type: 'mobile',
    platforms: ['mobile'],
    featured: false,
    compactBadge: 'App Store & Google Play',
    brandColor: '#F59E0B',
    glowClass: 'from-amber-600/20 via-orange-500/8 to-transparent',
    accentBgClass: 'bg-amber-600/15 text-amber-200 border-amber-500/25',
    role: 'Flutter Engineer',
    urlDisplay: 'com.zone.app.zone',
    iconImage: '/assets/icons/zone.webp',
    bentoImage: '/assets/work/zone-1.webp',
    metrics: [
      { label: 'Market', value: 'Gulf Region' },
      { label: 'Model', value: 'Client + Provider' },
      { label: 'Platforms', value: 'iOS & Android' },
    ],
    summary:
      'Dual client-provider mobile marketplace connecting users with event, beauty, and maintenance services while giving providers a unified panel for bookings, schedules, and availability.',
    myContribution: [
      'Built Flutter client & provider marketplace flows across events, beauty, and maintenance categories for iOS & Android.',
      'Delivered the provider control panel for service pricing, promotional discounts, and incoming booking confirmation.',
      'Implemented weekly shift scheduling with configurable off-days and break intervals synced to booking availability.',
    ],
    architectureNotes: [
      'Multi-category service discovery spanning events, beauty, and maintenance with favorites and status tracking.',
      'Unified provider control panel for offerings, pricing, active discounts, and incoming booking operations.',
      'Weekly working shift configuration with custom days off and break intervals.',
    ],
    tech: ['Flutter', 'Service Marketplace', 'Bookings', 'Scheduling', 'REST APIs'],
    screens: [
      {
        id: 'zone-ui-1',
        src: '/assets/work/zone-ui-1.webp',
        alt: 'Zone provider discounts and bookings management dashboard',
        caption: 'Unified provider control panel for discounts & booking operations',
        naturalWidth: 547,
        naturalHeight: 1198,
        fit: 'cover',
        hotspots: [
          {
            id: 'zn-bookings',
            label: 'Dual-Sided Booking FSM',
            shortTag: 'Bookings FSM',
            detail:
              'Connects customer booking requests directly with provider confirmation, tracking, and fulfillment controls.',
            x: 50,
            y: 44,
          },
        ],
      },
      {
        id: 'zone-ui-2',
        src: '/assets/work/zone-ui-2.webp',
        alt: 'Zone provider account hub and service management entry',
        caption: 'Service provider profile, settings & control panel hub',
        naturalWidth: 547,
        naturalHeight: 1198,
        fit: 'cover',
        hotspots: [
          {
            id: 'zn-cat',
            label: 'Provider Operations API',
            shortTag: 'Provider REST API',
            detail:
              'Quick access to services, bookings, availability windows, and customer support inside one Arabic-first shell.',
            x: 50,
            y: 38,
          },
        ],
      },
      {
        id: 'zone-ui-3',
        src: '/assets/work/zone-ui-3.webp',
        alt: 'Zone weekly schedule and working hours configuration',
        caption: 'Weekly working shifts, days off & break interval scheduling',
        naturalWidth: 547,
        naturalHeight: 1198,
        fit: 'cover',
        hotspots: [
          {
            id: 'zn-schedule',
            label: 'Shift & Break Slot Engine',
            shortTag: 'Slot Availability',
            detail:
              'Configures weekly shifts, off-days, and break windows synced directly with customer booking slots.',
            x: 50,
            y: 52,
          },
        ],
      },
    ],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/sa/app/zone-app/id6782894071',
        kind: 'apple',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.zone.app.zone',
        kind: 'play',
      },
    ],
  },
  {
    id: 'bub',
    name: 'BÜB',
    monogram: 'BB',
    tagline: 'Beauty Salon & Clinic Booking Marketplace',
    category: 'Booking Marketplace',
    type: 'mobile',
    platforms: ['mobile'],
    featured: false,
    compactBadge: 'App Store & Google Play',
    brandColor: '#F472B6',
    glowClass: 'from-pink-500/20 via-rose-500/8 to-transparent',
    accentBgClass: 'bg-pink-500/15 text-pink-200 border-pink-400/25',
    role: 'Flutter Engineer · Believe Agency',
    urlDisplay: 'com.bub1.app',
    iconImage: '/assets/icons/bub.webp',
    metrics: [
      { label: 'Discovery', value: 'Multi-Filter Search' },
      { label: 'Flow', value: 'Approval-First' },
      { label: 'Platforms', value: 'iOS & Android' },
    ],
    summary:
      'Arabic-first beauty salon and clinic booking marketplace connecting customers and providers across discovery, multi-criteria filtering, approval-first requests, and scheduling.',
    myContribution: [
      'Shipped production Flutter booking features and provider dashboard API integrations at Believe Agency.',
      'Built reactive BLoC multi-criteria salon filters spanning location radius, pricing bands, service categories, and ratings.',
      'Implemented the approval-first booking state machine and Firebase appointment reminder alerts across iOS & Android.',
    ],
    architectureNotes: [
      'BLoC-powered multi-filter catalog spanning location, price, service type, and ratings with provider approval flow.',
      'Approval-first booking state machine ensuring providers confirm availability before payment capture.',
      'Synchronized push reminders and live appointment slot updates tied to provider back-office APIs.',
    ],
    tech: ['Flutter', 'BLoC', 'Firebase', 'REST APIs', 'Scheduling', 'Push Reminders'],
    screens: [
      {
        id: 'bub-ui-1',
        src: '/assets/work/bub-ui-1.webp',
        alt: 'BÜB salon discovery and filter screen',
        caption: 'Service, price & rating filters with provider approval flow',
        naturalWidth: 860,
        naturalHeight: 1878,
        fit: 'cover',
        hotspots: [
          {
            id: 'bub-filter',
            label: 'BLoC Multi-Filter Pipeline',
            shortTag: 'BLoC Filter State',
            detail:
              'Reactive BLoC filter pipeline combining location radius, rating bands, favorites, and side-by-side comparison.',
            x: 50,
            y: 44,
          },
        ],
      },
      {
        id: 'bub-ui-2',
        src: '/assets/work/bub-ui-2.webp',
        alt: 'BÜB approval-first booking workflow screen',
        caption: 'Approval-first booking request before payment confirmation',
        naturalWidth: 860,
        naturalHeight: 1878,
        fit: 'cover',
        hotspots: [
          {
            id: 'bub-flow',
            label: 'Approval-First Booking FSM',
            shortTag: 'Approval Booking FSM',
            detail:
              'Prevents double-bookings by requiring explicit salon slot approval before transitioning orders to payable state.',
            x: 50,
            y: 56,
          },
        ],
      },
      {
        id: 'bub-ui-3',
        src: '/assets/work/bub-ui-3.webp',
        alt: 'BÜB favorite salons and appointment schedule',
        caption: 'Saved favorites, real-time slot sync & push reminders',
        naturalWidth: 860,
        naturalHeight: 1878,
        fit: 'cover',
        hotspots: [
          {
            id: 'bub-sync',
            label: 'FCM Push & Slot Reconciliation',
            shortTag: 'FCM Slot Sync',
            detail:
              'Firebase push alerts and calendar slot reconciliation synced directly with provider staff dashboards.',
            x: 50,
            y: 52,
          },
        ],
      },
    ],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/bub-book-your-beauty/id6773297044',
        kind: 'apple',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.bub1.app',
        kind: 'play',
      },
    ],
  },
  {
    id: 'zdraft',
    name: 'Z DRAFT',
    monogram: 'ZD',
    tagline: 'Smart Legal Contract Drafting Web Platform',
    category: 'Legal-Tech Web',
    type: 'web',
    platforms: ['web'],
    featured: false,
    compactBadge: 'Legal Contract Drafting · zdraft.tech',
    brandColor: '#D4A84F',
    glowClass: 'from-amber-400/20 via-yellow-500/8 to-transparent',
    accentBgClass: 'bg-amber-400/15 text-amber-200 border-amber-300/25',
    role: 'Web Engineer',
    urlDisplay: 'zdraft.tech',
    iconImage: '/assets/icons/zdraft.webp',
    bentoImage: '/assets/work/zdraft-1.webp',
    metrics: [
      { label: 'Platform', value: 'Next.js Web App' },
      { label: 'Templates', value: 'Arabic / Bilingual' },
      { label: 'Output', value: 'Automated PDF' },
    ],
    summary:
      'Arabic & bilingual legal-tech web platform featuring a guided contract drafting wizard, certified legal templates, lawyer review requests, and instant PDF generation.',
    myContribution: [
      'Developed the bilingual Arabic RTL/LTR Next.js interface for the multi-step guided contract drafting wizard.',
      'Implemented structured legal template state binding and service-tier escalation flows for lawyer authoring and review.',
      'Integrated clean RTL Arabic typography and letterhead rendering for automated PDF contract exports.',
    ],
    architectureNotes: [
      'Multi-step conditional contract wizard capturing clauses, parties, and governing law rules.',
      'Certified Arabic and bilingual template library with structured legal formatting.',
      'Lawyer audit workflow paired with automated server/client PDF export.',
    ],
    tech: ['Next.js', 'Smart Contract Wizard', 'Bilingual RTL/LTR', 'PDF Generation', 'Legal Workflow'],
    screens: [
      {
        id: 'zd-1',
        src: '/assets/work/zdraft-1.webp',
        alt: 'Z DRAFT legal contract platform landing hero',
        caption: 'Smart Arabic legal drafting portal & certified document preview',
        naturalWidth: 1024,
        naturalHeight: 466,
        fit: 'contain',
        viewportBg: '#F8F9FB',
        hotspots: [
          {
            id: 'zd-wizard',
            label: 'Conditional Clause Wizard',
            shortTag: 'Contract Wizard',
            detail:
              'Dynamic clause builder guiding founders and teams through legally valid inputs in minutes.',
            x: 78,
            y: 44,
          },
          {
            id: 'zd-templates',
            label: 'Bilingual RTL Template Engine',
            shortTag: 'Template Engine',
            detail:
              'Structured Arabic and bilingual legal templates dynamically populated from validated form state.',
            x: 34,
            y: 46,
          },
        ],
      },
      {
        id: 'zd-2',
        src: '/assets/work/zdraft-2.webp',
        alt: 'Z DRAFT self-drafting and lawyer audit service tiers',
        caption: 'Self-drafting wizard, lawyer-authored contracts & audit review',
        naturalWidth: 1024,
        naturalHeight: 466,
        fit: 'contain',
        viewportBg: '#FFFFFF',
        hotspots: [
          {
            id: 'zd-services',
            label: 'Three-Tier Legal Routing FSM',
            shortTag: 'Audit Workflow',
            detail:
              'Supports automated self-drafting, bespoke lawyer drafting, and rapid review of existing contracts.',
            x: 50,
            y: 50,
          },
        ],
      },
      {
        id: 'zd-3',
        src: '/assets/work/zdraft-3.webp',
        alt: 'Z DRAFT guided contract creation flow',
        caption: 'Interactive contract parameters & review workflow',
        naturalWidth: 1024,
        naturalHeight: 466,
        fit: 'contain',
        viewportBg: '#F8F9FB',
        hotspots: [
          {
            id: 'zd-audit',
            label: 'Lawyer Escalation & Export API',
            shortTag: 'PDF Export API',
            detail:
              'One-click escalation to licensed lawyers plus high-fidelity PDF generation ready for signature.',
            x: 52,
            y: 50,
          },
        ],
      },
      {
        id: 'zd-5',
        src: '/assets/work/zdraft-5.webp',
        alt: 'Z DRAFT contract summary and export interface',
        caption: 'Document status dashboard, audit requests & PDF output',
        naturalWidth: 1024,
        naturalHeight: 466,
        fit: 'contain',
        viewportBg: '#F8F9FB',
        hotspots: [
          {
            id: 'zd-pdf',
            label: 'Arabic RTL PDF Renderer',
            shortTag: 'RTL PDF Renderer',
            detail:
              'Consistent RTL Arabic typography and letterhead rendering across exported legal PDFs.',
            x: 48,
            y: 50,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Live Platform',
        url: 'https://zdraft.tech/',
        kind: 'web',
      },
    ],
  },
  {
    id: 'canary',
    name: 'Canary',
    shortName: 'Canary',
    monogram: 'CN',
    tagline: 'Local Classifieds & Marketplace App (Egypt)',
    category: 'Marketplace Mobile App',
    type: 'mobile',
    platforms: ['mobile'],
    featured: false,
    compactBadge: 'Google Play',
    brandColor: '#1F9E8E',
    glowClass: 'from-teal-500/20 via-emerald-500/10 to-transparent',
    accentBgClass: 'bg-teal-500/15 text-teal-200 border-teal-400/25',
    role: 'Flutter & Backend Engineer',
    urlDisplay: 'com.canary.app',
    iconImage: '/assets/icons/canary.webp',
    metrics: [
      { label: 'Store', value: 'Google Play (Live)' },
      { label: 'Backend', value: 'Supabase RLS + Firebase' },
      { label: 'Payments', value: 'Paymob HMAC' },
    ],
    summary:
      'Arabic RTL local classifieds marketplace on Google Play for buying and selling cars, real estate, appliances, and local services across Egypt. Combines Flutter with Firebase Auth, FCM v1 push notifications, Paymob payments verified via HMAC-SHA512 webhooks, automated expired-ad cleanup, and a Supabase Postgres + RLS schema with signed media-upload Edge Functions.',
    myContribution: [
      'Built the Arabic RTL Flutter marketplace across categories, Egyptian governorates, saved favourites, moderation-first publishing, and real-time buyer/seller chat.',
      'Implemented backend Cloud Functions for scheduled expired-ad cleanup, Paymob payment intention & HMAC-SHA512 webhook verification, and FCM push triggers.',
      'Designed the Supabase Postgres schema with Row Level Security (RLS) across 8 tables and Firebase-JWT-verified Edge Functions for signed media uploads and push delivery.',
    ],
    architectureNotes: [
      'Moderation-first ads workflow: listings default to pending approval, with public reads restricted to approved ads and automated 7-day expiry cleanup.',
      'Dual-verified security layer: Edge Functions validate Firebase ID Tokens against Google JWKS before issuing short-lived signed upload URLs, and Paymob webhooks verify HMAC-SHA512 signatures with timing-safe comparison.',
      '8-table Supabase Postgres schema enforcing Row Level Security (RLS) across users, ads, marketplace chats, messages, notifications, reports, analytics, and static config.',
    ],
    tech: [
      'Flutter',
      'Supabase Postgres (RLS)',
      'Edge Functions',
      'Firebase Auth & FCM',
      'Paymob HMAC',
      'Cloud Functions',
    ],
    screens: [
      {
        id: 'canary-ui-1',
        src: '/assets/work/canary-ui-1.webp',
        alt: 'Canary saved favourites screen with local Egyptian ads and 7-day auto-expiry note',
        caption: 'Saved listings across Egyptian governorates with EGP pricing & 7-day auto-expiry',
        naturalWidth: 600,
        naturalHeight: 1067,
        fit: 'contain',
        viewportBg: '#FFFFFF',
        hotspots: [
          {
            id: 'cn-expiry',
            label: 'Automated Expired-Ad Cleanup',
            shortTag: 'Scheduled Cleanup',
            detail:
              'Scheduled Cloud Function automatically cleans up expired approved listings after their active window to keep marketplace results fresh.',
            x: 50,
            y: 16,
          },
          {
            id: 'cn-rls',
            label: 'Moderation-First RLS Listings',
            shortTag: 'Supabase RLS',
            detail:
              'Listings carry category, governorate, EGP price, and view tracking with Row Level Security isolating owner writes and public approved reads.',
            x: 50,
            y: 44,
          },
        ],
      },
      {
        id: 'canary-ui-2',
        src: '/assets/work/canary-ui-2.webp',
        alt: 'Canary Arabic RTL sign-in screen with brand logo',
        caption: 'Arabic RTL authentication powered by Firebase Auth',
        naturalWidth: 600,
        naturalHeight: 1067,
        fit: 'contain',
        viewportBg: '#FFFFFF',
        hotspots: [
          {
            id: 'cn-auth',
            label: 'Firebase Auth + JWKS Verification',
            shortTag: 'Firebase JWT',
            detail:
              'Users sign in via Firebase Auth; Supabase Edge Functions verify the Firebase ID Token against Google JWKS before issuing signed media upload URLs.',
            x: 50,
            y: 52,
          },
        ],
      },
      {
        id: 'canary-ui-3',
        src: '/assets/work/canary-ui-3.webp',
        alt: 'Canary more menu and notification mute controls',
        caption: 'Account hub, privacy policies & push notification controls',
        naturalWidth: 600,
        naturalHeight: 1067,
        fit: 'contain',
        viewportBg: '#FFFFFF',
        hotspots: [
          {
            id: 'cn-fcm',
            label: 'FCM Push Delivery & Mute Toggle',
            shortTag: 'FCM v1 Push',
            detail:
              'Push notifications triggered via Firebase Cloud Messaging and Supabase Edge Functions with per-user sound/mute preference controls.',
            x: 50,
            y: 72,
          },
        ],
      },
      {
        id: 'canary-ui-4',
        src: '/assets/work/canary-ui-4.webp',
        alt: 'Canary user profile screen',
        caption: 'User profile management & contact details',
        naturalWidth: 600,
        naturalHeight: 1067,
        fit: 'contain',
        viewportBg: '#FFFFFF',
        hotspots: [
          {
            id: 'cn-profile',
            label: 'Paymob HMAC-Verified Payments',
            shortTag: 'Paymob Webhook',
            detail:
              'Ad-management balance recharges run through Paymob with server-side HMAC-SHA512 webhook signature verification and timing-safe comparison.',
            x: 50,
            y: 64,
          },
        ],
      },
    ],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.canary.app',
        kind: 'play',
      },
    ],
  },
];
