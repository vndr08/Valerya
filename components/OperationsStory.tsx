'use client';

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';

const STAGES = [
  {
    id: '01',
    code: 'PANTAU',
    title: 'Visibilitas Pergerakan & Tugas Armada',
    productRef: 'Peran VANGUARD (Control Tower)',
    description:
      'Dispatcher dan supervisor memantau posisi unit di koridor distribusi, batas zona geofence, jadwal keberangkatan, serta deviasi rute dari satu ruang kendali terpusat.',
    nodePos: [145, 165] as const,
  },
  {
    id: '02',
    code: 'TANGANI',
    title: 'Triase Kendala & Eskalasi Teknis Terstruktur',
    productRef: 'Peran NIRA (Technical Assistance)',
    description:
      'Saat pengemudi atau operator menghadapi gangguan teknis di lapangan, laporan masuk melalui kanal percakapan terpandu, dicatat menjadi tiket prioritas, dan diteruskan ke mekanik berwenang.',
    nodePos: [475, 165] as const,
  },
  {
    id: '03',
    code: 'EVALUASI',
    title: 'Rekam Jejak Operasional untuk Perbaikan Sistemik',
    productRef: 'Siklus Pembelajaran Operasional',
    description:
      'Catatan riwayat perjalanan, ketepatan waktu, serta pola tiket pemeliharaan terdokumentasi rapi sehingga manajemen memiliki pijakan objektif dalam mengevaluasi prosedur kerja.',
    nodePos: [310, 425] as const,
  },
] as const;

export function OperationsStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const activeStage = STAGES[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="section-band surface-dark"
      aria-labelledby="topology-heading"
    >
      <div className="container-frame">
        <div className="topology-grid">
          <div>
            <p
              className="mono"
              style={{
                fontSize: '11px',
                letterSpacing: '0.06em',
                color: 'var(--oxide-on-dark)',
                marginBottom: '14px',
              }}
            >
              ARSITEKTUR OPERASIONAL KOMPLEMENTER
            </p>
            <h2 id="topology-heading" className="section-heading-lg">
              Satu siklus kerja lapangan. Dua instrumen yang saling melengkapi.
            </h2>
            <p className="editorial-prose">
              VANGUARD dan NIRA dikembangkan sebagai dua lini produk mandiri yang
              menjawab sisi berbeda dari operasional armada: kendali pergerakan
              unit dan penanganan kendala teknis lapangan.
            </p>

            <div
              className="stage-selector"
              role="group"
              aria-label="Pilih tahap siklus operasional"
            >
              {STAGES.map((stage, idx) => (
                <button
                  key={stage.id}
                  type="button"
                  className="stage-btn mono"
                  aria-pressed={activeIdx === idx}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span>{stage.id}</span>
                  <span>{stage.code}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                className="stage-detail-card"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
              >
                <p
                  className="mono"
                  style={{
                    fontSize: '11px',
                    color: 'var(--oxide-on-dark)',
                    marginBottom: '6px',
                  }}
                >
                  {activeStage.productRef}
                </p>
                <h3>{activeStage.title}</h3>
                <p>{activeStage.description}</p>
              </motion.div>
            </AnimatePresence>

            <p
              className="mono"
              style={{
                marginTop: '18px',
                fontSize: '11px',
                color: 'var(--on-dark-muted)',
                opacity: 0.85,
              }}
            >
              Catatan keterbukaan: diagram ini menjelaskan pembagian peran
              konseptual operasional; kedua aplikasi saat ini dikembangkan
              secara terpisah dan belum mengklaim integrasi langsung antar-sistem.
            </p>
          </div>

          <motion.div
            className="topology-diagram-frame"
            style={reduced ? undefined : { y: parallaxY }}
          >
            <svg
              viewBox="0 0 620 540"
              role="img"
              aria-label="Diagram skematik siklus pemantauan, penanganan teknis, dan evaluasi operasional"
            >
              <defs>
                <pattern
                  id="blueprint-cells"
                  width="31"
                  height="31"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 31 0 L 0 0 0 31"
                    fill="none"
                    stroke="#2a4775"
                    strokeWidth="0.7"
                    strokeOpacity="0.45"
                  />
                </pattern>
              </defs>

              <rect
                x="16"
                y="16"
                width="588"
                height="508"
                fill="url(#blueprint-cells)"
                stroke="#315285"
              />

              {/* Crosshair axes */}
              <line
                x1="16"
                y1="270"
                x2="604"
                y2="270"
                stroke="#3b5e94"
                strokeDasharray="4 6"
              />
              <line
                x1="310"
                y1="16"
                x2="310"
                y2="524"
                stroke="#3b5e94"
                strokeDasharray="4 6"
              />

              {/* Triangular Operational Loop */}
              <polygon
                points="145,165 475,165 310,425"
                fill="rgba(19, 47, 92, 0.35)"
                stroke="#7da0cf"
                strokeWidth="1.5"
              />
              <circle
                cx="310"
                cy="252"
                r="146"
                fill="none"
                stroke="#4d70a1"
                strokeDasharray="5 5"
              />

              {/* Center Valerya Emblem Core */}
              <circle
                cx="310"
                cy="252"
                r="52"
                fill="#0a2a5e"
                stroke="#9bb8df"
                strokeWidth="1.5"
              />
              <g transform="translate(274, 226) scale(0.17)">
                <path fill="#ede9e0" d="M21 26H120L203 157L152 233L21 26Z" />
                <path
                  fill="#a8adb3"
                  d="M233 66H263L205 155L188 129L227 69C228.5 67 230.5 66 233 66Z"
                />
                <path fill="#a8adb3" d="M221 158H238L170 261L161 247L221 158Z" />
                <path
                  fill="#f28568"
                  d="M306 26H398L372 66H297L238 157H221L306 26Z"
                />
                <path
                  fill="#ede9e0"
                  d="M311 81H362L243 277H182L304 85C305.6 82.5 308.1 81 311 81Z"
                />
              </g>

              {/* Interactive Stage Nodes — animated via GPU scale, NEVER mutating SVG r attribute! */}
              {STAGES.map((stage, idx) => {
                const [cx, cy] = stage.nodePos;
                const isSelected = activeIdx === idx;

                return (
                  <g
                    key={stage.id}
                    onClick={() => setActiveIdx(idx)}
                    style={{ cursor: 'pointer' }}
                  >
                    <motion.g
                      initial={false}
                      animate={{ scale: isSelected ? 1.24 : 1 }}
                      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                      style={{
                        transformOrigin: `${cx}px ${cy}px`,
                      }}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={28}
                        fill={isSelected ? '#b63a1d' : '#112c54'}
                        stroke={isSelected ? '#f7b29d' : '#8eb0dc'}
                        strokeWidth={isSelected ? '2.2' : '1.4'}
                      />
                    </motion.g>
                    <text
                      x={cx}
                      y={cy + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {stage.id}
                    </text>
                    <text
                      x={cx}
                      y={cy + 52}
                      textAnchor="middle"
                      fill={isSelected ? '#f28568' : '#d5e1f2'}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {stage.code}
                    </text>
                  </g>
                );
              })}

              <text
                x="34"
                y="44"
                fill="#9ab4d8"
                fontSize="11"
                fontFamily="monospace"
              >
                FIG. 02 · TOPOLOGI PERAN OPERASIONAL
              </text>
              <text
                x="586"
                y="506"
                textAnchor="end"
                fill="#9ab4d8"
                fontSize="11"
                fontFamily="monospace"
              >
                SKEMA KONSEPTUAL
              </text>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
