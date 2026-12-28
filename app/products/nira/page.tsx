import type { Metadata } from 'next';
import Link from 'next/link';
import { ActionLink, Reveal } from '@/components/MotionPrimitives';
import { NiraDemo } from '@/components/ProductDemos';

export const metadata: Metadata = {
  title: 'NIRA — Navigasi Intelijen Risiko Armada',
  description:
    'NIRA menghubungkan laporan kendala pengemudi melalui kanal percakapan dengan asistensi teknis berbasis AI, pencatatan tiket, eskalasi mekanik, dan analitik operasional.',
  alternates: {
    canonical: '/products/nira/',
  },
};

const NIRA_CAPABILITIES = [
  {
    code: 'N-01',
    title: 'Asistensi Awal Melalui Percakapan',
    body: 'Menerima laporan kendala langsung dari pengemudi atau operator melalui WhatsApp maupun kanal pesan kerja untuk mengidentifikasi gejala awal dan menyampaikan langkah pengamanan dasar.',
  },
  {
    code: 'N-02',
    title: 'Pencatatan Tiket Terstruktur',
    body: 'Mengubah pesan percakapan yang sebelumnya tersebar di grup obrolan menjadi tiket teknis terstruktur lengkap dengan kategori gangguan, lokasi, tingkat urgensi, dan lampiran kondisi.',
  },
  {
    code: 'N-03',
    title: 'Eskalasi Berjenjang ke Petugas Teknis',
    body: 'Meneruskan kendala yang membutuhkan pemeriksaan fisik langsung kepada mekanik piket dan pengawas operasional, disertai pemantauan status hingga tiket ditutup secara terverifikasi.',
  },
  {
    code: 'N-04',
    title: 'Monitoring & Analitik Penanganan',
    body: 'Menyajikan rekam jejak waktu tanggap, distribusi jenis keluhan kendaraan, serta evaluasi kinerja alur triase agar manajemen dapat merancang pemeliharaan preventif yang lebih tepat.',
  },
] as const;

export default function NiraProductPage() {
  return (
    <>
      {/* Distinct Editorial Field-Manual & Structured Triage Header */}
      <section
        className="page-monograph-hero surface-parchment"
        aria-labelledby="nira-heading"
      >
        <div className="container-frame">
          <nav className="breadcrumb-trail mono" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products/">Produk</Link>
            <span aria-hidden="true">/</span>
            <span>NIRA</span>
          </nav>

          <div className="page-hero-grid">
            <div>
              <div className="product-status-pill mono">
                <span className="status-pip" aria-hidden="true" />
                <span>PRODUK 02 · FUNCTIONAL PROTOTYPE</span>
              </div>
              <h1 id="nira-heading" className="page-title-xl">
                NIRA<span className="accent">.</span>
              </h1>
              <p
                style={{
                  fontSize: 'clamp(20px, 2.2vw, 28px)',
                  fontWeight: 650,
                  color: 'var(--navy)',
                  marginTop: '10px',
                }}
              >
                Navigasi Intelijen Risiko Armada
              </p>
            </div>

            <div>
              <p className="editorial-prose" style={{ marginBottom: '26px' }}>
                Asistensi teknis armada yang lebih terstruktur. NIRA menjembatani pelaporan kendala dari pengemudi di jalan raya dengan panduan keselamatan awal berbasis kecerdasan buatan, sistem tiket terpusat, serta eskalasi terukur ke tim mekanik.
              </p>

              <div className="hero-cta-group">
                <ActionLink href="/contact/" variant="primary">
                  <span>Diskusikan Uji Coba / Pilot NIRA</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </ActionLink>
                <ActionLink href="/products/vanguard/" variant="outline">
                  <span>Lihat Peran Komplementer VANGUARD</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Technical Assistance & Ticketing Simulator */}
      <section className="section-band surface-bone" aria-labelledby="nira-demo-heading">
        <div className="container-frame">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
            <div>
              <p className="mono" style={{ fontSize: '11px', color: 'var(--oxide)', marginBottom: '8px' }}>
                SIMULASI PENANGANAN KENDALA · ALUR ILUSTRATIF
              </p>
              <h2 id="nira-demo-heading" style={{ fontSize: 'clamp(26px, 3vw, 40px)' }}>
                Dari pesan kendala pengemudi hingga eskalasi tiket mekanik.
              </h2>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', maxWidth: '48ch' }}>
              Pilih salah satu dari tiga skenario teknis di bawah ini atau buka tab <strong>Analitik & Evaluasi</strong> untuk melihat bagaimana NIRA menstrukturkan laporan lapangan.
            </p>
          </div>

          <NiraDemo mode="full" />
        </div>
      </section>

      {/* Architectural Pillars & Guardrails */}
      <section className="section-band surface-parchment" aria-labelledby="nira-pillars-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">ARSITEKTUR & KESELAMATAN</span>
              <p className="rail-caption">
                Empat komponen kerja NIRA serta batasan keselamatan penggunaan AI.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="nira-pillars-heading" className="section-heading-lg">
                  Menertibkan komunikasi darurat tanpa melangkahi otoritas teknisi.
                </h2>
                <p className="editorial-prose">
                  Dalam operasional transportasi dan logistik, laporan kerusakan sering kali tercecer di percakapan informal tanpa kejelasan status. NIRA merapikan alur tersebut sambil menjaga prinsip keselamatan kerja.
                </p>
              </Reveal>

              <div className="partnership-list">
                {NIRA_CAPABILITIES.map((cap) => (
                  <Reveal key={cap.code} className="partnership-cell">
                    <span className="kbli-code mono">{cap.code}</span>
                    <h3>{cap.title}</h3>
                    <p>{cap.body}</p>
                  </Reveal>
                ))}
              </div>

              {/* Explicit Development Status & Safety Boundary */}
              <div
                style={{
                  marginTop: '36px',
                  padding: '26px 28px',
                  background: 'var(--navy)',
                  color: 'var(--on-dark)',
                }}
              >
                <p
                  className="mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.06em',
                    color: 'var(--oxide-on-dark)',
                    marginBottom: '8px',
                  }}
                >
                  STATUS PENGEMBANGAN: FUNCTIONAL PROTOTYPE
                </p>
                <h3 style={{ fontSize: '21px', marginBottom: '10px' }}>
                  Menuju Validasi Lapangan & Pilot Industri
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--on-dark-muted)', marginBottom: '14px' }}>
                  NIRA saat ini berstatus prototipe fungsional dan sedang diarahkan menuju tahap validasi lapangan, program pilot bersama mitra industri, penguatan keamanan sistem, serta kesiapan komersialisasi bertahap.
                </p>
                <p style={{ fontSize: '13.5px', color: 'var(--on-dark)', borderTop: '1px solid var(--rule-dark)', paddingTop: '12px' }}>
                  <strong>Batas Tanggung Jawab Teknis:</strong> Asistensi berbasis AI pada NIRA berfungsi untuk triase informasi awal dan pencatatan terstruktur—tidak menggantikan pemeriksaan fisik mekanik bersertifikat maupun prosedur keselamatan standar perusahaan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
