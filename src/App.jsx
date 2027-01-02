import Home from "./pages/Home";
import StoresPage from "./pages/StoresPage";
import StorePage from "./pages/storeDetail";
import CouponPage from "./pages/CouponPage";
import CategoriesPage from "./pages/CategoriesPage";
import DealsPage from "./pages/DealsPage";
import CategoryPage from "./pages/CategoryPage";
import BlogsPage from "./pages/BlogsPage";


export default function App() {
  const path = window.location.pathname.replace(/\/$/, "");
  const [, section, brand, offer] = path.split("/");

  if (path === "/stores") return <StoresPage />;
  if (path === "/categories") return <CategoriesPage />;
  if (path === "/deals") return <DealsPage />;
  if (section === "stores") return <StorePage slug={brand} />;
  if (section === "coupon" && offer) return <CouponPage brandSlug={brand} offerSlug={offer} />;
  if (section === "categories" && brand) return <CategoryPage slug={brand} />;
  if (path === "/blogs") return <BlogsPage />;
  return <Home />;
}
