import { useState } from 'react';

function AuthProfileForm({ userProfile, onSaveProfile, selectedTrack, completedCount, totalSteps }) {
  const [fullName, setFullName] = useState(userProfile.fullName);
  const [email, setEmail] = useState(userProfile.email);
  const [targetGoal, setTargetGoal] = useState(userProfile.targetGoal);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail.includes('@')) {
      setSavedMsg('');
      setErrorMsg('Please enter your name and a valid email address.');
      return;
    }

    setErrorMsg('');
    onSaveProfile({
      fullName: trimmedName,
      email: trimmedEmail,
      targetGoal: targetGoal.trim() || 'Build job-ready IT portfolio skills',
    });
    setSavedMsg('Learner profile saved.');
  }

  return (
    <section aria-labelledby="profile-heading" className="grid gap-6 lg:grid-cols-5">
      <div className="rounded-[10px] border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-white/15 dark:bg-[#1c2436]">
        <h1
          id="profile-heading"
          className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]"
        >
          Learner Summary
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
          Your active track and roadmap progress at a glance.
        </p>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between border-b border-slate-200 pb-2 dark:border-white/10">
            <dt className="text-slate-600 dark:text-[#99A3B6]">Learner</dt>
            <dd className="font-semibold text-slate-900 dark:text-[#F3F4F6]">
              {userProfile.fullName || 'Guest Learner'}
            </dd>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2 dark:border-white/10">
            <dt className="text-slate-600 dark:text-[#99A3B6]">Active Track</dt>
            <dd className="font-semibold text-emerald-700 dark:text-[#03C988]">
              {selectedTrack || 'None selected'}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-600 dark:text-[#99A3B6]">Steps Completed</dt>
            <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-[#EFCD68]">
              {completedCount} / {totalSteps}
            </dd>
          </div>
        </dl>
      </div>

      <div className="rounded-[10px] border border-slate-200 bg-white p-6 lg:col-span-3 dark:border-white/15 dark:bg-[#1c2436]">
        <h2 className="text-xl font-bold text-slate-900 dark:text-[#F3F4F6]">
          Update Learner Profile
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-[#99A3B6]">
          Save your name, email, and semester learning goal.
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800 dark:border-[#DE2100]/50 dark:bg-[#3A1409] dark:text-[#F0806B]"
          >
            {errorMsg}
          </div>
        )}

        {savedMsg && (
          <div
            role="status"
            className="mt-4 rounded-md border border-emerald-600/40 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 dark:border-[#03C988]/40 dark:bg-[#08312B] dark:text-[#03C988]"
          >
            {savedMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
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
              placeholder="e.g., Rhona-Mae Prudenciado"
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

          <div>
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
              placeholder="e.g., Complete Cloud Practitioner Foundations this term"
              className="w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EFCD68] dark:border-white/15 dark:bg-[#161925] dark:text-[#F3F4F6]"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:bg-[#EFCD68] dark:text-[#161925] dark:hover:bg-[#EFCD68]/90"
          >
            Save Profile
          </button>
        </form>
      </div>
    </section>
  );
}

export default AuthProfileForm;
