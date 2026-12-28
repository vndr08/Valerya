'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { COMPANY } from '@/lib/company';

const PRIMARY_LINKS = [
  { code: '01', label: 'Beranda', href: '/' },
  { code: '02', label: 'Tentang Kami', href: '/studio/' },
  { code: '03', label: 'Produk', href: '/products/' },
  { code: '04', label: 'Kontak', href: '/contact/' },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  const cleanPath = pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
  const cleanHref = href.endsWith('/') && href.length > 1
    ? href.slice(0, -1)
    : href;

  if (cleanHref === '/') {
    return cleanPath === '/';
  }
  return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#main">
          Lewati ke konten utama
        </a>

        <motion.div
          className="scroll-datum"
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
        />

        <header className="site-header">
          <div className="header-inner">
            <Link
              href="/"
              className="brand-link"
              aria-label="Valerya Technologies — Kembali ke Beranda"
              onClick={() => setDrawerOpen(false)}
            >
              <Image
                src="/logo-nav.webp"
                width={186}
                height={43}
                alt="Valerya Technologies"
                className="brand-logo"
                priority
              />
            </Link>

            <div className="header-coordinates mono" aria-hidden="true">
              <span className="dot" />
              <span>BEKASI, JAWA BARAT · EST. {COMPANY.foundedYear}</span>
            </div>

            <nav aria-label="Navigasi utama" className="primary-nav">
              {PRIMARY_LINKS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-item"
                    data-active={active ? 'true' : 'false'}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="primary-nav-indicator"
                        className="nav-active-bar"
                        transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn mono"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <span>{drawerOpen ? 'Tutup' : 'Menu'}</span>
              <span aria-hidden="true">{drawerOpen ? '×' : '+'}</span>
            </button>
          </div>
        </header>

        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                className="mobile-drawer-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setDrawerOpen(false)}
                aria-hidden="true"
              />
              <motion.nav
                id="mobile-navigation-drawer"
                aria-label="Navigasi seluler"
                className="mobile-drawer"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
              >
                {PRIMARY_LINKS.map((item) => {
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="mobile-nav-link"
                      data-active={active ? 'true' : 'false'}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setDrawerOpen(false)}
                    >
                      <span>
                        <span className="idx mono">{item.code}</span>
                        {item.label}
                      </span>
                      <span className="mono" aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  );
                })}

                <div className="mobile-drawer-meta mono">
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                  <a href={COMPANY.companyProfilePdf} download>
                    Profil Perusahaan (PDF) ↓
                  </a>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>

        {children}

        <footer className="site-footer">
          <div className="container-frame">
            <div className="footer-grid">
              <div>
                <p className="footer-col-title mono">{COMPANY.legalName}</p>
                <p
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    marginBottom: '10px',
                  }}
                >
                  {COMPANY.tagline}
                </p>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--on-dark-muted)',
                    maxWidth: '40ch',
                  }}
                >
                  Pengembangan perangkat lunak operasional, kecerdasan buatan
                  terarah, integrasi data, serta produk digital dari Kabupaten
                  Bekasi, Jawa Barat.
                </p>
              </div>

              <div>
                <p className="footer-col-title mono">Navigasi</p>
                <ul className="footer-links">
                  {PRIMARY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="footer-col-title mono">Portofolio Produk</p>
                <ul className="footer-links">
                  <li>
                    <Link href="/products/vanguard/">
                      VANGUARD — Fleet Control Tower
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/nira/">
                      NIRA — Asistensi Teknis Armada
                    </Link>
                  </li>
                  <li>
                    <a href={COMPANY.companyProfilePdf} download>
                      Unduh Company Profile (PDF) ↓
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="footer-col-title mono">Korespondensi Resmi</p>
                <ul className="footer-links">
                  <li>
                    <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                  </li>
                  <li>
                    <a
                      href={COMPANY.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp {COMPANY.phoneDisplay} ↗
                    </a>
                  </li>
                  <li>{COMPANY.domicileShort}</li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom mono">
              <span>
                © {COMPANY.foundedYear} {COMPANY.legalName}. Seluruh hak cipta
                dilindungi.
              </span>
              <span>AHU: {COMPANY.ahuNumber}</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
