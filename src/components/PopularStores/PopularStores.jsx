import { useFeaturedStore } from "./useFeaturedStore";
import "./popularStores.css";

/* ---------- Data: stores yahan badlo ---------- */
const SITE = "https://www.couponorg.com";
const store = (name, slug, file) => ({
  name,
  href: `${SITE}/coupon/${slug}/`,
  logo: `${SITE}/uploads/stores/${file}`,
});

const FEATURED = {
  ...store("UGREEN", "ugreen", "68c630ab58878.jpg"),
  text: "30 coupons and deals available right now on chargers, power banks, cables and storage.",
};

const STORES = [
  store("GravaStar", "gravastar", "682c5dba3023e.png"),
  store("Doheny's", "dohenys", "682c67891f47a.png"),
  store("Collars & Co", "collarsandco", "681482472018f.png"),
  store("Splits59", "splits59", "682c748de5400.png"),
  store("Mansur Gavriel", "mansurgavriel", "682d8d6dddbc8.png"),
  store("Falconeri", "falconeri", "6901e80adcf84.png"),
  store("Grilla Grills", "grillagrills", "680200f0aac51.png"),
  store("Stadium Goods", "stadiumgoods", "67517fc079db0.png"),
  store("Oral-B", "oral-b", "665ac6c16b922.png"),
  store("Dagne Dover", "dagnedover", "64e5a849122f1.png"),
  store("Coursera", "coursera", "6461d888ac3ec.png"),
  store("Chewy", "chewy", "641869bd0afb0.png"),
  store("Paramount Plus", "paramountplus", "64132357be790.png"),
  store("Kohler", "kohler", "6569b1e17c05f.png"),
  store("Interior Define", "interiordefine", "67e3cbbb52246.png"),
  store("iolo", "iolo", "6461d93a77a54.png"),
  store("EaseUS", "easeus", "6aabbf43e0c90.png"),
  store("Fair Harbor", "fairharborclothing", "6846bff5170c4.png"),
  store("Aimee Kestenberg", "aimeekestenberg", "6807632824cad.png"),
  store("Scheels", "scheels", "6b07fb372013f.png"),
];

export default function PopularStores() {
  const { featured, preview, reset } = useFeaturedStore(FEATURED);

  return (
    <section className="co-stores">
      <div className="co-stores__container">
        <div className="co-stores__head">
          <div>
            <h2 className="co-stores__title">Popular Stores</h2>
            <p className="co-stores__sub">Hover a logo to see its live coupons</p>
          </div>
          <a href={`${SITE}/stores/`} className="co-stores__all">All stores →</a>
        </div>

        <div className="co-stores__body" onMouseLeave={reset}>
          <div className="co-stores__featured">
            <span className="co-stores__tag">Featured store</span>
            <div className="co-stores__featured-logo">
              <img src={featured.logo} alt={featured.name} />
            </div>
            <p>{featured.text ?? `See the latest ${featured.name} coupons and deals.`}</p>
            <a href={featured.href} className="co-stores__cta">See {featured.name} deals →</a>
          </div>

          <ul className="co-stores__grid">
            {STORES.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="co-stores__card"
                   onMouseEnter={() => preview(item)} onFocus={() => preview(item)}>
                  <img src={item.logo} alt={item.name} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}