import { LETTERS, POPULAR, TOTAL_STORES, useStores } from "./stores.js";
import "./stores.css";

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function Stores() {
  const { letter, setLetter, query, setQuery, groups } = useStores();

  return (
    <div className="co-stores">
      {/* ========== SECTION: Hero + search ========== */}
      <section className="co-stores-hero">
        <div className="co-stores-wrap co-stores-hero__row">
          <div className="co-stores-hero__main">
            <p className="co-stores-hero__crumb"><a href="/">Home</a> / All Stores</p>
            <h1>Find your <span>store</span></h1>
            <p className="co-stores-hero__text">Pick a store to see its coupons, offers and deals.</p>
            <form className="co-stores-hero__search" onSubmit={(e) => e.preventDefault()}>
              <input type="search" aria-label="Search stores" placeholder="Search a store, e.g. Adidas"
                     value={query} onChange={(e) => { setQuery(e.target.value); setLetter("All"); }} />
              <button type="submit">Search</button>
            </form>
          </div>
          <div className="co-stores-hero__stat">
            <strong>{TOTAL_STORES.toLocaleString("en-US")}</strong>
            <span>stores listed A to Z</span>
          </div>
        </div>
      </section>

      {/* ========== SECTION: Popular stores ========== */}
      <section className="co-stores-wrap co-stores-popular">
        <h2>Popular stores</h2>
        <ul>
          {POPULAR.map((p) => (
            <li key={p.name}>
              <a className="co-stores-popular__card" href={p.href}>
                <span style={{ background: p.color }}>{p.name[0]}</span>
                <b>{p.name}</b>
                <small>{p.total} offers &amp; codes</small>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ========== SECTION: A-Z filter ========== */}
      <nav className="co-stores-az" aria-label="Filter stores by letter">
        <div className="co-stores-wrap">
          {LETTERS.map((l) => (
            <button key={l} type="button" aria-pressed={l === letter} onClick={() => setLetter(l)}>{l}</button>
          ))}
        </div>
      </nav>

      {/* ========== SECTION: Store list ========== */}
      <section className="co-stores-wrap co-stores-list">
        {groups.length === 0 && <p className="co-stores-list__empty">No store found. Try another name.</p>}
        {groups.map((group) => (
          <div className="co-stores-list__group" key={group.letter}>
            <div className="co-stores-list__head">
              <h2>{group.letter}</h2>
              <span>{group.count} stores</span>
            </div>
            <ul>
              {group.stores.map((s) => (
                <li key={s.name}>
                  <a className="co-stores-list__card" href={s.href}>
                    <span className="co-stores-list__icon" style={{ background: s.color }}>{s.name[0].toUpperCase()}</span>
                    <span className="co-stores-list__info">
                      <b>{s.name}</b>
                      <small>{plural(s.coupons, "coupon")} · {plural(s.offers, "offer")}</small>
                    </span>
                    <span className="co-stores-list__arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}