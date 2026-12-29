import "../components/Home/home.css";
import Header from "../components/Header/header";
import Footer from "../components/Footer/Footer";

import OfferSlider from "../components/Home/OfferSlider";
import StatsCounter from "../components/Home/StatsCounter";
import TopCategories from "../components/Home/TopCategories";
import PopularStores from "../components/Home/PopularStores";
import OfferCollections from "../components/Home/OfferCollections";
import DealsShowcase from "../components/Home/DealsShowcase";
import Newsletter from "../components/Home/Newsletter";
import ProductDeals from "../components/Home/ProductDeals";
import HowItWorks from "../components/Home/HowItWorks";
import RegionBanner from "../components/Home/RegionBanner";
import AboutTabs from "../components/Home/AboutTabs";
import Faq from "../components/Home/Faq";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <OfferSlider />
        <StatsCounter />
        <TopCategories />
        <PopularStores />
        <OfferCollections />
        <DealsShowcase />
        <Newsletter />
        <ProductDeals />
        <HowItWorks />
        <RegionBanner />
        <AboutTabs />
        <Faq />
      </main>
      <Footer />
    </>
  );
}