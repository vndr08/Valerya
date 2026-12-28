'use client';

import { useState } from 'react';
import { COMPANY } from '@/lib/company';

const TOPICS = [
  'Pengembangan Perangkat Lunak Operasional',
  'Solusi AI & Automasi Terarah',
  'Eksplorasi / Pilot Produk NIRA',
  'Eksplorasi Produk VANGUARD',
  'Integrasi Sistem & Data',
] as const;

export function ContactBriefComposer() {
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [orgName, setOrgName] = useState('');
  const [contextNote, setContextNote] = useState('');
  const [copied, setCopied] = useState(false);

  const buildMessageBody = () => {
    const senderLine = orgName.trim()
      ? `Nama / Organisasi: ${orgName.trim()}`
      : 'Nama / Organisasi: (Mohon dilengkapi)';
    const detailLine = contextNote.trim()
      ? contextNote.trim()
      : 'Kami ingin mendiskusikan kebutuhan sistem dan menjadwalkan sesi penjajakan teknis awal.';

    return [
      `Halo Tim ${COMPANY.brandName},`,
      '',
      `Topik Diskusi: ${selectedTopic}`,
      senderLine,
      '',
      'Ringkasan Kebutuhan:',
      detailLine,
    ].join('\n');
  };

  const subject = encodeURIComponent(
    `Diskusi Teknis — ${selectedTopic}${orgName.trim() ? ` (${orgName.trim()})` : ''}`
  );
  const bodyEncoded = encodeURIComponent(buildMessageBody());
  const mailtoUrl = `mailto:${COMPANY.email}?subject=${subject}&body=${bodyEncoded}`;
  const whatsappUrl = `${COMPANY.whatsappHref}?text=${bodyEncoded}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageBody());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="brief-composer">
      <p
        className="mono"
        style={{
          fontSize: '11px',
          letterSpacing: '0.05em',
          color: 'var(--oxide)',
          marginBottom: '8px',
        }}
      >
        PENYUSUN RINGKASAN KEBUTUHAN
      </p>
      <h2 style={{ fontSize: 'clamp(24px, 2.8vw, 34px)', marginBottom: '10px' }}>
        Siapkan pengantar diskusi dalam satu langkah.
      </h2>
      <p
        style={{
          fontSize: '14.5px',
          color: 'var(--ink-secondary)',
          marginBottom: '24px',
        }}
      >
        Pilih fokus kebutuhan Anda dan tuliskan konteks singkatnya, lalu teruskan
        langsung melalui Email resmi atau WhatsApp tanpa perantara formulir pihak ketiga.
      </p>

      <div className="composer-field">
        <span className="composer-label" id="topic-group-label">
          1. Fokus Kolaborasi
        </span>
        <div
          className="topic-chips"
          role="group"
          aria-labelledby="topic-group-label"
        >
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className="topic-chip"
              aria-pressed={selectedTopic === topic}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="composer-field">
        <label className="composer-label" htmlFor="brief-org-input">
          2. Nama Anda / Instansi (Opsional)
        </label>
        <input
          id="brief-org-input"
          type="text"
          className="composer-input"
          placeholder="Contoh: Divisi Operasional Logistik PT ..."
          value={orgName}
          onChange={(e) => setOrgName(e.target.value)}
        />
      </div>

      <div className="composer-field">
        <label className="composer-label" htmlFor="brief-context-input">
          3. Gambaran Proses atau Masalah yang Ingin Diselesaikan
        </label>
        <textarea
          id="brief-context-input"
          className="composer-textarea"
          placeholder="Ceritakan alur kerja saat ini, kendala utama, atau rencana produk yang ingin dieksplorasi..."
          value={contextNote}
          onChange={(e) => setContextNote(e.target.value)}
        />
      </div>

      <div className="composer-actions">
        <a href={mailtoUrl} className="btn-action btn-primary">
          <span>Buka Draf di Email</span>
          <span className="btn-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-action btn-oxide"
        >
          <span>Kirim via WhatsApp</span>
          <span className="btn-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <button
          type="button"
          className="btn-action btn-outline"
          onClick={handleCopy}
        >
          <span>{copied ? 'Teks Tersalin ✓' : 'Salin Ringkasan'}</span>
        </button>
      </div>
    </div>
  );
}
