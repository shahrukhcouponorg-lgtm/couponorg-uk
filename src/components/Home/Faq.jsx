import { useFaq } from "./home.js";

/* Photo badalni ho to sirf ye link badlo (Unsplash, free license) */
const PHOTO =
  "https://images.unsplash.com/photo-1758520387491-f370ae7a1122?w=900&h=1125&fit=crop&q=80";

/* ---------- Sawaal aur jawab yahan badlo ---------- */
const QUESTIONS = [
  {
    q: "How do I use a coupon code?",
    a: "Pick an offer, click Show Coupon, copy the code and apply it at the retailer's checkout.",
  },
  {
    q: "How does CouponOrg work?",
    a: "Search for a store or browse the categories, then click an offer. CouponOrg takes you to the retailer's website, where you use the code at checkout.",
  },
  {
    q: "Is CouponOrg free to use?",
    a: "Yes. All coupons and discounts on CouponOrg are free, with no extra fees or hidden costs.",
  },
  {
    q: "Can I trust the coupons?",
    a: "Our team checks coupons before publishing them. Please confirm a code is still valid on the retailer's website before you buy.",
  },
  {
    q: "Does CouponOrg earn from purchases?",
    a: "We may earn a commission when you buy through one of our coupons or links.",
  },
];

const PATHS = {
  shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  tag: "M3 4h8l10 10-7 7L3 11zM8 8.500h.01",
  plus: "M12 5v14M5 12h14",
  arrow: "M4 12h16M14 6l6 6-6 6",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

function FloatCard({ type, icon, title, text }) {
  return (
    <div className={`co-faq__float co-faq__float--${type}`}>
      <span><Icon name={icon} /></span>
      <div>
        <strong>{title}</strong>
        <small>{text}</small>
      </div>
    </div>
  );
}

export default function Faq() {
  const { open, toggle } = useFaq(0);

  return (
    <section className="co-faq">
      <div className="co-faq__media">
        <span className="co-faq__circle" />
        <span className="co-faq__dashed" />
        <img className="co-faq__photo" src={PHOTO} alt="Woman using her phone while shopping" loading="lazy" />
        <FloatCard type="top" icon="shield" title="Team-verified" text="Codes checked before publishing" />
        <FloatCard type="bottom" icon="tag" title="Up to 93% off" text="Across 500+ stores" />
      </div>

      <div className="co-faq__content">
        <span className="co-faq__label">FAQ</span>
        <h2 className="co-faq__heading">Frequently Asked Questions</h2>
        <p className="co-faq__lead">Quick answers before you save</p>

        {QUESTIONS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className={`co-faq__item ${isOpen ? "is-open" : ""}`}>
              <h3>
                <button type="button" id={`co-faq-q${i}`} aria-expanded={isOpen}
                        aria-controls={`co-faq-a${i}`} onClick={() => toggle(i)}>
                  <span className="co-faq__number">{String(i + 1).padStart(2, "0")}</span>
                  <span className="co-faq__question">{item.q}</span>
                  <span className="co-faq__toggle"><Icon name="plus" /></span>
                </button>
              </h3>
              <div className="co-faq__answer" id={`co-faq-a${i}`} role="region"
                   aria-labelledby={`co-faq-q${i}`}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="co-faq__help">
          <div>
            <strong>Still have a question?</strong>
            <small>Our team is happy to help.</small>
          </div>
          <a href="#">Contact us <Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  );
}