import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Users, ShieldAlert, Activity } from "lucide-react";
import { Link } from "react-router-dom";

const featureCards = [
  {
    icon: BrainCircuit,
    title: "AI Coalition Design",
    body: "Translate project briefs into structured coalition architectures with governance, workflows, and risk lenses.",
  },
  {
    icon: Users,
    title: "Partner Mapping",
    body: "Identify the mix of funders, NGOs, research partners, and monitoring agencies you actually need.",
  },
  {
    icon: ShieldAlert,
    title: "Risk & Gap Analysis",
    body: "Surface coordination gaps, governance risks, and implementation bottlenecks before they show up in the field.",
  },
  {
    icon: Activity,
    title: "Impact-Oriented Design",
    body: "Align coalition roles, incentives, and workflows tightly with your desired development outcomes.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 md:px-6 lg:px-8 lg:py-10">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 shadow-lg shadow-sky-500/40">
              <span className="text-sm font-black text-slate-950">CB</span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Coalition Builder
              </p>
              <p className="text-[11px] text-slate-500">
                Partnerships for real-world impact
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 md:flex">
            <span className="cursor-default text-slate-400/70">
              Platform
            </span>
            <span className="cursor-default text-slate-400/70">
              Use cases
            </span>
            <span className="cursor-default text-slate-400/70">
              Pricing (coming soon)
            </span>
            <Link
              to="/new"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/60 bg-sky-500/10 px-3 py-1.5 text-[11px] font-semibold text-sky-200 shadow-sm shadow-sky-500/30 hover:bg-sky-500/15 transition"
            >
              Create coalition
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </header>

        <main className="grid flex-1 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] items-center">
          <section className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
                Purpose-built for development sector coalitions
              </span>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
                Design powerful partnerships for{" "}
                <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                  real-world impact
                </span>
                .
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                Coalition Builder helps teams move from project brief to
                coalition architecture in minutes — aligning funders, NGOs,
                technical partners, and research institutions around a shared
                theory of change.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Link
                to="/new"
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-xl shadow-sky-500/40 hover:bg-sky-300 transition"
              >
                Create coalition
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-slate-400">
                Optimised for climate, rural development, disaster management,
                and public health projects.
              </span>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3 shadow-lg shadow-slate-950/50">
                <p className="text-[11px] font-semibold text-slate-400 uppercase">
                  Sectors
                </p>
                <p className="mt-1 text-sm text-slate-100">
                  Climate, rural, health, disaster.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3 shadow-lg shadow-slate-950/50">
                <p className="text-[11px] font-semibold text-slate-400 uppercase">
                  Focus
                </p>
                <p className="mt-1 text-sm text-slate-100">
                  Multi-stakeholder project coalitions.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3 shadow-lg shadow-slate-950/50">
                <p className="text-[11px] font-semibold text-slate-400 uppercase">
                  Powered by
                </p>
                <p className="mt-1 text-sm text-slate-100">
                  AI-assisted design with Claude.
                </p>
              </div>
            </motion.div>
          </section>

          <section className="space-y-4">
            <motion.div
              className="rounded-3xl border border-sky-500/20 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-2xl shadow-sky-900/60 backdrop-blur"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Platform capabilities
                </p>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-200 border border-emerald-500/40">
                  AI-first workflow
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {featureCards.map((feat, idx) => (
                  <motion.div
                    key={feat.title}
                    className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-3 shadow-lg shadow-slate-950/50 hover:border-sky-500/60 hover:bg-slate-900 transition"
                    whileHover={{ y: -3, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                        <feat.icon className="h-4 w-4" />
                      </div>
                      <p className="text-xs font-semibold text-slate-100">
                        {feat.title}
                      </p>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-400">
                      {feat.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </main>
      </div>
    </div>
  );
}

