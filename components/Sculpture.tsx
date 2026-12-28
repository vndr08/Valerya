'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'motion/react';
import {
  Component,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import * as THREE from 'three';
import {
  blueprintToWorld,
  VALERYA_LOGO_PIECES,
  type LogoPieceSpec,
} from '@/lib/logo-geometry';
import { SculptureFallback } from './SculptureFallback';

function detectRendererTier(): { supported: boolean; lowTier: boolean } {
  if (typeof window === 'undefined') return { supported: true, lowTier: false };
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return { supported: false, lowTier: true };
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugExt
      ? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL))
      : '';
    const isSoftware = /SwiftShader|Software|llvmpipe|Basic Render/i.test(
      renderer
    );
    return { supported: true, lowTier: isSoftware };
  } catch {
    return { supported: false, lowTier: true };
  }
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/**
 * Generates a procedural studio reflection environment once per WebGL context
 * so metallic silver, anodized navy, and satin oxide surfaces catch crisp
 * architectural highlights without loading heavy external HDRI files.
 */
function StudioEnvironment() {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    let cancelled = false;
    let cleanupEnv: (() => void) | null = null;

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      const pmrem = new THREE.PMREMGenerator(gl);
      pmrem.compileEquirectangularShader();

      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color('#08162c');

      const geometries: THREE.BufferGeometry[] = [];
      const materials: THREE.Material[] = [];

      const addPanel = (
        size: [number, number],
        pos: [number, number, number],
        lookAt: [number, number, number],
        hex: string,
        intensity: number
      ) => {
        const geo = new THREE.PlaneGeometry(size[0], size[1]);
        const col = new THREE.Color(hex).multiplyScalar(intensity);
        const mat = new THREE.MeshBasicMaterial({
          color: col,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
        envScene.add(mesh);
        geometries.push(geo);
        materials.push(mat);
      };

      addPanel([14, 8], [4, 7, 6], [0, 0, 0], '#f5f1e9', 2.4);
      addPanel([10, 10], [-8, 2, 4], [0, 0, 0], '#b8cbe5', 1.7);
      addPanel([12, 3], [0, 5, -7], [0, 0, 0], '#dce8f8', 2.2);
      addPanel([12, 8], [2, -7, 3], [0, 0, 0], '#d45a3a', 1.05);

      const renderTarget = pmrem.fromScene(envScene, 0.035);
      const applyEnv = (targetScene: THREE.Scene, tex: THREE.Texture | null) => {
        targetScene.environment = tex;
      };
      applyEnv(scene, renderTarget.texture);
      invalidate();

      cleanupEnv = () => {
        applyEnv(scene, null);
        renderTarget.dispose();
        pmrem.dispose();
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
      };
    }, 260);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (cleanupEnv) cleanupEnv();
    };
  }, [gl, scene, invalidate]);

  return null;
}

function MonogramPieceMesh({
  spec,
  index,
  exploded,
  wireframe,
  lowTier,
  isSelected,
  isDimmed,
  onSelect,
}: {
  spec: LogoPieceSpec;
  index: number;
  exploded: boolean;
  wireframe: boolean;
  lowTier: boolean;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (index: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const { extrudeGeo, edgesGeo } = useMemo(() => {
    const shape = new THREE.Shape();
    spec.points3D.forEach((pt, idx) => {
      const [wx, wy] = blueprintToWorld(pt);
      if (idx === 0) shape.moveTo(wx, wy);
      else shape.lineTo(wx, wy);
    });
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: spec.depth,
      bevelEnabled: true,
      bevelSegments: lowTier ? 2 : 4,
      bevelSize: 0.014,
      bevelThickness: 0.015,
      steps: 1,
      curveSegments: lowTier ? 4 : 8,
    });
    // Center extrusion symmetrically on Z so stratified zCenter is exact
    geo.translate(0, 0, -spec.depth / 2);
    geo.computeVertexNormals();

    const edges = new THREE.EdgesGeometry(geo, 24);
    return { extrudeGeo: geo, edgesGeo: edges };
  }, [spec, lowTier]);

  useEffect(() => {
    return () => {
      extrudeGeo.dispose();
      edgesGeo.dispose();
    };
  }, [extrudeGeo, edgesGeo]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const g = groupRef.current;
    if (!g) return;

    const focusLift = isSelected ? 0.22 : hovered ? 0.08 : 0;
    const tx = exploded ? spec.explodeVector[0] : 0;
    const ty = exploded ? spec.explodeVector[1] : 0;
    const tz = spec.zCenter + (exploded ? spec.explodeVector[2] : 0) + focusLift;

    g.position.x = THREE.MathUtils.damp(g.position.x, tx, 6.5, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, ty, 6.5, dt);
    g.position.z = THREE.MathUtils.damp(g.position.z, tz, 6.5, dt);
  });

  const materialProps = useMemo(() => {
    if (spec.material === 'silver') {
      return {
        color: '#c4cad2',
        metalness: 0.78,
        roughness: 0.22,
        clearcoat: 0.25,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.35,
      };
    }
    if (spec.material === 'oxide') {
      return {
        color: '#c23f20',
        metalness: 0.26,
        roughness: 0.3,
        clearcoat: 0.38,
        clearcoatRoughness: 0.24,
        envMapIntensity: 1.15,
      };
    }
    return {
      color: '#15448f',
      metalness: 0.48,
      roughness: 0.24,
      clearcoat: 0.6,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.65,
    };
  }, [spec.material]);

  const edgeColor = isSelected
    ? '#f4937a'
    : wireframe
      ? '#dbe7f7'
      : spec.material === 'silver'
        ? '#f2f6fb'
        : spec.material === 'oxide'
          ? '#f7a086'
          : '#8ab0e6';

  return (
    <group ref={groupRef} position={[0, 0, spec.zCenter]}>
      <mesh
        geometry={extrudeGeo}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {lowTier ? (
          <meshLambertMaterial
            color={materialProps.color}
            wireframe={wireframe}
            transparent={isDimmed}
            opacity={isDimmed ? 0.42 : 1}
            emissive={isSelected || hovered ? spec.color : '#071a3b'}
            emissiveIntensity={
              isSelected ? 0.3 : hovered ? 0.16 : spec.material === 'navy' ? 0.22 : 0.05
            }
          />
        ) : (
          <meshPhysicalMaterial
            {...materialProps}
            wireframe={wireframe}
            transparent={isDimmed}
            opacity={isDimmed ? 0.42 : 1}
            emissive={isSelected || hovered ? spec.color : '#071a3b'}
            emissiveIntensity={
              isSelected ? 0.28 : hovered ? 0.14 : spec.material === 'navy' ? 0.18 : 0
            }
          />
        )}
      </mesh>
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial
          color={edgeColor}
          transparent
          opacity={wireframe ? 0.9 : isSelected ? 0.92 : 0.44}
        />
      </lineSegments>
    </group>
  );
}

function MonogramRig({
  exploded,
  wireframe,
  paused,
  reduced,
  lowTier,
  inView,
  dragYaw,
  dragPitch,
  autoAngleRef,
  activePiece,
  onSelectPiece,
}: {
  exploded: boolean;
  wireframe: boolean;
  paused: boolean;
  reduced: boolean;
  lowTier: boolean;
  inView: boolean;
  dragYaw: { current: number };
  dragPitch: { current: number };
  autoAngleRef: { current: number };
  activePiece: number | null;
  onSelectPiece: (index: number | null) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const { viewport, invalidate } = useThree();

  // Trigger render frames when state toggles in demand mode
  useEffect(() => {
    invalidate();
  }, [exploded, wireframe, paused, activePiece, invalidate]);

  // Responsive scale ensures full exploded silhouette stays framed on narrow viewports
  const targetScale = useMemo(() => {
    const widthFit = (viewport.width * 0.74) / (exploded ? 7.3 : 6.0);
    const heightFit = (viewport.height * 0.72) / (exploded ? 5.2 : 4.2);
    return Math.max(0.48, Math.min(0.84, Math.min(widthFit, heightFit)));
  }, [viewport.width, viewport.height, exploded]);

  useFrame((state, rawDt) => {
    if (!inView) return;
    const dt = Math.min(rawDt, 0.05);
    const root = rootRef.current;
    if (!root) return;

    if (!paused && !reduced && !lowTier) {
      autoAngleRef.current += dt * 0.14;
    }

    const scrollFactor =
      typeof window !== 'undefined'
        ? Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 600)))
        : 0;

    const pointerYaw = reduced ? 0 : state.pointer.x * 0.14;
    const pointerPitch = reduced ? 0 : -state.pointer.y * 0.11;

    // Gentle bounded sway rather than endless disorienting 360 spin
    const orbitalSway = Math.sin(autoAngleRef.current) * 0.24;
    const targetRotY = orbitalSway + dragYaw.current + pointerYaw + scrollFactor * 0.28 - 0.1;
    const targetRotX =
      0.08 + dragPitch.current + pointerPitch + scrollFactor * 0.14;
    const baseOpticalLift = 0.08;
    const targetPosY =
      reduced || paused || lowTier
        ? baseOpticalLift - scrollFactor * 0.14
        : baseOpticalLift + Math.sin(state.clock.elapsedTime * 0.8) * 0.04 - scrollFactor * 0.14;

    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 5.2, dt);
    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 5.2, dt);
    root.position.y = THREE.MathUtils.damp(root.position.y, targetPosY, 5.2, dt);

    const nextScale = THREE.MathUtils.damp(root.scale.x, targetScale, 6, dt);
    root.scale.setScalar(nextScale);

    if (
      lowTier &&
      (Math.abs(root.rotation.y - targetRotY) > 0.002 ||
        Math.abs(root.rotation.x - targetRotX) > 0.002)
    ) {
      invalidate();
    }
  });

  return (
    <group
      ref={rootRef}
      scale={targetScale}
      position={[0, 0.08, 0]}
      rotation={[0.08, -0.1, 0]}
      onPointerMissed={() => {
        if (activePiece !== null) onSelectPiece(null);
      }}
    >
      {VALERYA_LOGO_PIECES.map((spec, idx) => (
        <MonogramPieceMesh
          key={spec.id}
          spec={spec}
          index={idx}
          exploded={exploded}
          wireframe={wireframe}
          lowTier={lowTier}
          isSelected={activePiece === idx}
          isDimmed={activePiece !== null && activePiece !== idx}
          onSelect={(clicked) =>
            onSelectPiece(activePiece === clicked ? null : clicked)
          }
        />
      ))}
    </group>
  );
}

export default function Sculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  const [tier] = useState(() => detectRendererTier());
  const [webglSupported, setWebglSupported] = useState<boolean>(
    () => tier.supported
  );
  const lowTier = tier.lowTier;
  const [canvasReady, setCanvasReady] = useState(false);
  const [motionArmed, setMotionArmed] = useState(false);
  const [inView, setInView] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activePiece, setActivePiece] = useState<number | null>(null);
  const [fallbackTransform, setFallbackTransform] = useState({ yaw: 0, pitch: 0 });

  const dragYaw = useRef(0);
  const dragPitch = useRef(0);
  const autoAngleRef = useRef(0);
  const activePointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const lightingFrame = useRef<number | null>(null);
  const pendingLight = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const t1 = window.setTimeout(() => setCanvasReady(true), 160);
    const t2 = window.setTimeout(() => setMotionArmed(true), 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (lightingFrame.current !== null) {
        window.cancelAnimationFrame(lightingFrame.current);
      }
    };
  }, []);

  // Light is a direct response to inspection, not an autonomous decorative
  // loop. Writing CSS variables inside rAF also keeps pointer movement out of
  // React's render path.
  const updateInspectionLight = (clientX: number, clientY: number) => {
    if (reduced || !containerRef.current) return;
    const bounds = containerRef.current.getBoundingClientRect();
    pendingLight.current = {
      x: Math.max(0, Math.min(100, ((clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((clientY - bounds.top) / bounds.height) * 100)),
    };

    if (lightingFrame.current !== null) return;
    lightingFrame.current = window.requestAnimationFrame(() => {
      const point = pendingLight.current;
      if (point && containerRef.current) {
        containerRef.current.style.setProperty('--inspection-x', `${point.x}%`);
        containerRef.current.style.setProperty('--inspection-y', `${point.y}%`);
        containerRef.current.dataset.inspecting = 'true';
      }
      lightingFrame.current = null;
    });
  };

  const resetInspectionLight = () => {
    if (!containerRef.current) return;
    containerRef.current.style.removeProperty('--inspection-x');
    containerRef.current.style.removeProperty('--inspection-y');
    delete containerRef.current.dataset.inspecting;
  };

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0, rootMargin: '320px 0px 320px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleReset = useCallback(() => {
    dragYaw.current = 0;
    dragPitch.current = 0;
    autoAngleRef.current = 0;
    setFallbackTransform({ yaw: 0, pitch: 0 });
    setExploded(false);
    setWireframe(false);
    setPaused(false);
    setActivePiece(null);
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activePointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      updateInspectionLight(e.clientX, e.clientY);
    }
    const cur = activePointer.current;
    if (!cur || cur.id !== e.pointerId) return;
    const dx = e.clientX - cur.x;
    const dy = e.clientY - cur.y;
    cur.x = e.clientX;
    cur.y = e.clientY;

    dragYaw.current = Math.max(-1.35, Math.min(1.35, dragYaw.current + dx * 0.009));
    dragPitch.current = Math.max(-0.55, Math.min(0.55, dragPitch.current + dy * 0.006));
    setFallbackTransform({ yaw: dragYaw.current, pitch: dragPitch.current });
  };

  const endPointer = () => {
    activePointer.current = null;
  };

  const selectedSpec =
    activePiece !== null ? VALERYA_LOGO_PIECES[activePiece] : null;

  const fallbackView = (
    <SculptureFallback
      exploded={exploded}
      wireframe={wireframe}
      yaw={fallbackTransform.yaw}
      pitch={fallbackTransform.pitch}
      activePiece={activePiece}
      onSelectPiece={setActivePiece}
    />
  );

  return (
    <div className="sculpture-chamber" ref={containerRef}>
      <div className="chamber-drafting-grid" aria-hidden="true" />
      <div className="chamber-crosshair" aria-hidden="true" />

      <div className="chamber-hud-top mono">
        <div className="hud-tag">
          <strong>FIG. 01</strong> · MONOGRAM STRUKTURAL VALERYA
        </div>
        <div className="hud-status">
          <span className="hud-status-dot" aria-hidden="true" />
          <span>{exploded ? 'URAI KOMPONEN (5 UNIT)' : 'RAKITAN PRESISI'}</span>
        </div>
      </div>

      <div
        className="chamber-viewport"
        aria-label="Model tiga dimensi monogram Valerya. Geser untuk memutar, atau gunakan kontrol inspeksi di bawahnya."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onLostPointerCapture={endPointer}
        onPointerLeave={resetInspectionLight}
      >
        {webglSupported && canvasReady ? (
          <WebGLErrorBoundary fallback={fallbackView}>
            <Canvas
              fallback={fallbackView}
              dpr={lowTier ? 1 : [1, 1.75]}
              frameloop={
                !inView || lowTier || paused || reduced || !motionArmed
                  ? 'demand'
                  : 'always'
              }
              camera={{ position: [0, 0, 7.6], fov: 38, near: 0.5, far: 30 }}
              gl={{
                alpha: true,
                antialias: !lowTier,
                preserveDrawingBuffer: true,
                powerPreference: 'high-performance',
              }}
              onCreated={({ gl }) => {
                const handleLost = (ev: Event) => {
                  ev.preventDefault();
                  setWebglSupported(false);
                };
                gl.domElement.addEventListener('webglcontextlost', handleLost, {
                  once: true,
                });
              }}
            >
              {!lowTier && <StudioEnvironment />}
              <ambientLight intensity={lowTier ? 1.15 : 0.65} color="#dbe6f5" />
              <directionalLight
                position={[5, 6, 7]}
                intensity={lowTier ? 2.8 : 2.4}
                color="#fffaf0"
              />
              <directionalLight
                position={[-6, -2, 4]}
                intensity={1.35}
                color="#9bb8e0"
              />
              {!lowTier && (
                <pointLight
                  position={[2.5, 1.8, 3.5]}
                  intensity={2.2}
                  distance={12}
                  color="#f5baa6"
                />
              )}
              <MonogramRig
                exploded={exploded}
                wireframe={wireframe}
                paused={paused}
                reduced={reduced}
                lowTier={lowTier}
                inView={inView}
                dragYaw={dragYaw}
                dragPitch={dragPitch}
                autoAngleRef={autoAngleRef}
                activePiece={activePiece}
                onSelectPiece={setActivePiece}
              />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          fallbackView
        )}
      </div>

      {/* Interactive Component Architecture Inspector */}
      <div className="chamber-callout">
        <div className="chamber-callout-head mono">
          <span>
            {selectedSpec
              ? `KOMPONEN ${selectedSpec.code} — ${selectedSpec.name.toUpperCase()}`
              : 'ARSITEKTUR 5 ELEMEN · KLIK UNTUK INSPEKSI'}
          </span>
          {selectedSpec && (
            <button
              type="button"
              className="chamber-btn mono"
              style={{ padding: '2px 7px', minHeight: '22px', fontSize: '10px' }}
              onClick={() => setActivePiece(null)}
            >
              Tutup
            </button>
          )}
        </div>
        <p>
          {selectedSpec
            ? selectedSpec.role
            : 'Monogram Valerya tersusun atas lima elemen struktural terpisah yang merepresentasikan fondasi rekayasa, aliran data, dan kecerdasan operasional.'}
        </p>
        <div
          className="chamber-piece-pills mono"
          role="group"
          aria-label="Pilih komponen struktur monogram"
        >
          {VALERYA_LOGO_PIECES.map((piece, idx) => (
            <button
              key={piece.id}
              type="button"
              aria-pressed={activePiece === idx}
              onClick={() => setActivePiece(activePiece === idx ? null : idx)}
            >
              {piece.code} · {piece.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="chamber-hud-bottom mono">
        <span className="chamber-hint">GESER UNTUK MEMUTAR · INSPEKSI 3D</span>
        <div className="chamber-controls" role="group" aria-label="Kontrol objek 3D">
          <button
            type="button"
            className="chamber-btn"
            aria-pressed={exploded}
            onClick={() => setExploded((v) => !v)}
          >
            Urai
          </button>
          <button
            type="button"
            className="chamber-btn"
            aria-pressed={wireframe}
            onClick={() => setWireframe((v) => !v)}
          >
            Rangka
          </button>
          <button
            type="button"
            className="chamber-btn"
            aria-pressed={paused}
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? 'Putar' : 'Jeda'}
          </button>
          <button
            type="button"
            className="chamber-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
