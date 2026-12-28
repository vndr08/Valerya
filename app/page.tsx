import Link from 'next/link';
import { CapabilityExplorer } from '@/components/CapabilityExplorer';
import Hero from '@/components/Hero';
import { ActionLink, Reveal } from '@/components/MotionPrimitives';
import { OperationsStory } from '@/components/OperationsStory';
import { FleetDemo, NiraDemo } from '@/components/ProductDemos';
import {
  COMPANY,
  METHODOLOGY_STEPS,
  PARTNERSHIP_MODELS,
} from '@/lib/company';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Section 01: Company Positioning & Engineering Dual-Mandate */}
      <section className="section-band surface-bone" aria-labelledby="positioning-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">01 · POSISI PERUSAHAAN</span>
              <p className="rail-caption">
                Berdiri pada {COMPANY.foundedYear} di {COMPANY.domicileShort} sebagai perusahaan rekayasa perangkat lunak dan produk digital.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="positioning-heading" className="section-heading-xl">
                  Lebih dari sekadar pembuat tampilan web: kami merekayasa sistem kerja dan produk teknologi mandiri.
                </h2>
                <p className="editorial-prose">
                  Banyak proyek digital berhenti pada antarmuka permukaan tanpa menyelesaikan kerumitan alur kerja di belakangnya. Di {COMPANY.legalName}, kami memandang perangkat lunak sebagai infrastruktur operasional—dirancang dari pemahaman mendalam atas cara tim bekerja, diuji pada skenario nyata, dan disiapkan agar mudah dipelihara jangka panjang.
                </p>
              </Reveal>

              <div className="editorial-columns">
                <Reveal delay={0.06}>
                  <p className="editorial-prose" style={{ marginBottom: '18px' }}>
                    Kami melayani pengembangan sistem informasi, integrasi data lintas platform, serta penerapan kecerdasan buatan yang terarah bagi perusahaan, institusi pendidikan, dan organisasi publik.
                  </p>
                  <p className="editorial-prose" style={{ marginBottom: '26px' }}>
                    Pada saat yang sama, disiplin rekayasa tersebut kami tuangkan ke dalam pengembangan lini produk internal kami sendiri di ranah operasional armada: <strong>VANGUARD</strong> dan <strong>NIRA</strong>.
                  </p>
                  <Link href="/studio/" className="inline-link">
                    <span>Pelajari visi, prinsip kerja, dan legalitas Valerya</span>
                    <span className="mono" aria-hidden="true">↗</span>
                  </Link>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="thesis-blueprint">
                    <div className="thesis-blueprint-row">
                      <span className="thesis-code mono">A-01</span>
                      <div>
                        <h3>Rekayasa Solusi Kustom</h3>
                        <p>
                          Sistem internal, dashboard kendali, integrasi API, dan automasi proses sesuai arsitektur organisasi mitra.
                        </p>
                      </div>
                    </div>
                    <div className="thesis-blueprint-row">
                      <span className="thesis-code mono">A-02</span>
                      <div>
                        <h3>Pengembangan Produk Mandiri</h3>
                        <p>
                          Riset dan pembangunan produk perangkat lunak milik sendiri untuk menjawab tantangan logistik dan transportasi.
                        </p>
                      </div>
                    </div>
                    <div className="thesis-blueprint-row">
                      <span className="thesis-code mono">A-03</span>
                      <div>
                        <h3>Kecerdasan Buatan Terukur</h3>
                        <p>
                          Penerapan AI sebagai instrumen bantu terstruktur dengan verifikasi manusia yang tegas, bukan sekadar gimik.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Software, AI, Product & Integration Capabilities */}
      <section className="section-band surface-parchment" aria-labelledby="capabilities-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">02 · KAPABILITAS TEKNIS</span>
              <p className="rail-caption">
                Lima disiplin rekayasa utama dari perancangan aplikasi baru hingga penguatan sistem berjalan.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="capabilities-heading" className="section-heading-lg">
                  Arsitektur perangkat lunak, kecerdasan buatan, dan integrasi data dalam satu kesatuan disiplin.
                </h2>
                <p className="editorial-prose">
                  Setiap layanan disusun agar terhubung rapi dengan ekosistem kerja organisasi—mulai dari skema basis data hingga antarmuka yang dioperasikan setiap hari.
                </p>
              </Reveal>

              <CapabilityExplorer />
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Product Portfolio Showcase (VANGUARD & NIRA) */}
      <section id="produk" className="section-band surface-bone" aria-labelledby="products-heading">
        <div className="container-frame">
          <div className="ledger-grid" style={{ marginBottom: '28px' }}>
            <aside className="ledger-rail">
              <span className="rail-index mono">03 · PORTOFOLIO PRODUK</span>
              <p className="rail-caption">
                Dua inisiatif produk internal Valerya untuk visibilitas armada dan asistensi teknis lapangan.
              </p>
            </aside>

            <Reveal>
              <h2 id="products-heading" className="section-heading-lg">
                Produk digital yang tumbuh dari persoalan operasional nyata.
              </h2>
              <p className="editorial-prose">
                Uji langsung simulasi antarmuka kedua produk di bawah ini, atau kunjungi halaman masing-masing produk untuk meninjau cakupan modul dan status pengembangannya secara utuh.
              </p>
            </Reveal>
          </div>

          {/* Product 01: VANGUARD */}
          <article className="product-monolith">
            <Reveal className="product-narrative">
              <div className="product-status-pill mono">
                <span className="status-pip" aria-hidden="true" />
                <span>PRODUK 01 · DALAM PENGEMBANGAN</span>
              </div>
              <h3 className="product-name">VANGUARD</h3>
              <p className="product-role-title">Fleet Control Tower</p>
              <p className="product-summary">
                Pusat kendali operasional armada bagi dispatcher dan supervisor yang menyatukan pemantauan posisi kendaraan, koridor rute, zona geofence, penugasan perjalanan, hingga pencatatan insiden dalam satu ruang kerja.
              </p>
              <ul className="product-highlights">
                <li>
                  <span>Fokus Pengguna</span>
                  <strong>Dispatcher & Supervisor Armada</strong>
                </li>
                <li>
                  <span>Modul Inti</span>
                  <strong>Tracking, Geofence, Dispatch & Laporan</strong>
                </li>
              </ul>
              <ActionLink href="/products/vanguard/" variant="primary">
                <span>Pelajari Produk VANGUARD</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </ActionLink>
            </Reveal>

            <Reveal className="product-workbench" delay={0.08}>
              <FleetDemo mode="preview" />
            </Reveal>
          </article>

          {/* Product 02: NIRA */}
          <article className="product-monolith reverse">
            <Reveal className="product-narrative">
              <div className="product-status-pill mono">
                <span className="status-pip" aria-hidden="true" />
                <span>PRODUK 02 · FUNCTIONAL PROTOTYPE</span>
              </div>
              <h3 className="product-name">NIRA</h3>
              <p className="product-role-title">Navigasi Intelijen Risiko Armada</p>
              <p className="product-summary">
                Platform asistensi teknis armada yang menghubungkan laporan kendala pengemudi melalui kanal percakapan dengan panduan keselamatan awal berbasis AI, pencatatan tiket terstruktur, serta eskalasi ke petugas mekanik.
              </p>
              <ul className="product-highlights">
                <li>
                  <span>Fokus Pengguna</span>
                  <strong>Pengemudi, Operator & Tim Teknik</strong>
                </li>
                <li>
                  <span>Modul Inti</span>
                  <strong>Triase Percakapan, Tiket & Analitik</strong>
                </li>
              </ul>
              <ActionLink href="/products/nira/" variant="outline">
                <span>Pelajari Produk NIRA</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </ActionLink>
            </Reveal>

            <Reveal className="product-workbench" delay={0.08}>
              <NiraDemo mode="preview" />
            </Reveal>
          </article>

          <div className="simulation-disclaimer mono">
            <span>
              KETERANGAN TRANSPARANSI: Konsol interaktif di atas menggunakan data simulasi lokal untuk memperagakan alur antarmuka dan bukan telemetri armada langsung.
            </span>
            <Link href="/products/" className="inline-link">
              <span>Bandingkan Arsitektur Kedua Produk</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 04: Complementary Operational Topology */}
      <OperationsStory />

      {/* Section 05: Engineering Methodology & Partnership Models */}
      <section className="section-band surface-parchment" aria-labelledby="methodology-heading">
        <div className="container-frame">
          <div className="ledger-grid">
            <aside className="ledger-rail">
              <span className="rail-index mono">04 · METODOLOGI & KEMITRAAN</span>
              <p className="rail-caption">
                Tahapan kerja bertahap agar ruang lingkup, keputusan arsitektur, dan hasil uji transparan bagi seluruh pihak.
              </p>
            </aside>

            <div>
              <Reveal>
                <h2 id="methodology-heading" className="section-heading-lg">
                  Dari pemetaan kebutuhan hingga evaluasi sistem di lapangan.
                </h2>
                <p className="editorial-prose">
                  Kami menghindari proses kerja kotak hitam. Setiap tahap menghasilkan artefak teknis dan fungsi perangkat lunak yang dapat diuji bersama.
                </p>
              </Reveal>

              <div className="methodology-steps">
                {METHODOLOGY_STEPS.map((m) => (
                  <Reveal key={m.step} className="method-column">
                    <div>
                      <span className="method-num mono">
                        TAHAP {m.step} · {m.phase.toUpperCase()}
                      </span>
                      <h3>{m.title}</h3>
                      <p>{m.description}</p>
                    </div>
                    <ul className="method-outputs mono">
                      {m.outputs.map((out) => (
                        <li key={out}>— {out}</li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>

              <div style={{ marginTop: '56px' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>
                  Skema Kerja Sama yang Fleksibel
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--ink-secondary)' }}>
                  Kolaborasi disesuaikan dengan kesiapan sistem dan target organisasi Anda.
                </p>
                <div className="partnership-list">
                  {PARTNERSHIP_MODELS.slice(0, 4).map((pm) => (
                    <div key={pm.title} className="partnership-cell">
                      <h3>{pm.title}</h3>
                      <p>{pm.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Closing Call to Action */}
      <section className="closing-band surface-dark" aria-labelledby="closing-heading">
        <div className="container-frame">
          <div className="closing-layout">
            <Reveal>
              <p
                className="mono"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.06em',
                  color: 'var(--oxide-on-dark)',
                  marginBottom: '14px',
                }}
              >
                DISKUSI TEKNIS & PENJAJAKAN KEMITRAAN
              </p>
              <h2 id="closing-heading" className="section-heading-xl" style={{ marginBottom: 0 }}>
                Mari bicarakan sistem yang ingin Anda bangun atau benahi.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="editorial-prose" style={{ marginBottom: '26px' }}>
                Baik untuk pengembangan perangkat lunak internal, integrasi data, maupun penjajakan uji coba produk VANGUARD dan NIRA, tim kami siap berdiskusi secara terarah.
              </p>
              <div className="hero-cta-group">
                <ActionLink href="/contact/" variant="primary">
                  <span>Mulai Diskusi Teknis</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </ActionLink>
                <ActionLink href={COMPANY.companyProfilePdf} variant="outline" download>
                  <span>Unduh Profil Perusahaan (PDF)</span>
                  <span className="btn-arrow" aria-hidden="true">↓</span>
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
