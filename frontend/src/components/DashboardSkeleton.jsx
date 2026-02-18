export default function DashboardSkeleton() {
  const card =
    "rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 shadow-lg shadow-slate-950/40";

  const shimmer =
    "h-3 w-full animate-pulse rounded-full bg-slate-800/80 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800";

  return (
    <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-4">
        <section className={card}>
          <div className="h-4 w-40 rounded-full bg-slate-700/80" />
          <div className="mt-3 space-y-2">
            <div className={shimmer} />
            <div className={shimmer} />
            <div className={shimmer} />
            <div className={shimmer} />
          </div>
        </section>
        <section className={card}>
          <div className="h-4 w-32 rounded-full bg-slate-700/80" />
          <div className="mt-3 space-y-3">
            {[...Array(3)].map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-950/40 p-3"
              >
                <div className="h-3 w-24 rounded-full bg-slate-700/80" />
                <div className="mt-2 space-y-2">
                  <div className={shimmer} />
                  <div className={shimmer} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="space-y-4">
        <section className={card}>
          <div className="h-4 w-40 rounded-full bg-slate-700/80" />
          <div className="mt-3 space-y-2">
            <div className={shimmer} />
            <div className={shimmer} />
            <div className={shimmer} />
          </div>
        </section>
        <section className={card}>
          <div className="h-4 w-40 rounded-full bg-slate-700/80" />
          <div className="mt-3 space-y-3">
            {[...Array(2)].map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-950/40 p-3"
              >
                <div className="h-3 w-32 rounded-full bg-slate-700/80" />
                <div className="mt-2 space-y-2">
                  <div className={shimmer} />
                  <div className={shimmer} />
                  <div className={shimmer} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

