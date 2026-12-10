/*
PROGRAM NAME: AuthProfileForm.jsx
DESCRIPTION: Learner portfolio summary, controlled profile editor, and outside certification manager.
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
import BadgePreview from './BadgePreview.jsx';

function AuthProfileForm({
  userProfile,
  onSaveProfile,
  selectedTrack,
  completedCount,
  totalSteps,
  earnedBadges,
  externalCerts,
  onAddCert,
  onDeleteCert,
}) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(userProfile.fullName);
  const [email, setEmail] = useState(userProfile.email);
  const [targetGoal, setTargetGoal] = useState(userProfile.targetGoal);
  const [profileError, setProfileError] = useState('');
  const [profileSaved, setProfileSaved] = useState('');

  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certDate, setCertDate] = useState('');
  const [certError, setCertError] = useState('');

  function handleProfileSubmit(event) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail.includes('@')) {
      setProfileSaved('');
      setProfileError('Please enter your full name and a valid email address.');
      return;
    }

    setProfileError('');
    onSaveProfile({
      fullName: trimmedName,
      email: trimmedEmail,
      targetGoal: targetGoal.trim() || 'Build job-ready IT portfolio skills',
    });
    setProfileSaved('Learner profile updated.');
    setIsEditingProfile(false);
  }

  function handleCertSubmit(event) {
    event.preventDefault();
    if (!certTitle.trim() || !certIssuer.trim()) {
      setCertError('Please enter both a certification title and issuing organization.');
      return;
    }

    setCertError('');
    onAddCert({
      id: `cert-${Date.now()}`,
      title: certTitle.trim(),
      issuer: certIssuer.trim(),
      date: certDate || new Date().toISOString().slice(0, 10),
    });
    setCertTitle('');
    setCertIssuer('');
    setCertDate('');
  }

  const stats = [
    { id: 'stat-track', label: 'Active Track', value: selectedTrack || 'None' },
    { id: 'stat-steps', label: 'Steps Completed', value: `${completedCount} / ${totalSteps}` },
    { id: 'stat-badges', label: 'Earned Badges', value: String(earnedBadges.length) },
    { id: 'stat-certs', label: 'Outside Certs', value: String(externalCerts.length) },
  ];

  return (
    <section aria-labelledby="profile-heading" className="space-y-6">
      <div className="win-card rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-[#1c2436]">
        <span className="bracket-tl" aria-hidden="true" />
        <span className="bracket-br" aria-hidden="true" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
              ~/profile/learner-portfolio
            </p>
            <h1
              id="profile-heading"
              className="mt-1 text-2xl font-bold text-slate-900 dark:text-[#F3F4F6]"
            >
              {userProfile.fullName || 'Guest Learner'}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
              {userProfile.email || 'No email saved yet'} &middot;{' '}
              {userProfile.targetGoal || 'Set your semester learning goal'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsEditingProfile((prev) => !prev);
              setProfileSaved('');
              setProfileError('');
            }}
            aria-expanded={isEditingProfile}
            className="rounded-md border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#233950] dark:text-[#F3F4F6] dark:hover:bg-[#233950]/80"
          >
            {isEditingProfile ? 'Close Editor' : 'Edit Profile'}
          </button>
        </div>

        {profileSaved && (
          <div
            role="status"
            className="mt-4 rounded-md border border-emerald-600/40 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 dark:border-[#03C988]/40 dark:bg-[#08312B] dark:text-[#03C988]"
          >
            {profileSaved}
          </div>
        )}

        {isEditingProfile && (
          <form
            onSubmit={handleProfileSubmit}
            noValidate
            className="mt-5 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-white/10"
          >
            {profileError && (
              <div
                role="alert"
                className="sm:col-span-2 rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800 dark:border-[#DE2100]/50 dark:bg-[#3A1409] dark:text-[#F0806B]"
              >
                {profileError}
              </div>
            )}

            <div>
              <label
                htmlFor="profile-name"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-[#99A3B6]"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-[#99A3B6]"
              >
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="profile-goal"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-[#99A3B6]"
              >
                Target Goal
              </label>
              <input
                id="profile-goal"
                type="text"
                value={targetGoal}
                onChange={(e) => setTargetGoal(e.target.value)}
                placeholder="Describe your learning goal for this term"
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
              >
                Save Profile Changes
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.id}
            className="rounded-[10px] border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#1c2436]"
          >
            <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
              {stat.label}
            </p>
            <p className="mt-1.5 truncate font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-[#EFCD68]">
              {stat.value}
            </p>
          </article>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/15 dark:bg-[#1c2436]">
          <h2 className="text-lg font-bold text-slate-900 dark:text-[#F3F4F6]">
            Completed Career Milestones
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
            Tracks where you finished every sequenced step earn a live specialization badge.
          </p>

          {earnedBadges.length === 0 ? (
            <p className="mt-4 rounded-md border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-white/15 dark:text-[#99A3B6]">
              No completed tracks yet. Finish all steps in a Roadmap to unlock your first
              badge.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {earnedBadges.map((badgeTrack) => (
                <BadgePreview
                  key={badgeTrack}
                  trackName={badgeTrack}
                  learnerName={userProfile.fullName}
                />
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[10px] border border-slate-200 bg-white p-6 dark:border-white/15 dark:bg-[#1c2436]">
          <h2 className="text-lg font-bold text-slate-900 dark:text-[#F3F4F6]">
            Add Outside Certification
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
            Log certificates you already earned outside Navig8 to build your portfolio.
          </p>

          {certError && (
            <div
              role="alert"
              className="mt-3 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-800 dark:border-[#DE2100]/50 dark:bg-[#3A1409] dark:text-[#F0806B]"
            >
              {certError}
            </div>
          )}

          <form onSubmit={handleCertSubmit} noValidate className="mt-4 space-y-3">
            <div>
              <label
                htmlFor="cert-title"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-[#99A3B6]"
              >
                Certification Title
              </label>
              <input
                id="cert-title"
                type="text"
                value={certTitle}
                onChange={(e) => setCertTitle(e.target.value)}
                placeholder="Enter certification name"
                className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cert-issuer"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-[#99A3B6]"
                >
                  Issuing Organization
                </label>
                <input
                  id="cert-issuer"
                  type="text"
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                  placeholder="Enter issuing organization"
                  className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
                />
              </div>

              <div>
                <label
                  htmlFor="cert-date"
                  className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-[#99A3B6]"
                >
                  Date Earned
                </label>
                <input
                  id="cert-date"
                  type="date"
                  value={certDate}
                  onChange={(e) => setCertDate(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
            >
              Add Certification
            </button>
          </form>

          {externalCerts.length > 0 && (
            <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-white/10">
              {externalCerts.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-white/10 dark:bg-[#161925]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-[#F3F4F6]">
                      {cert.title}
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-[#99A3B6]">
                      {cert.issuer} &middot; {cert.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCert(cert.id)}
                    aria-label={`Remove ${cert.title}`}
                    className="rounded border border-red-300 px-2.5 py-1 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 dark:border-[#DE2100]/40 dark:text-[#F0806B] dark:hover:bg-[#3A1409]"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default AuthProfileForm;
