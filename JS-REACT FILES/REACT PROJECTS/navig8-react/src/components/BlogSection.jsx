/*
PROGRAM NAME: BlogSection.jsx
DESCRIPTION: Curated career articles grid with live search and Saved Only bookmark filtering.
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

function BlogSection({
  articles,
  searchQuery,
  onSearchChange,
  bookmarkedIds,
  onToggleBookmark,
}) {
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const displayedArticles = showSavedOnly
    ? articles.filter((item) => bookmarkedIds.includes(item.id))
    : articles;

  return (
    <section aria-labelledby="articles-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            id="articles-heading"
            className="text-2xl font-bold text-slate-900 dark:text-[#F3F4F6]"
          >
            Developer &amp; Career Articles
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
            Curated industry guides across all 14 IT specializations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowSavedOnly((prev) => !prev)}
            aria-pressed={showSavedOnly}
            className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] ${
              showSavedOnly
                ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-[#EFCD68] dark:bg-[#3A331B] dark:text-[#EFCD68]'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-[#1c2436] dark:text-[#99A3B6]'
            }`}
          >
            Saved Only ({bookmarkedIds.length})
          </button>

          <div className="w-full sm:w-64">
            <label htmlFor="article-search" className="sr-only">
              Filter articles by track, title, or source
            </label>
            <input
              id="article-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter by track or source..."
              className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#1c2436] dark:text-[#F3F4F6] dark:placeholder:text-[#99A3B6]/70"
            />
          </div>
        </div>
      </div>

      {displayedArticles.length === 0 ? (
        <div className="rounded-[10px] border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#1c2436] dark:text-[#99A3B6]">
          {showSavedOnly
            ? 'No bookmarked articles yet. Click Save on any article below.'
            : `No articles matched "${searchQuery}". Try another keyword.`}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayedArticles.map((item) => {
            const isSaved = bookmarkedIds.includes(item.id);

            return (
              <article
                key={item.id}
                className="win-card flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-5 transition-colors hover:border-slate-400 dark:border-white/10 dark:bg-[#1c2436] dark:hover:border-[#EFCD68]/50"
              >
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
                    {item.article.source} &middot; {item.name}
                  </p>
                  <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-[#F3F4F6]">
                    {item.article.title}
                  </h2>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                  <a
                    href={item.article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-semibold text-amber-700 hover:underline dark:text-[#EFCD68]"
                  >
                    Read guide &rarr;
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.id)}
                    aria-pressed={isSaved}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isSaved
                        ? 'bg-emerald-600 text-white dark:bg-[#03C988] dark:text-[#161925]'
                        : 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-[#99A3B6] dark:hover:bg-[#233950]'
                    }`}
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default BlogSection;
