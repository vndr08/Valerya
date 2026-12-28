import type { Metadata } from 'next';
import Link from 'next/link';
import { ActionLink, Reveal } from '@/components/MotionPrimitives';
import {
  COMPANY,
  ENGINEERING_PRINCIPLES,
  KBLI_LIST,
  METHODOLOGY_STEPS,
  PARTNERSHIP_MODELS,
} from '@/lib/company';

export const metadata: Metadata = {
  title: 'Tentang Kami — Profil, Prinsip Rekayasa & Legalitas',
  description:
    'Mengenal PT Valerya Teknologi Indonesia: visi, misi, prinsip rekayasa perangkat lunak, metodologi kerja, peluang kemitraan, serta informasi legalitas resmi.',
  alternates: {
    canonical: '/studio/',
  },
};

export default function StudioPage() {
  return (
    <>
      <section className="page-monograph-hero surface-bone" aria-labelledby="studio-title">
        <div className="container-frame">
          <nav className="breadcrumb-trail mono" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span>Tentang Kami</span>
          </nav>

          <div className="page-hero-grid">
            <div>
              <h1 id="studio-title" className="page-title-xl">
                Membangun teknologi yang jelas tujuannya dan tahan diuji
                <span className="accent">.</span>
              </h1>
            </div>
            <div>
              <p className="editorial-prose" style={{ marginBottom: '22px' }}>
                {COMPANY.legalName} berdiri pada tahun {COMPANY.foundedYear} di {COMPANY.domicileShort}. Kami bergerak di bidang rekayasa perangkat lunak, integrasi sistem informasi, dan penerapan kecerdasan buatan untuk kebutuhan industri, pendidikan, serta organisasi publik.
              </p>
              <ActionLink href={COMPANY.companyProfilePdf} variant="outline" download>
                <span>Unduh Company Profile Resmi (PDF)</span>
                <span className="btn-arrow" aria-hidden="true">↓</span>
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Monograph */}
      <section className="section-band surface-dark" aria-labelledby="vision-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">01 · VISI & MISI</span>
              <p className="rail-caption">
                Arah jangka panjang pengembangan solusi dan produk digital Valerya Technologies.
              </p>
            </aside>

            <div>
              <Reveal>
                <p
                  className="mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.06em',
                    color: 'var(--oxide-on-dark)',
                    marginBottom: '12px',
                  }}
                >
                  VISI PERUSAHAAN
                </p>
                <h2 id="vision-heading" className="section-heading-lg">
                  Menjadi perusahaan teknologi Indonesia yang menghasilkan solusi digital cerdas dan andal bagi industri serta masyarakat.
                </h2>
              </Reveal>

              <div className="editorial-columns">
                <Reveal delay={0.06}>
                  <p
                    className="mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.06em',
                      color: 'var(--oxide-on-dark)',
                      marginBottom: '10px',
                    }}
                  >
                    MISI UTAMA
                  </p>
                  <p className="editorial-prose">
                    Mengembangkan produk perangkat lunak yang menjawab persoalan nyata pengguna, menerapkan kecerdasan buatan secara tepat guna, serta merancang arsitektur sistem yang mudah diintegrasikan dan dikembangkan berkelanjutan.
                  </p>
                </Reveal>

                <Reveal delay={0.12}>
                  <p
                    className="mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.06em',
                      color: 'var(--oxide-on-dark)',
                      marginBottom: '10px',
                    }}
                  >
                    CARA KAMI MEMANDANG TEKNOLOGI
                  </p>
                  <p className="editorial-prose">
                    Kami berangkat dari kebutuhan pengguna dan alur kerja organisasi. Dari pemahaman tersebut, kami merancang sistem yang proporsional, menguji fungsi intinya, lalu menyiapkan fondasi pengembangan tahap berikutnya agar perangkat lunak tetap mudah dioperasikan.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="section-band surface-parchment" aria-labelledby="principles-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">02 · PRINSIP REKAYASA</span>
              <p className="rail-caption">
                Nilai kerja yang menjaga mutu teknis, keterbukaan komunikasi, dan akuntabilitas hasil.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="principles-heading" className="section-heading-lg">
                  Standar kerja yang kami pegang di setiap baris kode dan keputusan desain.
                </h2>
              </Reveal>

              <div className="partnership-list">
                {ENGINEERING_PRINCIPLES.map((p) => (
                  <Reveal key={p.code} className="partnership-cell">
                    <span
                      className="mono"
                      style={{
                        display: 'inline-block',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: 'var(--oxide)',
                        marginBottom: '8px',
                      }}
                    >
                      {p.code}
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Methodology & Partnership */}
      <section className="section-band surface-bone" aria-labelledby="studio-method-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">03 · METODOLOGI & KOLABORASI</span>
              <p className="rail-caption">
                Empat tahapan implementasi dan lima model kemitraan bersama organisasi maupun industri.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="studio-method-heading" className="section-heading-lg">
                  Tahapan kerja sistematis dan model kemitraan terbuka.
                </h2>
                <p className="editorial-prose">
                  Baik saat membangun aplikasi internal dari awal maupun memvalidasi prototipe produk di lapangan, seluruh tahapan dijalankan secara terukur.
                </p>
              </Reveal>

              <div className="methodology-steps">
                {METHODOLOGY_STEPS.map((m) => (
                  <Reveal key={m.step} className="method-column">
                    <div>
                      <span className="method-num mono">
                        {m.step} · {m.phase.toUpperCase()}
                      </span>
                      <h3>{m.title}</h3>
                      <p>{m.description}</p>
                    </div>
                    <ul className="method-outputs mono">
                      {m.outputs.map((o) => (
                        <li key={o}>— {o}</li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>

              <div style={{ marginTop: '56px' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>
                  Bentuk Kemitraan yang Tersedia
                </h3>
                <div className="partnership-list">
                  {PARTNERSHIP_MODELS.map((model) => (
                    <div key={model.title} className="partnership-cell">
                      <h3>{model.title}</h3>
                      <p>{model.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Legality & Official KBLI Ledger */}
      <section className="section-band surface-parchment" aria-labelledby="legality-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">04 · LEGALITAS & KBLI</span>
              <p className="rail-caption">
                Data identitas resmi badan usaha {COMPANY.legalName} sesuai dokumen perusahaan.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="legality-heading" className="section-heading-lg">
                  Informasi badan hukum dan klasifikasi bidang usaha resmi.
                </h2>
              </Reveal>

              <table className="legal-table">
                <tbody>
                  <tr>
                    <th scope="row">Nama Perusahaan</th>
                    <td>{COMPANY.legalName}</td>
                  </tr>
                  <tr>
                    <th scope="row">Merek Usaha</th>
                    <td>{COMPANY.brandName}</td>
                  </tr>
                  <tr>
                    <th scope="row">Bentuk Badan Usaha</th>
                    <td>{COMPANY.entityType}</td>
                  </tr>
                  <tr>
                    <th scope="row">Tahun Berdiri</th>
                    <td className="mono">{COMPANY.foundedYear}</td>
                  </tr>
                  <tr>
                    <th scope="row">Direktur</th>
                    <td>{COMPANY.director}</td>
                  </tr>
                  <tr>
                    <th scope="row">Nomor Pengesahan</th>
                    <td className="mono">{COMPANY.ahuNumber} *</td>
                  </tr>
                  <tr>
                    <th scope="row">Alamat & Domisili</th>
                    <td>{COMPANY.address}</td>
                  </tr>
                  <tr>
                    <th scope="row">Kontak Resmi</th>
                    <td>
                      <a href={`mailto:${COMPANY.email}`} style={{ textDecoration: 'underline' }}>
                        {COMPANY.email}
                      </a>{' '}
                      · WhatsApp {COMPANY.phoneDisplay}
                    </td>
                  </tr>
                </tbody>
              </table>

              <h3 style={{ fontSize: '20px', marginTop: '36px' }}>
                Klasifikasi Baku Lapangan Usaha Indonesia (KBLI)
              </h3>
              <div className="kbli-grid">
                {KBLI_LIST.map((kbli) => (
                  <div key={kbli.code} className="kbli-item">
                    <span className="kbli-code mono">KBLI {kbli.code}</span>
                    <h3>{kbli.title}</h3>
                    <p>{kbli.scope}</p>
                  </div>
                ))}
              </div>

              <p className="legal-footnote">* {COMPANY.legalFootnote}</p>

              <div className="hero-cta-group" style={{ marginTop: '32px' }}>
                <ActionLink href="/contact/" variant="primary">
                  <span>Hubungi Tim Valerya</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </ActionLink>
                <ActionLink href="/products/" variant="outline">
                  <span>Tinjau Portofolio Produk</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
