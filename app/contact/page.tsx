import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactBriefComposer } from '@/components/ContactBriefComposer';
import { Reveal } from '@/components/MotionPrimitives';
import { COMPANY } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Kontak — Diskusi Teknis & Kemitraan',
  description:
    'Hubungi PT Valerya Teknologi Indonesia melalui email resmi atau WhatsApp untuk diskusi pengembangan perangkat lunak, integrasi sistem, AI, maupun produk VANGUARD dan NIRA.',
  alternates: {
    canonical: '/contact/',
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-monograph-hero surface-bone" aria-labelledby="contact-title">
        <div className="container-frame">
          <nav className="breadcrumb-trail mono" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span>Kontak</span>
          </nav>

          <div className="page-hero-grid">
            <div>
              <h1 id="contact-title" className="page-title-xl">
                Mulai percakapan teknis yang terarah
                <span className="accent">.</span>
              </h1>
            </div>
            <div>
              <p className="editorial-prose">
                Sampaikan proses operasional yang ingin Anda perbaiki, sistem informasi yang perlu diintegrasikan, atau rencana kolaborasi produk bersama {COMPANY.brandName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band surface-bone" aria-label="Saluran komunikasi resmi">
        <div className="container-frame">
          <div className="contact-architecture">
            <Reveal className="channel-stack">
              <div className="channel-card">
                <span className="channel-label mono">SURAT ELEKTRONIK RESMI</span>
                <a href={`mailto:${COMPANY.email}`} className="channel-value">
                  {COMPANY.email}
                </a>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '8px' }}>
                  Saluran utama untuk pengiriman spesifikasi kebutuhan proyek, dokumen RFP/TOR, maupun korespondensi kemitraan resmi.
                </p>
              </div>

              <div className="channel-card">
                <span className="channel-label mono">WHATSAPP & TELEPON OPERASIONAL</span>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-value"
                >
                  {COMPANY.phoneDisplay} ↗
                </a>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '8px' }}>
                  Untuk penjajakan awal cepat dan penjadwalan sesi diskusi daring bersama tim teknis kami.
                </p>
              </div>

              <div className="channel-card">
                <span className="channel-label mono">DOMISILI PERUSAHAAN</span>
                <p style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>
                  {COMPANY.legalName}
                </p>
                <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
                  {COMPANY.address}
                </p>
                <p className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-subtle)' }}>
                  {COMPANY.entityType} · AHU: {COMPANY.ahuNumber}
                </p>
              </div>

              <div className="channel-card">
                <span className="channel-label mono">DOKUMEN PROFIL PERUSAHAAN</span>
                <a
                  href={COMPANY.companyProfilePdf}
                  download
                  className="inline-link"
                  style={{ fontSize: '16px', marginTop: '4px' }}
                >
                  <span>Unduh Company Profile 2026 (PDF)</span>
                  <span className="mono" aria-hidden="true">↓</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ContactBriefComposer />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
