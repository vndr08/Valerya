export interface LogoPieceSpec {
  id: string;
  code: string;
  name: string;
  role: string;
  material: 'navy' | 'silver' | 'oxide';
  color: string;
  /** 2D polygon vertices in pixel blueprint space (420 x 304) with engineered 3D clearance */
  points3D: [number, number][];
  /** SVG path in 420 x 304 coordinate space */
  svgPath: string;
  /** Extrusion depth in Three.js world units */
  depth: number;
  /** Base Z center offset in assembled state (stratified relief eliminates coplanarity) */
  zCenter: number;
  /** Exploded view translation vector [dx, dy, dz] in Three.js world units */
  explodeVector: [number, number, number];
}

export const LOGO_BLUEPRINT = {
  width: 420,
  height: 304,
  centerX: 209.5,
  centerY: 151.5,
  worldScale: 1 / 66,
} as const;

/**
 * Pixel-verified 5-component Valerya Technologies monogram geometry
 * measured directly from official brand asset (public/logo.png).
 *
 * Adjacent seams include engineered mechanical tolerances (> 2x bevelSize)
 * and stratified Z-planes so zero mesh intersection or z-fighting can occur.
 */
export const VALERYA_LOGO_PIECES: LogoPieceSpec[] = [
  {
    id: 'beam-left',
    code: '01',
    name: 'Balok Utama Kiri',
    role: 'Fondasi rekayasa perangkat lunak & arsitektur sistem inti',
    material: 'navy',
    color: '#0A2A5E',
    points3D: [
      [21, 26],
      [120, 26],
      [202.5, 156.5],
      [152, 233],
    ],
    svgPath: 'M21 26H120L203 157L152 233L21 26Z',
    depth: 0.56,
    zCenter: -0.02,
    explodeVector: [-0.72, 0.24, -0.42],
  },
  {
    id: 'wedge-silver',
    code: '02',
    name: 'Baji Presisi Dalam',
    role: 'Integrasi data, struktur pengetahuan, & penghubung antar-layanan',
    material: 'silver',
    color: '#B4BAC2',
    // Inset 3.8px from Left Navy beam so 3D bevels maintain a crisp shadow reveal
    points3D: [
      [230, 66],
      [262.5, 66],
      [206.5, 152.5],
      [191.2, 128.4],
    ],
    svgPath: 'M233 66H263L205 155L188 129L227 69C228.5 67 230.5 66 233 66Z',
    depth: 0.40,
    zCenter: 0.03,
    explodeVector: [-0.22, 0.42, 0.36],
  },
  {
    id: 'conduit-silver',
    code: '03',
    name: 'Konduit Tengah',
    role: 'Aliran telemetri lapangan & pemrosesan operasional berkelanjutan',
    material: 'silver',
    color: '#B4BAC2',
    // Starts at y=159.4 along exact track rails, leaving a machined joint below Oxide Red (y=154.8)
    points3D: [
      [219.4, 159.4],
      [236.4, 159.4],
      [170, 261],
      [161, 247],
    ],
    svgPath: 'M221 158H238L170 261L161 247L221 158Z',
    depth: 0.42,
    zCenter: 0.01,
    explodeVector: [-0.14, -0.46, 0.24],
  },
  {
    id: 'cantilever-oxide',
    code: '04',
    name: 'Kantilever Oksida',
    role: 'Lapisan kecerdasan buatan, pengambilan keputusan, & arah produk',
    material: 'oxide',
    color: '#B63A1D',
    // Ends at y=154.8 along exact track rails above Middle Silver
    points3D: [
      [306, 26],
      [398, 26],
      [372, 66],
      [297, 66],
      [239.4, 154.8],
      [222.4, 154.8],
    ],
    svgPath: 'M306 26H398L372 66H297L238 157H221L306 26Z',
    depth: 0.48,
    zCenter: 0.07,
    explodeVector: [0.54, 0.48, 0.56],
  },
  {
    id: 'column-right',
    code: '05',
    name: 'Kolom Utama Kanan',
    role: 'Keandalan eksekusi lapangan, keamanan operasional, & tata kelola',
    material: 'navy',
    color: '#0A2A5E',
    points3D: [
      [307, 81],
      [362, 81],
      [243, 277],
      [182, 277],
    ],
    svgPath: 'M311 81H362L243 277H182L304 85C305.6 82.5 308.1 81 311 81Z',
    depth: 0.56,
    zCenter: -0.02,
    explodeVector: [0.68, -0.32, -0.34],
  },
];

export function blueprintToWorld([px, py]: [number, number]): [number, number] {
  const x = (px - LOGO_BLUEPRINT.centerX) * LOGO_BLUEPRINT.worldScale;
  const y = -(py - LOGO_BLUEPRINT.centerY) * LOGO_BLUEPRINT.worldScale;
  return [Number(x.toFixed(4)), Number(y.toFixed(4))];
}
