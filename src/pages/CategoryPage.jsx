import Header from "../components/Header/header";
import CategoryDetail from "../components/CategoryDetail/CategoryDetail.jsx";
import Footer from "../components/Footer/Footer";

export default function CategoryPage({ slug }) {
  return (
    <>
      <Header />
      <main>
        <CategoryDetail key={slug} slug={slug} />
      </main>
      <Footer />
    </>
  );
}