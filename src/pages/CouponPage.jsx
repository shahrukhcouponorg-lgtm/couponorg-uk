import Header from "../components/Header/header";
import CouponRedeem from "../components/CouponRedeem/CouponRedeem.jsx";
import Footer from "../components/Footer/Footer";

export default function CouponPage({ brandSlug, offerSlug }) {
  return (
    <>
      <Header />
      <main>
        <CouponRedeem brandSlug={brandSlug} offerSlug={offerSlug} />
      </main>
      <Footer />
    </>
  );
}