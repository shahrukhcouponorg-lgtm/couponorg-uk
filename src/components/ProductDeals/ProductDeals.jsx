import { useProductSlider } from "./useProductSlider";
import { PRODUCTS, SECTION } from "./productData";
import "./productDeals.css";

function ProductCard({ item, region, symbol }) {
  // discount price se khud nikalta hai
  const off = item.oldPrice ? Math.round((1 - item.price / item.oldPrice) * 100) : 0;

  return (
    <li className="co-products__card">
      <div className="co-products__media">
        {off > 0 && <span className="co-products__off">-{off}%</span>}
        <img src={item.image} alt={item.title} loading="lazy" />
      </div>
      <p className="co-products__store"><b>✓</b> {SECTION.brand} {region} · verified</p>
      <h3 className="co-products__name">{item.title}</h3>
      <p className="co-products__price">
        <strong>{symbol}{item.price}</strong>
        {item.oldPrice && <del>{symbol}{item.oldPrice}</del>}
      </p>
      <a href={item.href} className="co-products__btn">Shop Now →</a>
    </li>
  );
}

export default function ProductDeals() {
  const { region, setRegion, edges, trackRef, updateEdges, scroll } = useProductSlider("US");
  const { symbol, items } = PRODUCTS[region];

  return (
    <section className="co-products">
      <div className="co-products__container">
        <div className="co-products__head">
          <div>
            <h2 className="co-products__title">{SECTION.title}</h2>
            <p className="co-products__sub">{SECTION.text}</p>
          </div>

          <div className="co-products__controls">
            <div className="co-products__tabs">
              {Object.keys(PRODUCTS).map((key) => (
                <button key={key} type="button" aria-pressed={region === key}
                        onClick={() => setRegion(key)}>
                  {key}
                </button>
              ))}
            </div>
            <button type="button" className="co-products__arrow" onClick={() => scroll(-1)}
                    disabled={edges.start} aria-label="Previous products">‹</button>
            <button type="button" className="co-products__arrow" onClick={() => scroll(1)}
                    disabled={edges.end} aria-label="Next products">›</button>
          </div>
        </div>

        <ul className="co-products__track" ref={trackRef} onScroll={updateEdges}>
          {items.map((item) => (
            <ProductCard key={item.href} item={item} region={region} symbol={symbol} />
          ))}
        </ul>
      </div>
    </section>
  );
}