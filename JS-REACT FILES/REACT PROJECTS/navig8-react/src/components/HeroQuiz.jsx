import { QUIZ_QUESTIONS, VALUE_PROPS } from '../data/navig8Data';

function HeroQuiz({
  onBrowseTracks,
  onSelectTrackFromQuiz,
  quizAnswers,
  onQuizChange,
  quizError,
  quizResult,
  onQuizSubmit,
  faqs,
}) {
  return (
    <section aria-labelledby="hero-heading" className="space-y-10">
      <div className="win-card relative overflow-hidden rounded-[10px] border border-slate-200 bg-white shadow-md dark:border-white/15 dark:bg-[#1c2436]">
        <span className="bracket-tl" aria-hidden="true" />
        <span className="bracket-br" aria-hidden="true" />

        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 dark:border-white/10 dark:bg-[#161925]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#03C988]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EFCD68]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DE2100]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
            ~/navig8
          </span>
        </div>

        <div className="px-6 py-12 text-center md:px-12 md:py-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-[#03C988]/30 dark:bg-[#08312B] dark:text-[#03C988]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-[#03C988]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-[#03C988]" />
            </span>
            ready
          </div>

          <h1
            id="hero-heading"
            className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-[#F3F4F6]"
          >
            Start here.
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#99A3B6]">
            One structured path per specialization — every step is sequenced, clearly marked
            free or paid, and tells you exactly what job it unlocks.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBrowseTracks}
              className="rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
            >
              Browse Tracks
            </button>
            <a
              href="#quizSection"
              className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80"
            >
              Take 1-Minute Quiz &rarr;
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {VALUE_PROPS.map((item) => (
          <article
            key={item.id}
            className="win-card rounded-[10px] border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1c2436]"
          >
            <span className="bracket-tl" aria-hidden="true" />
            <span className="bracket-br" aria-hidden="true" />
            <h2 className="mb-1.5 text-base font-bold text-slate-900 dark:text-[#F3F4F6]">
              {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#99A3B6]">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <div
        id="quizSection"
        className="relative overflow-hidden rounded-[10px] border border-slate-200 bg-white shadow-sm dark:border-white/15 dark:bg-[#1c2436]"
      >
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 dark:border-white/10 dark:bg-[#161925]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#03C988]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EFCD68]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DE2100]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
            ~/quiz/specialization-finder
          </span>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]">
            Not sure which IT track fits your strengths?
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
            Select one option per question below to discover the specialization path that
            matches your goals.
          </p>

          {quizError && (
            <div
              role="alert"
              className="mt-4 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-[#DE2100]/50 dark:bg-[#3A1409] dark:text-[#F0806B]"
            >
              {quizError}
            </div>
          )}

          <form onSubmit={onQuizSubmit} noValidate className="mt-6 space-y-6">
            {QUIZ_QUESTIONS.map((question) => (
              <fieldset key={question.id} className="space-y-2.5">
                <legend className="text-sm font-semibold text-slate-900 dark:text-[#F3F4F6]">
                  {question.prompt}
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {question.options.map((opt) => {
                    const checked = quizAnswers[question.id] === opt.value;
                    return (
                      <label
                        key={`${question.id}-${opt.value}`}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-3 text-sm transition-colors ${
                          checked
                            ? 'border-emerald-600 bg-emerald-50 text-slate-900 dark:border-[#03C988] dark:bg-[#08312B] dark:text-[#F3F4F6]'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#161925] dark:text-[#99A3B6] dark:hover:border-white/25'
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={opt.value}
                          checked={checked}
                          onChange={() => onQuizChange(question.id, opt.value)}
                          className="mt-0.5 h-4 w-4 accent-emerald-600 dark:accent-[#03C988]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}

            <button
              type="submit"
              className="rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
            >
              Find My Matching Track &rarr;
            </button>
          </form>

          {quizResult && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-emerald-600/40 bg-emerald-50 p-4 dark:border-[#03C988]/40 dark:bg-[#08312B]">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-[#03C988]">
                  Recommended Track
                </p>
                <p className="mt-0.5 text-lg font-bold text-slate-900 dark:text-[#F3F4F6]">
                  {quizResult}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTrackFromQuiz(quizResult)}
                className="rounded-md bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#03C988] dark:text-[#161925] dark:hover:bg-[#03C988]/90"
              >
                Open {quizResult} Roadmap &rarr;
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]">
          Everything you need to know about Navig8
        </h2>
        <div className="space-y-2.5">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              name="faq-home"
              className="rounded-[10px] border border-slate-200 bg-white px-5 py-3.5 dark:border-white/10 dark:bg-[#1c2436]"
            >
              <summary className="cursor-pointer text-sm font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:text-[#F3F4F6]">
                {faq.question}
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#99A3B6]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroQuiz;
