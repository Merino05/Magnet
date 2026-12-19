import { Suspense, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSite } from "../../context/SiteSettingsContext";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import MobileDrawer from "./MobileDrawer";
import ErrorBoundary from "../common/ErrorBoundary";
import LoadingSkeleton from "../common/LoadingSkeleton";
export default function Layout() {
  const { pathname, search, hash } = useLocation(),
    { settings, categories } = useSite(),
    [open, setOpen] = useState(false);
    useEffect(() => {
  if (hash) {
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const startY = window.scrollY;
  if (!startY) return;

  const duration = 650; // مدت‌زمان اسکرول به میلی‌ثانیه (هرچه بیشتر، نرم‌تر و کندتر)
  const start = performance.now();
  let raf;

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    window.scrollTo(0, startY * (1 - ease));
    if (t < 1) raf = requestAnimationFrame(step);
  };

  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}, [pathname, search, hash]);
  return (
    <div className="pb-20 lg:pb-0">
      <Header overlay={pathname==='/'} onMenu={()=>setOpen(true)}/>
      <main className="min-h-[50vh]">
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<LoadingSkeleton />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <BottomNav onMenu={() => setOpen(true)} />
      <MobileDrawer
        open={open}
        onClose={() => setOpen(false)}
        categories={categories}
        settings={settings}
      />
    </div>
  );
}
