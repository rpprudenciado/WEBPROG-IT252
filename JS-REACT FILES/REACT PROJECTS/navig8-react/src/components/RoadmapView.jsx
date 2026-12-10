/*
PROGRAM NAME: RoadmapView.jsx
DESCRIPTION: Sequenced roadmap view with Free/Paid filter, progress bar, and SVG badge unlock.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: DEC. 07, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/07/2026                     INITIAL                            RMP         
  12/10/2026                 ADDED SOP HEADER                       RMP         
================================================================================
*/

import { useState } from 'react';
import { buildBadgeSvgString } from '../utils/badgeSvg.js';
import BadgePreview from './BadgePreview.jsx';

function RoadmapView({
  selectedTrack,
  trackArticle,
  learnerName,
  steps,
  completedStepIds,
  onToggleStep,
  onClearTrack,
  onBrowseTracks,
}) {
  const [costFilter, setCostFilter] = useState('all');

  if (!selectedTrack) {
    return (
      <section className="win-card rounded-[10px] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-white/15 dark:bg-[#1c2436]">
        <span className="bracket-tl" aria-hidden="true" />
        <span className="bracket-br" aria-hidden="true" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]">
          No track selected yet
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-[#99A3B6]">
          Choose any specialization or core skill track first to view its sequenced
          roadmap, recommended career guide, and completion badge.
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
  const isTrackComplete = steps.length > 0 && completedCount === steps.length;

  const visibleSteps = steps.filter((step) =>
    costFilter === 'all' ? true : step.cost === costFilter
  );

  function handleDownloadBadge() {
    const svgContent = buildBadgeSvgString(selectedTrack, learnerName);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedTrack.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-badge.svg`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section aria-labelledby="roadmap-heading" className="space-y-6">
      <div className="win-card rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#1c2436]">
        <span className="bracket-tl" aria-hidden="true" />
        <span className="bracket-br" aria-hidden="true" />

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

          <div className="flex flex-wrap items-center gap-3">
            <div className="font-mono text-sm tabular-nums">
              <span className="font-bold text-emerald-700 dark:text-[#03C988]">
                {completedCount} / {steps.length}
              </span>{' '}
              <span className="text-slate-600 dark:text-[#99A3B6]">
                steps ({progressPercent}%)
              </span>
            </div>

            <button
              type="button"
              onClick={onClearTrack}
              className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80"
            >
              Change Track
            </button>
          </div>
        </div>

        <div
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#161925]"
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-md border border-slate-200 bg-white p-1 dark:border-white/15 dark:bg-[#1c2436]">
          {[
            { id: 'all', label: `All Steps (${steps.length})` },
            { id: 'free', label: 'Free Only' },
            { id: 'paid', label: 'Paid Only' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCostFilter(tab.id)}
              className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                costFilter === tab.id
                  ? 'bg-slate-900 text-white dark:bg-[#233950] dark:text-[#EFCD68]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#99A3B6] dark:hover:text-[#F3F4F6]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {visibleSteps.length === 0 ? (
        <div className="rounded-[10px] border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#1c2436] dark:text-[#99A3B6]">
          No {costFilter} steps in this track. Switch back to All Steps.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleSteps.map((step, index) => {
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
                      Provider:{' '}
                      <strong className="text-slate-800 dark:text-[#F3F4F6]">
                        {step.provider}
                      </strong>{' '}
                      &middot; Unlocks:{' '}
                      <strong className="text-amber-700 dark:text-[#EFCD68]">
                        {step.unlocks}
                      </strong>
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
      )}

      {isTrackComplete && (
        <div className="win-card rounded-[10px] border border-emerald-600/50 bg-emerald-50 p-6 dark:border-[#03C988]/50 dark:bg-[#08312B]/60">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#03C988]">
                Track Completed &middot; Badge Unlocked
              </p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]">
                {selectedTrack} Specialization Badge
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#99A3B6]">
                Awarded to <strong>{learnerName || 'Navig8 Learner'}</strong>. Saved to
                your Profile and ready to download.
              </p>
              <button
                type="button"
                onClick={handleDownloadBadge}
                className="mt-2 rounded-md bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#03C988] dark:text-[#161925] dark:hover:bg-[#03C988]/90"
              >
                Download SVG Badge
              </button>
            </div>

            <BadgePreview trackName={selectedTrack} learnerName={learnerName} />
          </div>
        </div>
      )}

      {trackArticle && (
        <article className="rounded-[10px] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#1c2436]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
                Recommended Career Guide &middot; {trackArticle.source}
              </p>
              <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-[#F3F4F6]">
                {trackArticle.title}
              </h2>
            </div>
            <a
              href={trackArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80"
            >
              Read Guide &rarr;
            </a>
          </div>
        </article>
      )}
    </section>
  );
}

export default RoadmapView;
