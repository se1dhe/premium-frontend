import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { AppChrome } from "./components/AppChrome";
import { AdminPage } from "./components/AdminPage";
import { CabinetPage } from "./components/CabinetPage";
import { HomePage } from "./components/HomePage";
import { FileDownloadPage } from "./components/FileDownloadPage";
import { Preloader } from "./components/Preloader";
import { PricingPage } from "./components/PricingPage";
import { SiteFooter } from "./components/SiteFooter";
import { PageId } from "./data/content";

export default function App() {
  const [page, setPage] = useState<PageId>("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 720);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const screen = useMemo(() => {
    if (page === "file") return <FileDownloadPage />;
    if (page === "cabinet") return <CabinetPage />;
    if (page === "pricing") return <PricingPage />;
    if (page === "admin") return <AdminPage />;

    return <HomePage onOpenPricing={() => setPage("pricing")} />;
  }, [page]);

  return (
    <>
      <AnimatePresence>{booting && <Preloader active={booting} />}</AnimatePresence>

      <motion.div
        className="app-shell"
        initial={{ opacity: 0 }}
        animate={{ opacity: booting ? 0 : 1 }}
        transition={{ duration: 0.32 }}
      >
        <AppChrome
          page={page}
          theme={theme}
          onPageChange={setPage}
          onThemeToggle={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="page-transition-layer"
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          >
            {screen}
          </motion.div>
        </AnimatePresence>

        <SiteFooter onPageChange={setPage} />
      </motion.div>
    </>
  );
}
