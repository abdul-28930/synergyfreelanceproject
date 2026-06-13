const IG_URL   = 'https://instagram.com/ryanvijray';
const EMAIL    = 'Ryanvijrayofficial@gmail.com';
const VIDEO_ID = '1Udj5PXKnqeNSCr5-mAK2io0lFfbC80cT';

const PILLARS = [
  {
    num: '01',
    title: 'Weight & Nutrition',
    desc: 'Tailored to your lifestyle and goals. Results are a byproduct of the discipline and accountability we build together.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="12" cy="6" r="2"/><circle cx="7" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
  },
  {
    num: '02',
    title: 'Recovery Science',
    desc: 'Sleep quality and recovery protocols engineered to maximize your energy, vitality, and performance every day.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
  },
  {
    num: '03',
    title: 'Mental Mastery',
    desc: 'Focus, discipline, and clarity cultivated through meditation, mindfulness, and structured cognitive practices.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>`,
  },
  {
    num: '04',
    title: 'Vital Energy',
    desc: 'Sexual energy and testosterone optimization for complete mind-body alignment and sustained drive.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  },
  {
    num: '05',
    title: 'Emotional Resilience',
    desc: 'Navigate relationships and emotions with strength and authenticity. Build the inner architecture that holds.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
  },
];

const ADVANTAGES = [
  {
    title: '24/7 Mentor Access',
    desc: "Real-time guidance from your personal coach, anytime you need support. We're not here during business hours — we're here when life happens.",
  },
  {
    title: 'Holistic Lifestyle Blueprint',
    desc: 'Tailored plans covering body, mind, and daily structure. Every detail calibrated to amplify your potential and eliminate what holds you back.',
  },
  {
    title: 'Mind-Body Calibration',
    desc: 'From meditation to sexual energy — everything integrated for peak vitality. We address the complete human experience, not isolated pieces.',
  },
  {
    title: 'Weekly Progress Tracking',
    desc: 'Weekly recalibrations keep you aligned with your best self. We track physical markers, emotional resilience, focus quality, and energy levels.',
  },
  {
    title: 'True Partnership',
    desc: 'Our clients become family. We celebrate victories and face struggles together. Your transformation is our shared responsibility.',
  },
];

export default function Page() {
  return (
    <>
      {/* ── NAV ── */}
      <nav className="nav">
        <span className="nav-brand">Synergy</span>
        <a href="/apply" className="nav-cta">
          Apply Now →
        </a>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />
        <div className="hero-inner">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            The Synergy Program
            <span className="hero-eyebrow-line" />
          </div>

          <h1 className="hero-title">
            Transformation is not
          </h1>
          <h2 className="hero-title-2">motivation.</h2>

          <div className="hero-divider">
            <span className="hero-divider-line" />
            <span className="hero-divider-mark">✦</span>
            <span className="hero-divider-line" />
          </div>

          <p className="hero-sub">
            It is structure, discipline, and follow through.
            The Synergy Program is invitation-only mentorship for those
            ready to evolve — in body, mind, energy, and purpose.
          </p>

          <div className="hero-cta-wrap">
            <a href="/apply" className="cta-primary">
              Apply Now →
            </a>
            <p className="hero-note">Limited spots available &nbsp;·&nbsp; Invitation only</p>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="philosophy">
        <div className="philosophy-inner">
          <div className="philosophy-mark">❝</div>
          <p className="philosophy-quote">
            We're not a program you complete — we're partners in your
            lifelong evolution. Once you join Synergy,{' '}
            <em>you never walk alone again.</em>
          </p>
          <div className="philosophy-source">— The Synergy Program</div>
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section className="video-section">
        <div className="video-section-inner">
          <div className="video-label">Watch This First</div>
          <h2 className="video-title">Understand the program before you apply.</h2>
          <div className="video-frame-wrap">
            <iframe
              src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`}
              allow="autoplay"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="section pillars-section">
        <div className="section-inner">
          <div className="section-eyebrow">What We Address</div>
          <h2 className="section-title">Your growth is our responsibility.</h2>
          <p className="section-sub">
            True transformation requires attention to every dimension of human experience.
            We stand by you through all of it — calibrating each element for peak vitality and purpose.
          </p>
          <div className="pillars-grid">
            {PILLARS.map(p => (
              <div key={p.num} className="pillar-card">
                <div className="pillar-num">{p.num}</div>
                <div className="pillar-icon" dangerouslySetInnerHTML={{ __html: p.icon }} />
                <div className="pillar-title">{p.title}</div>
                <p className="pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADVANTAGE ── */}
      <section className="section">
        <div className="section-inner">
          <div className="section-eyebrow">Why Synergy</div>
          <h2 className="section-title">The Synergy Advantage.</h2>
          <p className="section-sub">
            Everything about this program is built around one outcome — your lasting evolution.
          </p>

          <div className="advantage-list">
            {ADVANTAGES.map((a, i) => (
              <div key={i} className="advantage-item">
                <div className="advantage-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="advantage-body">
                  <div className="advantage-title">{a.title}</div>
                  <p className="advantage-desc">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="stats-row" style={{ marginTop: 24 }}>
            <div className="stat-cell">
              <div className="stat-num">24/7</div>
              <div className="stat-label">Mentor Access</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num">100%</div>
              <div className="stat-label">Commitment</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num">1:1</div>
              <div className="stat-label">Personal Mentorship</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── APPLY ── */}
      <section className="section apply-section">
        <div className="section-inner apply-inner">
          <div className="apply-warning">Invitation Only</div>
          <h2 className="apply-title">
            This isn't for everyone.
          </h2>
          <p className="apply-sub">
            Synergy is for those who understand that true transformation requires
            commitment, honesty, and the courage to evolve.
            If you're ready to become the person you're meant to be —
            we're ready to walk with you.
          </p>

          <div className="apply-steps">
            <div className="apply-step">
              <div className="apply-step-num">Step 01</div>
              <div className="apply-step-title">Send the message</div>
              <p className="apply-step-desc">
                DM <strong>"Transform"</strong> to{' '}
                <strong>@ryanvijray</strong> on Instagram.
              </p>
            </div>
            <div className="apply-step">
              <div className="apply-step-num">Step 02</div>
              <div className="apply-step-title">We review your answers</div>
              <p className="apply-step-desc">
                Our team assesses whether you're the right fit for the Synergy Program.
              </p>
            </div>
            <div className="apply-step">
              <div className="apply-step-num">Step 03</div>
              <div className="apply-step-title">Book your orientation call</div>
              <p className="apply-step-desc">
                If accepted, you'll schedule your personal orientation call to begin the process.
              </p>
            </div>
          </div>

          <div className="apply-cta-wrap">
            <a href="/apply" className="apply-cta">
              DM &ldquo;Transform&rdquo; on Instagram →
            </a>
            <p className="apply-note">@ryanvijray &nbsp;·&nbsp; Spots are limited</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-brand">Synergy</span>

          <div className="footer-links">
            <a href={IG_URL} target="_blank" rel="noreferrer" className="footer-link">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              @ryanvijray
            </a>
            <a href={`mailto:${EMAIL}`} className="footer-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Email
            </a>
          </div>

          <span className="footer-copy">© {new Date().getFullYear()} Synergy. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
