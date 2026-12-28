'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { COMPANY } from '@/lib/company';
import { ActionLink } from './MotionPrimitives';

const layers = [
  { name: 'Operasi', title: 'Alur kerja yang terlihat jelas.', detail: 'Sistem operasional menyatukan informasi dan keputusan dalam satu ruang kerja.', tag: 'SISTEM OPERASIONAL' },
  { name: 'Data', title: 'Informasi yang saling terhubung.', detail: 'Integrasi menghubungkan aplikasi, perangkat, dan data yang dibutuhkan tim.', tag: 'INTEGRASI DATA' },
  { name: 'Inteligensi', title: 'Keputusan dengan konteks.', detail: 'AI terarah membantu tim memahami persoalan dan menentukan langkah berikutnya.', tag: 'AI TERARAH' },
] as const;

export default function Hero() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="hero-split" aria-labelledby="hero-heading">
      <div className="hero-editorial">
        <div className="hero-folio-meta mono">
          <span>{COMPANY.legalName}</span>
          <strong>EDISI {COMPANY.foundedYear}</strong>
        </div>

        <div className="hero-main-block">
          <p className="hero-tagline-bar mono">{COMPANY.tagline}</p>

          <h1 id="hero-heading" className="hero-title">
            Rekayasa perangkat lunak untuk sistem kerja nyata
            <span className="accent-dot">.</span>
          </h1>

          <p className="hero-lead">
            Valerya Technologies merancang arsitektur aplikasi operasional,
            integrasi data, solusi kecerdasan buatan terarah, serta produk
            digital mandiri yang berangkat dari kebutuhan lapangan di Indonesia.
          </p>

          <div className="hero-cta-group">
            <ActionLink href="/products/" variant="primary">
              <span>Jelajahi Portofolio Produk</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </ActionLink>
            <ActionLink href="/studio/" variant="outline">
              <span>Tentang & Metodologi</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </ActionLink>
          </div>
        </div>

        <dl className="hero-spec-foot">
          <div className="spec-cell">
            <dt className="mono">Disiplin Inti</dt>
            <dd>Software, AI & Integrasi</dd>
          </div>
          <div className="spec-cell">
            <dt className="mono">Riset Produk</dt>
            <dd>VANGUARD & NIRA</dd>
          </div>
          <div className="spec-cell">
            <dt className="mono">Domisili</dt>
            <dd>Bekasi, Indonesia</dd>
          </div>
        </dl>
      </div>

      <div className="hero-system">
        <div className="system-top mono"><span>VALERYA / SISTEM DIGITAL</span><span>BEKASI, ID</span></div>
        <div className="system-stage">
          <div className="system-orbit orbit-one" aria-hidden="true" />
          <div className="system-orbit orbit-two" aria-hidden="true" />
          <div className="system-stack" aria-hidden="true">
            {layers.map((layer, index) => (
              <motion.div key={layer.name} className={`system-layer layer-${index} ${active === index ? 'is-active' : ''}`}
                animate={{ z: active === index ? 30 : 0, opacity: active === index ? 1 : 0.55 }}
                transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}>
                <span className="mono">0{index + 1} / {layer.tag}</span><i /><b>{layer.name}</b>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="system-bottom">
          <div className="system-tabs" role="group" aria-label="Jelajahi lapisan sistem">
            {layers.map((layer, index) => <button key={layer.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><span className="mono">0{index + 1}</span> {layer.name}</button>)}
          </div>
          <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="system-description" aria-live="polite">
            <h2>{layers[active].title}</h2><p>{layers[active].detail}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
