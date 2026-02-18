import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle, Sparkles } from "lucide-react";
import MultiStepProjectForm from "../components/MultiStepProjectForm.jsx";
import CoalitionGraph from "../components/CoalitionGraph.jsx";
import { useAnalysis } from "../context/AnalysisContext.jsx";

export default function ProjectWizardPage() {
  const navigate = useNavigate();
  const { error } = useAnalysis();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 md:px-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Coalition Builder
            </p>
            <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
              Capture your project brief.
            </h1>
            <p className="mt-1 max-w-xl text-xs text-slate-400 md:text-sm">
              Provide just enough structure for the platform to propose a
              coalition that is realistic, accountable, and implementation-ready.
            </p>
          </div>
          <motion.button
            type="button"
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.02 }}
            className="hidden rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-sm hover:bg-slate-800 md:inline-flex"
          >
            Back to overview
          </motion.button>
        </header>

        <main className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1.1fr)]">
          <section className="flex flex-col gap-4">
            <MultiStepProjectForm onSuccess={() => navigate("/results")} />
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-red-500/50 bg-red-500/10 px-3 py-2 text-[11px] text-red-100"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <p>{error}</p>
                </div>
              </motion.div>
            )}
          </section>
          <section className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 shadow-2xl shadow-slate-950/70 backdrop-blur"
            >
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-100">
                    What Claude will produce
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Structured coalition design, risk analysis, and implementation
                    workflow for your project.
                  </p>
                </div>
              </div>
              <ul className="mt-2 list-disc list-inside text-[11px] text-slate-300 space-y-1.5">
                <li>Project needs analysis across context, systems, and actors.</li>
                <li>Recommended partner categories and example institutions.</li>
                <li>Coalition governance, coordination, and decision-making model.</li>
                <li>Risks, failure modes, and mitigation strategies.</li>
                <li>Phased implementation workflow and milestone roadmap.</li>
              </ul>
            </motion.div>
            <CoalitionGraph />
          </section>
        </main>
      </div>
    </div>
  );
}

