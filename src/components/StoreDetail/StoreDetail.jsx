import { Fragment } from "react";
import { BANNERS, POPULAR_LOGOS, getBrand, useStoreDetail, useSubscribeBox } from "./storeData.js";
import "./storeDetail.css";

const ACTION = { coupon: "GET COUPON", offer: "GET OFFER", product: "GET DEAL" };
const KIND = { coupon: "Hot Coupon", offer: "Hot Offer", product: "Hot Deal" };

function OfferCard({ offer, open, onToggle }) {
  return (
    <article className={`co-brand-card co-brand-card--${offer.type}`}>
      <div className="co-brand-card__top">
        <div className="co-brand-card__badge">
          <strong>{offer.off || "Hot Deal"}</strong>
          <span>{KIND[offer.type]}</span>
        </div>
        <h2>{offer.title}</h2>
        <a className="co-brand-card__btn" href={offer.href} target="_blank" rel="noreferrer">
          <span>{ACTION[offer.type]}</span>
          {offer.type === "coupon" && <i aria-hidden="true">• •</i>}
        </a>
      </div>
      <div className="co-brand-card__meta">
        <button type="button" aria-expanded={open} onClick={onToggle}>{open ? "▴" : "▾"} See Details</button>
        <span className="co-brand-card__ok">✓ Verified</span>
        {offer.used && <span>Used {offer.used} times</span>}
      </div>
      {open && <p className="co-brand-card__details">{offer.title}. Button par click karke store ki terms dekhein.</p>}
    </article>
  );
}

function SubscribeBox() {
  const { email, setEmail, message, submit } = useSubscribeBox();
  return (
    <div className="co-brand-sub">
      <div>
        <em>For More Savings</em>
        <h3>Subscribe Now</h3>
        <p>Get the best deals right in your email</p>
      </div>
      <form onSubmit={submit}>
        <input type="email" required placeholder="Enter Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">SUBSCRIBE</button>
        {message && <small role="status">{message}</small>}
      </form>
    </div>
  );
}

export default function StoreDetail({ slug }) {
  const brand = getBrand(slug);
  const { tab, setTab, tabs, list, openId, toggle } = useStoreDetail(brand.offers);
  const month = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });
  const total = (id) => tabs.find((t) => t.id === id).total;

  return (
    <div className="co-brand">
      {/* ========== SECTION: Brand hero ========== */}
      <section className="co-brand-hero">
        <p className="co-brand-hero__crumb"><a href="/">Home</a> | <a href="/stores">Store</a> | <b>{brand.name}</b></p>
        <div className="co-brand-hero__row">
          <div className="co-brand-hero__logo">
            {brand.logo ? <img src={brand.logo} alt={brand.name} /> : <strong>{brand.name}</strong>}
          </div>
          <div>
            <h1>{brand.name} Coupons &amp; Offers - {month}</h1>
            {brand.offers.length > 0 && (
              <>
                <p className="co-brand-hero__count"><b>{brand.offers.length} Coupons &amp; Offers</b> | ✅ Verified</p>
                <div className="co-brand-hero__tabs">
                  {tabs.map((t) => (
                    <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
                      {t.label} ({t.total})
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="co-brand-body">
        {/* ========== SECTION: Sidebar ========== */}
        <aside className="co-brand-side">
          <div className="co-brand-box">
            <h3>About {brand.name}</h3>
            <p>
              Avail discounts on {brand.name} with our latest coupons, offers and product deals.
              {brand.offers.length > 0 && ` Go and check out ${total("coupon")} coupons, ${total("offer")} offers & ${total("product")} deals.`}
            </p>
          </div>
          <div className="co-brand-box">
            <h3>Popular Store</h3>
            <div className="co-brand-side__logos">
              {POPULAR_LOGOS.map((p) => (
                <a key={p.name} href={p.href}><img src={p.logo} alt={p.name} loading="lazy" /></a>
              ))}
            </div>
          </div>
          {BANNERS.map((b) => (
            <a className="co-brand-banner" key={b.brand} href={b.href} style={{ background: b.image ? "none" : b.color }}>
              {b.image ? <img src={b.image} alt={`${b.brand}: ${b.title}`} /> : (
                <>
                  <span>{b.brand}</span>
                  <strong>{b.title}</strong>
                  <b>{b.text}</b>
                </>
              )}
            </a>
          ))}
        </aside>

        {/* ========== SECTION: Offers list ========== */}
        <div className="co-brand-list">
          {brand.offers.length === 0 && (
            <div className="co-brand-box co-brand-empty">
              <p>{brand.name} ke offers abhi is page mein add nahi hue.</p>
              <a href={brand.liveUrl} target="_blank" rel="noreferrer">Live offers dekhein →</a>
            </div>
          )}
          {brand.offers.length > 0 && list.length === 0 && <div className="co-brand-box">No {tab}s available right now.</div>}
          {list.map((offer, i) => (
            <Fragment key={offer.href}>
              <OfferCard offer={offer} open={openId === offer.href} onToggle={() => toggle(offer.href)} />
              {i === Math.min(1, list.length - 1) && <SubscribeBox />}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}