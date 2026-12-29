import { useCountUp } from "./useCountUp";
import "./statsCounter.css";

/* ---------- Icons ---------- */
const Icon = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const StoreIcon = () => (
  <Icon><path d="M4 4h16v16H4zM4 9h16" /></Icon>
);
const ShieldIcon = () => (
  <Icon><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" /></Icon>
);
const GlobeIcon = () => (
  <Icon><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></Icon>
);
const TagIcon = () => (
  <Icon><path d="M3 3h8l10 10-8 8L3 11z" /><circle cx="8" cy="8" r="1" /></Icon>
);

/* ---------- Data: numbers yahan badlo ---------- */
const STATS = [
  { icon: <StoreIcon />, value: 500, suffix: "+", label: "Partner stores" },
  { icon: <ShieldIcon />, value: 100, suffix: "%", label: "Team-verified offers" },
  { icon: <GlobeIcon />, value: 3, label: "Countries served" },
  { icon: <TagIcon />, text: "Free", label: "No fees to use coupons" }, // text = bina counting
];

function StatCard({ icon, value = 0, suffix = "", text, label }) {
  const [ref, count] = useCountUp(value);

  return (
    <li className="co-stats__card" ref={ref}>
      <span className="co-stats__icon">{icon}</span>
      <div>
        <strong className="co-stats__number">{text ?? `${count}${suffix}`}</strong>
        <span className="co-stats__label">{label}</span>
      </div>
    </li>
  );
}

export default function StatsCounter() {
  return (
    <section className="co-stats" aria-label="CouponOrg in numbers">
      <ul className="co-stats__grid">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </ul>
    </section>
  );
}