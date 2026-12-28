import type { Metadata } from 'next';
import Link from 'next/link';
import { ActionLink, Reveal } from '@/components/MotionPrimitives';
import { OperationsStory } from '@/components/OperationsStory';
import { FleetDemo, NiraDemo } from '@/components/ProductDemos';
import { COMPANY } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Produk — Portofolio VANGUARD & NIRA',
  description:
    'Portofolio produk perangkat lunak PT Valerya Teknologi Indonesia: VANGUARD (Fleet Control Tower) dan NIRA (Navigasi Intelijen Risiko Armada).',
  alternates: {
    canonical: '/products/',
  },
};

export default function ProductsPortfolioPage() {
  return (
    <>
      <section className="page-monograph-hero surface-bone" aria-labelledby="portfolio-title">
        <div className="container-frame">
          <nav className="breadcrumb-trail mono" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span>Produk</span>
          </nav>

          <div className="page-hero-grid">
            <div>
              <h1 id="portfolio-title" className="page-title-xl">
                Portofolio produk rekayasa internal Valerya
                <span className="accent">.</span>
              </h1>
            </div>
            <div>
              <p className="editorial-prose">
                Selain membangun sistem perangkat lunak kustom bagi organisasi mitra, {COMPANY.brandName} mengembangkan produk digital sendiri yang berangkat dari tantangan visibilitas operasional dan penanganan kendala armada di lapangan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Product Specification Matrix */}
      <section className="section-band surface-parchment" aria-labelledby="comparison-heading">
        <div className="container-frame">
          <div className="ledger-grid" style={{ marginBottom: '36px' }}>
            <aside className="ledger-rail">
              <span className="rail-index mono">01 · IKHTISAR DUA PRODUK</span>
              <p className="rail-caption">
                Perbandingan ruang lingkup, pengguna sasaran, dan tahap pengembangan saat ini.
              </p>
            </aside>

            <Reveal>
              <h2 id="comparison-heading" className="section-heading-lg">
                Dua fokus pengembangan untuk ekosistem armada yang lebih tertata.
              </h2>
            </Reveal>
          </div>

          <div className="partnership-list">
            <Reveal className="partnership-cell">
              <div className="product-status-pill mono">
                <span className="status-pip" aria-hidden="true" />
                <span>PRODUK 01 · DALAM PENGEMBANGAN</span>
              </div>
              <h3 style={{ fontSize: '34px', letterSpacing: '-0.03em', marginBottom: '6px' }}>
                VANGUARD
              </h3>
              <p style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: '14px' }}>
                Fleet Control Tower
              </p>
              <p style={{ marginBottom: '20px' }}>
                Dirancang sebagai pusat kendali operasional armada bagi dispatcher dan supervisor. Menyatukan pemantauan kendaraan, visualisasi rute, geofencing, pengelolaan tugas perjalanan, serta pencatatan insiden dalam satu ruang kerja.
              </p>
              <ul className="product-highlights">
                <li>
                  <span>Pengguna Utama</span>
                  <strong>Dispatcher & Supervisor</strong>
                </li>
                <li>
                  <span>Fokus Masalah</span>
                  <strong>Visibilitas Pergerakan & Koordinasi Tugas</strong>
                </li>
                <li>
                  <span>Tahap Saat Ini</span>
                  <strong>Penguatan Fondasi & Pengujian Bertahap</strong>
                </li>
              </ul>
              <ActionLink href="/products/vanguard/" variant="primary">
                <span>Buka Halaman VANGUARD</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </ActionLink>
            </Reveal>

            <Reveal className="partnership-cell" delay={0.08}>
              <div className="product-status-pill mono">
                <span className="status-pip" aria-hidden="true" />
                <span>PRODUK 02 · FUNCTIONAL PROTOTYPE</span>
              </div>
              <h3 style={{ fontSize: '34px', letterSpacing: '-0.03em', marginBottom: '6px' }}>
                NIRA
              </h3>
              <p style={{ fontWeight: 700, color: 'var(--oxide)', marginBottom: '14px' }}>
                Navigasi Intelijen Risiko Armada
              </p>
              <p style={{ marginBottom: '20px' }}>
                Menghubungkan laporan kendala dari pengemudi atau operator dengan asistensi awal terpandu berbasis AI, panduan pengamanan dasar, pembuatan tiket teknis, hingga eskalasi kepada petugas berwenang.
              </p>
              <ul className="product-highlights">
                <li>
                  <span>Pengguna Utama</span>
                  <strong>Pengemudi, Operator & Pengawas Teknik</strong>
                </li>
                <li>
                  <span>Fokus Masalah</span>
                  <strong>Triase Kendala Teknis & Tindak Lanjut Tiket</strong>
                </li>
                <li>
                  <span>Tahap Saat Ini</span>
                  <strong>Prototipe Fungsional Menuju Pilot Industri</strong>
                </li>
              </ul>
              <ActionLink href="/products/nira/" variant="outline">
                <span>Buka Halaman NIRA</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </ActionLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Workbench Previews */}
      <section className="section-band surface-bone" aria-labelledby="workbench-heading">
        <div className="container-frame">
          <Reveal>
            <h2 id="workbench-heading" className="section-heading-lg">
              Simulasi antarmuka kerja langsung di peramban Anda.
            </h2>
            <p className="editorial-prose" style={{ marginBottom: '36px' }}>
              Seluruh data pada konsol peraga berikut bersifat fiktif dan disiapkan untuk memperjelas cara kerja setiap produk sebelum sesi diskusi maupun uji coba lapangan.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gap: '40px' }}>
            <Reveal>
              <FleetDemo mode="preview" />
            </Reveal>
            <Reveal delay={0.06}>
              <NiraDemo mode="preview" />
            </Reveal>
          </div>
        </div>
      </section>

      <OperationsStory />
    </>
  );
}
