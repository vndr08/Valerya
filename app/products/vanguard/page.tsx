import type { Metadata } from 'next';
import Link from 'next/link';
import { ActionLink, Reveal } from '@/components/MotionPrimitives';
import { FleetDemo } from '@/components/ProductDemos';
import { COMPANY } from '@/lib/company';

export const metadata: Metadata = {
  title: 'VANGUARD — Fleet Control Tower',
  description:
    'VANGUARD adalah pusat kendali operasional armada dari Valerya Technologies untuk pemantauan kendaraan, geofencing, pengelolaan dispatch, insiden, dan pelaporan operasional.',
  alternates: {
    canonical: '/products/vanguard/',
  },
};

const VANGUARD_MODULES = [
  {
    code: 'M-01',
    title: 'Pemantauan Kendaraan & Visualisasi Rute',
    body: 'Menampilkan posisi unit di koridor perjalanan, arah pergerakan, kecepatan operasional, serta pembaruan status perjalanan agar tim kendali memiliki kesadaran situasional yang utuh.',
  },
  {
    code: 'M-02',
    title: 'Geofencing Area Operasional',
    body: 'Menentukan batas radius geografis pada depo keberangkatan, terminal pelabuhan, maupun kawasan industri tujuan untuk mendeteksi waktu masuk, waktu tunggu muat, dan keluarnya unit.',
  },
  {
    code: 'M-03',
    title: 'Koordinasi Dispatch & Penugasan',
    body: 'Mengatur penugasan perjalanan harian, jendela jadwal kedatangan, titik pemeriksaan (checkpoint), serta perubahan alur rute ketika terjadi hambatan lalu lintas di lapangan.',
  },
  {
    code: 'M-04',
    title: 'Pencatatan Insiden, Bukti & Riwayat Perjalanan',
    body: 'Mendokumentasikan peringatan deviasi jalur, keterlambatan, maupun kejadian lapangan lengkap dengan catatan bukti pendukung dan kronologi perjalanan untuk evaluasi supervisor.',
  },
] as const;

export default function VanguardProductPage() {
  return (
    <>
      {/* Distinct Dark Night-Shift Control Tower Header */}
      <section
        className="page-monograph-hero surface-dark"
        aria-labelledby="vanguard-heading"
      >
        <div className="container-frame">
          <nav className="breadcrumb-trail mono" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products/">Produk</Link>
            <span aria-hidden="true">/</span>
            <span>VANGUARD</span>
          </nav>

          <div className="page-hero-grid">
            <div>
              <div className="product-status-pill mono">
                <span className="status-pip" aria-hidden="true" />
                <span>PRODUK 01 · STATUS: DALAM PENGEMBANGAN</span>
              </div>
              <h1 id="vanguard-heading" className="page-title-xl">
                VANGUARD<span className="accent">.</span>
              </h1>
              <p
                style={{
                  fontSize: 'clamp(20px, 2.2vw, 28px)',
                  fontWeight: 650,
                  color: 'var(--oxide-on-dark)',
                  marginTop: '10px',
                }}
              >
                Fleet Control Tower
              </p>
            </div>

            <div>
              <p className="editorial-prose" style={{ marginBottom: '26px' }}>
                VANGUARD dirancang sebagai ruang kendali operasional terpusat bagi dispatcher dan supervisor armada. Sistem ini menyatukan pemantauan kendaraan, aktivitas perjalanan, penugasan kerja, pencatatan insiden, serta pelaporan shift ke dalam satu lingkungan kerja yang disiplin.
              </p>

              <div className="hero-cta-group">
                <ActionLink
                  href={COMPANY.vanguardDashboardUrl}
                  variant="primary"
                  external
                >
                  <span>Buka Lingkungan Aplikasi VANGUARD</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </ActionLink>
                <ActionLink href="/contact/" variant="outline">
                  <span>Diskusikan Kebutuhan Armada</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </ActionLink>
              </div>
              <p
                className="mono"
                style={{
                  fontSize: '11.5px',
                  color: 'var(--on-dark-muted)',
                  marginTop: '14px',
                }}
              >
                Catatan akses: tautan aplikasi eksternal di atas menuju lingkungan dashboard VANGUARD dan memerlukan akun otorisasi resmi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Flow Architecture (Kendaraan -> Control Tower -> Supervisor) */}
      <section className="section-band surface-abyss" aria-labelledby="flow-heading">
        <div className="container-frame">
          <Reveal>
            <p
              className="mono"
              style={{
                fontSize: '11px',
                letterSpacing: '0.06em',
                color: 'var(--oxide-on-dark)',
                marginBottom: '10px',
              }}
            >
              ALUR KERJA PEMANTAUAN
            </p>
            <h2 id="flow-heading" className="section-heading-lg" style={{ marginBottom: '28px' }}>
              Menghubungkan pergerakan unit lapangan hingga evaluasi pengawas.
            </h2>
          </Reveal>

          <div className="kbli-grid">
            <Reveal
              className="kbli-item"
              delay={0.02}
            >
              <div style={{ color: 'var(--ink)' }}>
                <span className="kbli-code mono">LAPISAN 01 · KENDARAAN</span>
                <h3>Posisi & Aktivitas Lapangan</h3>
                <p>
                  Pergerakan unit di sepanjang koridor distribusi, status berhenti atau berjalan, serta interaksi terhadap batas zona geofence keberangkatan dan tujuan.
                </p>
              </div>
            </Reveal>

            <Reveal className="kbli-item" delay={0.06}>
              <div style={{ color: 'var(--ink)' }}>
                <span className="kbli-code mono">LAPISAN 02 · CONTROL TOWER</span>
                <h3>Monitoring, Dispatch & Insiden</h3>
                <p>
                  Dispatcher memantau kesesuaian jadwal tugas, memverifikasi titik pemeriksaan, serta mencatat deviasi jalur dan bukti pendukung saat terjadi kendala.
                </p>
              </div>
            </Reveal>

            <Reveal className="kbli-item" delay={0.1}>
              <div style={{ color: 'var(--ink)' }}>
                <span className="kbli-code mono">LAPISAN 03 · SUPERVISOR</span>
                <h3>Riwayat Perjalanan & Pelaporan</h3>
                <p>
                  Supervisor meninjau ringkasan aktivitas harian, ketepatan waktu tiba, serta histori insiden sebagai dasar peningkatan ketertiban operasional.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full Interactive Control Tower Demonstration */}
      <section className="section-band surface-stone" aria-labelledby="vanguard-demo-heading">
        <div className="container-frame">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
            <div>
              <p className="mono" style={{ fontSize: '11px', fontWeight: 700, color: '#982c12', marginBottom: '8px' }}>
                DEMONSTRASI ANTARMUKA INTERAKTIF · DATA FIKTIF
              </p>
              <h2 id="vanguard-demo-heading" style={{ fontSize: 'clamp(26px, 3vw, 40px)' }}>
                Uji ruang kerja VANGUARD secara langsung.
              </h2>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', maxWidth: '46ch' }}>
              Gunakan tab di bawah untuk berpindah antara peta pelacakan, antrean dispatch, pencatatan insiden, dan riwayat perjalanan. Seluruh data di sini bersifat simulasi lokal.
            </p>
          </div>

          <FleetDemo mode="full" />
        </div>
      </section>

      {/* Module Breakdown & Honest Development Status */}
      <section className="section-band surface-parchment" aria-labelledby="vanguard-modules-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">CAKUPAN FUNGSI & STATUS</span>
              <p className="rail-caption">
                Rincian kapabilitas utama dan keterbukaan tahap pengembangan saat ini.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="vanguard-modules-heading" className="section-heading-lg">
                  Empat pilar fungsional dalam VANGUARD.
                </h2>
              </Reveal>

              <div className="partnership-list">
                {VANGUARD_MODULES.map((mod) => (
                  <Reveal key={mod.code} className="partnership-cell">
                    <span className="kbli-code mono">{mod.code}</span>
                    <h3>{mod.title}</h3>
                    <p>{mod.body}</p>
                  </Reveal>
                ))}
              </div>

              <div
                style={{
                  marginTop: '36px',
                  padding: '24px 26px',
                  background: 'var(--bone)',
                  border: '1px solid var(--rule-strong)',
                }}
              >
                <p className="mono" style={{ fontSize: '11px', color: 'var(--oxide)', fontWeight: 700, marginBottom: '6px' }}>
                  KETERBUKAAN STATUS PENGEMBANGAN
                </p>
                <h3 style={{ fontSize: '19px', marginBottom: '8px' }}>
                  Tahap Penguatan Fondasi & Pengujian Bertahap
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', marginBottom: '16px' }}>
                  VANGUARD saat ini berada dalam tahap pengembangan aktif: penguatan fondasi arsitektur sistem, pengelolaan skema data utama, serta pengujian bertahap masih terus berlangsung. Ketersediaan modul pada lingkungan aplikasi mengikuti rilis iterasi berjalan.
                </p>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-subtle)' }}>
                  Ingin melihat bagaimana penanganan laporan kendala teknis dari sisi pengemudi melengkapi siklus operasional? Pelajari produk kedua kami:{' '}
                  <Link href="/products/nira/" className="inline-link">
                    <span>NIRA — Navigasi Intelijen Risiko Armada ↗</span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
