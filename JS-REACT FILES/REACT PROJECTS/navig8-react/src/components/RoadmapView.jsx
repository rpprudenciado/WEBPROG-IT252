function RoadmapView({
  selectedTrack,
  steps,
  completedStepIds,
  onToggleStep,
  onBrowseTracks,
}) {
  if (!selectedTrack) {
    return (
      <section className="rounded-[10px] border border-slate-200 bg-white p-8 text-center dark:border-white/15 dark:bg-[#1c2436]">
        <h1 className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]">
          No track selected yet
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-[#99A3B6]">
          Choose any specialization or core skill track first to view its sequenced
          roadmap and mark completed steps.
        </p>
        <button
          type="button"
          onClick={onBrowseTracks}
          className="mt-5 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
        >
          Browse Tracks
        </button>
      </section>
    );
  }

  const completedCount = steps.filter((step) => completedStepIds.includes(step.id)).length;
  const progressPercent =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <section aria-labelledby="roadmap-heading" className="space-y-6">
      <div className="rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/15 dark:bg-[#1c2436]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
              ~/roadmap/active
            </p>
            <h1
              id="roadmap-heading"
              className="mt-1 text-2xl font-bold text-slate-900 dark:text-[#F3F4F6]"
            >
              {selectedTrack}
            </h1>
          </div>

          <div className="text-right font-mono text-sm tabular-nums">
            <span className="font-bold text-emerald-700 dark:text-[#03C988]">
              {completedCount} / {steps.length}
            </span>{' '}
            <span className="text-slate-600 dark:text-[#99A3B6]">
              steps ({progressPercent}%)
            </span>
          </div>
        </div>

        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#161925]"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Roadmap completion progress"
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-[#03C988]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const isDone = completedStepIds.includes(step.id);
          const isFree = step.cost === 'free';

          return (
            <article
              key={step.id}
              className={`rounded-[10px] border p-5 transition-colors ${
                isDone
                  ? 'border-emerald-600/50 bg-emerald-50/50 dark:border-[#03C988]/50 dark:bg-[#08312B]/40'
                  : 'border-slate-200 bg-white dark:border-white/10 dark:bg-[#1c2436]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-[#99A3B6]">
                      STEP {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold uppercase ${
                        isFree
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-[#08312B] dark:text-[#03C988]'
                          : 'bg-red-100 text-red-800 dark:bg-[#3A1409] dark:text-[#F0806B]'
                      }`}
                    >
                      {step.cost}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
                      {step.duration}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-[#F3F4F6]">
                    {step.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-[#99A3B6]">
                    Provider: <strong className="text-slate-800 dark:text-[#F3F4F6]">{step.provider}</strong>{' '}
                    &middot; Unlocks:{' '}
                    <strong className="text-amber-700 dark:text-[#EFCD68]">{step.unlocks}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={step.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80"
                  >
                    Open Resource
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleStep(step.id)}
                    aria-pressed={isDone}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] ${
                      isDone
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-[#03C988] dark:text-[#161925]'
                        : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90'
                    }`}
                  >
                    {isDone ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default RoadmapView;
