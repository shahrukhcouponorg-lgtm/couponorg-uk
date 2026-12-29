import "./howItWorks.css";

const Icon = ({ children }) => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/* ---------- Data: steps yahan badlo ---------- */
const STEPS = [
  {
    title: "Search",
    text: "Find your favourite brand from 1000s of stores.",
    icon: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  },
  {
    title: "Select",
    text: "Pick the coupon or deal that suits you best.",
    icon: <><path d="M3 3h8l10 10-8 8L3 11z" /><circle cx="8" cy="8" r="1" /></>,
  },
  {
    title: "Click",
    text: "Open the offer and reveal the coupon you need.",
    icon: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4V4a1 1 0 011-1h10v1" /></>,
  },
  {
    title: "Apply",
    text: "Use the code at checkout and save money.",
    icon: <path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C9 8 7 7 7 5.5S9.500 2 12 8c2.500-6 5-4 5-2.500S15 8 12 8" />,
  },
];

export default function HowItWorks() {
  return (
    <section className="co-how">
      <h2 className="co-how__title">How It Works</h2>
      <p className="co-how__sub">
        Wondering how CouponOrg brings you such amazing offers? Take a look
      </p>

      <ol className="co-how__steps">
        {STEPS.map((step, i) => (
          <li className="co-how__step" key={step.title}>
            <span className="co-how__circle" style={{ animationDelay: `${i * 0.4}s` }}>
              <Icon>{step.icon}</Icon>
              <span className="co-how__num">{i + 1}</span>
            </span>
            <h3 className="co-how__name">{step.title}</h3>
            <p className="co-how__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}