import Header from "../components/Header/header";
import OfferSlider from "../components/OfferSlider/OfferSlider";
import StatsCounter from "../components/StatsCounter/StatsCounter";
import TopCategories from "../components/TopCategories/TopCategories";
import PopularStores from "../components/PopularStores/PopularStores";
import OfferCollections from "../components/OfferCollections/OfferCollections";
import DealsShowcase from "../components/DealsShowcase/DealsShowcase";
import Newsletter from "../components/Newsletter/Newsletter";
import ProductDeals from "../components/ProductDeals/ProductDeals";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import RegionBanner from "./RegionBanner";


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
      </main>
    </>
  );
}