import Home from "./pages/Home";
import StoresPage from "./pages/StoresPage";
import StorePage from "./pages/storeDetail";

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "");

  if (path === "/stores") return <StoresPage />;
  if (path.startsWith("/stores/")) return <StorePage slug={path.split("/")[2]} />;
  return <Home />;
}