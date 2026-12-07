import { useState } from 'react';
import AuthProfileForm from './components/AuthProfileForm.jsx';
import BlogSection from './components/BlogSection.jsx';
import Footer from './components/Footer.jsx';
import HeroQuiz from './components/HeroQuiz.jsx';
import Navbar from './components/Navbar.jsx';
import RoadmapView from './components/RoadmapView.jsx';
import TrackCard from './components/TrackCard.jsx';
import { FAQS, ROADMAP_DATA, TRACKS } from './data/navig8Data.js';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeScreen, setActiveScreen] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [trackMode, setTrackMode] = useState('specialization');
  const [trackSearch, setTrackSearch] = useState('');
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [completedByTrack, setCompletedByTrack] = useState({});

  const [quizAnswers, setQuizAnswers] = useState({ q1: '', q2: '', q3: '' });
  const [quizError, setQuizError] = useState('');
  const [quizResult, setQuizResult] = useState('');

  const [blogSearch, setBlogSearch] = useState('');
  const [userProfile, setUserProfile] = useState({
    fullName: '',
    email: '',
    targetGoal: '',
  });

  function handleSelectScreen(screenId) {
    setActiveScreen(screenId);
    setIsMobileMenuOpen(false);
  }

  function handleSelectTrack(trackName) {
    setSelectedTrack((prev) => (prev === trackName ? null : trackName));
  }

  function handleQuizChange(questionId, value) {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (quizError) setQuizError('');
  }

  function handleQuizSubmit(event) {
    event.preventDefault();
    const { q1, q2, q3 } = quizAnswers;
    if (!q1 || !q2 || !q3) {
      setQuizResult('');
      setQuizError('Please select one option for all three questions.');
      return;
    }

    const counts = {};
    [q1, q2, q3].forEach((choice) => {
      counts[choice] = (counts[choice] || 0) + 1;
    });

    const topTrack = Object.keys(counts).reduce((best, current) =>
      counts[current] > counts[best] ? current : best
    );

    setQuizError('');
    setQuizResult(topTrack);
  }

  function handleSelectTrackFromQuiz(trackName) {
    setSelectedTrack(trackName);
    setActiveScreen('roadmap');
  }

  function handleToggleStep(stepId) {
    if (!selectedTrack) return;
    setCompletedByTrack((prev) => {
      const current = prev[selectedTrack] || [];
      const updated = current.includes(stepId)
        ? current.filter((id) => id !== stepId)
        : [...current, stepId];
      return { ...prev, [selectedTrack]: updated };
    });
  }

  const normalizedTrackQuery = trackSearch.toLowerCase().trim();
  const visibleTracks = TRACKS.filter((track) => {
    const matchesCategory = track.category === trackMode;
    const matchesSearch =
      track.name.toLowerCase().includes(normalizedTrackQuery) ||
      track.description.toLowerCase().includes(normalizedTrackQuery);
    return matchesCategory && matchesSearch;
  });

  const normalizedBlogQuery = blogSearch.toLowerCase().trim();
  const visibleArticles = TRACKS.filter((item) => Boolean(item.article)).filter((item) => {
    if (!normalizedBlogQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedBlogQuery) ||
      item.article.title.toLowerCase().includes(normalizedBlogQuery) ||
      item.article.source.toLowerCase().includes(normalizedBlogQuery)
    );
  });

  const activeSteps = selectedTrack ? ROADMAP_DATA[selectedTrack] || [] : [];
  const activeCompletedIds = selectedTrack ? completedByTrack[selectedTrack] || [] : [];

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-[#161925] dark:text-[#F3F4F6]">
        <Navbar
          activeScreen={activeScreen}
          onSelectScreen={handleSelectScreen}
          selectedTrack={selectedTrack}
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        />

        <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 py-8">
          {activeScreen === 'home' && (
            <HeroQuiz
              onBrowseTracks={() => handleSelectScreen('tracks')}
              onSelectTrackFromQuiz={handleSelectTrackFromQuiz}
              quizAnswers={quizAnswers}
              onQuizChange={handleQuizChange}
              quizError={quizError}
              quizResult={quizResult}
              onQuizSubmit={handleQuizSubmit}
              faqs={FAQS}
            />
          )}

          {activeScreen === 'tracks' && (
            <section aria-labelledby="tracks-heading" className="space-y-6">
              <div>
                <h1
                  id="tracks-heading"
                  className="text-2xl font-bold text-slate-900 dark:text-[#F3F4F6]"
                >
                  Choose Your IT Pathway
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
                  Pick one track to start with — click a selected track again to undo your
                  selection.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/15 dark:bg-[#1c2436]">
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
                    ~/tracks/selection-status
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-[#F3F4F6]">
                    {selectedTrack
                      ? `Selected: ${selectedTrack}`
                      : 'No track selected yet — click any card below'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!selectedTrack}
                  onClick={() => handleSelectScreen('roadmap')}
                  className="rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
                >
                  View Roadmap &rarr;
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-md border border-slate-200 bg-white p-1 dark:border-white/15 dark:bg-[#1c2436]">
                  <button
                    type="button"
                    onClick={() => setTrackMode('specialization')}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                      trackMode === 'specialization'
                        ? 'bg-slate-900 text-white dark:bg-[#233950] dark:text-[#EFCD68]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-[#99A3B6] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    By Specialization (14)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrackMode('skill')}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                      trackMode === 'skill'
                        ? 'bg-slate-900 text-white dark:bg-[#233950] dark:text-[#EFCD68]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-[#99A3B6] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    By Skill (6)
                  </button>
                </div>

                <div className="w-full sm:w-64">
                  <label htmlFor="track-search" className="sr-only">
                    Search tracks
                  </label>
                  <input
                    id="track-search"
                    type="search"
                    value={trackSearch}
                    onChange={(e) => setTrackSearch(e.target.value)}
                    placeholder="Filter tracks..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#1c2436] dark:text-[#F3F4F6] dark:placeholder:text-[#99A3B6]/70"
                  />
                </div>
              </div>

              {visibleTracks.length === 0 ? (
                <div className="rounded-[10px] border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-white/10 dark:bg-[#1c2436] dark:text-[#99A3B6]">
                  No tracks matched &ldquo;{trackSearch}&rdquo;.
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleTracks.map((track) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      isSelected={selectedTrack === track.name}
                      onSelectTrack={handleSelectTrack}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {activeScreen === 'roadmap' && (
            <RoadmapView
              selectedTrack={selectedTrack}
              steps={activeSteps}
              completedStepIds={activeCompletedIds}
              onToggleStep={handleToggleStep}
              onBrowseTracks={() => handleSelectScreen('tracks')}
            />
          )}

          {activeScreen === 'blogs' && (
            <BlogSection
              articles={visibleArticles}
              searchQuery={blogSearch}
              onSearchChange={setBlogSearch}
            />
          )}

          {activeScreen === 'profile' && (
            <AuthProfileForm
              userProfile={userProfile}
              onSaveProfile={setUserProfile}
              selectedTrack={selectedTrack}
              completedCount={activeCompletedIds.length}
              totalSteps={activeSteps.length}
            />
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
