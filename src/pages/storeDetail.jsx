import Header from "../components/Header/header";
import StoreDetail from "../components/StoreDetail/StoreDetail.jsx";
import Footer from "../components/Footer/Footer";

export default function StorePage({ slug }) {
  return (
    <>
      <Header />
      <main>
        <StoreDetail slug={slug} />
      </main>
      <Footer />
    </>
  );
}