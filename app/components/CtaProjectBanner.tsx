import Link from 'next/link';

export default function CtaProjectBanner() {
  return (
    <div className="cta-banner-outer cta-banner-outer--project">
      <div className="wrap cta-banner-v2">
        <div className="cta-banner-text">
          <span className="kicker cta-kicker-v2">Let&apos;s Work Together</span>
          <h2>
            Siap memulai proyek digitalisasi <em>bersama kami?</em>
          </h2>
          <p>
            Kami siap membantu mewujudkan kebutuhan sistem keuangan Anda menjadi
            solusi digital yang nyata.
          </p>
        </div>

        <div className="cta-banner-cta-v2">
          <span className="cta-banner-cta-label">Konsultasi Tanpa Biaya</span>
          <Link href="/project-request" className="btn btn-cta-white">
            Project Bersama
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}