'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { CAPABILITIES } from '@/lib/company';

export function CapabilityExplorer() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const reduced = useReducedMotion();

  return (
    <div className="capability-explorer">
      {CAPABILITIES.map((cap, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `cap-panel-${cap.slug}`;
        const triggerId = `cap-trigger-${cap.slug}`;

        return (
          <div
            key={cap.code}
            className="capability-item"
            data-open={isOpen ? 'true' : 'false'}
          >
            <button
              id={triggerId}
              type="button"
              className="capability-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="cap-num mono">{cap.code}</span>
              <div className="cap-title-group">
                <h3>{cap.title}</h3>
                <span className="cap-sub mono">{cap.subtitle}</span>
              </div>
              <p className="cap-preview-text">{cap.summary}</p>
              <span className="cap-indicator mono" aria-hidden="true">
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reduced ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="capability-panel">
                    <div>
                      <p
                        className="mono"
                        style={{
                          fontSize: '11px',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          color: 'var(--ink-subtle)',
                          marginBottom: '12px',
                        }}
                      >
                        Cakupan Keluaran Teknis
                      </p>
                      <ul className="deliverable-list">
                        {cap.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="cap-focus-box">
                      <strong className="mono">Prinsip Rekayasa</strong>
                      <p>{cap.engineeringFocus}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
