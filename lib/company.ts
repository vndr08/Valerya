export const COMPANY = {
  legalName: 'PT Valerya Teknologi Indonesia',
  brandName: 'Valerya Technologies',
  tagline: 'Engineering Intelligent Solutions.',
  entityType: 'Perseroan Perorangan',
  foundedYear: 2026,
  director: 'Ivander Johana Pratama',
  ahuNumber: 'AHU-A111485.AH.01.30.Tahun 2026',
  legalFootnote:
    'Nomor pengesahan dan bentuk badan usaha mengacu pada dokumen profil perusahaan. Dokumen OSS yang tersedia mencantumkan nama pelaku usaha perorangan; NIB atas nama perseroan dikonfirmasi secara terpisah sesuai kebutuhan administrasi mitra.',
  domicileShort: 'Kabupaten Bekasi, Jawa Barat',
  address:
    'Griya Asri 2, Blok CA7 No. 3, Sumberjaya, Tambun Selatan, Kabupaten Bekasi, Jawa Barat 17510',
  email: 'valerya.tech@gmail.com',
  phoneDisplay: '+62 821 7515 4739',
  phoneHref: 'tel:+6282175154739',
  whatsappHref: 'https://wa.me/6282175154739',
  companyProfilePdf: '/company-profile.pdf',
  siteUrl: 'https://valerya.my.id',
  vanguardDashboardUrl: 'https://vanguard.valerya.my.id/dashboard',
} as const;

export const KBLI_LIST = [
  {
    code: '58290',
    title: 'Penerbitan Perangkat Lunak (Software) Lainnya',
    scope: 'Perancangan, pengembangan, dan distribusi produk perangkat lunak terstruktur untuk kebutuhan organisasi dan operasional.',
  },
  {
    code: '62199',
    title: 'Aktivitas Pemrograman Komputer Lainnya YTDL',
    scope: 'Rekayasa aplikasi kustom, arsitektur sistem informasi internal, integrasi antarmuka pemrograman (API), serta pemeliharaan teknis.',
  },
  {
    code: '62194',
    title: 'Aktivitas Pengembangan Komponen Dasar Kecerdasan Buatan',
    scope: 'Penerapan modul kecerdasan buatan, pemrosesan pengetahuan terstruktur, sistem klasifikasi, dan asistensi keputusan berbasis data.',
  },
] as const;

export interface CapabilitySpec {
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  engineeringFocus: string;
}

export const CAPABILITIES: CapabilitySpec[] = [
  {
    code: '01',
    slug: 'software-development',
    title: 'Pengembangan Perangkat Lunak Operasional',
    subtitle: 'Custom Software Architecture',
    summary:
      'Membangun aplikasi web, sistem informasi internal, pusat kendali operasional, dan alur administrasi yang dirancang presisi mengikuti proses kerja nyata di lapangan maupun kantor pusat.',
    deliverables: [
      'Aplikasi operasional web & sistem manajemen internal',
      'Dashboard pemantauan lintas peran (operator, supervisor, manajemen)',
      'Digitalisasi alur persetujuan, audit log, dan pelaporan berkala',
      'Modernisasi sistem lama agar lebih stabil dan mudah dipelihara',
    ],
    engineeringFocus: 'Pemodelan domain yang rapi, otorisasi berbasis peran, serta antarmuka kerja berkecepatan tinggi tanpa beban visual.',
  },
  {
    code: '02',
    slug: 'ai-automation',
    title: 'Kecerdasan Buatan & Automasi Terarah',
    subtitle: 'Applied AI & Workflow Automation',
    summary:
      'Menerapkan AI secara terukur pada titik kerja yang benar-benar membutuhkan percepatan: asisten teknis berbasis dokumen internal, klasifikasi laporan, ekstraksi informasi, dan automasi tugas berulang.',
    deliverables: [
      'Asisten digital berbasis basis pengetahuan organisasi (RAG terstruktur)',
      'Triase otomatis laporan kendala, tiket layanan, dan dokumen operasional',
      'Automasi alur kerja lintas kanal pesan dan sistem pencatatan internal',
      'Batas keamanan respons (guardrails) dan mekanisme eskalasi ke manusia',
    ],
    engineeringFocus: 'AI diterapkan sebagai instrumen bantu yang transparan dan dapat diaudit, bukan pengganti keputusan kritis manusia.',
  },
  {
    code: '03',
    slug: 'product-engineering',
    title: 'Rekayasa Produk Digital',
    subtitle: 'End-to-End Product Engineering',
    summary:
      'Merancang dan membangun produk perangkat lunak dari perumusan masalah, pembuatan prototipe fungsional, pengujian MVP, hingga penguatan arsitektur menuju penggunaan yang lebih luas.',
    deliverables: [
      'Perumusan arsitektur produk, skema data inti, dan spesifikasi teknis',
      'Prototipe fungsional & Minimum Viable Product (MVP) untuk validasi nyata',
      'Desain antarmuka sistem kerja (design system & interaksi presisi)',
      'Pengujian fungsional, performa, serta iterasi pasca-uji lapangan',
    ],
    engineeringFocus: 'Fondasi kode modular yang siap tumbuh tanpa harus menulis ulang sistem dari nol saat skala bertambah.',
  },
  {
    code: '04',
    slug: 'system-integration',
    title: 'Integrasi Sistem & Arsitektur Data',
    subtitle: 'System & Data Integration',
    summary:
      'Menyatukan sistem yang terpisah—mulai dari API layanan pihak ketiga, basis data internal, perangkat telemetri, hingga kanal komunikasi—ke dalam satu aliran informasi yang utuh dan konsisten.',
    deliverables: [
      'Pengembangan dan orkestrasi REST API / webhook antar-layanan',
      'Sinkronisasi basis data operasional dan penataan skema data utama',
      'Integrasi kanal komunikasi (seperti WhatsApp gateway & notifikasi sistem)',
      'Pipeline pelaporan dan visualisasi metrik untuk evaluasi manajemen',
    ],
    engineeringFocus: 'Kontrak data yang tegas, penanganan kegagalan jaringan (idempotency & retry), serta visibilitas log pertukaran data.',
  },
  {
    code: '05',
    slug: 'deployment-maintenance',
    title: 'Deployment, Keandalan & Pemeliharaan',
    subtitle: 'Infrastructure & Lifecycle Care',
    summary:
      'Menyiapkan lingkungan rilis yang tertata, dokumentasi rekayasa yang jelas, pemantauan kesehatan aplikasi, serta perbaikan berkelanjutan setelah sistem digunakan oleh tim operasional.',
    deliverables: [
      'Konfigurasi lingkungan produksi, staging, serta alur rilis terotomasi',
      'Dokumentasi arsitektur, panduan operasional, dan serah terima teknis',
      'Pemantauan error, penelusuran kendala (troubleshooting), dan optimasi beban',
      'Pemeliharaan berkala dan penyesuaian fitur mengikuti perkembangan organisasi',
    ],
    engineeringFocus: 'Perangkat lunak yang baik diukur dari kemudahannya dioperasikan, dipahami tim berikutnya, dan dijaga keandalannya.',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: 'P-01',
    title: 'Berangkat dari Cara Kerja Nyata',
    body: 'Setiap keputusan arsitektur dimulai dari pengamatan terhadap alur kerja operator, kendala lapangan, dan batasan organisasi—bukan dari tren teknologi sesaat.',
  },
  {
    code: 'P-02',
    title: 'Kejelasan Teknis & Keterbukaan',
    body: 'Ruang lingkup, kompromi teknis, status kesiapan fitur, dan risiko implementasi dikomunikasikan secara lugas sejak hari pertama agar kolaborasi berjalan sehat.',
  },
  {
    code: 'P-03',
    title: 'AI yang Bertanggung Jawab',
    body: 'Kecerdasan buatan ditempatkan di area yang memberi nilai ukur nyata dengan batas verifikasi manusia yang jelas, terutama pada konteks teknis dan keselamatan kerja.',
  },
  {
    code: 'P-04',
    title: 'Dirancang untuk Dipelihara',
    body: 'Struktur kode yang bersih, pengujian otomatis pada fungsi krusial, dan dokumentasi yang tertib memastikan sistem tetap andal untuk dikembangkan jangka panjang.',
  },
] as const;

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    phase: 'Discovery & Pemetaan',
    title: 'Pahami Kebutuhan',
    description:
      'Mempelajari proses kerja yang sedang berjalan, peran pengguna, titik hambatan operasional, target keberhasilan, serta batasan teknis maupun waktu proyek.',
    outputs: ['Peta alur operasional', 'Definisi ruang lingkup & prioritas', 'Identifikasi risiko teknis'],
  },
  {
    step: '02',
    phase: 'Arsitektur & Spesifikasi',
    title: 'Rancang Sistem',
    description:
      'Menetapkan arsitektur perangkat lunak, model data utama, kontrak integrasi antar-sistem, rancangan antarmuka pengguna, dan tahapan rilis.',
    outputs: ['Rancangan arsitektur & skema data', 'Prototipe antarmuka kerja', 'Rencana tahapan pembangunan'],
  },
  {
    step: '03',
    phase: 'Konstruksi & Verifikasi',
    title: 'Bangun dan Uji',
    description:
      'Mengembangkan modul secara bertahap dengan standar kode ketat, menjalankan pengujian teknis menyeluruh, serta meninjau fungsi langsung bersama pengguna.',
    outputs: ['Iterasi perangkat lunak teruji', 'Validasi skenario penggunaan', 'Perbaikan berbasis umpan balik'],
  },
  {
    step: '04',
    phase: 'Rilis & Keberlanjutan',
    title: 'Implementasi dan Evaluasi',
    description:
      'Menyiapkan lingkungan produksi, menyusun dokumentasi teknis dan panduan pengguna, mendampingi transisi operasional, serta mengevaluasi kinerja sistem.',
    outputs: ['Deployment lingkungan produksi', 'Dokumentasi & panduan kerja', 'Evaluasi performa pasca-rilis'],
  },
] as const;

export const PARTNERSHIP_MODELS = [
  {
    title: 'Proyek Pengembangan Khusus',
    description: 'Pembangunan sistem perangkat lunak atau aplikasi internal dengan ruang lingkup, tahapan, dan target serah terima yang terdefinisi jelas.',
  },
  {
    title: 'Pengembangan Bersama (Co-Development)',
    description: 'Kolaborasi teknis berdampingan dengan tim internal mitra untuk mempercepat pembangunan modul, integrasi, atau arsitektur baru.',
  },
  {
    title: 'Pilot & Validasi Lapangan',
    description: 'Uji coba terarah pada skala terbatas—termasuk eksplorasi implementasi NIRA atau VANGUARD—untuk memvalidasi kecocokan dengan alur operasional nyata.',
  },
  {
    title: 'Kemitraan Produk & Industri',
    description: 'Kerja sama jangka menengah bersama pelaku logistik, transportasi, pendidikan, atau organisasi publik dalam mematangkan solusi spesifik industri.',
  },
  {
    title: 'Dukungan & Pemeliharaan Berkelanjutan',
    description: 'Pendampingan teknis pasca-implementasi meliputi pemantauan, peningkatan performa, serta pengembangan fitur tahap berikutnya.',
  },
] as const;

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.brandName,
    legalName: COMPANY.legalName,
    description:
      'Perusahaan teknologi Indonesia yang mengembangkan perangkat lunak operasional, solusi kecerdasan buatan, integrasi sistem, dan produk digital.',
    foundingDate: String(COMPANY.foundedYear),
    founder: {
      '@type': 'Person',
      name: COMPANY.director,
      jobTitle: 'Direktur',
    },
    email: COMPANY.email,
    telephone: '+62-821-7515-4739',
    url: COMPANY.siteUrl,
    logo: `${COMPANY.siteUrl}/logo.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Griya Asri 2, Blok CA7 No. 3, Sumberjaya, Tambun Selatan',
      addressLocality: 'Kabupaten Bekasi',
      addressRegion: 'Jawa Barat',
      postalCode: '17510',
      addressCountry: 'ID',
    },
  };
}
