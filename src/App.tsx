import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { IntroContext } from "@/context/IntroContext";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

const ProjectPage = lazy(() =>
  import("@/pages/ProjectPage").then((module) => ({ default: module.ProjectPage })),
);

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

export const App = () => {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.sessionStorage.getItem("pv-intro-seen");
    } catch {
      return true;
    }
  });
  const location = useLocation();
  const reduce = useReducedMotion();

  const completeIntro = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem("pv-intro-seen", "1");
    } catch {
      // Storage can be unavailable in private modes; the intro simply replays.
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = showIntro ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  return (
    <IntroContext.Provider value={{ introDone: !showIntro }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <ScrollToTop />

      <AnimatePresence>{showIntro ? <Preloader onComplete={completeIntro} /> : null}</AnimatePresence>

      <Navbar />

      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/work/:slug"
                element={
                  <Suspense fallback={<div className="min-h-[70vh]" aria-hidden="true" />}>
                    <ProjectPage />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </IntroContext.Provider>
  );
};
