function BlogSection({ articles, searchQuery, onSearchChange }) {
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

        <div className="w-full sm:w-72">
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

      {articles.length === 0 ? (
        <div className="rounded-[10px] border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#1c2436] dark:text-[#99A3B6]">
          No articles matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((item) => (
            <a
              key={item.id}
              href={item.article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-5 transition-colors hover:border-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/10 dark:bg-[#1c2436] dark:hover:border-[#EFCD68]/50"
            >
              <div>
                <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
                  {item.article.source} &middot; {item.name}
                </p>
                <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-[#F3F4F6]">
                  {item.article.title}
                </h2>
              </div>
              <span className="mt-4 font-mono text-xs font-semibold text-amber-700 dark:text-[#EFCD68]">
                Read guide &rarr;
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

export default BlogSection;
