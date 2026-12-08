import { useEffect, useState } from "react";
import { GrainOverlay } from "./components/ui/GrainOverlay";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useLenisSmoothScroll } from "./hooks/useLenisSmoothScroll";
import { useRevealAnimations } from "./hooks/useRevealAnimations";

function isHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/" || normalized === "/index.html";
}

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const showHome = isHomePath(pathname);

  useLenisSmoothScroll();
  useRevealAnimations(showHome ? "home" : "not-found");

  return (
    <div className="page-shell">
      <GrainOverlay />
      {showHome ? <HomePage /> : <NotFoundPage />}
      <Footer />
    </div>
  );
}

export default App;
