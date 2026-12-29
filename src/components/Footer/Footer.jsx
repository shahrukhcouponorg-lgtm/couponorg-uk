import { useFooterSubscribe } from "./useFooterSubscribe";
import "./footer.css";

const SITE = "https://www.couponorg.com";

/* ---------- Links yahan badlo ---------- */
const COLUMNS = [
  {
    title: "About CouponOrg",
    links: [
      ["About Us", `${SITE}/about-us/`],
      ["Blogs", `${SITE}/blogs/`],
      ["News", `${SITE}/blogs/`],
      ["Categories", `${SITE}/offer-category/`],
    ],
  },
  {
    title: "Top Categories",
    links: [
      ["Electronics", `${SITE}/coupon/electronics/`],
      ["Fashion", `${SITE}/coupon/fashion/`],
      ["Travel", `${SITE}/coupon/travel/`],
      ["Hosting", `${SITE}/coupon/hosting/`],
      ["Health & Wellness", `${SITE}/coupon/healthandwellness/`],
    ],
  },
  {
    title: "Useful Read",
    links: [
      ["Privacy Policy", `${SITE}/privacy-policy/`],
      ["Terms & Conditions", `${SITE}/terms-and-conditions/`],
      ["Return Policy", `${SITE}/return-policy/`],
      ["Shipping Policy", `${SITE}/shipping-policy/`],
      ["GDPR", `${SITE}/gdpr/`],
    ],
  },
  {
    title: "Speciality Page",
    links: [
      ["FAQs", `${SITE}/faqs/`],
      ["Contact Us", `${SITE}/contact-us/`],
      ["Careers", "https://www.couponorg.co.in/career"],
      ["Sitemap", `${SITE}/sitemap/`],
    ],
  },
];

const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/CouponOrg/100076686124066/",
    icon: <path fill="currentColor" d="M14 21v-8h3l.500-3.500H14V7.500c0-1 .400-1.700 1.800-1.700H17.600V2.700c-.3 0-1.400-.2-2.600-.2-2.600 0-4.400 1.600-4.400 4.500v2.500H7.600V13h3v8z" />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/couponorg/",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.500 6.500h.01" strokeLinecap="round" strokeWidth="3" />
      </g>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@Couponorg1",
    icon: <path fill="currentColor" fillRule="evenodd" d="M5 5h14a3 3 0 013 3v8a3 3 0 01-3 3H5a3 3 0 01-3-3V8a3 3 0 013-3zm5 3.500v7l6-3.500z" />,
  },
];

const REGIONS = [
  {
    name: "Worldwide",
    href: `${SITE}/`,
    flag: (
      <g fill="none" stroke="#111" strokeWidth="1.600">
        <circle cx="15" cy="15" r="11" />
        <ellipse cx="15" cy="15" rx="5" ry="11" />
        <path d="M15 4v22M4 15h22M6 9h18M6 21h18" />
      </g>
    ),
  },
  {
    name: "India",
    href: "https://www.couponorg.co.in/",
    flag: (
      <>
        <path fill="#ff9933" d="M0 0h30v10H0z" />
        <path fill="#138808" d="M0 20h30v10H0z" />
        <circle cx="15" cy="15" r="4" fill="none" stroke="#000080" strokeWidth="1.200" />
        <circle cx="15" cy="15" r="1.300" fill="#000080" />
      </>
    ),
  },
  {
    name: "United Kingdom",
    href: "https://www.couponorg.co.uk/",
    flag: (
      <>
        <path fill="#012169" d="M0 0h30v30H0z" />
        <path d="M0 0l30 30M30 0L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l30 30M30 0L0 30" stroke="#c8102e" strokeWidth="2.500" />
        <path d="M15 0v30M0 15h30" stroke="#fff" strokeWidth="9" />
        <path d="M15 0v30M0 15h30" stroke="#c8102e" strokeWidth="5.500" />
      </>
    ),
  },
];

export default function Footer() {
  const { email, setEmail, message, busy, submit } = useFooterSubscribe();

  return (
    <footer className="co-footer">
      <div className="co-footer__inner">
        <div className="co-footer__news">
          <div>
            <h2>Get verified deals in your inbox</h2>
            <p>Fresh coupons from 500+ stores, no spam.</p>
          </div>
          <form onSubmit={submit}>
            <div className="co-footer__field">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                     placeholder="Your email address" aria-label="Your email address" />
              <button type="submit" disabled={busy}>{busy ? "Sending..." : "Subscribe"}</button>
            </div>
            <span className="co-footer__message" role="status">{message}</span>
          </form>
        </div>

        <div className="co-footer__grid">
          <div className="co-footer__brand">
            <a className="co-footer__logo" href={`${SITE}/`}><b>COUPON</b>ORG</a>
            <p>CouponOrg lists verified promo codes and deals from 500+ stores, so you can check out for less.</p>
            <div className="co-footer__socials">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{s.icon}</svg>
                </a>
              ))}
            </div>
            <div className="co-footer__regions">
              {REGIONS.map((r) => (
                <a key={r.name} href={r.href} aria-label={r.name} title={r.name}>
                  <svg viewBox="0 0 30 30" aria-hidden="true">{r.flag}</svg>
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* bada halka naam, screen ke saath apne aap chhota-bada hota hai */}
      <svg className="co-footer__watermark" viewBox="0 0 1600 180" aria-hidden="true">
        <defs>
          <linearGradient id="co-footer-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.11" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <text x="0" y="178" textLength="1600" lengthAdjust="spacingAndGlyphs" fill="url(#co-footer-fade)">
          COUPONORG
        </text>
      </svg>

      <div className="co-footer__bottom">
        <div className="co-footer__inner">
          <span>Copyright © {new Date().getFullYear()} CouponOrg. All Rights Reserved.</span>
          <span>Some links are affiliate links, so we may earn a commission at no extra cost to you.</span>
        </div>
      </div>
    </footer>
  );
}