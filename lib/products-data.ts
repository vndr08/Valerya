export interface VanguardVehicle {
  id: string;
  callsign: string;
  type: string;
  driver: string;
  corridor: string;
  origin: string;
  destination: string;
  status: 'Bergerak' | 'Dalam Zona Tujuan' | 'Peringatan Rute' | 'Siaga Depo';
  statusTone: 'nominal' | 'arrived' | 'warning' | 'standby';
  speedKmh: number;
  heading: string;
  eta: string;
  cargoNote: string;
  /** Waypoints [x, y] on 760x420 schematic corridor map */
  routePoints: [number, number][];
  /** Base progress 0..1 along routePoints */
  baseProgress: number;
  geofenceZoneId: string;
  lastSync: string;
  tripHistory: { time: string; event: string; location: string }[];
}

export interface VanguardGeofence {
  id: string;
  name: string;
  code: string;
  cx: number;
  cy: number;
  radius: number;
  rule: string;
}

export interface VanguardDispatchTask {
  id: string;
  unitId: string;
  title: string;
  corridor: string;
  window: string;
  priority: 'Utama' | 'Terjadwal' | 'Pemantauan';
  state: 'Aktif' | 'Verifikasi Bongkar' | 'Perlu Konfirmasi';
  checkpoint: string;
}

export interface VanguardIncident {
  id: string;
  unitId: string;
  timestamp: string;
  category: string;
  severity: 'Perhatian' | 'Informasi';
  summary: string;
  evidenceNote: string;
  actionTaken: string;
}

export const VANGUARD_GEOFENCES: VanguardGeofence[] = [
  {
    id: 'gf-priok',
    name: 'Terminal Logistik Priok',
    code: 'GF-01',
    cx: 132,
    cy: 118,
    radius: 52,
    rule: 'Batas tunggu muat maks. 90 menit',
  },
  {
    id: 'gf-bekasi',
    name: 'Depo Tambun / Bekasi',
    code: 'GF-02',
    cx: 334,
    cy: 244,
    radius: 56,
    rule: 'Pusat keberangkatan & inspeksi pra-jalan',
  },
  {
    id: 'gf-cikarang',
    name: 'Kawasan Industri Cikarang',
    code: 'GF-03',
    cx: 538,
    cy: 182,
    radius: 62,
    rule: 'Validasi kedatangan & bukti serah terima',
  },
];

export const VANGUARD_VEHICLES: VanguardVehicle[] = [
  {
    id: 'VGD-01',
    callsign: 'Unit Wingbox 01',
    type: 'Heavy Wingbox · 10 Roda',
    driver: 'R. Hidayat (Simulasi)',
    corridor: 'Koridor Bekasi → Cikarang',
    origin: 'Depo Bekasi (GF-02)',
    destination: 'Hub Industri Cikarang (GF-03)',
    status: 'Bergerak',
    statusTone: 'nominal',
    speedKmh: 58,
    heading: 'Timur — 082°',
    eta: '24 mnt',
    cargoNote: 'Komponen manufaktur · Segel terverifikasi',
    routePoints: [
      [334, 244],
      [392, 226],
      [456, 204],
      [538, 182],
    ],
    baseProgress: 0.56,
    geofenceZoneId: 'gf-cikarang',
    lastSync: 'Simulasi · 12 dtk lalu',
    tripHistory: [
      { time: '07:40', event: 'Inspeksi pra-perjalanan selesai', location: 'Depo Bekasi' },
      { time: '08:05', event: 'Keluar zona geofence keberangkatan', location: 'Gerbang Barat GF-02' },
      { time: '08:42', event: 'Melintasi titik pantau KM 28', location: 'Jalur Utama Timur' },
    ],
  },
  {
    id: 'VGD-02',
    callsign: 'Unit Distribusi 02',
    type: 'Box Berpendingin · 6 Roda',
    driver: 'A. Saputra (Simulasi)',
    corridor: 'Koridor Priok → Cikarang',
    origin: 'Terminal Priok (GF-01)',
    destination: 'Hub Industri Cikarang (GF-03)',
    status: 'Dalam Zona Tujuan',
    statusTone: 'arrived',
    speedKmh: 0,
    heading: 'Berhenti di Dermaga B',
    eta: 'Tiba',
    cargoNote: 'Rantai dingin · Suhu kabin kargo stabil',
    routePoints: [
      [132, 118],
      [246, 134],
      [388, 152],
      [538, 182],
    ],
    baseProgress: 0.96,
    geofenceZoneId: 'gf-cikarang',
    lastSync: 'Simulasi · 5 dtk lalu',
    tripHistory: [
      { time: '06:15', event: 'Muat barang selesai & manifest tercatat', location: 'Terminal Priok' },
      { time: '07:55', event: 'Masuk radius geofence kawasan tujuan', location: 'Cikarang GF-03' },
      { time: '08:12', event: 'Proses verifikasi bongkar muat', location: 'Dermaga B-04' },
    ],
  },
  {
    id: 'VGD-03',
    callsign: 'Prime Mover 03',
    type: 'Tractor Head · Kontainer 40ft',
    driver: 'D. Kurniawan (Simulasi)',
    corridor: 'Koridor Cikarang → Priok',
    origin: 'Hub Industri Cikarang (GF-03)',
    destination: 'Terminal Priok (GF-01)',
    status: 'Peringatan Rute',
    statusTone: 'warning',
    speedKmh: 22,
    heading: 'Barat Laut — Pengalihan Jalur',
    eta: '52 mnt (+18 mnt)',
    cargoNote: 'Kontainer ekspor · Pengalihan kepadatan arteri',
    routePoints: [
      [538, 182],
      [442, 276],
      [278, 288],
      [194, 198],
      [132, 118],
    ],
    baseProgress: 0.48,
    geofenceZoneId: 'gf-priok',
    lastSync: 'Simulasi · 8 dtk lalu',
    tripHistory: [
      { time: '07:10', event: 'Berangkat dari kawasan industri', location: 'Cikarang GF-03' },
      { time: '08:04', event: 'Deteksi deviasi jalur utama (pengalihan lalu lintas)', location: 'Simpang Selatan' },
      { time: '08:09', event: 'Dispatcher meninjau estimasi kedatangan baru', location: 'Control Tower' },
    ],
  },
  {
    id: 'VGD-04',
    callsign: 'Unit Feeder 04',
    type: 'CDD Long Box',
    driver: 'M. Pratama (Simulasi)',
    corridor: 'Siaga Depo Bekasi',
    origin: 'Depo Bekasi (GF-02)',
    destination: 'Menunggu Penugasan Siang',
    status: 'Siaga Depo',
    statusTone: 'standby',
    speedKmh: 0,
    heading: 'Parkir Jalur Inspeksi 02',
    eta: 'Jadwal 10:30',
    cargoNote: 'Siap muat · Pemeriksaan rutin selesai',
    routePoints: [
      [334, 244],
      [252, 192],
      [132, 118],
    ],
    baseProgress: 0.04,
    geofenceZoneId: 'gf-bekasi',
    lastSync: 'Simulasi · 19 dtk lalu',
    tripHistory: [
      { time: '07:30', event: 'Serah terima shift pagi tercatat', location: 'Depo Bekasi GF-02' },
      { time: '08:20', event: 'Pengecekan kelengkapan dokumen jalan', location: 'Depo Bekasi GF-02' },
    ],
  },
];

export const VANGUARD_TASKS: VanguardDispatchTask[] = [
  {
    id: 'DSP-401',
    unitId: 'VGD-01',
    title: 'Pengiriman Komponen Lini Perakitan',
    corridor: 'Bekasi → Cikarang',
    window: '08:00 – 09:30 WIB',
    priority: 'Utama',
    state: 'Aktif',
    checkpoint: 'Menuju titik serah terima Gerbang Timur',
  },
  {
    id: 'DSP-402',
    unitId: 'VGD-02',
    title: 'Distribusi Muatan Terkontrol Suhu',
    corridor: 'Priok → Cikarang',
    window: '06:15 – 08:30 WIB',
    priority: 'Terjadwal',
    state: 'Verifikasi Bongkar',
    checkpoint: 'Menunggu tanda tangan bukti bongkar',
  },
  {
    id: 'DSP-403',
    unitId: 'VGD-03',
    title: 'Penarikan Kontainer Jadwal Kapal Sore',
    corridor: 'Cikarang → Priok',
    window: '07:10 – 09:45 WIB',
    priority: 'Pemantauan',
    state: 'Perlu Konfirmasi',
    checkpoint: 'Validasi jalur alternatif oleh supervisor',
  },
];

export const VANGUARD_INCIDENTS: VanguardIncident[] = [
  {
    id: 'INC-18',
    unitId: 'VGD-03',
    timestamp: '08:04 WIB (Simulasi)',
    category: 'Deviasi Jalur & Keterlambatan',
    severity: 'Perhatian',
    summary: 'Unit keluar dari koridor utama sejauh 2,4 km akibat penutupan akses arteri.',
    evidenceNote: 'Catatan koordinat rute + konfirmasi pesan pengemudi tersimpan pada log tugas.',
    actionTaken: 'Rute alternatif disetujui dispatcher; estimasi tiba diperbarui +18 menit.',
  },
  {
    id: 'INC-17',
    unitId: 'VGD-02',
    timestamp: '07:58 WIB (Simulasi)',
    category: 'Notifikasi Geofence Kedatangan',
    severity: 'Informasi',
    summary: 'Unit memasuki zona GF-03 tepat sesuai jendela jadwal operasional.',
    evidenceNote: 'Stempel waktu masuk otomatis & lampiran foto segel utuh.',
    actionTaken: 'Status tugas dialihkan ke tahap verifikasi bongkar muat.',
  },
];

export interface NiraStep {
  stageLabel: string;
  operatorPrompt: string;
  userReplyChoice: string;
  niraResponse: string;
  checklist: string[];
  ticketStatus: 'Belum Dibuat' | 'Draf Triase' | 'Tiket Terbuka' | 'Dieskalasi ke Teknisi';
  severity: 'Sedang' | 'Tinggi';
  recommendedAction: string;
}

export interface NiraScenario {
  id: string;
  code: string;
  title: string;
  vehicleClass: string;
  channel: string;
  ticketId: string;
  category: string;
  summary: string;
  steps: NiraStep[];
}

export const NIRA_SCENARIOS: NiraScenario[] = [
  {
    id: 'overheat',
    code: 'SKN-01',
    title: 'Indikator Suhu Mesin Meningkat di Jalur Tol',
    vehicleClass: 'Truk Distribusi Menengah',
    channel: 'Kanal Pesan Operator (Simulasi WhatsApp)',
    ticketId: 'NIRA-SIM-204',
    category: 'Sistem Pendingin Mesin',
    summary: 'Pengemudi melaporkan jarum temperatur mendekati batas merah saat membawa muatan penuh.',
    steps: [
      {
        stageLabel: '01 · Identifikasi Awal & Keselamatan',
        operatorPrompt: 'Pengemudi mengirim pesan: "Suhu mesin naik hampir merah di KM 31, AC mulai kurang dingin."',
        userReplyChoice: 'Kirim panduan pengamanan awal',
        niraResponse:
          'Prioritas keselamatan: arahkan pengemudi menepi di bahu jalan/rest area aman terdekat, nyalakan lampu darurat, matikan beban AC, dan JANGAN membuka tutup radiator saat mesin panas.',
        checklist: [
          'Konfirmasi posisi berhenti kendaraan aman',
          'Instruksi larangan membuka tutup radiator bertekanan',
          'Permintaan foto panel instrumen & kolong depan',
        ],
        ticketStatus: 'Draf Triase',
        severity: 'Tinggi',
        recommendedAction: 'Verifikasi posisi aman pengemudi sebelum pemeriksaan visual.',
      },
      {
        stageLabel: '02 · Pengumpulan Gejala Terstruktur',
        operatorPrompt: 'Pengemudi mengonfirmasi sudah menepi aman di Rest Area KM 33 dan mengirim foto reservoir cairan pendingin tampak di bawah batas minimum.',
        userReplyChoice: 'Catat gejala & susun tiket teknis',
        niraResponse:
          'Gejala terstruktur dicatat: penurunan level coolant dengan indikasi kebocoran selang/sambungan. NIRA otomatis merangkum kronologi, lokasi, dan lampiran ke dalam tiket operasional.',
        checklist: [
          'Lokasi terkunci: Rest Area KM 33',
          'Indikasi visual: level reservoir rendah',
          'Klasifikasi risiko: berpotensi merusak mesin bila dipaksa jalan',
        ],
        ticketStatus: 'Tiket Terbuka',
        severity: 'Tinggi',
        recommendedAction: 'Teruskan tiket ke koordinator mekanik & tim dispatch.',
      },
      {
        stageLabel: '03 · Eskalasi & Tindak Lanjut Operasional',
        operatorPrompt: 'Kendaraan tidak disarankan melanjutkan perjalanan sebelum pemeriksaan fisik oleh mekanik.',
        userReplyChoice: 'Eskalasi ke petugas teknis & pantau SLA',
        niraResponse:
          'Tiket NIRA-SIM-204 dieskalasi ke Teknisi Siaga & Supervisor Armada. Status pemantauan aktif hingga pemeriksaan lapangan selesai dan tiket ditutup secara resmi.',
        checklist: [
          'Notifikasi eskalasi terkirim ke teknisi piket',
          'Koordinasi unit pengganti bila muatan mendesak',
          'Riwayat penanganan tersimpan untuk evaluasi berkala',
        ],
        ticketStatus: 'Dieskalasi ke Teknisi',
        severity: 'Tinggi',
        recommendedAction: 'Menunggu konfirmasi kedatangan mekanik lapangan.',
      },
    ],
  },
  {
    id: 'airbrake',
    code: 'SKN-02',
    title: 'Peringatan Tekanan Udara Rem Menurun',
    vehicleClass: 'Tractor Head / Heavy Duty',
    channel: 'Kanal Pesan Operator (Simulasi WhatsApp)',
    ticketId: 'NIRA-SIM-209',
    category: 'Sistem Pengereman & Pneumatik',
    summary: 'Buzzer tekanan angin berbunyi saat manuver di area penyangga pelabuhan.',
    steps: [
      {
        stageLabel: '01 · Penghentian Operasional Aman',
        operatorPrompt: 'Pengemudi melapor: "Indikator angin rem turun di bawah standar dan buzzer bunyi waktu antre gerbang."',
        userReplyChoice: 'Aktifkan protokol berhenti aman',
        niraResponse:
          'Instruksi wajib: hentikan unit di jalur aman segera sebelum tekanan turun lebih jauh, pasang ganjal roda (wheel chock), dan laporkan angka bar pada manometer kabin.',
        checklist: [
          'Unit berhenti penuh & ganjal roda terpasang',
          'Pembacaan indikator tekanan kabin diminta',
          'Operasi jalan dihentikan sementara demi keselamatan',
        ],
        ticketStatus: 'Draf Triase',
        severity: 'Tinggi',
        recommendedAction: 'Pastikan kendaraan terkunci aman di area rata.',
      },
      {
        stageLabel: '02 · Pemeriksaan Awal Non-Bongkar',
        operatorPrompt: 'Pengemudi melaporkan terdengar suara desis udara di sambungan selang kopling trailer belakang.',
        userReplyChoice: 'Rekam temuan & buat tiket prioritas',
        niraResponse:
          'Temuan suara kebocoran pada jalur coupling dicatat beserta rekaman singkat dari pengemudi. Sistem menyusun tiket prioritas keselamatan tanpa mengizinkan perbaikan darurat tidak standar.',
        checklist: [
          'Titik keluhan: kopling selang angin trailer',
          'Bukti catatan operator terlampir pada tiket',
          'Status operasi unit: ditahan (hold)',
        ],
        ticketStatus: 'Tiket Terbuka',
        severity: 'Tinggi',
        recommendedAction: 'Penugasan teknisi rem/pneumatik ke lokasi antrean.',
      },
      {
        stageLabel: '03 · Eskalasi & Penutupan Terverifikasi',
        operatorPrompt: 'Tiket diteruskan ke pengawas teknik untuk penggantian seal/kopling dan uji tekanan ulang.',
        userReplyChoice: 'Eskalasi & kunci alur verifikasi',
        niraResponse:
          'Tiket NIRA-SIM-209 berstatus Eskalasi Aktif. Tiket hanya dapat ditutup setelah petugas teknis mengunggah hasil uji tekanan normal sesuai SOP perusahaan.',
        checklist: [
          'Petugas teknis menerima detail gejala sebelum berangkat',
          'Syarat penutupan tiket: validasi uji fungsi oleh mekanik',
          'Data pola kendala masuk ke laporan evaluasi bulanan',
        ],
        ticketStatus: 'Dieskalasi ke Teknisi',
        severity: 'Tinggi',
        recommendedAction: 'Verifikasi perbaikan fisik oleh petugas berwenang.',
      },
    ],
  },
  {
    id: 'reefer',
    code: 'SKN-03',
    title: 'Fluktuasi Suhu Ruang Muatan Berpendingin',
    vehicleClass: 'Box Pendingin (Cold Chain)',
    channel: 'Kanal Pesan Operator (Simulasi WhatsApp)',
    ticketId: 'NIRA-SIM-215',
    category: 'Kelistrikan & Unit Pendingin Kargo',
    summary: 'Suhu ruang kargo naik 3°C dari ambang target saat transit distribusi antar-kota.',
    steps: [
      {
        stageLabel: '01 · Pengecekan Prosedur Dasar',
        operatorPrompt: 'Operator melapor: "Display suhu box naik dari 4°C ke 7°C setelah titik bongkar pertama."',
        userReplyChoice: 'Pandu pemeriksaan pintu & mode pendingin',
        niraResponse:
          'Panduan awal: periksa kerapatan karet pintu belakang, pastikan tirai udara tertutup rapat pasca-bongkar pertama, dan cek apakah kode alarm muncul pada panel kontrol reefer.',
        checklist: [
          'Pemeriksaan rapat pintu & segel ruang muat',
          'Pengecekan kode panel kontrol unit pendingin',
          'Hindari membuka pintu ruang kargo tanpa keperluan',
        ],
        ticketStatus: 'Draf Triase',
        severity: 'Sedang',
        recommendedAction: 'Pantau perubahan suhu selama 10 menit setelah pengecekan pintu.',
      },
      {
        stageLabel: '02 · Pencatatan Kode Panel & Tiket',
        operatorPrompt: 'Pintu sudah rapat namun panel menampilkan kode peringatan kipas evaporator dan suhu belum turun.',
        userReplyChoice: 'Catat kode panel ke tiket operasional',
        niraResponse:
          'Kode peringatan panel dan foto display tercatat otomatis pada tiket NIRA-SIM-215 agar tim teknik dan koordinator logistik dapat mengambil keputusan cepat terhadap muatan.',
        checklist: [
          'Kode panel & stempel waktu tercatat rapi',
          'Estimasi sisa waktu tempuh ke titik tujuan dihitung',
          'Koordinator operasional mendapat ringkasan risiko muatan',
        ],
        ticketStatus: 'Tiket Terbuka',
        severity: 'Sedang',
        recommendedAction: 'Koordinasi prioritas bongkar di tujuan terdekat.',
      },
      {
        stageLabel: '03 · Koordinasi Lintas Tim & Analitik',
        operatorPrompt: 'Supervisor mengarahkan percepatan bongkar di titik tujuan dan menjadwalkan servis unit pendingin di depo.',
        userReplyChoice: 'Eskalasi jadwal servis & simpan analitik',
        niraResponse:
          'Eskalasi terjadwal dikirim ke bengkel depo untuk inspeksi evaporator begitu unit kembali. Seluruh riwayat waktu respons tercatat di dashboard analitik NIRA.',
        checklist: [
          'Jadwal inspeksi bengkel depo otomatis disiapkan',
          'Kualitas muatan terjaga melalui percepatan koordinasi',
          'Riwayat komponen tercatat untuk pencegahan berulang',
        ],
        ticketStatus: 'Dieskalasi ke Teknisi',
        severity: 'Sedang',
        recommendedAction: 'Inspeksi teknisi pendingin setibanya unit di depo.',
      },
    ],
  },
];

export const NIRA_ANALYTICS_SUMMARY = [
  { label: 'Kategori Keluhan Terbanyak', value: 'Pendingin & Pneumatik', detail: 'Data ilustratif evaluasi armada' },
  { label: 'Alur Triase Awal', value: '3 Tahap Terpandu', detail: 'Identifikasi → Tiket → Eskalasi' },
  { label: 'Kanal Pelaporan', value: 'Pesan Instan & Web', detail: 'Dirancang akrab bagi pengemudi' },
  { label: 'Prinsip Keamanan AI', value: 'Human-in-the-Loop', detail: 'Keputusan teknis tetap pada petugas' },
] as const;
