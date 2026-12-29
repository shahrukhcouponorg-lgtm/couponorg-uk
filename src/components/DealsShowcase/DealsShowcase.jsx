
import "./dealsShowcase.css";

/* ---------- Data: images "public/deals/" folder mein rakho ---------- */
const SITE = "https://www.couponorg.com";

const DEALS = [
  { area: "coupons", title: "Coupons", text: "Reveal verified codes before checkout", image: "/deals/coupons.jpg" },
  { area: "half", title: "Up to 50% off", text: "Big seasonal sales", image: "/deals/sale-50.jpg" },
  { area: "fashion", title: "Fashion deals", text: "Top brands", image: "/deals/fashion.jpg" },
  { area: "gift", title: "Gift offers", text: "Save on presents", image: "/deals/gift.jpg" },
  { area: "clearance", title: "Clearance", text: "Last-chance prices", image: "/deals/clearance.jpg" },
];

export default function DealsShowcase() {
  return (
    <section className="co-deals">
      <div className="co-deals__container">
        <div className="co-deals__head">
          <div>
            <h2 className="co-deals__title">Coupons &amp; Sales, All in One Place</h2>
            <p className="co-deals__sub">From everyday coupons to big clearance events</p>
          </div>
          <a href={`${SITE}/deals/`} className="co-deals__all">See all deals →</a>
        </div>

        <div className="co-deals__grid">
          {DEALS.map((deal) => (
            <a key={deal.area} href={`${SITE}/deals/`}
               className={`co-deals__card co-deals__card--${deal.area}`}>
              {/* image na mile to sirf gradient dikhega */}
              <img src={deal.image} alt="" loading="lazy"
                   onError={(e) => (e.currentTarget.style.display = "none")} />
              <span className="co-deals__info">
                <strong>{deal.title}</strong>
                <span>{deal.text}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}