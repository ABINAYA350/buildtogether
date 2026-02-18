import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, AlertCircle } from "lucide-react";
import { useAnalysis } from "../context/AnalysisContext.jsx";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const initialState = {
  projectTitle: "",
  location: "",
  sector: "",
  problemDescription: "",
  targetBeneficiaries: "",
  budget: "",
  timeline: "",
  requiredExpertise: "",
  expectedImpact: "",
  constraints: "",
};

const steps = [
  {
    id: 1,
    label: "Context",
    fields: ["projectTitle", "location", "sector"],
  },
  {
    id: 2,
    label: "Problem & People",
    fields: ["problemDescription", "targetBeneficiaries"],
  },
  {
    id: 3,
    label: "Design Parameters",
    fields: [
      "budget",
      "timeline",
      "requiredExpertise",
      "expectedImpact",
      "constraints",
    ],
  },
];

const sectors = [
  "Climate Change",
  "Rural Development",
  "Public Health",
  "Disaster Management",
  "Education",
  "Livelihoods",
  "Other",
];

const requiredFields = [
  "projectTitle",
  "location",
  "sector",
  "problemDescription",
  "targetBeneficiaries",
];

export default function MultiStepProjectForm({ onSuccess }) {
  const [form, setForm] = useState(initialState);
  const [stepIndex, setStepIndex] = useState(0);
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState("");
  const { setAnalysis, loading, setLoading, setError } = useAnalysis();

  const currentStep = steps[stepIndex];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const markTouched = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const getFieldError = (name) => {
    if (!touched[name]) return "";
    if (requiredFields.includes(name) && !form[name]?.trim()) {
      return "Required";
    }
    return "";
  };

  const canProceedStep = () => {
    const fields = currentStep.fields;
    return fields.every((name) => !getFieldError(name));
  };

  const goNext = () => {
    const fields = currentStep.fields;
    const updatedTouched = {};
    fields.forEach((f) => {
      updatedTouched[f] = true;
    });
    setTouched((prev) => ({ ...prev, ...updatedTouched }));
    if (!canProceedStep()) return;
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  const goBack = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = {};
    requiredFields.forEach((f) => {
      allTouched[f] = true;
    });
    setTouched((prev) => ({ ...prev, ...allTouched }));
    const hasErrors = requiredFields.some((f) => !form[f]?.trim());
    if (hasErrors) {
      setSubmitError("Please complete all required fields before submitting.");
      return;
    }

    setSubmitError("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/analyze-project`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const message =
          data.message ||
          data.error ||
          `Request failed with status ${res.status}`;
        throw new Error(message);
      }

      const data = await res.json();
      setAnalysis(data.analysis || null);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || "Failed to analyze project");
      setSubmitError(err.message || "Failed to analyze project");
    } finally {
      setLoading(false);
    }
  };

  const renderField = (name) => {
    const error = getFieldError(name);
    const base =
      "relative rounded-2xl border bg-slate-900/60 px-3 pt-3 pb-2 text-sm text-slate-50 shadow-sm shadow-slate-950/30 transition focus-within:border-sky-400 focus-within:shadow-sky-500/30";

    const label = {
      projectTitle: "Project title",
      location: "Location",
      sector: "Sector",
      problemDescription: "Problem description",
      targetBeneficiaries: "Target beneficiaries",
      budget: "Budget",
      timeline: "Timeline",
      requiredExpertise: "Required expertise",
      expectedImpact: "Expected impact",
      constraints: "Constraints",
    }[name];

    const isTextArea = [
      "problemDescription",
      "targetBeneficiaries",
      "expectedImpact",
      "constraints",
    ].includes(name);

    return (
      <div key={name} className="space-y-1">
        <div className={base + (error ? " border-red-500/70" : " border-slate-700")}>
          <label className="pointer-events-none block text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
            {label}
            {requiredFields.includes(name) && (
              <span className="ml-1 text-red-400">*</span>
            )}
          </label>
          {name === "sector" ? (
            <select
              name={name}
              value={form[name]}
              onBlur={() => markTouched(name)}
              onChange={handleChange}
              className="mt-1 w-full border-none bg-transparent p-0 text-sm text-slate-50 outline-none focus:ring-0"
            >
              <option value="">Select sector</option>
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          ) : isTextArea ? (
            <textarea
              name={name}
              value={form[name]}
              onBlur={() => markTouched(name)}
              onChange={handleChange}
              className="mt-1 max-h-32 min-h-[70px] w-full resize-y border-none bg-transparent p-0 text-sm text-slate-50 placeholder-slate-500 outline-none focus:ring-0"
              placeholder={
                name === "problemDescription"
                  ? "Briefly describe the challenge you are addressing."
                  : name === "targetBeneficiaries"
                  ? "Primary and secondary groups who benefit."
                  : ""
              }
            />
          ) : (
            <input
              type="text"
              name={name}
              value={form[name]}
              onBlur={() => markTouched(name)}
              onChange={handleChange}
              className="mt-1 w-full border-none bg-transparent p-0 text-sm text-slate-50 placeholder-slate-500 outline-none focus:ring-0"
            />
          )}
        </div>
        {error && (
          <p className="flex items-center gap-1 text-[11px] text-red-300">
            <AlertCircle className="h-3 w-3" />
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/75 p-4 shadow-2xl shadow-slate-950/70 backdrop-blur"
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Project submission
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Move from project idea to coalition design in three guided steps.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {steps.map((s, idx) => {
            const isActive = idx === stepIndex;
            const isCompleted = idx < stepIndex;
            return (
              <div
                key={s.id}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold ${
                  isCompleted
                    ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/40"
                    : isActive
                    ? "bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/40"
                    : "border border-slate-700 bg-slate-900 text-slate-400"
                }`}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" /> : s.id}
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-cyan-400 transition-all"
          style={{
            width: `${((stepIndex + 1) / steps.length) * 100}%`,
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="flex-1 space-y-3 pt-1"
        >
          <p className="text-xs font-semibold text-slate-200">
            Step {currentStep.id}: {currentStep.label}
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {currentStep.fields.map((f) => renderField(f))}
          </div>
        </motion.div>
      </AnimatePresence>

      {submitError && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-red-500/50 bg-red-500/10 px-3 py-2 text-[11px] text-red-100"
        >
          {submitError}
        </motion.div>
      )}

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIndex === 0 || loading}
          className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 transition"
        >
          Back
        </button>
        {stepIndex < steps.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-1.5 text-[11px] font-semibold text-slate-950 shadow-lg shadow-sky-500/40 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60 transition"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-4 py-1.5 text-[11px] font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60 transition"
          >
            {loading ? (
              <>
                <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" />
                Analyzing with Claude…
              </>
            ) : (
              <>
                Generate coalition design
                <ChevronRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}

