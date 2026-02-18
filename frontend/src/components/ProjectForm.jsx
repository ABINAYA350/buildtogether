import { useState } from "react";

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

const sectors = [
  "Climate Change",
  "Rural Development",
  "Public Health",
  "Disaster Management",
  "Education",
  "Livelihoods",
  "Other",
];

export default function ProjectForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    const required = [
      "projectTitle",
      "sector",
      "problemDescription",
      "targetBeneficiaries",
      "location",
    ];
    required.forEach((field) => {
      if (!form[field] || String(form[field]).trim() === "") {
        newErrors[field] = "Required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  const labelClass =
    "block text-xs font-medium text-slate-300 tracking-wide mb-1";
  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-50 placeholder-slate-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Project Title</label>
          <input
            type="text"
            name="projectTitle"
            value={form.projectTitle}
            onChange={handleChange}
            className={inputClass}
            placeholder="Climate-resilient agriculture program"
          />
          {errors.projectTitle && (
            <p className="mt-1 text-xs text-red-400">{errors.projectTitle}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Location</label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            className={inputClass}
            placeholder="District / Region / Country"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-400">{errors.location}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Sector</label>
          <select
            name="sector"
            value={form.sector}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select sector</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.sector && (
            <p className="mt-1 text-xs text-red-400">{errors.sector}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Budget</label>
          <input
            type="text"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. USD 1.5M over 3 years"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Timeline</label>
          <input
            type="text"
            name="timeline"
            value={form.timeline}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. 2026–2029"
          />
        </div>
        <div>
          <label className={labelClass}>Required Expertise</label>
          <input
            type="text"
            name="requiredExpertise"
            value={form.requiredExpertise}
            onChange={handleChange}
            className={inputClass}
            placeholder="Climate science, value-chain development, M&E..."
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Problem Description</label>
        <textarea
          name="problemDescription"
          value={form.problemDescription}
          onChange={handleChange}
          className={`${inputClass} min-h-[80px]`}
          placeholder="Briefly describe the challenge you are addressing."
        />
        {errors.problemDescription && (
          <p className="mt-1 text-xs text-red-400">
            {errors.problemDescription}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass}>Target Beneficiaries</label>
        <textarea
          name="targetBeneficiaries"
          value={form.targetBeneficiaries}
          onChange={handleChange}
          className={`${inputClass} min-h-[60px]`}
          placeholder="Primary and secondary groups who benefit."
        />
        {errors.targetBeneficiaries && (
          <p className="mt-1 text-xs text-red-400">
            {errors.targetBeneficiaries}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Expected Impact</label>
          <textarea
            name="expectedImpact"
            value={form.expectedImpact}
            onChange={handleChange}
            className={`${inputClass} min-h-[60px]`}
            placeholder="Key outcomes and systemic shifts anticipated."
          />
        </div>
        <div>
          <label className={labelClass}>Constraints</label>
          <textarea
            name="constraints"
            value={form.constraints}
            onChange={handleChange}
            className={`${inputClass} min-h-[60px]`}
            placeholder="Political, financial, institutional, social, or environmental constraints."
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-500">
          The platform will use Claude to propose a coalition design. Please do
          not include confidential information.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-accentSoft disabled:cursor-not-allowed disabled:opacity-60 transition"
        >
          {loading ? (
            <>
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
              Analyzing…
            </>
          ) : (
            "Analyze Coalition Design"
          )}
        </button>
      </div>
    </form>
  );
}

