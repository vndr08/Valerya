import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Shell } from '@/components/Shell';
import { COMPANY, getOrganizationJsonLd } from '@/lib/company';
import './globals.css';

const schibsted = localFont({
  src: './fonts/schibsted-grotesk-latin-wght-normal.woff2',
  variable: '--font-sans',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
});

const azeret = localFont({
  src: './fonts/azeret-mono-latin-wght-normal.woff2',
  variable: '--font-mono',
  weight: '300 700',
  style: 'normal',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0A2A5E',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.brandName} — ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.brandName}`,
  },
  description:
    'PT Valerya Teknologi Indonesia adalah perusahaan teknologi yang merancang dan membangun perangkat lunak operasional, kecerdasan buatan terarah, integrasi sistem, serta produk digital VANGUARD dan NIRA.',
  applicationName: COMPANY.brandName,
  authors: [{ name: COMPANY.legalName }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/mark.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/mark.svg',
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: COMPANY.siteUrl,
    siteName: COMPANY.brandName,
    title: `${COMPANY.brandName} — ${COMPANY.tagline}`,
    description:
      'Rekayasa perangkat lunak operasional, solusi kecerdasan buatan terarah, integrasi data, dan pengembangan produk digital dari Bekasi, Indonesia.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${COMPANY.brandName} — ${COMPANY.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY.brandName} — ${COMPANY.tagline}`,
    description:
      'Rekayasa perangkat lunak operasional, AI terarah, integrasi sistem, serta produk digital VANGUARD dan NIRA.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = getOrganizationJsonLd();

  return (
    <html lang="id" className={`${schibsted.variable} ${azeret.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
