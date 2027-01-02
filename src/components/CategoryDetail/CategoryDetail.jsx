import { useCategoryDetail } from "./useCategoryDetail.js";
import "./categoryDetail.css";

export default function CategoryDetail({ slug }) {
  const { category, active, setActive, query, setQuery, stores, total, count, label } = useCategoryDetail(slug);

  if (!category) {
    return (
      <div className="co-catpage">
        <div className="co-catpage-empty">
          <p>Ye category nahi mili.</p>
          <a href="/categories">Saari categories dekhein →</a>
        </div>
      </div>
    );
  }

  const name = category.name.toLowerCase();

  return (
    <div className="co-catpage">
      {/* ========== SECTION: Hero + search ========== */}
      <section className="co-catpage-hero">
        <div>
          <p className="co-catpage-hero__crumb">
            <a href="/">Home</a> | <a href="/categories">Categories</a> | <b>{category.name}</b>
          </p>
          <h1>{category.name}</h1>
          <p>{total > 0 ? `Verified coupons from ${total} ${name} stores.` : `${category.name} coupons and offers.`}</p>
        </div>
        <label className="co-catpage-search">
          <input type="search" aria-label={`Search ${name} stores`} placeholder={`Search ${name} stores...`} value={query} onChange={(e) => setQuery(e.target.value)} />
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
          </span>
        </label>
      </section>

      {/* ========== SECTION: Subcategory tabs ========== */}
      {category.subs.length > 0 && (
        <div className="co-catpage-tabs">
          <button type="button" aria-pressed={active === ""} onClick={() => setActive("")}>All</button>
          {category.subs.map((s) => (
            <button key={s.slug} type="button" aria-pressed={active === s.slug} onClick={() => setActive(s.slug)}>{s.name}</button>
          ))}
        </div>
      )}

      {/* ========== SECTION: Stores grid ========== */}
      <section className="co-catpage-list">
        <div className="co-catpage-list__head">
          <h2>Stores</h2>
          <span>{stores.length} stores</span>
        </div>

        {stores.length > 0 ? (
          <div className="co-catpage-grid">
            {stores.map((s) => (
              <a key={s.slug} href={`/stores/${s.slug}`} title={s.name}>
                <img src={s.logo} alt={s.name} loading="lazy" />
              </a>
            ))}
          </div>
        ) : (
          <div className="co-catpage-empty">
            <p>{count === 0 ? `${label} mein abhi koi store nahi hai.` : "Is naam ka koi store nahi mila."}</p>
            <a href="/stores">Saare stores dekhein →</a>
          </div>
        )}
      </section>
    </div>
  );
}