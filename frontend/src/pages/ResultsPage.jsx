import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAnalysis } from "../context/AnalysisContext.jsx";
import ResultsDashboard from "../components/ResultsDashboard.jsx";
import CoalitionGraph from "../components/CoalitionGraph.jsx";
import DashboardSkeleton from "../components/DashboardSkeleton.jsx";

export default function ResultsPage() {
  const { analysis, loading } = useAnalysis();
  const navigate = useNavigate();

  const showEmptyState = !analysis && !loading;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 md:px-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Coalition Blueprint
            </p>
            <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
              AI-generated coalition design.
            </h1>
            <p className="mt-1 max-w-xl text-xs text-slate-400 md:text-sm">
              Review the proposed coalition architecture, refine with your team,
              and adapt to your governance realities.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/new")}
            className="hidden items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-sm hover:bg-slate-800 md:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            New project
          </button>
        </header>

        <main className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)]">
          <section className="flex min-h-[260px] flex-col gap-4">
            {loading ? (
              <DashboardSkeleton />
            ) : showEmptyState ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-700 bg-slate-900/50 p-6 text-center text-sm text-slate-400">
                <p className="font-medium text-slate-200">
                  No coalition yet.
                </p>
                <p className="mt-1 max-w-sm text-xs text-slate-400">
                  Submit a project brief first and the platform will generate a
                  coalition design, risks, and implementation workflow.
                </p>
                <Link
                  to="/new"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-4 py-1.5 text-[11px] font-semibold text-slate-950 shadow-lg shadow-sky-500/40 hover:bg-sky-300 transition"
                >
                  Create coalition
                </Link>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <ResultsDashboard analysis={analysis} />
              </motion.div>
            )}
          </section>

          <section className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-4 shadow-xl shadow-emerald-900/50"
            >
              <div className="flex items-start gap-2">
                <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-200">
                    Interpreting this output
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-100/80">
                    Treat the coalition design as a structured starting point. It
                    will need to be grounded in local context, actor politics, and
                    your organisation&apos;s mandate.
                  </p>
                </div>
              </div>
            </motion.div>

            <CoalitionGraph />
          </section>
        </main>
      </div>
    </div>
  );
}

