import Header from "../components/Header/header";
import Stores from "../components/Stores/Stores.jsx";
import Footer from "../components/Footer/Footer";

export default function StoresPage() {
  return (
    <>
      <Header />
      <main>
        <Stores />
      </main>
      <Footer />
    </>
  );
}