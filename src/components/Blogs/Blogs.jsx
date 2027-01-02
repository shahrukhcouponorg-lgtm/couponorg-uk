import { CATEGORIES, PAGES, pageUrl, useBlogs } from "./blogsData.js";
import "./blogs.css";

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function Blogs() {
  const { query, setQuery, posts } = useBlogs();

  return (
    <div className="co-blogs">
      {/* ========== SECTION: Hero + search ========== */}
      <section className="co-blogs-hero">
        <div>
          <p className="co-blogs-hero__crumb"><a href="/">Home</a> | <b>Blogs</b></p>
          <h1>Blogs</h1>
          <p>Buying guides and savings tips from the CouponOrg team.</p>
        </div>
        <label className="co-blogs-search">
          <input type="search" placeholder="Search blogs..." aria-label="Search blogs" value={query} onChange={(e) => setQuery(e.target.value)} />
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
          </span>
        </label>
      </section>

      {/* ========== SECTION: Category tabs ========== */}
      <nav className="co-blogs-cats" aria-label="Blog categories">
        <a href="/blogs" className="is-active">All</a>
        {CATEGORIES.map((c) => (
          <a key={c.name} href={c.href}>{c.name}</a>
        ))}
      </nav>

      {/* ========== SECTION: Blog cards + pagination ========== */}
      <section className="co-blogs-list">
        {posts.length > 0 ? (
          <div className="co-blogs-grid">
            {posts.map((p) => (
              <article className="co-blogs-card" key={p.href}>
                <a className="co-blogs-card__img" href={p.href} tabIndex={-1} aria-hidden="true">
                  <img src={p.img} alt="" loading="lazy" />
                </a>
                <div className="co-blogs-card__body">
                  <h3><a href={p.href}>{p.title}</a></h3>
                  <a className="co-blogs-card__more" href={p.href} aria-label={`Read more: ${p.title}`}>Read More <Arrow /></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="co-blogs-empty">No blog matches your search.</p>
        )}

        <nav className="co-blogs-pages" aria-label="Pagination">
          {PAGES.map((n) =>
            n === "..." ? (
              <i key={n}>...</i>
            ) : (
              <a key={n} href={pageUrl(n)} className={n === 1 ? "is-active" : undefined}>{n}</a>
            )
          )}
          <a href={pageUrl(2)} aria-label="Next page">›</a>
        </nav>
      </section>
    </div>
  );
}