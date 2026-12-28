import type { NextConfig } from 'next';
const config: NextConfig = { output: 'export', trailingSlash: true, transpilePackages: ['three'], poweredByHeader: false, images: { unoptimized: true } };
export default config;
