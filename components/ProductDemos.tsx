'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import {
  NIRA_ANALYTICS_SUMMARY,
  NIRA_SCENARIOS,
  VANGUARD_GEOFENCES,
  VANGUARD_INCIDENTS,
  VANGUARD_TASKS,
  VANGUARD_VEHICLES,
} from '@/lib/products-data';

function interpolatePolyline(
  points: [number, number][],
  progress: number
): [number, number] {
  if (points.length === 0) return [0, 0];
  if (points.length === 1) return points[0];

  const clamped = Math.max(0, Math.min(1, progress));
  const segLengths: number[] = [];
  let total = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1][0] - points[i][0];
    const dy = points[i + 1][1] - points[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }

  if (total === 0) return points[0];
  let targetDist = clamped * total;

  for (let i = 0; i < segLengths.length; i++) {
    if (targetDist <= segLengths[i] || i === segLengths.length - 1) {
      const ratio = segLengths[i] === 0 ? 0 : targetDist / segLengths[i];
      return [
        Math.round(points[i][0] + (points[i + 1][0] - points[i][0]) * ratio),
        Math.round(points[i][1] + (points[i + 1][1] - points[i][1]) * ratio),
      ];
    }
    targetDist -= segLengths[i];
  }

  return points[points.length - 1];
}

type VanguardTab = 'map' | 'dispatch' | 'incidents' | 'reports';

export function FleetDemo({ mode = 'preview' }: { mode?: 'preview' | 'full' }) {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<VanguardTab>('map');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showGeofence, setShowGeofence] = useState(true);
  const [simPlaying, setSimPlaying] = useState(false);
  const [simOffset, setSimOffset] = useState(0);
  const [confirmedTasks, setConfirmedTasks] = useState<Record<string, boolean>>({});
  const [reviewedIncidents, setReviewedIncidents] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!simPlaying || reduced) return;
    const timer = window.setInterval(() => {
      setSimOffset((prev) => (prev + 0.025) % 1);
    }, 320);
    return () => window.clearInterval(timer);
  }, [simPlaying, reduced]);

  const selectedUnit = VANGUARD_VEHICLES[selectedIdx];

  const computedPositions = useMemo(() => {
    return VANGUARD_VEHICLES.map((v) => {
      const moving = v.speedKmh > 0;
      const progress = moving
        ? (v.baseProgress + simOffset) % 1
        : v.baseProgress;
      return interpolatePolyline(v.routePoints, progress);
    });
  }, [simOffset]);

  const activeRouteAttr = selectedUnit.routePoints
    .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ');

  return (
    <div className="vanguard-console" role="region" aria-label="Simulasi VANGUARD Fleet Control Tower">
      <div className="console-topbar mono">
        <span className="console-brand-id">
          VANGUARD · FLEET CONTROL TOWER
        </span>
        <span className="sim-badge">DATA SIMULASI · NON-PRODUKSI</span>
      </div>

      <div className="console-tabs" role="tablist" aria-label="Modul operasional VANGUARD">
        {(
          [
            ['map', 'Peta & Armada'],
            ['dispatch', 'Dispatch & Tugas'],
            ['incidents', 'Insiden & Bukti'],
            ['reports', 'Riwayat & Laporan'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            className="console-tab"
            onClick={() => setActiveTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'map' && (
        <div className="vanguard-workspace">
          <div className="vanguard-map-stage">
            <svg
              viewBox="0 0 680 340"
              className="vanguard-map-svg"
              role="img"
              aria-label="Peta skematik koridor distribusi armada simulasi"
            >
              <defs>
                <pattern
                  id="vgd-grid"
                  width="28"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="#1c3459"
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>

              <rect width="680" height="340" fill="#0b1c36" />
              <rect width="680" height="340" fill="url(#vgd-grid)" />

              {/* Arterial logistics highway network */}
              <path
                d="M 40 96 L 132 118 L 246 134 L 388 152 L 538 182 L 648 198"
                fill="none"
                stroke="#294875"
                strokeWidth="7"
              />
              <path
                d="M 90 296 L 194 198 L 334 244 L 456 204 L 538 182"
                fill="none"
                stroke="#233f68"
                strokeWidth="5"
              />
              <path
                d="M 538 182 L 442 276 L 278 288 L 194 198 L 132 118"
                fill="none"
                stroke="#253a59"
                strokeWidth="3"
                strokeDasharray="4 5"
              />

              {/* Geofence operational zones — scaled via CSS/Motion transform, never SVG r mutation */}
              {VANGUARD_GEOFENCES.map((gf) => (
                <g
                  key={gf.id}
                  style={{
                    opacity: showGeofence ? 1 : 0,
                    transform: showGeofence ? 'scale(1)' : 'scale(0.82)',
                    transformOrigin: `${gf.cx}px ${gf.cy}px`,
                    transition: 'opacity 0.28s ease, transform 0.35s cubic-bezier(0.19, 1, 0.22, 1)',
                    pointerEvents: 'none',
                  }}
                >
                  <circle
                    cx={gf.cx}
                    cy={gf.cy}
                    r={gf.radius}
                    fill="#88b2eb"
                    fillOpacity="0.09"
                    stroke="#7ca6e0"
                    strokeWidth="1.2"
                    strokeDasharray="5 4"
                  />
                  <text
                    x={gf.cx}
                    y={gf.cy + gf.radius + 14}
                    textAnchor="middle"
                    fill="#8fb0dc"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {gf.code} · {gf.name}
                  </text>
                </g>
              ))}

              {/* Active unit route polyline */}
              <path
                d={activeRouteAttr}
                fill="none"
                stroke="#f28568"
                strokeWidth="2.8"
                strokeDasharray="7 4"
              />

              {/* Simulated Fleet Units */}
              {VANGUARD_VEHICLES.map((v, idx) => {
                const [ux, uy] = computedPositions[idx];
                const isSelected = selectedIdx === idx;
                const dotFill =
                  v.statusTone === 'warning'
                    ? '#ff8666'
                    : isSelected
                      ? '#f28568'
                      : '#9bc2f7';

                return (
                  <g
                    key={v.id}
                    onClick={() => setSelectedIdx(idx)}
                    style={{ cursor: 'pointer' }}
                  >
                    <motion.g
                      initial={false}
                      animate={{ scale: isSelected ? 1.3 : 1 }}
                      transition={{ duration: 0.25 }}
                      style={{ transformOrigin: `${ux}px ${uy}px` }}
                    >
                      <circle
                        cx={ux}
                        cy={uy}
                        r={15}
                        fill={dotFill}
                        fillOpacity={isSelected ? 0.28 : 0.14}
                      />
                    </motion.g>
                    <circle
                      cx={ux}
                      cy={uy}
                      r={6}
                      fill={dotFill}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <rect
                      x={ux + 10}
                      y={uy - 19}
                      width="56"
                      height="17"
                      fill="#071428"
                      stroke={isSelected ? '#f28568' : '#355687'}
                      strokeWidth="1"
                    />
                    <text
                      x={ux + 38}
                      y={uy - 7}
                      textAnchor="middle"
                      fill="#eef4fc"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {v.id}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="map-toolbar mono">
              <span>
                {selectedUnit.id} · {selectedUnit.speedKmh} KM/J · ETA{' '}
                {selectedUnit.eta}
              </span>
              <div className="map-tool-btns">
                <button
                  type="button"
                  className="map-tool-btn"
                  aria-pressed={showGeofence}
                  onClick={() => setShowGeofence((v) => !v)}
                >
                  Geofence: {showGeofence ? 'Aktif' : 'Nonaktif'}
                </button>
                <button
                  type="button"
                  className="map-tool-btn"
                  aria-pressed={simPlaying}
                  onClick={() => setSimPlaying((v) => !v)}
                >
                  {simPlaying ? 'Jeda Gerak' : 'Simulasi Gerak'}
                </button>
                {mode === 'full' && (
                  <button
                    type="button"
                    className="map-tool-btn"
                    onClick={() =>
                      setSimOffset((prev) => Number(((prev + 0.18) % 1).toFixed(2)))
                    }
                  >
                    Majukan +15m
                  </button>
                )}
              </div>
            </div>
          </div>

          <aside className="vanguard-sidebar" aria-label="Daftar unit armada simulasi">
            <span
              className="mono"
              style={{
                fontSize: '10px',
                letterSpacing: '0.06em',
                color: '#9db4d4',
                gridColumn: '1 / -1',
              }}
            >
              UNIT AKTIF ({VANGUARD_VEHICLES.length})
            </span>
            {VANGUARD_VEHICLES.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                className="unit-card-btn"
                aria-pressed={selectedIdx === idx}
                onClick={() => setSelectedIdx(idx)}
              >
                <div className="unit-card-top mono">
                  <span>{v.id}</span>
                  <span className={`unit-tone ${v.statusTone}`}>{v.status}</span>
                </div>
                <span className="unit-card-sub">{v.corridor}</span>
              </button>
            ))}

            {mode === 'full' && (
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '10px',
                  borderTop: '1px solid #223859',
                  fontSize: '11.5px',
                  color: '#bdd0ea',
                  gridColumn: '1 / -1',
                }}
              >
                <strong className="mono" style={{ display: 'block', fontSize: '10px', color: '#f28568', marginBottom: '4px' }}>
                  DETAIL TELEMETRI UNIT
                </strong>
                <div>Tipe: {selectedUnit.type}</div>
                <div>Pengemudi: {selectedUnit.driver}</div>
                <div>Muatan: {selectedUnit.cargoNote}</div>
              </div>
            )}
          </aside>
        </div>
      )}

      {activeTab === 'dispatch' && (
        <div className="vanguard-detail-pane">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h3 style={{ fontSize: '17px', marginBottom: '4px' }}>
                Antrean Penugasan & Koordinasi Dispatch
              </h3>
              <p style={{ fontSize: '13px', color: '#b0c4df' }}>
                Simulasi penjadwalan perjalanan, jendela waktu tiba, dan verifikasi titik pantau.
              </p>
            </div>
            <span className="mono" style={{ fontSize: '11px', color: '#9ab4d8' }}>
              3 TUGAS TERJADWAL
            </span>
          </div>

          {VANGUARD_TASKS.map((task) => {
            const isDone = Boolean(confirmedTasks[task.id]);
            return (
              <div key={task.id} className="console-table-row">
                <div>
                  <span className="mono" style={{ fontSize: '11px', color: '#f28568' }}>
                    {task.id} · UNIT {task.unitId} · {task.priority.toUpperCase()}
                  </span>
                  <strong style={{ display: 'block', fontSize: '15px', marginTop: '3px' }}>
                    {task.title}
                  </strong>
                  <span style={{ fontSize: '12.5px', color: '#b4c6de' }}>
                    {task.checkpoint}
                  </span>
                </div>
                <div className="mono" style={{ fontSize: '11.5px', color: '#cbd9ec' }}>
                  <div>{task.corridor}</div>
                  <div style={{ color: '#90a9cb', marginTop: '3px' }}>{task.window}</div>
                </div>
                <button
                  type="button"
                  className="map-tool-btn mono"
                  aria-pressed={isDone}
                  onClick={() =>
                    setConfirmedTasks((prev) => ({
                      ...prev,
                      [task.id]: !prev[task.id],
                    }))
                  }
                >
                  {isDone ? 'Terverifikasi ✓' : 'Verifikasi Tugas'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'incidents' && (
        <div className="vanguard-detail-pane">
          <div>
            <h3 style={{ fontSize: '17px', marginBottom: '4px' }}>
              Pencatatan Insiden & Bukti Operasional
            </h3>
            <p style={{ fontSize: '13px', color: '#b0c4df' }}>
              Peringatan deviasi jalur dan notifikasi geofence disertai lampiran bukti pendukung.
            </p>
          </div>

          {VANGUARD_INCIDENTS.map((inc) => {
            const reviewed = Boolean(reviewedIncidents[inc.id]);
            return (
              <div key={inc.id} className="console-table-row">
                <div>
                  <span className="mono" style={{ fontSize: '11px', color: inc.severity === 'Perhatian' ? '#ff9d82' : '#9dc4ff' }}>
                    {inc.id} · {inc.unitId} · {inc.timestamp}
                  </span>
                  <strong style={{ display: 'block', fontSize: '15px', margin: '3px 0' }}>
                    {inc.category}: {inc.summary}
                  </strong>
                  <span style={{ fontSize: '12.5px', color: '#b4c6de', display: 'block' }}>
                    Bukti: {inc.evidenceNote}
                  </span>
                </div>
                <div style={{ fontSize: '12.5px', color: '#d0ddef' }}>
                  {inc.actionTaken}
                </div>
                <button
                  type="button"
                  className="map-tool-btn mono"
                  aria-pressed={reviewed}
                  onClick={() =>
                    setReviewedIncidents((prev) => ({
                      ...prev,
                      [inc.id]: !prev[inc.id],
                    }))
                  }
                >
                  {reviewed ? 'Sudah Ditinjau ✓' : 'Tandai Ditinjau'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="vanguard-detail-pane">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '17px', marginBottom: '4px' }}>
                Riwayat Perjalanan & Ringkasan Shift ({selectedUnit.id})
              </h3>
              <p style={{ fontSize: '13px', color: '#b0c4df' }}>
                Pilih unit untuk meninjau kronologi titik pemeriksaan dan evaluasi perjalanan.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {VANGUARD_VEHICLES.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  className="map-tool-btn mono"
                  aria-pressed={selectedIdx === idx}
                  onClick={() => setSelectedIdx(idx)}
                >
                  {v.id}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: '8px' }}>
            {selectedUnit.tripHistory.map((item) => (
              <div
                key={`${selectedUnit.id}-${item.time}`}
                style={{
                  padding: '11px 14px',
                  background: '#0f2444',
                  border: '1px solid #25416b',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  fontSize: '13px',
                }}
              >
                <span>
                  <strong className="mono" style={{ color: '#f28568', marginRight: '10px' }}>
                    {item.time}
                  </strong>
                  {item.event}
                </span>
                <span className="mono" style={{ fontSize: '11.5px', color: '#9bb4d6' }}>
                  {item.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="console-footbar mono">
        <AnimatePresence mode="wait">
          <motion.span
            key={`${activeTab}-${selectedUnit.id}`}
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            FOKUS: {selectedUnit.id} ({selectedUnit.callsign}) · {selectedUnit.origin} → {selectedUnit.destination}
          </motion.span>
        </AnimatePresence>
        <span>SIMULASI INTERAKTIF LOKAL</span>
      </div>
    </div>
  );
}

export function NiraDemo({ mode = 'preview' }: { mode?: 'preview' | 'full' }) {
  const reduced = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'workflow' | 'analytics'>('workflow');

  const scenario = NIRA_SCENARIOS[scenarioIdx];
  const currentStep = scenario.steps[stepIdx];

  const handleScenarioChange = (nextIdx: number) => {
    setScenarioIdx(nextIdx);
    setStepIdx(0);
    setViewMode('workflow');
  };

  return (
    <div className="nira-console" role="region" aria-label="Simulasi NIRA Navigasi Intelijen Risiko Armada">
      <div className="nira-topbar mono">
        <span>NIRA · NAVIGASI INTELIJEN RISIKO ARMADA</span>
        <span style={{ color: 'var(--oxide-on-dark)' }}>
          ALUR ILUSTRATIF · PROTOTIPE FUNGSIONAL
        </span>
      </div>

      <div
        className="nira-scenario-bar"
        role="tablist"
        aria-label="Pilih skenario kendala teknis atau analitik"
      >
        {NIRA_SCENARIOS.map((scn, idx) => (
          <button
            key={scn.id}
            type="button"
            role="tab"
            aria-selected={viewMode === 'workflow' && scenarioIdx === idx}
            className="scenario-pill"
            onClick={() => handleScenarioChange(idx)}
          >
            <span className="mono" style={{ marginRight: '6px', fontSize: '11px' }}>
              {scn.code}
            </span>
            {scn.category}
          </button>
        ))}
        {mode === 'full' && (
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'analytics'}
            className="scenario-pill"
            onClick={() => setViewMode('analytics')}
          >
            Analitik & Evaluasi
          </button>
        )}
      </div>

      {viewMode === 'workflow' ? (
        <div className="nira-split">
          <div className="nira-dialogue-pane">
            <div>
              <div className="nira-step-indicator mono">
                <span>{currentStep.stageLabel}</span>
                <span>
                  TAHAP 0{stepIdx + 1} / 0{scenario.steps.length}
                </span>
              </div>

              <h3 style={{ fontSize: '18px', margin: '8px 0 14px' }}>
                {scenario.title}
              </h3>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${scenario.id}-${stepIdx}`}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
                >
                  <div className="chat-bubble-driver">
                    <span className="chat-bubble-label mono">
                      LAPORAN LAPANGAN · {scenario.vehicleClass}
                    </span>
                    {currentStep.operatorPrompt}
                  </div>

                  <div className="chat-bubble-nira">
                    <span className="chat-bubble-label mono">
                      PANDUAN TERSTRUKTUR NIRA
                    </span>
                    {currentStep.niraResponse}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="nira-controls-row">
              <div style={{ display: 'flex', gap: '6px' }} role="group" aria-label="Navigasi tahap penanganan">
                {scenario.steps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="scenario-pill mono"
                    style={{ padding: '6px 10px', minHeight: '34px', fontSize: '11px' }}
                    aria-pressed={stepIdx === idx}
                    onClick={() => setStepIdx(idx)}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn-action btn-oxide"
                style={{ padding: '10px 16px', minHeight: '40px', fontSize: '13px' }}
                onClick={() => setStepIdx((prev) => (prev + 1) % scenario.steps.length)}
              >
                <span>
                  {stepIdx < scenario.steps.length - 1
                    ? currentStep.userReplyChoice
                    : 'Ulangi dari Tahap Awal'}
                </span>
                <span className="mono" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>

          <aside className="nira-ticket-pane" aria-label="Status tiket dan eskalasi NIRA">
            <div>
              <div className="ticket-card-head">
                <div>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--ink-subtle)', display: 'block' }}>
                    NOMOR TIKET SIMULASI
                  </span>
                  <strong className="mono" style={{ fontSize: '15px' }}>
                    {scenario.ticketId}
                  </strong>
                </div>
                <span className="ticket-status-tag mono">
                  {currentStep.ticketStatus}
                </span>
              </div>

              <div style={{ margin: '12px 0', fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
                <div>
                  <strong>Tingkat Prioritas:</strong> {currentStep.severity}
                </div>
                <div style={{ marginTop: '4px' }}>
                  <strong>Kanal Masuk:</strong> {scenario.channel}
                </div>
              </div>

              <p
                className="mono"
                style={{
                  fontSize: '10.5px',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-subtle)',
                  marginBottom: '8px',
                }}
              >
                Daftar Periksa & Pencatatan
              </p>
              <ul className="nira-checklist">
                {currentStep.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div
              style={{
                padding: '10px 12px',
                background: 'var(--parchment)',
                border: '1px solid var(--rule-strong)',
                fontSize: '12px',
              }}
            >
              <strong className="mono" style={{ display: 'block', fontSize: '10px', color: 'var(--navy)', marginBottom: '3px' }}>
                TINDAK LANJUT KOORDINATOR
              </strong>
              {currentStep.recommendedAction}
            </div>
          </aside>
        </div>
      ) : (
        <div style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '19px', marginBottom: '6px' }}>
            Ringkasan Evaluasi & Analitik Operasional (Ilustratif)
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '20px' }}>
            Dashboard NIRA dirancang agar tim manajemen dapat meninjau pola gangguan berulang, waktu respons triase, serta efektivitas panduan awal.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '14px',
            }}
          >
            {NIRA_ANALYTICS_SUMMARY.map((metric) => (
              <div
                key={metric.label}
                style={{
                  padding: '16px',
                  background: 'var(--bone)',
                  border: '1px solid var(--rule-strong)',
                }}
              >
                <span className="mono" style={{ fontSize: '10.5px', color: 'var(--ink-subtle)', display: 'block', marginBottom: '6px' }}>
                  {metric.label.toUpperCase()}
                </span>
                <strong style={{ fontSize: '18px', display: 'block', marginBottom: '4px' }}>
                  {metric.value}
                </strong>
                <span style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
                  {metric.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="nira-footbar mono">
        <span>BUKAN PENGGANTI PEMERIKSAAN MEKANIK BERSERTIFIKAT ATAU SOP KESELAMATAN</span>
        <span>STATUS: FUNCTIONAL PROTOTYPE</span>
      </div>
    </div>
  );
}
