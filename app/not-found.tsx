import Link from 'next/link';
import { ActionLink } from '@/components/MotionPrimitives';

export default function NotFound() {
  return (
    <section className="page-monograph-hero surface-bone" style={{ minHeight: '68svh', display: 'flex', alignItems: 'center' }}>
      <div className="container-frame">
        <p className="mono" style={{ fontSize: '12px', color: 'var(--oxide)', marginBottom: '14px' }}>
          KODE 404 · HALAMAN TIDAK DITEMUKAN
        </p>
        <h1 className="page-title-xl" style={{ marginBottom: '18px' }}>
          Tautan yang Anda tuju tidak tersedia<span className="accent">.</span>
        </h1>
        <p className="editorial-prose" style={{ marginBottom: '30px' }}>
          Alamat halaman mungkin telah berpindah atau salah diketik. Silakan kembali ke beranda atau jelajahi portofolio produk Valerya Technologies.
        </p>
        <div className="hero-cta-group">
          <ActionLink href="/" variant="primary">
            <span>Kembali ke Beranda</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </ActionLink>
          <Link href="/products/" className="inline-link" style={{ marginLeft: '8px' }}>
            <span>Lihat Portofolio Produk</span>
            <span className="mono" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
