/*
PROGRAM NAME: HeroQuiz.jsx
DESCRIPTION: Landing hero, terminal roadmap preview, 1-minute career quiz, and FAQ accordion.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: DEC. 07, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/07/2026                     INITIAL                            RMP         
  12/10/2026                 ADDED SOP HEADER                       RMP         
================================================================================
*/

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
      <div className="win-card relative overflow-hidden rounded-[10px] border border-[#9FB0CF] bg-[#DEE5F1] shadow-md dark:border-white/15 dark:bg-[#1c2436]">
        <span className="bracket-tl" aria-hidden="true" />
        <span className="bracket-br" aria-hidden="true" />

        <div className="flex items-center gap-2 border-b border-[#B8C4DC] bg-[#D2DAEA] px-4 py-2.5 dark:border-white/10 dark:bg-[#161925]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#03C988]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EFCD68]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DE2100]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-[#5B6576] dark:text-[#99A3B6]">
            ~/navig8
          </span>
        </div>

        <div className="px-6 py-12 text-center md:px-12 md:py-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#03966F]/30 bg-[#DEF7EE] px-3 py-1 font-mono text-xs font-medium text-[#03966F] dark:border-[#03C988]/30 dark:bg-[#08312B] dark:text-[#03C988]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#03966F] opacity-75 dark:bg-[#03C988]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#03966F] dark:bg-[#03C988]" />
            </span>
            ready
          </div>

          <h1
            id="hero-heading"
            className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-[#1B2333] sm:text-5xl dark:text-[#F3F4F6]"
          >
            Start here.
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5B6576] dark:text-[#99A3B6]">
            One structured path per specialization — every step is sequenced, clearly marked
            free or paid, and tells you exactly what job it unlocks.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBrowseTracks}
              className="rounded-md bg-[#1B2333] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#233950] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
            >
              Browse tracks
            </button>
            <a
              href="#quizSection"
              className="rounded-md border border-[#9FB0CF] bg-[#EAEAEA] px-5 py-2.5 text-sm font-semibold text-[#1B2333] transition-colors hover:bg-[#D2DAEA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80"
            >
              Not sure yet? Take the 1-minute quiz &rarr;
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {VALUE_PROPS.map((item) => (
          <article
            key={item.id}
            className="win-card rounded-[10px] border border-[#B8C4DC] bg-[#DEE5F1] p-5 shadow-sm dark:border-white/10 dark:bg-[#1c2436]"
          >
            <span className="bracket-tl" aria-hidden="true" />
            <span className="bracket-br" aria-hidden="true" />
            <h2 className="mb-1.5 text-base font-bold text-[#1B2333] dark:text-[#F3F4F6]">
              {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#5B6576] dark:text-[#99A3B6]">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <div
        onClick={onBrowseTracks}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onBrowseTracks();
          }
        }}
        className="win-card cursor-pointer overflow-hidden rounded-[10px] border border-[#9FB0CF] bg-[#DEE5F1] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#1c2436]"
      >
        <div className="flex items-center gap-2 border-b border-[#B8C4DC] bg-[#D2DAEA] px-4 py-2 dark:border-white/10 dark:bg-[#161925]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#03C988]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EFCD68]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DE2100]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-[#5B6576] dark:text-[#99A3B6]">
            ~/roadmap
          </span>
        </div>

        <div className="space-y-1 px-5 py-4 font-mono text-xs sm:text-sm">
          <div className="text-[#5B6576] dark:text-[#99A3B6]">
            $ roadmap init --track=security
          </div>
          <div className="text-[#5B6576] dark:text-[#99A3B6]">&gt; loading modules...</div>
          <div className="text-[#03966F] dark:text-[#03C988]">
            [done] networking-fundamentals
          </div>
          <div className="text-[#9A7A1E] dark:text-[#EFCD68]">
            [now]&nbsp; security-plus-prep
          </div>
          <div className="text-[#5B6576] dark:text-[#99A3B6]">
            [locked] cloud-security-basics
          </div>
          <div className="pt-2 font-sans text-xs font-semibold text-[#1B2333] underline dark:text-[#EFCD68]">
            Pick your track &rarr;
          </div>
        </div>
      </div>

      <div
        id="quizSection"
        className="relative overflow-hidden rounded-[10px] border border-[#9FB0CF] bg-[#DEE5F1] shadow-sm dark:border-white/15 dark:bg-[#1c2436]"
      >
        <div className="flex items-center gap-2 border-b border-[#B8C4DC] bg-[#D2DAEA] px-4 py-2.5 dark:border-white/10 dark:bg-[#161925]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#03C988]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EFCD68]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DE2100]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-[#5B6576] dark:text-[#99A3B6]">
            ~/quiz/specialization-finder
          </span>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold text-[#1B2333] dark:text-[#F3F4F6]">
            Not sure which IT track fits your strengths?
          </h2>
          <p className="mt-1 text-sm text-[#5B6576] dark:text-[#99A3B6]">
            Select one option per question below to discover the specialization path that
            matches your goals.
          </p>

          {quizError && (
            <div
              role="alert"
              className="mt-4 rounded-md border border-[#DE2100]/40 bg-[#FBE2DC] px-4 py-3 text-sm font-medium text-[#DE2100] dark:border-[#DE2100]/50 dark:bg-[#3A1409] dark:text-[#F0806B]"
            >
              {quizError}
            </div>
          )}

          <form onSubmit={onQuizSubmit} noValidate className="mt-6 space-y-6">
            {QUIZ_QUESTIONS.map((question) => (
              <fieldset key={question.id} className="space-y-2.5">
                <legend className="text-sm font-semibold text-[#1B2333] dark:text-[#F3F4F6]">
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
                            ? 'border-[#03966F] bg-[#DEF7EE] text-[#1B2333] dark:border-[#03C988] dark:bg-[#08312B] dark:text-[#F3F4F6]'
                            : 'border-[#B8C4DC] bg-[#EAEAEA] text-[#1B2333] hover:border-[#9FB0CF] dark:border-white/10 dark:bg-[#161925] dark:text-[#99A3B6] dark:hover:border-white/25'
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={opt.value}
                          checked={checked}
                          onChange={() => onQuizChange(question.id, opt.value)}
                          className="mt-0.5 h-4 w-4 accent-[#03966F] dark:accent-[#03C988]"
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
              className="rounded-md bg-[#1B2333] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#233950] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
            >
              Find My Matching Track &rarr;
            </button>
          </form>

          {quizResult && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#03966F]/40 bg-[#DEF7EE] p-4 dark:border-[#03C988]/40 dark:bg-[#08312B]">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#03966F] dark:text-[#03C988]">
                  Recommended Track
                </p>
                <p className="mt-0.5 text-lg font-bold text-[#1B2333] dark:text-[#F3F4F6]">
                  {quizResult}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTrackFromQuiz(quizResult)}
                className="rounded-md bg-[#03966F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#03966F]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#03C988] dark:text-[#161925] dark:hover:bg-[#03C988]/90"
              >
                Open {quizResult} Roadmap &rarr;
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-[#1B2333] dark:text-[#F3F4F6]">
          Everything you need to know about Navig8
        </h2>
        <div className="space-y-2.5">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              name="faq-home"
              className="rounded-[10px] border border-[#B8C4DC] bg-[#DEE5F1] px-5 py-3.5 dark:border-white/10 dark:bg-[#1c2436]"
            >
              <summary className="cursor-pointer text-sm font-semibold text-[#1B2333] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:text-[#F3F4F6]">
                {faq.question}
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5B6576] dark:text-[#99A3B6]">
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
