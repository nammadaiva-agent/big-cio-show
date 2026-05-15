import Link from "next/link";

export default function Footer() {
  return (
    <>
      <style>{`
        .bcio-footer {
          background: #030812;
          border-top: 1px solid rgba(124,58,237,0.12);
          padding: 72px 40px 0;
        }
        .bcio-footer-inner { max-width: 1320px; margin: 0 auto; }
        .bcio-footer-top {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1.4fr 1.4fr;
          gap: 56px; margin-bottom: 56px;
        }
        /* ── Col header ── */
        .bcio-footer-col-title {
          font-size: 13px; font-weight: 700; letter-spacing: 0.20em;
          text-transform: uppercase; color: #fff;
          margin-bottom: 24px;
        }
        /* ── Col 1: Event By ── */
        .bcio-footer-trescon-logo {
          display: block; margin-bottom: 28px;
        }
        .bcio-footer-trescon-logo img {
          height: 64px; width: auto; display: block;
          filter: brightness(0) invert(1);
          opacity: 0.90;
        }
        .bcio-footer-socials { display: flex; gap: 10px; }
        .bcio-footer-social {
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: #ffffff;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .bcio-footer-social:hover {
          border-color: var(--cyan); color: var(--cyan);
          background: rgba(192,132,252,0.06);
        }
        /* ── Col 2–4: links ── */
        .bcio-footer-links { display: flex; flex-direction: column; gap: 14px; }
        .bcio-footer-links a {
          font-size: 18px; color: #ffffff;
          transition: color 0.2s; line-height: 1;
        }
        .bcio-footer-links a:hover { color: #fff; }
        /* ── Contact details ── */
        .bcio-footer-address {
          font-size: 18px; color: #ffffff;
          line-height: 1.75; margin-bottom: 16px;
        }
        .bcio-footer-contact-row {
          display: flex; flex-direction: column; gap: 10px;
        }
        .bcio-footer-contact-row a {
          font-size: 18px; color: #ffffff;
          transition: color 0.2s;
        }
        .bcio-footer-contact-row a:hover { color: var(--cyan); }
        /* ── Bottom bar ── */
        .bcio-footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 24px 0 28px;
          display: flex; align-items: center;
          justify-content: space-between; flex-wrap: wrap; gap: 16px;
        }
        .bcio-footer-copy {
          font-size: 18px; color: rgba(255,255,255,0.70);
        }
        .bcio-footer-legal { display: flex; gap: 24px; }
        .bcio-footer-legal a {
          font-size: 18px; color: rgba(255,255,255,0.72);
          transition: color 0.2s;
        }
        .bcio-footer-legal a:hover { color: #fff; }
        @media (max-width: 1024px) {
          .bcio-footer-top { grid-template-columns: 1fr 1fr; gap: 40px; }
        }
        @media (max-width: 540px) {
          .bcio-footer { padding: 56px 24px 0; }
          .bcio-footer-top { grid-template-columns: 1fr; gap: 36px; }
          .bcio-footer-legal { gap: 16px; }
        }
      `}</style>

      <footer className="bcio-footer">
        <div className="bcio-footer-inner">
          <div className="bcio-footer-top">

            {/* COL 1 — EVENT BY */}
            <div>
              <div className="bcio-footer-col-title">Event By</div>
              <a href="https://trescon.co" target="_blank" rel="noopener noreferrer" className="bcio-footer-trescon-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/trescon-logo.png" alt="Trescon Global" />
              </a>
              <div className="bcio-footer-socials">
                <a href="https://www.linkedin.com/company/big-cio-show" target="_blank" rel="noopener noreferrer" className="bcio-footer-social" aria-label="LinkedIn">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="https://twitter.com/bigcioshow" target="_blank" rel="noopener noreferrer" className="bcio-footer-social" aria-label="X / Twitter">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="https://www.facebook.com/bigcioshow" target="_blank" rel="noopener noreferrer" className="bcio-footer-social" aria-label="Facebook">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://www.youtube.com/@bigcioshow" target="_blank" rel="noopener noreferrer" className="bcio-footer-social" aria-label="YouTube">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#030812"/></svg>
                </a>
              </div>
            </div>

            {/* COL 2 — QUICK LINKS */}
            <div>
              <div className="bcio-footer-col-title">Quick Links</div>
              <div className="bcio-footer-links">
                <Link href="/about">About the Event</Link>
                <Link href="/speakers">Speakers</Link>
                <Link href="/agenda">Agenda</Link>
                <Link href="/awards">Awards</Link>
                <Link href="/partners">Partners</Link>
              </div>
            </div>

            {/* COL 3 — GET INVOLVED */}
            <div>
              <div className="bcio-footer-col-title">Get Involved</div>
              <div className="bcio-footer-links">
                <a href="https://konfhub.com/checkout/big-cio-show-awards-2026?ticketId=93845%7C1%3B&selectedCode=MKTWEBSITE" target="_blank" rel="noopener noreferrer">Register Now</a>
                <Link href="/awards">Nominate a CIO</Link>
                <a href="https://share.hsforms.com/17VGEEbEbTyKJfeJncVy0DA1rb8t">Become a Speaker</a>
                <a href="https://bigcioshow.com/general-enquiry">Partner With Us</a>
                <a href="https://bigcioshow.com/general-enquiry">Media Enquiries</a>
              </div>
            </div>

            {/* COL 4 — CONTACT */}
            <div>
              <div className="bcio-footer-col-title">Contact</div>
              <p className="bcio-footer-address">
                1st floor, Prom&apos;s Complex, 3h,<br />
                7th C Main Rd, 3rd Block<br />
                Koramangala, Bengaluru,<br />
                Karnataka &ndash; 560034
              </p>
              <div className="bcio-footer-contact-row">
                <a href="mailto:events@trescon.com">events@trescon.com</a>
                <a href="tel:+97140000000">+971 4 000 0000</a>
              </div>
            </div>

          </div>

          {/* BOTTOM BAR */}
          <div className="bcio-footer-bottom">
            <div className="bcio-footer-copy">
              &copy; 2026 Trescon Global. All rights reserved.
            </div>
            <div className="bcio-footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
