import { QUICK, useCategories } from "./categoriesData.js";
import "./categories.css";

function Icon({ d, color }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function Categories() {
  const { query, setQuery, main, more } = useCategories();

  return (
    <div className="co-allcats">
      {/* ========== SECTION: Hero + search ========== */}
      <section className="co-allcats-hero">
        <p className="co-allcats-hero__crumb"><a href="/">Home</a> / All Categories</p>
        <h1>All Categories</h1>
        <p>Pick a category and find verified coupons from 500+ stores.</p>
        <label className="co-allcats-search">
          <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3" color="#1565c0" />
          <input type="search" aria-label="Filter categories" placeholder="Search: shoes, pizza, flights..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="co-allcats-hero__quick">
          {QUICK.map((name) => (
            <button key={name} type="button" onClick={() => setQuery(name)}>{name}</button>
          ))}
        </div>
      </section>

      <div className="co-allcats-body">
        {/* ========== SECTION: Popular categories ========== */}
        {main.length > 0 && (
          <>
            <h2>Popular categories</h2>
            <div className="co-allcats-grid">
              {main.map((c) => (
                <div className="co-allcats-card" key={c.name}>
                  <a className="co-allcats-card__head" href={c.href}>
                    <span className="co-allcats-card__icon" style={{ background: c.tint }}><Icon d={c.icon} color={c.ink} /></span>
                    <span className="co-allcats-card__name">
                      <strong>{c.name}</strong>
                      <small>{c.countLabel}</small>
                    </span>
                    <span className="co-allcats-card__arrow" aria-hidden="true">→</span>
                  </a>
                  <div className="co-allcats-card__chips">
                    {c.subs.map((s) => <a key={s.name} href={s.href}>{s.name}</a>)}
                  </div>
                </div>
              ))}
              {!query && (
                <div className="co-allcats-help">
                  <strong>Looking for a brand?</strong>
                  <span>Search the full store list and open its coupons directly.</span>
                  <a href="/stores">Browse all stores →</a>
                </div>
              )}
            </div>
          </>
        )}

        {/* ========== SECTION: More categories ========== */}
        {more.length > 0 && (
          <>
            <h2>More categories</h2>
            <div className="co-allcats-tiles">
              {more.map((m) => (
                <a key={m.name} href={m.href}>
                  <span><Icon d={m.icon} color="#27438f" /></span>
                  {m.name}
                </a>
              ))}
            </div>
          </>
        )}

        {main.length === 0 && more.length === 0 && <div className="co-allcats-none">No category matches your search.</div>}
      </div>
    </div>
  );
}