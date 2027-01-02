import { getBrand } from "../StoreDetail/storeData.js";
import { useCouponRedeem } from "./useCouponRedeem.js";
import "./couponRedeem.css";

function RelatedCard({ offer, copied, copy }) {
  return (
    <article className="co-redeem-rel__card">
      <span className={`co-redeem-rel__tag co-redeem-rel__tag--${offer.type}`}>{offer.off || "Hot Deal"}</span>
      <h3><a href={offer.href}>{offer.title}</a></h3>
      <p><b>✓ Verified</b> {offer.used && <span>Used {Number(offer.used).toLocaleString("en-US")} times</span>}</p>
      {offer.code ? (
        <button type="button" className="co-redeem-rel__code" onClick={() => copy(offer.code)}>
          {copied === offer.code ? "Copied ✓" : `${offer.code} ⧉`}
        </button>
      ) : (
        <a className="co-redeem-rel__btn" href={offer.href}>
          {offer.type === "coupon" ? "Get coupon" : "Get offer"} ↗
        </a>
      )}
    </article>
  );
}

export default function CouponRedeem({ brandSlug, offerSlug }) {
  const brand = getBrand(brandSlug);
  const offer = brand.offers.find((o) => o.href.endsWith(`/${offerSlug}`));
  const { copied, copy, vote, setVote, shared, share, goBack } = useCouponRedeem(brandSlug);

  if (!offer) {
    return (
      <div className="co-redeem">
        <section className="co-redeem-hero">
          <div className="co-redeem-card co-redeem-card--empty">
            <h1>Ye coupon nahi mila</h1>
            <a className="co-redeem-go" href={`/stores/${brandSlug}`}>{brand.name} ke saare offers</a>
          </div>
        </section>
      </div>
    );
  }

  const isCoupon = offer.type === "coupon";
  const related = brand.offers.filter((o) => o !== offer);
  const steps = [
    offer.code
      ? ["Copy the code", 'Click "Copy Code" above to copy it to your clipboard.']
      : ["Check the offer", "Read the offer title and details above."],
    ["Open the store", `Click "Go To ${brand.name} Website" and pick your product or service.`],
    offer.code
      ? ["Paste at checkout", "Enter the code in the promo field and enjoy your saving."]
      : ["Check out", "Complete your order. No code is shown for this offer."],
  ];

  return (
    <div className="co-redeem">
      {/* ========== SECTION: Coupon card ========== */}
      <section className="co-redeem-hero">
        <div className="co-redeem-hero__bar">
          <button type="button" onClick={goBack}>← Go Back</button>
          <button type="button" onClick={share}>{shared ? "Link copied ✓" : "⤴ Share"}</button>
        </div>

        <div className="co-redeem-card">
          <a className="co-redeem-card__logo" href={`/stores/${brandSlug}`}>
            {brand.logo ? <img src={brand.logo} alt={brand.name} /> : <strong>{brand.name}</strong>}
          </a>
          <span className="co-redeem-card__verified">✓ Verified {isCoupon ? "coupon" : "offer"}</span>
          <h1>{offer.title}</h1>
          <p className="co-redeem-card__sub">
            {offer.code ? "Use this coupon code at " : "Get this offer at "}<b>{brand.name}</b>:
          </p>

          {offer.code ? (
            <div className="co-redeem-code">
              <strong>{offer.code}</strong>
              <button type="button" onClick={() => copy(offer.code)}>
                {copied === offer.code ? "Copied ✓" : "⧉ Copy Code"}
              </button>
            </div>
          ) : (
            <div className="co-redeem-code co-redeem-code--none">
              {isCoupon ? "Code store link par milega" : "No code needed"}
            </div>
          )}

          <a className="co-redeem-go" href={offer.liveHref} target="_blank" rel="noreferrer">
            Go To {brand.name} Website ↗
          </a>

          <div className="co-redeem-vote">
            {vote ? (
              <span role="status">Thanks for your feedback!</span>
            ) : (
              <>
                <span>Did the {offer.code ? "code" : "offer"} work?</span>
                <button type="button" onClick={() => setVote("yes")}>👍 Yes</button>
                <button type="button" onClick={() => setVote("no")}>👎 No</button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ========== SECTION: How to use ========== */}
      <section className="co-redeem-how">
        <h2>How to use this {isCoupon ? "coupon" : "offer"}</h2>
        <div className="co-redeem-grid">
          {steps.map(([title, text], i) => (
            <div className="co-redeem-how__step" key={title}>
              <i>{i + 1}</i>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== SECTION: Related offers ========== */}
      {related.length > 0 && (
        <section className="co-redeem-rel">
          <h2>{brand.name} Related Coupons/Offers</h2>
          <div className="co-redeem-grid">
            {related.map((o) => (
              <RelatedCard key={o.href} offer={o} copied={copied} copy={copy} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}