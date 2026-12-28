'use client';

import { LOGO_BLUEPRINT, VALERYA_LOGO_PIECES } from '@/lib/logo-geometry';

export function SculptureFallback({
  exploded,
  wireframe,
  yaw,
  pitch,
  activePiece,
  onSelectPiece,
}: {
  exploded: boolean;
  wireframe: boolean;
  yaw: number;
  pitch: number;
  activePiece: number | null;
  onSelectPiece: (index: number | null) => void;
}) {
  const rotDeg = Math.max(-22, Math.min(22, yaw * 14));
  const tiltY = Math.max(-10, Math.min(10, pitch * 12));

  return (
    <div className="fallback-cad-wrap">
      <svg
        viewBox={`-45 -35 ${LOGO_BLUEPRINT.width + 90} ${LOGO_BLUEPRINT.height + 70}`}
        className="fallback-cad-svg"
        role="img"
        aria-label="Diagram konstruksi tiga dimensi monogram Valerya Technologies"
      >
        <defs>
          <linearGradient id="cad-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b4785" />
            <stop offset="55%" stopColor="#0a2a5e" />
            <stop offset="100%" stopColor="#061838" />
          </linearGradient>
          <linearGradient id="cad-silver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e6eaef" />
            <stop offset="50%" stopColor="#aeb5be" />
            <stop offset="100%" stopColor="#77818e" />
          </linearGradient>
          <linearGradient id="cad-oxide" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#dc5232" />
            <stop offset="60%" stopColor="#b63a1d" />
            <stop offset="100%" stopColor="#7f240e" />
          </linearGradient>
        </defs>

        {/* Isometric datum axes */}
        <line
          x1="0"
          y1={LOGO_BLUEPRINT.centerY}
          x2={LOGO_BLUEPRINT.width}
          y2={LOGO_BLUEPRINT.centerY}
          stroke="#6d86a8"
          strokeOpacity="0.28"
          strokeDasharray="4 5"
        />
        <line
          x1={LOGO_BLUEPRINT.centerX}
          y1="0"
          x2={LOGO_BLUEPRINT.centerX}
          y2={LOGO_BLUEPRINT.height}
          stroke="#6d86a8"
          strokeOpacity="0.28"
          strokeDasharray="4 5"
        />

        <g
          style={{
            transformOrigin: `${LOGO_BLUEPRINT.centerX}px ${LOGO_BLUEPRINT.centerY}px`,
            transform: `translateY(${tiltY}px) rotate(${rotDeg * 0.35}deg)`,
            transition: 'transform 0.35s cubic-bezier(0.19, 1, 0.22, 1)',
          }}
        >
          {VALERYA_LOGO_PIECES.map((piece, idx) => {
            const dx = exploded ? piece.explodeVector[0] * 38 : 0;
            const dy = exploded ? -piece.explodeVector[1] * 34 : 0;
            const isSelected = activePiece === idx;
            const isDimmed = activePiece !== null && !isSelected;

            const fillUrl =
              piece.material === 'navy'
                ? 'url(#cad-navy)'
                : piece.material === 'silver'
                  ? 'url(#cad-silver)'
                  : 'url(#cad-oxide)';

            return (
              <g
                key={piece.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPiece(isSelected ? null : idx);
                }}
                style={{
                  cursor: 'pointer',
                  transform: `translate(${dx}px, ${dy}px)`,
                  opacity: isDimmed ? 0.48 : 1,
                  transition:
                    'transform 0.6s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.25s ease',
                }}
              >
                {/* Extrusion depth shadow layer */}
                <path
                  d={piece.svgPath}
                  transform="translate(10, 12)"
                  fill={wireframe ? 'none' : '#040d1d'}
                  stroke="#526d94"
                  strokeOpacity={wireframe ? 0.55 : 0.3}
                  strokeWidth="1.2"
                />
                {/* Primary architectural face */}
                <path
                  d={piece.svgPath}
                  fill={wireframe ? 'none' : fillUrl}
                  stroke={isSelected ? '#f28568' : wireframe ? '#d6e2f2' : '#9bb0cc'}
                  strokeWidth={isSelected ? '2.4' : '1.3'}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
