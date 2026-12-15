import { Suspense, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSite } from "../../context/SiteSettingsContext";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import MobileDrawer from "./MobileDrawer";
import ErrorBoundary from "../common/ErrorBoundary";
import LoadingSkeleton from "../common/LoadingSkeleton";
export default function Layout() {
  const { pathname } = useLocation(),
    { settings, categories } = useSite(),
    [open, setOpen] = useState(false);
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
