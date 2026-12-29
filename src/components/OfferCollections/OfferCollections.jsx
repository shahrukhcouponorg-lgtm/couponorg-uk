import "./offerCollections.css";

/* ---------- Data: collections yahan badlo ---------- */
const SITE = "https://www.couponorg.com";
const collection = (title, slug, file) => ({
  title,
  href: `${SITE}/coupon/collections/${slug}/`,
  image: `${SITE}/uploads/collections/${file}.png`,
});

const COLLECTIONS = [
  collection("Electronics Offers", "electronics-offers", "63b47924417f6"),
  collection("Food Offers", "Food-Offers", "641acd79d7db5"),
  collection("Fashion Offers", "fashion-offers", "63b47d13cdb2d"),
  collection("Furniture Offers", "furniture-offers", "641acf7aceaa2"),
];

export default function OfferCollections() {
  return (
    <section className="co-collections">
      <div className="co-collections__container">
        <h2 className="co-collections__title">Offer Collections</h2>
        <p className="co-collections__sub">Hand-picked deals grouped by what you shop for</p>

        <ul className="co-collections__grid">
          {COLLECTIONS.map((item) => (
            <li key={item.title}>
              <a href={item.href} className="co-collections__card">
                <img src={item.image} alt="" loading="lazy" />
                <span className="co-collections__name">{item.title}</span>
                <span className="co-collections__go" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}