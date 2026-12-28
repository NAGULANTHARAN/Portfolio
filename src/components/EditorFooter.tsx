import { useEffect, useState } from 'react';
import { COPY, PERSONAL_CONFIG, PageRoute, STUDIO_ZONES } from '../data/portfolioData';

interface EditorFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function EditorFooter({ onNavigate }: EditorFooterProps) {
  const [zoneIdx, setZoneIdx] = useState(0);
  const [timeStr, setTimeStr] = useState('--:--');
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const zone = STUDIO_ZONES[zoneIdx];
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: zone.tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      setTimeStr(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, [zoneIdx]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !accepted) return;
    setSubscribed(true);
    setEmail('');
  };

  const go = (r: PageRoute) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-panel panel rv">
      <div className="newsletter-box">
        <div>
          <span className="eyebrow" style={{ color: 'var(--teal)' }}>
            Get updates
          </span>
          <h2>New work and journal posts, straight to your inbox.</h2>
        </div>

        {subscribed ? (
          <div style={{ padding: '16px 0', color: 'var(--teal)', fontWeight: 500 }}>
            Thanks for subscribing. We’ll send new work and notes about once a month.
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-row">
              <input
                type="email"
                required
                placeholder="Email address"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-teal">
                Subscribe ↗
              </button>
            </div>
            <label className="newsletter-check">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                required
              />
              <span>I’ve read and accept the privacy policy. About once a month. No spam.</span>
            </label>
          </form>
        )}
      </div>

      <div className="footer-grid">
        <div>
          <img
            src="/logo-es.png"
            alt="Nagulantharan Editor Logo"
            className="footer-brand-logo"
          />
          <p style={{ color: 'var(--muted-dark)', fontSize: '15px', maxWidth: '320px', lineHeight: 1.5 }}>
            NAGULANTHARAN · Video Editor &amp; Full Stack Developer. Available for Hire.
          </p>
        </div>

        <div>
          <div className="footer-col-title">Studio</div>
          <ul className="footer-links">
            <li><button type="button" style={{ background: 'none', border: 0 }} onClick={() => go('work')}>{COPY.es.nav.work}</button></li>
            <li><button type="button" style={{ background: 'none', border: 0 }} onClick={() => go('studio')}>{COPY.es.nav.studio}</button></li>
            <li><button type="button" style={{ background: 'none', border: 0 }} onClick={() => go('services')}>{COPY.es.nav.services}</button></li>
            <li><button type="button" style={{ background: 'none', border: 0 }} onClick={() => go('journey')}>{COPY.es.nav.journey}</button></li>
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Contact</div>
          <ul className="footer-links">
            <li><a href={PERSONAL_CONFIG.mailto}>{PERSONAL_CONFIG.email}</a></li>
            <li style={{ color: 'var(--muted-dark)' }}>Coimbatore, India</li>
          </ul>
          <div className="clock-widget">
            <div className="clock-time">{timeStr}</div>
            <div className="clock-zones">
              {STUDIO_ZONES.map((z, i) => (
                <button
                  key={z.code}
                  type="button"
                  className={`zone-btn ${i === zoneIdx ? 'active' : ''}`}
                  onClick={() => setZoneIdx(i)}
                  title={z.label}
                >
                  {z.code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="footer-col-title">Social</div>
          <ul className="footer-links">
            {PERSONAL_CONFIG.social.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© Nagul. 2005-{currentYear}. All rights reserved.</span>
        <div className="footer-legal">
          <span>Privacy policy</span>
          <span>Cookie policy</span>
          <span>Terms of use</span>
        </div>
      </div>
    </footer>
  );
}
