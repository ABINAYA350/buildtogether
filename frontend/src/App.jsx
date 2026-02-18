import { Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAnalysis } from "./context/AnalysisContext.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import ProjectWizardPage from "./pages/ProjectWizardPage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";

function GlobalLoader() {
  const { loading } = useAnalysis();
  if (!loading) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/95 px-3 py-1.5 text-[11px] text-slate-200 shadow-lg shadow-slate-950/70"
      >
        <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-slate-700 border-t-sky-400" />
        Generating coalition design via Claude…
      </motion.div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-900/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 shadow-lg shadow-sky-500/40">
              <span className="text-xs font-black text-slate-950">CB</span>
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Coalition Builder
              </p>
              <p className="text-[11px] text-slate-500">
                Multi-stakeholder coalition design
              </p>
            </div>
          </Link>
          <nav className="flex items-center gap-3 text-[11px] font-medium text-slate-300">
            <Link
              to="/"
              className={`hidden rounded-full px-3 py-1 md:inline-flex ${
                location.pathname === "/"
                  ? "bg-slate-900 text-slate-50"
                  : "text-slate-400 hover:bg-slate-900/60"
              }`}
            >
              Overview
            </Link>
            <Link
              to="/new"
              className={`hidden rounded-full px-3 py-1 md:inline-flex ${
                location.pathname === "/new"
                  ? "bg-slate-900 text-slate-50"
                  : "text-slate-400 hover:bg-slate-900/60"
              }`}
            >
              New project
            </Link>
            <Link
              to="/results"
              className={`hidden rounded-full px-3 py-1 md:inline-flex ${
                location.pathname === "/results"
                  ? "bg-slate-900 text-slate-50"
                  : "text-slate-400 hover:bg-slate-900/60"
              }`}
            >
              Results
            </Link>
            <Link
              to="/new"
              className="inline-flex items-center gap-1 rounded-full bg-sky-400 px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow-md shadow-sky-500/40 hover:bg-sky-300 md:hidden"
            >
              Create coalition
            </Link>
          </nav>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/new" element={<ProjectWizardPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </AnimatePresence>

      <GlobalLoader />
    </div>
  );
}

export default function App() {
  return <AppShell />;
}


