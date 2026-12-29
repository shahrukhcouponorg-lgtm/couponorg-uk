import { useCategoryScroll } from "./useCategoryScroll";
import "./topCategories.css";

/* ---------- Data: categories yahan badlo ---------- */
const SITE = "https://www.couponorg.com";
const img = (file) => `${SITE}/uploads/locations/${file}.png`;

const CATEGORIES = [
  { name: "Travel", image: img("63eb2c6156e77"), slug: "travel" },
  { name: "Food & Grocery", image: img("63eb2c6fdba8e"), slug: "FoodGrocery" },
  { name: "Education", image: img("63eb2c9a8d708"), slug: "Education" },
  { name: "Hosting", image: img("63eb2c30dd3a4"), slug: "hosting" },
  { name: "Banking & Finance", image: img("63eb2c34c5401"), slug: "BankingFinance" },
  { name: "Electronics", image: img("63eb2ca4bf973"), slug: "electronics" },
  { name: "Fashion", image: img("63eb75c79d206"), slug: "fashion" },
  { name: "Health & Wellness", image: img("63eb2c4a7de3c"), slug: "healthandwellness" },
];

export default function TopCategories() {
  const { trackRef, cursorRef, edges, updateEdges, scroll, moveCursor, hideCursor } =
    useCategoryScroll();

  return (
    <section className="co-cats">
      <div className="co-cats__container">
        <div className="co-cats__head">
          <div>
            <h2 className="co-cats__title">Top Categories</h2>
            <p className="co-cats__text">Jump straight to what you want to buy</p>
          </div>
          <div className="co-cats__arrows">
            <button type="button" onClick={() => scroll(-1)} disabled={edges.start}
                    aria-label="Previous categories">‹</button>
            <button type="button" onClick={() => scroll(1)} disabled={edges.end}
                    aria-label="Next categories">›</button>
          </div>
        </div>

        <ul className="co-cats__track" ref={trackRef} onScroll={updateEdges}
            onPointerMove={moveCursor} onPointerLeave={hideCursor}>
          {CATEGORIES.map((category) => (
            <li className="co-cats__item" key={category.slug}>
              <a href={`${SITE}/coupon/${category.slug}/`} className="co-cats__link">
                <span className="co-cats__circle" data-view>
                  <img src={category.image} alt="" loading="lazy" />
                </span>
                <span className="co-cats__name">{category.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="co-cats__cursor" ref={cursorRef} aria-hidden="true">
        <span>VIEW</span>
      </div>
    </section>
  );
}