import { useAboutTabs } from "./home.js";

const PATHS = {
  store: "M4 5h16v14H4zM4 10h16",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  tag: "M3 4h8l10 10-7 7L3 11zM8 8.500h.01",
  gift: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7.500 4.500S11 3 12 7c1-4 4-4 4.500-2.500S15 7 12 7",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "M5 12l4.500 4.500L19 7",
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

/* ---------- Content aur links yahan badlo ---------- */
const TABS = [
  {
    icon: "store", title: "About CouponOrg", sub: "Who we are",
    text: "CouponOrg is an international discounts and deals website founded in 2021. It works with online retailers to bring you coupons and promo codes that are updated daily.",
    chips: ["Founded in 2021", "Daily Updates", "Online Retailers"],
    button: "Explore stores", href: "#",
  },
  {
    icon: "shield", title: "What makes us different", sub: "Verified, free, global",
    text: "Coupons are checked before they go live and are free to use. Each one is sorted by store and category, so the right offer is easy to find.",
    chips: ["Checked Coupons", "Free To Use", "Easy To Search"],
    button: "View coupons", href: "#",
  },
  {
    icon: "tag", title: "Categories and offers", sub: "Browse by interest",
    text: "Over 20 categories are available, from technology and health to home, kitchen and cosmetics, so you can shop by what interests you.",
    chips: ["Electronics", "Fashion", "Travel", "Home & Kitchen"],
    button: "All categories", href: "#",
  },
  {
    icon: "gift", title: "Offer collections", sub: "Themed deal groups",
    text: "Collections group offers by theme, such as electronics, food, fashion and furniture, so you can compare several stores in one place.",
    chips: ["Electronics Offers", "Food Offers", "Fashion Offers", "Furniture Offers"],
    button: "Browse deals", href: "#",
  },
  {
    icon: "copy", title: "How we help you save", sub: "From click to checkout",
    text: "Pick an offer, visit the retailer and apply the code at checkout. You can get a percentage off, a fixed discount or free delivery.",
    chips: ["Pick An Offer", "Copy The Code", "Apply At Checkout"],
    button: "Start saving", href: "#",
  },
];

export default function AboutTabs() {
  const { active, setActive, next } = useAboutTabs(TABS.length);
  const tab = TABS[active];

  return (
    <section className="co-about">
      <h2 className="co-about__heading">About CouponOrg</h2>
      <p className="co-about__lead">Everything you need to know before you save</p>

      <div className="co-about__grid">
        <div className="co-about__side">
          <div className="co-about__tabs" role="tablist" aria-label="About CouponOrg">
            {TABS.map((item, i) => (
              <button key={item.title} type="button" role="tab" id={`co-about-tab-${i}`}
                      aria-selected={i === active} aria-controls="co-about-panel"
                      className={`co-about__tab ${i === active ? "is-active" : ""}`}
                      onClick={() => setActive(i)}>
                <span className="co-about__tab-icon"><Icon name={item.icon} /></span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.sub}</small>
                </span>
              </button>
            ))}
          </div>
          {/* orange line bharte hi agla tab khulta hai */}
          <div className="co-about__progress">
            <span key={active} onAnimationEnd={next} />
          </div>
        </div>

        <div className="co-about__panel" id="co-about-panel" role="tabpanel"
             aria-labelledby={`co-about-tab-${active}`}>
          <span className="co-about__blob co-about__blob--blue" />
          <span className="co-about__blob co-about__blob--orange" />
          <span className="co-about__number">{String(active + 1).padStart(2, "0")}</span>

          <div className="co-about__content" key={active}>
            <span className="co-about__badge"><Icon name={tab.icon} /></span>
            <h3>{tab.title}</h3>
            <p>{tab.text}</p>
            <ul>
              {tab.chips.map((chip) => (
                <li key={chip}><Icon name="check" />{chip}</li>
              ))}
            </ul>
            <a className="co-about__button" href={tab.href}>
              {tab.button} <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}