/*
PROGRAM NAME: TrackCard.jsx
DESCRIPTION: Reusable track selection card rendered via .map() with destructured props.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: DEC. 07, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/07/2026                     INITIAL                            RMP         
  12/10/2026                 ADDED SOP HEADER                       RMP         
================================================================================
*/

function TrackCard({ track, isSelected, onSelectTrack }) {
  return (
    <article
      className={`win-card flex flex-col justify-between rounded-[10px] border p-5 shadow-sm ${
        isSelected
          ? 'border-emerald-600 bg-emerald-50/80 shadow-md dark:border-[#03C988] dark:bg-[#1f2b3e]'
          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md dark:border-white/10 dark:bg-[#1c2436] dark:hover:border-white/25'
      }`}
    >
      <span className="bracket-tl" aria-hidden="true" />
      <span className="bracket-br" aria-hidden="true" />

      <div>
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
            ~/tracks/{track.slug}
          </span>
          <span
            className={`h-4 w-4 rounded-full border-2 transition-colors ${
              isSelected
                ? 'border-emerald-600 bg-emerald-600 dark:border-[#03C988] dark:bg-[#03C988]'
                : 'border-slate-300 dark:border-white/25'
            }`}
            aria-hidden="true"
          />
        </div>
        <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-[#F3F4F6]">
          {track.name}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-[#99A3B6]">
          {track.description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onSelectTrack(track.name)}
        aria-pressed={isSelected}
        className={`mt-5 w-full rounded-md px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] ${
          isSelected
            ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-[#03C988] dark:text-[#161925] dark:hover:bg-[#03C988]/90'
            : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80'
        }`}
      >
        {isSelected ? 'Selected (Click to Undo)' : 'Select Track'}
      </button>
    </article>
  );
}

export default TrackCard;
