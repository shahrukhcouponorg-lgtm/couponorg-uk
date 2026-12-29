import "./regionBanner.css";

/* ---------- Flags aur globe (SVG, koi image file nahi chahiye) ---------- */
function IndiaFlag() {
  return (
    <svg className="co-region__icon co-region__icon--flag" viewBox="0 0 60 60" aria-hidden="true">
      <rect width="60" height="20" fill="#ff9933" />
      <rect y="20" width="60" height="20" fill="#fff" />
      <rect y="40" width="60" height="20" fill="#138808" />
      <g stroke="#000080" fill="none">
        <circle cx="30" cy="30" r="8" strokeWidth="1.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M30 22v16" strokeWidth="0.6" transform={`rotate(${i * 15} 30 30)`} />
        ))}
      </g>
      <circle cx="30" cy="30" r="2" fill="#000080" />
    </svg>
  );
}

function UkFlag() {
  return (
    <svg className="co-region__icon co-region__icon--flag" viewBox="0 0 60 60" aria-hidden="true">
      <rect width="60" height="60" fill="#012169" />
      <path d="M0 0L60 60M60 0L0 60" stroke="#fff" strokeWidth="12" />
      <path d="M0 0L60 60M60 0L0 60" stroke="#c8102e" strokeWidth="5" />
      <path d="M30 0v60M0 30h60" stroke="#fff" strokeWidth="18" />
      <path d="M30 0v60M0 30h60" stroke="#c8102e" strokeWidth="11" />
    </svg>
  );
}

function Globe() {
  return (
    <svg className="co-region__icon" viewBox="0 0 60 60" fill="none"
         stroke="#0b0d10" strokeWidth="3" aria-hidden="true">
      <circle cx="30" cy="30" r="27" />
      <ellipse cx="30" cy="30" rx="12" ry="27" />
      <path d="M30 3v54M3 30h54M8 16h44M8 44h44" />
    </svg>
  );
}

/* ---------- Data: links yahan badlo ---------- */
const REGIONS = [
  { name: "India", href: "#", Icon: IndiaFlag },
  { name: "UK", href: "#", Icon: UkFlag },
  { name: "WW", label: "Worldwide", href: "#", Icon: Globe },
];

export default function RegionBanner() {
  return (
    <section className="co-region">
      <span className="co-region__ring" aria-hidden="true" />

      <div className="co-region__box">
        <div>
          <h2 className="co-region__title">CouponOrg helps people buy cheaper in 3 countries</h2>
          <p className="co-region__text">Pick your region to see offers that work where you shop.</p>
        </div>

        <ul className="co-region__list">
          {REGIONS.map(({ name, label, href, Icon }) => (
            <li key={name}>
              <a className="co-region__card" href={href} aria-label={label || name}>
                <Icon />
                <span>{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}