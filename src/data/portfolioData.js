export const PROFILE = {
  fullName: 'Justine Khalid',
  displayName: 'JUSTINE KHALID',
  callsign: 'J45T1N0505',
  handle: '@psd__just45',
  instagramUsername: 'psd__just45',
  instagramProfileUrl: 'https://www.instagram.com/psd__just45?lqvp=MTg3dTNqOThtN3dteA==',
  instagramPostId: 'DeUb4ECj2mX',
  instagramPostUrl: 'https://www.instagram.com/p/DeUb4ECj2mX/?jplx=MXQyN3ZjaTQ5YXg3Ng==',
  school: 'SMKS AL-MADANI PONTIANAK TENGGARA',
  grade: 'Kelas 12 RPL (Rekayasa Perangkat Lunak)',
  location: 'Pontianak Tenggara, Kalimantan Barat',
  roleHeadline: 'SOFTWARE ENGINEER // FULL-STACK DEVELOPER // IT CONSULTANT',
  email: 'justine.khalid@almadani-dev.id',
  availability: 'OPEN FOR COLLABORATION & ENTERPRISE SYSTEMS',
  summary:
    'Siswa Kelas 12 RPL di SMKS Al-Madani Pontianak Tenggara yang aktif sebagai Software Developer dan IT Consultant. Berfokus membangun arsitektur aplikasi enterprise skala produksi, antarmuka WebGL/3D interaktif berkecepatan tinggi, aplikasi mobile lintas platform, serta sistem informasi terintegrasi.',
};

export const TELEMETRY_STATS = [
  {
    id: 'projects',
    value: 7,
    suffix: '+',
    label: 'PRODUCTION SYSTEMS',
    sub: 'Enterprise, Mobile, Desktop & Game',
  },
  {
    id: 'stacks',
    value: 24,
    suffix: '+',
    label: 'CORE TECHNOLOGIES',
    sub: 'WebGL, Laravel 12, React Native & Java',
  },
  {
    id: 'roles',
    value: 2,
    suffix: '',
    label: 'ACTIVE IT ROLES',
    sub: 'Software Developer & IT Consultant',
  },
  {
    id: 'uptime',
    value: 60,
    suffix: ' FPS',
    label: 'TARGET RENDER RATE',
    sub: 'Hyper-Cyberpunk 3D Overdrive',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    shortLabel: 'FRONTEND 3D',
    title: 'Frontend & Creative 3D Web',
    code: 'SYS-01',
    accent: '#FF003C',
    level: 95,
    description:
      'Merancang antarmuka modern ultra-responsif, shader & scene WebGL 3D multi-lapis, scroll choreography bi-directional, dan glassmorphism futuristik.',
    skills: [
      'React.js',
      'Vite',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
      '@react-three/fiber',
      '@react-three/drei',
      '@react-three/postprocessing',
      'GSAP (ScrollTrigger)',
      'Lenis Smooth Scroll',
      'HTML5 Canvas',
      'CSS3 3D & Liquid Glassmorphism',
    ],
  },
  {
    id: 'mobile',
    shortLabel: 'MOBILE EXPO',
    title: 'Mobile Development',
    code: 'SYS-02',
    accent: '#FF2A5F',
    level: 88,
    description:
      'Pengembangan aplikasi Android modern dengan pipeline build EAS Cloud & Gradle lokal hingga deployment serta debugging perangkat langsung via ADB.',
    skills: ['React Native', 'Expo', 'EAS CLI', 'Android Gradle Build', 'ADB'],
  },
  {
    id: 'backend',
    shortLabel: 'LARAVEL / JAVA',
    title: 'Backend & Enterprise Systems',
    code: 'SYS-03',
    accent: '#FF5C8A',
    level: 94,
    description:
      'Arsitektur sistem informasi enterprise aman, RBAC granular dengan audit trail, panel administrasi modern FilamentPHP, serta aplikasi desktop Java JDBC.',
    skills: [
      'PHP 8.4',
      'Laravel 12',
      'FilamentPHP (v3/v4/v5)',
      'PHP Native MVC (PDO)',
      'Java (Swing GUI & JDBC)',
      'RESTful API',
      'Spatie Roles/Permissions & Activity Log',
    ],
  },
  {
    id: 'database',
    shortLabel: 'DB / DEVOPS',
    title: 'Database, DevOps & Tools',
    code: 'SYS-04',
    accent: '#FF85A1',
    level: 90,
    description:
      'Perancangan skema relasional MySQL teroptimasi, kontrol versi tim menggunakan Git/GitHub, otomasi environment lokal, dan visualisasi data interaktif.',
    skills: ['MySQL', 'Git & GitHub', 'Laragon', 'XAMPP', 'Homebrew', 'Chart.js'],
  },
];

export const PROJECT_CATEGORIES = [
  'ALL',
  'Enterprise / Web',
  'Mobile',
  'Game / Canvas',
  'Desktop',
];

export const PROJECTS = [
  {
    id: 'sany-cms',
    code: 'PRJ-01',
    title: 'Enterprise Customer Management System (PT. SANY PERKASA)',
    shortTitle: 'PT. SANY PERKASA CMS',
    category: 'Enterprise / Web',
    year: '2025 – 2026',
    status: 'PRODUCTION ARCH',
    accent: '#FF003C',
    summary:
      'Arsitektur CMS skala enterprise menggunakan Laravel 12, PHP 8.4, Filament v4, Spatie Permissions, dan MySQL.',
    description:
      'Sistem manajemen pelanggan dan operasional berskala enterprise yang dirancang khusus untuk kebutuhan bisnis PT. SANY PERKASA. Mengusung panel administrasi Filament v4 yang sangat cepat, otorisasi berbasis peran (RBAC) berlapis menggunakan Spatie Roles & Permissions, pencatatan aktivitas real-time melalui Activity Log, serta struktur query MySQL yang dioptimasi untuk performa tinggi.',
    features: [
      'Manajemen hak akses granular (RBAC) & audit log aktivitas pengguna otomatis',
      'Dashboard analitik interaktif & pengelolaan data pelanggan terintegrasi',
      'Arsitektur modular Laravel 12 & PHP 8.4 dengan standar keamanan enterprise',
      'Optimasi relasi database MySQL untuk query laporan berkecepatan tinggi',
    ],
    tech: ['Laravel 12', 'PHP 8.4', 'Filament v4', 'Spatie Permissions', 'MySQL'],
    metricLabel: 'ARCHITECTURE',
    metricValue: 'ENTERPRISE MVC',
  },
  {
    id: 'nexus-apbn',
    code: 'PRJ-02',
    title: 'NEXUS APBN Financial Management System',
    shortTitle: 'NEXUS APBN FINANCE',
    category: 'Enterprise / Web',
    year: '2025',
    status: 'ACTIVE DEPLOY',
    accent: '#FF2A5F',
    summary:
      'Aplikasi manajemen keuangan berbasis PHP Native MVC, autentikasi sesi aman, analitik visual Chart.js, ekspor CSV, dan UI Dark Red Neon.',
    description:
      'Platform pencatatan dan pelaporan keuangan bergaya komando futuristik Dark Red Neon yang dibangun menggunakan arsitektur PHP Native MVC bersih berbasis PDO. Dilengkapi proteksi sesi aman, visualisasi tren arus kas & serapan anggaran via Chart.js, serta generator ekspor laporan CSV instan untuk kebutuhan audit.',
    features: [
      'Arsitektur PHP Native MVC (PDO Prepared Statements) anti SQL Injection',
      'Autentikasi sesi aman dengan proteksi otorisasi per-modul',
      'Grafik analitik anggaran real-time berbasis Chart.js interaktif',
      'Fitur ekspor data laporan keuangan instan ke format CSV',
    ],
    tech: ['PHP Native MVC', 'PDO', 'MySQL', 'Chart.js', 'Dark Red Neon UI'],
    metricLabel: 'SECURITY CORE',
    metricValue: 'PDO + SESSION',
  },
  {
    id: 'pos-cashier',
    code: 'PRJ-03',
    title: 'Point of Sale (POS) Cashier Engine',
    shortTitle: 'POS CASHIER ENGINE',
    category: 'Enterprise / Web',
    year: '2025',
    status: 'SYSTEM READY',
    accent: '#FF1744',
    summary:
      'Sistem kasir dan manajemen inventaris modern berbasis Laravel & FilamentPHP.',
    description:
      'Mesin kasir digital dan manajemen stok barang terpadu untuk operasional ritel modern. Menggunakan ekosistem Laravel dan FilamentPHP guna mempercepat proses transaksi kasir, pemantauan stok real-time, rekap penjualan harian/bulanan, serta pengelolaan katalog produk multi-kategori.',
    features: [
      'Transaksi kasir cepat dengan kalkulasi otomatis dan pencatatan riwayat',
      'Sinkronisasi inventaris dan pemantauan stok minimum otomatis',
      'Panel kontrol FilamentPHP modern yang responsif dan intuitif',
      'Ringkasan performa penjualan harian untuk pengambilan keputusan cepat',
    ],
    tech: ['Laravel', 'FilamentPHP', 'PHP 8.4', 'MySQL', 'Tailwind CSS'],
    metricLabel: 'ENGINE TYPE',
    metricValue: 'POS + INVENTORY',
  },
  {
    id: 'e-raport',
    code: 'PRJ-04',
    title: 'E-Raport Digital & Manajemen Nilai Siswa',
    shortTitle: 'E-RAPORT DIGITAL',
    category: 'Enterprise / Web',
    year: '2025',
    status: 'ACADEMIC SUITE',
    accent: '#FF2E63',
    summary:
      'Sistem akademik PHP & MySQL dengan fitur cetak laporan PDF otomatis bertema Robotic Red Neon.',
    description:
      'Platform pengelolaan nilai akademik dan evaluasi siswa berbasis web yang menggabungkan ketepatan perhitungan rapor dengan estetika futuristik Robotic Red Neon. Mendukung input nilai terstruktur, rekapitulasi peringkat otomatis, serta penerbitan dokumen raport siap cetak dalam format PDF secara instan.',
    features: [
      'Pengelolaan data siswa, mata pelajaran, dan bobot penilaian terpusat',
      'Kalkulasi nilai akhir dan predikat akademik secara otomatis & akurat',
      'Generator cetak laporan E-Raport PDF otomatis siap distribusi',
      'Antarmuka bertema Robotic Red Neon dengan keterbacaan kontras tinggi',
    ],
    tech: ['PHP', 'MySQL', 'PDF Generator', 'HTML5 / CSS3', 'JavaScript'],
    metricLabel: 'OUTPUT ENGINE',
    metricValue: 'AUTO PDF PRINT',
  },
  {
    id: 'resep-nusantara',
    code: 'PRJ-05',
    title: 'Aplikasi Resep Masakan Nusantara Mobile',
    shortTitle: 'RESEP NUSANTARA APP',
    category: 'Mobile',
    year: '2026',
    status: 'MOBILE BUILD',
    accent: '#FF477E',
    summary:
      'Aplikasi Android berbasis React Native & Expo dengan antarmuka Red-and-White Liquid Glass, timer masak interaktif, dan checklist bahan.',
    description:
      'Aplikasi kuliner Nusantara lintas platform Android yang menonjolkan estetika visual Red-and-White Liquid Glass modern. Dilengkapi katalog resep daerah terstruktur, timer memasak interaktif untuk presisi waktu, serta checklist bahan dinamis yang memudahkan pengguna saat menyiapkan masakan.',
    features: [
      'Antarmuka Red-and-White Liquid Glass responsif dan halus di Android',
      'Timer masak interaktif terintegrasi langsung di setiap langkah resep',
      'Checklist bahan dinamis dengan indikator progres persiapan masakan',
      'Pipeline build Android APK/AAB menggunakan Expo & EAS CLI',
    ],
    tech: ['React Native', 'Expo', 'EAS CLI', 'Android Gradle', 'ADB'],
    metricLabel: 'PLATFORM',
    metricValue: 'ANDROID MOBILE',
  },
  {
    id: 'pacman-arcade',
    code: 'PRJ-06',
    title: 'Pac-Man Arcade Engine',
    shortTitle: 'PAC-MAN ENGINE',
    category: 'Game / Canvas',
    year: '2025',
    status: '60 FPS ARCADE',
    accent: '#FF003C',
    summary:
      'Game browser HTML5 Canvas & JavaScript murni dengan sistem AI multi-enemy dan deteksi kolisi real-time.',
    description:
      'Rekreasi arcade klasik berkecepatan 60 FPS yang dibangun murni menggunakan HTML5 Canvas API dan JavaScript ES6+ tanpa framework game eksternal. Menghadirkan loop animasi presisi, state machine AI multi-musuh dengan pola pengejaran berbeda, skor dinamis, serta deteksi kolisi pixel/tile real-time.',
    features: [
      'Game loop HTML5 Canvas murni 60 FPS dengan rendering halus',
      'Sistem AI multi-enemy dengan perilaku navigasi & pengejaran adaptif',
      'Deteksi kolisi real-time presisi tinggi antara karakter, dinding, dan item',
      'Kontrol responsif keyboard dengan pelacakan skor & nyawa langsung',
    ],
    tech: ['HTML5 Canvas', 'JavaScript ES6+', 'Multi-Enemy AI', 'Collision Engine'],
    metricLabel: 'RENDER ENGINE',
    metricValue: 'VANILLA 60 FPS',
  },
  {
    id: 'faktur-demo',
    code: 'PRJ-07',
    title: 'FakturDemo & Sistem Inventaris Apotek',
    shortTitle: 'FAKTURDEMO APOTEK',
    category: 'Desktop',
    year: '2025',
    status: 'DESKTOP JDBC',
    accent: '#E11D48',
    summary:
      'Aplikasi desktop berbasis Java Swing dan koneksi database JDBC MySQL.',
    description:
      'Perangkat lunak desktop manajemen transaksi faktur dan inventaris stok obat apotek berbasis Java Swing GUI. Terhubung langsung ke basis data MySQL melalui driver JDBC untuk memastikan integritas transaksi faktur, pembaruan stok otomatis, dan pencarian data obat yang cepat.',
    features: [
      'Antarmuka desktop Java Swing GUI terstruktur untuk kasir & gudang apotek',
      'Koneksi database relasional real-time menggunakan JDBC MySQL',
      'Pengelolaan faktur penjualan, detail item, dan validasi stok obat',
      'Struktur OOP Java yang rapi dan mudah dikembangkan untuk skala klinik',
    ],
    tech: ['Java', 'Swing GUI', 'JDBC', 'MySQL', 'OOP'],
    metricLabel: 'RUNTIME',
    metricValue: 'DESKTOP JVM',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'it-consultant',
    period: 'Juli 2026 – Sekarang',
    role: 'IT Consultant',
    organization: 'SMKS AL-MADANI PONTIANAK TENGGARA',
    badge: 'ACTIVE ROLE // CONSULTING',
    side: 'right',
    description:
      'Bertanggung jawab atas analisis kebutuhan bisnis dan sistem, penyusunan rekomendasi arsitektur teknologi, serta koordinasi teknis dalam siklus pengembangan perangkat lunak.',
    highlights: [
      'Analisis kebutuhan bisnis, alur pengguna, dan spesifikasi teknis sistem',
      'Koordinasi teknis lintas tim dalam perencanaan dan eksekusi pengembangan software',
      'Evaluasi arsitektur aplikasi dan efisiensi integrasi basis data',
    ],
  },
  {
    id: 'software-developer',
    period: 'Januari 2025 – Sekarang',
    role: 'Software Developer',
    organization: 'SMKS AL-MADANI PONTIANAK TENGGARA',
    badge: 'ACTIVE ROLE // ENGINEERING',
    side: 'left',
    description:
      'Mengembangkan aplikasi web full-stack, melaksanakan pengujian kualitas dan performa sistem secara menyeluruh, serta mengoptimasi struktur kode dan performa basis data.',
    highlights: [
      'Pengembangan aplikasi web full-stack modern (Laravel, React, PHP Native MVC)',
      'Pengujian kualitas (QA), debugging mendalam, dan profiling performa sistem',
      'Optimasi query, normalisasi skema MySQL, dan refaktorisasi kode bersih',
    ],
  },
  {
    id: 'education-rpl',
    period: 'Kelas 12 RPL',
    role: 'Rekayasa Perangkat Lunak (RPL)',
    organization: 'SMKS AL-MADANI PONTIANAK TENGGARA',
    badge: 'EDUCATION // SPECIALIZATION',
    side: 'right',
    description:
      'Menempuh pendidikan kejuruan Rekayasa Perangkat Lunak dengan fokus mendalam pada pengembangan web modern, aplikasi mobile React Native, pemrograman desktop Java, dan manajemen basis data.',
    highlights: [
      'Penguasaan siklus penuh Software Development Life Cycle (SDLC)',
      'Pembangunan portofolio proyek nyata lintas Web, Mobile, Desktop & Game',
      'Kolaborasi proyek berbasis Git, GitHub, dan standar engineering modern',
    ],
  },
];
