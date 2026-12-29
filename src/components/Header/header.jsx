import { useHeader, NAV_LINKS, CATEGORIES } from "./useheader";
import "./header.css";

/* ---------- Icons ---------- */
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <ellipse cx="12" cy="12" rx="4.5" ry="10" />
    <path d="M2 12h20M3.5 7h17M3.5 17h17" />
  </svg>
);

const IndiaFlag = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#ff9933" d="M0 0h24v8H0z" />
    <path fill="#fff" d="M0 8h24v8H0z" />
    <path fill="#138808" d="M0 16h24v8H0z" />
    <circle cx="12" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="1" />
    <circle cx="12" cy="12" r="1" fill="#000080" />
  </svg>
);

const UkFlag = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#012169" d="M0 0h24v24H0z" />
    <path stroke="#fff" strokeWidth="5" d="M0 0l24 24M24 0L0 24" />
    <path stroke="#c8102e" strokeWidth="2" d="M0 0l24 24M24 0L0 24" />
    <path stroke="#fff" strokeWidth="8" d="M12 0v24M0 12h24" />
    <path stroke="#c8102e" strokeWidth="4.5" d="M12 0v24M0 12h24" />
  </svg>
);

/* ---------- Component ---------- */
export default function Header({ logoSrc, onSearch, onLogin }) {
  const {
    category, setCategory,
    query, setQuery,
    activeLink, setActiveLink,
    handleSubmit,
  } = useHeader(onSearch);

  return (
    <header className="co-header">
      {/* Top offer bar */}
      <div className="co-header__topbar">
        Up to <strong>35% off</strong> UGREEN Nexode power banks · verified by the CouponOrg team
      </div>

      <div className="co-header__container">
        {/* Logo + Search + Actions */}
        <div className="co-header__main">
          <a href="/" className="co-header__logo" aria-label="CouponOrg home">
            {logoSrc ? (
              <img src={logoSrc} alt="CouponOrg" />
            ) : (
              <span><b>COUPON</b>ORG</span>
            )}
          </a>

          <form className="co-header__search" onSubmit={handleSubmit} role="search">
            <label className="co-header__select">
              <select value={category} onChange={(e) => setCategory(e.target.value)}
                      aria-label="Category">
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronIcon />
            </label>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 2000+ stores..."
              aria-label="Search stores"
            />

            <button type="submit" aria-label="Search">
              <SearchIcon />
            </button>
          </form>

          <div className="co-header__actions">
            <button type="button" className="co-header__icon" aria-label="Global"><GlobeIcon /></button>
            <button type="button" className="co-header__icon" aria-label="India"><IndiaFlag /></button>
            <button type="button" className="co-header__icon" aria-label="United Kingdom"><UkFlag /></button>
            <button type="button" className="co-header__login" onClick={onLogin}>
              Log in / Sign up
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="co-header__nav" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`co-header__link ${activeLink === link.label ? "is-active" : ""}`}
              aria-current={activeLink === link.label ? "page" : undefined}
              onClick={() => setActiveLink(link.label)}
            >
              {link.label}
              {link.badge && <span className="co-header__badge">{link.badge}</span>}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}