export default function ResultsDashboard({ analysis }) {
  if (!analysis) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        Coalition design insights will appear here after analysis.
      </div>
    );
  }

  const {
    projectNeedsAnalysis,
    partnerCategories,
    coalitionStructure,
    risksAndMitigation,
    implementationWorkflow,
  } = analysis;

  const cardClass =
    "rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 shadow-lg shadow-slate-950/40 backdrop-blur";
  const headingClass = "text-sm font-semibold text-slate-100 tracking-wide";
  const subheadingClass = "text-xs font-semibold text-slate-300 uppercase";

  return (
    <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-4">
        <section className={cardClass}>
          <h3 className={headingClass}>Project Needs Analysis</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-200 whitespace-pre-line">
            {projectNeedsAnalysis}
          </p>
        </section>

        <section className={cardClass}>
          <h3 className={headingClass}>Partner Categories</h3>
          <div className="mt-3 grid gap-3 text-sm">
            {partnerCategories?.map((cat, idx) => (
              <div
                key={`${cat.category}-${idx}`}
                className="rounded-xl border border-slate-800 bg-slate-950/40 p-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {cat.category}
                </p>
                {cat.role && (
                  <p className="mt-1 text-xs text-slate-300">{cat.role}</p>
                )}
                {cat.examples && cat.examples.length > 0 && (
                  <div className="mt-2">
                    <p className="text-[11px] font-medium text-slate-400">
                      Illustrative actors
                    </p>
                    <p className="mt-1 text-xs text-slate-200">
                      {cat.examples.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-4">
        <section className={cardClass}>
          <h3 className={headingClass}>Coalition Structure</h3>
          {coalitionStructure?.overview && (
            <p className="mt-2 text-sm text-slate-200">
              {coalitionStructure.overview}
            </p>
          )}

          <div className="mt-3 grid gap-3 text-xs text-slate-300">
            {coalitionStructure?.governanceModel && (
              <div>
                <p className={subheadingClass}>Governance model</p>
                <p className="mt-1">{coalitionStructure.governanceModel}</p>
              </div>
            )}
            {coalitionStructure?.coordinationMechanisms &&
              coalitionStructure.coordinationMechanisms.length > 0 && (
                <div>
                  <p className={subheadingClass}>Coordination mechanisms</p>
                  <ul className="mt-1 list-disc list-inside space-y-1">
                    {coalitionStructure.coordinationMechanisms.map(
                      (item, idx) => (
                        <li key={`${item}-${idx}`}>{item}</li>
                      )
                    )}
                  </ul>
                </div>
              )}
          </div>
        </section>

        <section className={cardClass}>
          <h3 className={headingClass}>Risks &amp; Mitigation</h3>
          <div className="mt-3 grid gap-2 text-xs">
            {risksAndMitigation?.map((risk, idx) => (
              <div
                key={`${risk.risk}-${idx}`}
                className="rounded-xl border border-slate-800 bg-slate-950/40 p-3"
              >
                <p className="font-semibold text-slate-100">{risk.risk}</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Likelihood:{" "}
                  <span className="font-medium text-slate-100">
                    {risk.likelihood}
                  </span>{" "}
                  · Impact:{" "}
                  <span className="font-medium text-slate-100">
                    {risk.impact}
                  </span>
                </p>
                {risk.mitigation && (
                  <p className="mt-2 text-slate-200">{risk.mitigation}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className={cardClass}>
          <h3 className={headingClass}>Implementation Workflow</h3>
          <div className="mt-3 grid gap-3 text-xs">
            {implementationWorkflow?.phases &&
              implementationWorkflow.phases.length > 0 && (
                <div>
                  <p className={subheadingClass}>Phases</p>
                  <ol className="mt-1 space-y-2">
                    {implementationWorkflow.phases.map((phase, idx) => (
                      <li
                        key={`${phase.name}-${idx}`}
                        className="rounded-lg border border-slate-800 bg-slate-950/40 p-2"
                      >
                        <p className="font-semibold text-slate-100">
                          {idx + 1}. {phase.name}
                        </p>
                        {phase.duration && (
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            Duration: {phase.duration}
                          </p>
                        )}
                        {phase.description && (
                          <p className="mt-1 text-slate-200">
                            {phase.description}
                          </p>
                        )}
                        {phase.leadActors && phase.leadActors.length > 0 && (
                          <p className="mt-1 text-[11px] text-slate-400">
                            Lead actors: {phase.leadActors.join(", ")}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

            {implementationWorkflow?.keyMilestones &&
              implementationWorkflow.keyMilestones.length > 0 && (
                <div>
                  <p className={subheadingClass}>Key milestones</p>
                  <ul className="mt-1 list-disc list-inside space-y-1">
                    {implementationWorkflow.keyMilestones.map(
                      (milestone, idx) => (
                        <li key={`${milestone}-${idx}`}>{milestone}</li>
                      )
                    )}
                  </ul>
                </div>
              )}
          </div>
        </section>
      </div>
    </div>
  );
}

