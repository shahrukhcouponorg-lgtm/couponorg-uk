import { useEffect, useRef, useState } from 'react';
import Icon from './Icons.jsx';
import { attachMagnetic, isValidEmail, scrollToTop, toast, watchScroll } from './Header/useheader.js';
import './header-footer.css';

const LOGO = 'https://www.couponorg.com/uploads/uploads/couponorg-logo-63fdd7af98505.png';

const DEFAULT_COLUMNS = [
  { title: 'About CouponOrg', links: [
    { label: 'About Us', href: '/about' }, { label: 'Blogs', href: '/blogs' },
    { label: 'News', href: '/news' }, { label: 'Categories', href: '/categories' } ] },
  { title: 'Top Categories', links: [
    { label: 'Electronics', href: '/categories/electronics' }, { label: 'Fashion', href: '/categories/fashion' },
    { label: 'Travel', href: '/categories/travel' }, { label: 'Hosting', href: '/categories/hosting' },
    { label: 'Health & Wellness', href: '/categories/health-wellness' } ] },
  { title: 'Useful Read', links: [
    { label: 'Privacy Policy', href: '/privacy-policy' }, { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Return Policy', href: '/return-policy' }, { label: 'Shipping Policy', href: '/shipping-policy' },
    { label: 'GDPR', href: '/gdpr' } ] },
  { title: 'Speciality Page', links: [
    { label: 'FAQs', href: '/faqs' }, { label: 'Contact Us', href: '/contact' },
    { label: 'Careers', href: '/careers' }, { label: 'Sitemap', href: '/sitemap' } ] },
];

const DEFAULT_SOCIAL = [
  { name: 'Facebook', icon: 'facebook', href: '#' },
  { name: 'Instagram', icon: 'instagram', href: '#' },
  { name: 'YouTube', icon: 'youtube', href: '#' },
];

const DEFAULT_FLAGS = [
  { src: 'https://www.couponorg.com/uploads/countries/6698e7e0bb4ea.png', alt: 'Worldwide' },
  { src: 'https://www.couponorg.com/uploads/countries/63a773222a1ee.png', alt: 'India' },
  { src: 'https://www.couponorg.com/uploads/countries/6698e841029ea.jpg', alt: 'UK' },
];

export default function Footer({
  logoSrc = LOGO,
  about = 'CouponOrg lists verified promo codes and deals from 500+ stores, so you can check out for less.',
  columns = DEFAULT_COLUMNS,
  social = DEFAULT_SOCIAL,
  flags = DEFAULT_FLAGS,
  year = new Date().getFullYear(),
  disclaimer = 'Some links are affiliate links, so we may earn a commission at no extra cost to you.',
  onSubscribe,   // (email) => void
}) {
  const [email, setEmail] = useState('');
  const [showTop, setShowTop] = useState(false);
  const topRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => watchScroll(600, setShowTop), []);
  useEffect(() => attachMagnetic(topRef.current), []);
  useEffect(() => attachMagnetic(subRef.current), []);

  const subscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) { toast('Please enter a valid email address.'); return; }
    if (onSubscribe) onSubscribe(email.trim());
    else toast('Thanks! This is a design preview.');
    setEmail('');
  };

  return (
    <>
      <footer className="ft-root">
        <i className="ft-g1" /><i className="ft-g2" />
        <div className="hf-w ft-in">

          <div className="ft-news">
            <div>
              <h3>Get verified deals in your inbox</h3>
              <p>Fresh coupons from 500+ stores, no spam.</p>
            </div>
            <form onSubmit={subscribe} noValidate>
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button ref={subRef} className="hf-btn hf-btn--violet" type="submit">Subscribe</button>
            </form>
          </div>

          <div className="ft-grid">
            <div>
              <img className="ft-logo" src={logoSrc} alt="CouponOrg" width="286" height="36" />
              <p className="ft-about">{about}</p>
              <div className="ft-social">
                {social.map((s) => (
                  <a key={s.name} href={s.href} aria-label={s.name}><Icon name={s.icon} /></a>
                ))}
              </div>
              <div className="ft-flags">
                {flags.map((f) => <img key={f.alt} src={f.src} alt={f.alt} title={f.alt} />)}
              </div>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="ft-big" aria-hidden="true">COUPONORG</div>

          <div className="ft-bottom">
            <span>Copyright &copy; {year} CouponOrg. All Rights Reserved.</span>
            <span>{disclaimer}</span>
          </div>
        </div>
      </footer>

      <button
        ref={topRef}
        className={'hf-top' + (showTop ? ' on' : '')}
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <Icon name="up" />
      </button>
    </>
  );
}