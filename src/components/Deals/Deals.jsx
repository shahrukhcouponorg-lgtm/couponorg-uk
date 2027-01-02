import { useRef, useState } from "react";
import { FILTERS, image, logoUrl, useDeals } from "./dealsData.js";
import "./deals.css";

function DealSection({ section }) {
  const row = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const scroll = (dir) => row.current.scrollBy({ left: dir * row.current.clientWidth, behavior: "smooth" });

  return (
    <section className="co-deals-sec">
      <div className="co-deals-sec__head">
        <h2>{section.title}</h2>
        <button type="button" className="co-deals-sec__all" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : "View All ›"}
        </button>
        {!showAll && (
          <>
            <button type="button" className="co-deals-sec__arrow" aria-label="Previous" onClick={() => scroll(-1)}>‹</button>
            <button type="button" className="co-deals-sec__arrow" aria-label="Next" onClick={() => scroll(1)}>›</button>
          </>
        )}
      </div>

      <div ref={row} className={showAll ? "co-deals-row co-deals-row--all" : "co-deals-row"}>
        {section.items.map(([file, title, old, price, off, href]) => (
          <article className="co-deals-card" key={file}>
            <div className="co-deals-card__logo">
              <img src={logoUrl(section.logo)} alt={section.brand} loading="lazy" />
            </div>
            <div className="co-deals-card__body">
              {off > 0 && <span className="co-deals-card__off">{off}% OFF</span>}
              <img className="co-deals-card__img" src={image(file)} alt={title} loading="lazy" />
              <p className="co-deals-card__brand">Brand: <b>{section.brand}</b></p>
              <h3 title={title}>{title}</h3>
              <p className="co-deals-card__price">{old && <del>{old}</del>} <strong>{price}</strong></p>
              <a href={href} target="_blank" rel="noreferrer sponsored">Shop Now</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Deals() {
  const { filter, setFilter, sections } = useDeals();

  return (
    <div className="co-deals">
      {/* ========== SECTION: Hero ========== */}
      <section className="co-deals-hero">
        <p><a href="/">Home</a> | <b>Deals</b></p>
        <h1>Deals</h1>
        <p>Black Friday prices on UGREEN chargers, power banks and NAS drives.</p>
      </section>

      {/* ========== SECTION: Filter tabs ========== */}
      <div className="co-deals-tabs">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
      </div>

      {/* ========== SECTION: Product sliders ========== */}
      <div className="co-deals-body">
        {sections.map((s) => <DealSection key={s.id} section={s} />)}
      </div>
    </div>
  );
}
