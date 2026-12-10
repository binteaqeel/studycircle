import { useState, FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, BookOpen } from 'lucide-react';
import { CAMPUS_LIBRARY_PHOTO } from '../data/partners';

interface AuthScreenProps {
  mode: 'welcome' | 'signin';
  onSwitchMode: (mode: 'welcome' | 'signin') => void;
  onSuccess: (fullName: string) => void;
  onInfoNotice: (message: string) => void;
}

export function AuthScreen({
  mode,
  onSwitchMode,
  onSuccess,
  onInfoNotice,
}: AuthScreenProps) {
  const [fullName, setFullName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex.morgan@northbridge.edu');
  const [password, setPassword] = useState('studycircle26');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  const isWelcome = mode === 'welcome';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid university email address.');
      return;
    }

    if (isWelcome) {
      if (!fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      if (password.length < 8 || !/\d/.test(password)) {
        setErrorMsg('Password must be at least 8 characters and include a number.');
        return;
      }
      if (!agreedTerms) {
        setErrorMsg('Please agree to the Terms of Service and Privacy Policy.');
        return;
      }
      onSuccess(fullName.trim());
    } else {
      if (!password) {
        setErrorMsg('Please enter your password.');
        return;
      }
      onSuccess(fullName.trim() || 'Alex Morgan');
    }
  }

  return (
    <main className="max-w-[1280px] mx-auto px-6 sm:px-10 py-8 lg:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left Deep Forest Green Showcase Card */}
        <section className="lg:col-span-6 bg-[#1D5639] text-white rounded-2xl p-8 sm:p-11 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#C9DEC9]">
              LESS STUDYING ALONE. MORE GETTING THERE.
            </p>
            <h1
              className="font-editorial text-[36px] sm:text-[44px] leading-[1.12] font-normal tracking-[-0.01em] mt-6 text-white"
              style={{ textWrap: 'balance' }}
            >
              Big ideas grow
              <br />
              in good company.
            </h1>
            <p className="mt-5 text-[15px] leading-[1.6] text-[#DFECE0] max-w-md">
              Find your study people. Make a plan.
              <br />
              Learn something new, together.
            </p>

            {/* Campus Library Group Photo */}
            <div className="mt-8 rounded-xl overflow-hidden bg-[#15422B] border border-white/10 aspect-[4/3]">
              {!photoFailed ? (
                <img
                  src={CAMPUS_LIBRARY_PHOTO}
                  alt="Three university students smiling and studying together at a sunlit library table"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#236342] to-[#16422B]">
                  <BookOpen className="w-10 h-10 text-[#DCE9C6] mb-3" />
                  <p className="font-editorial text-lg text-white">
                    Northbridge University Library
                  </p>
                  <p className="text-xs text-[#C9DEC9] mt-1">
                    Collaborative campus study spaces
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 pt-1">
            <p className="font-editorial text-[22px] sm:text-[24px] leading-snug text-white">
              Different strengths. Shared progress.
            </p>
            <p className="mt-2 text-[12px] text-[#C9DEC9]">
              Built for students, connected by campus.
            </p>
          </div>
        </section>

        {/* Right Form Panel */}
        <section className="lg:col-span-6 flex items-center justify-center py-4 lg:py-8">
          <div className="w-full max-w-[440px]">
            {/* Segmented Mode Switcher */}
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="grid grid-cols-2 bg-[#EFF2EA] p-1 rounded-xl border border-[#E6E9DF]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isWelcome}
                onClick={() => {
                  setErrorMsg(null);
                  onSwitchMode('welcome');
                }}
                className={`py-2.5 text-[13px] rounded-lg whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isWelcome
                    ? 'bg-white text-[#1D5639] font-semibold shadow-xs'
                    : 'text-[#5E6860] hover:text-[#1F2922] font-medium'
                }`}
              >
                Create account
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isWelcome}
                onClick={() => {
                  setErrorMsg(null);
                  onSwitchMode('signin');
                }}
                className={`py-2.5 text-[13px] rounded-lg whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  !isWelcome
                    ? 'bg-white text-[#1F2922] font-semibold shadow-xs'
                    : 'text-[#5E6860] hover:text-[#1F2922] font-medium'
                }`}
              >
                Sign in
              </button>
            </div>

            {/* Heading */}
            <div className="mt-9">
              <h2 className="font-editorial text-[34px] leading-[1.15] text-[#1F2922] font-normal">
                {isWelcome ? 'Your people are here.' : 'Welcome back, Alex.'}
              </h2>
              <p className="mt-2 text-[14px] text-[#5E6860]">
                {isWelcome
                  ? 'Join your campus with your academic credentials.'
                  : 'A familiar face. A fresh start to your next session.'}
              </p>
            </div>

            {/* University SSO Button (Sign In Only) */}
            {!isWelcome && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSuccess(fullName.trim() || 'Alex Morgan')}
                  className="w-full flex items-center justify-center gap-2 bg-white hover:bg-[#F5F7F2] border border-[#D8DDD4] text-[#1D5639] text-[14px] font-semibold py-3 px-4 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Continue with university SSO</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="relative flex items-center justify-center my-6">
                  <div className="w-full border-t border-[#E6E8E1]" />
                  <span className="bg-[#FAF9F5] px-4 text-[12px] text-[#646E66] whitespace-nowrap">
                    or use email
                  </span>
                  <div className="w-full border-t border-[#E6E8E1]" />
                </div>
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className={isWelcome ? 'mt-7 space-y-5' : 'space-y-5'}>
              {isWelcome && (
                <div>
                  <label
                    htmlFor="auth-fullname"
                    className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                  >
                    Full name
                  </label>
                  <input
                    id="auth-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-lg px-4 py-3 text-[14px] text-[#1F2922] transition-colors"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                >
                  University email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.morgan@northbridge.edu"
                  className="w-full bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-lg px-4 py-3 text-[14px] text-[#1F2922] transition-colors"
                />
                {isWelcome && (
                  <p className="mt-1.5 text-[11px] text-[#646E66]">
                    Use your .edu email to verify your campus.
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="auth-password"
                    className="block text-[12px] font-semibold text-[#1F2922]"
                  >
                    Password
                  </label>
                  {!isWelcome && (
                    <button
                      type="button"
                      onClick={() =>
                        onInfoNotice(
                          `Password reset instructions sent to ${email || 'your university email'}.`
                        )
                      }
                      className="text-[12px] font-medium text-[#1D5639] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-lg px-4 py-3 text-[14px] text-[#1F2922] tracking-wider transition-colors"
                />
                {isWelcome && (
                  <p className="mt-1.5 text-[11px] text-[#646E66]">
                    At least 8 characters, including a number.
                  </p>
                )}
              </div>

              {/* Checkbox */}
              {isWelcome ? (
                <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={agreedTerms}
                    onClick={() => setAgreedTerms((prev) => !prev)}
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                      agreedTerms
                        ? 'bg-[#5B665D] border-[#5B665D] text-white'
                        : 'bg-white border-[#C5CCC2]'
                    }`}
                  >
                    {agreedTerms && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                  <span className="text-[12px] text-[#3B453D]">
                    I agree to the Terms of Service and Privacy Policy.
                  </span>
                </label>
              ) : (
                <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={keepSignedIn}
                    onClick={() => setKeepSignedIn((prev) => !prev)}
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                      keepSignedIn
                        ? 'bg-[#5B665D] border-[#5B665D] text-white'
                        : 'bg-white border-[#C5CCC2]'
                    }`}
                  >
                    {keepSignedIn && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                  <span className="text-[12px] text-[#3B453D]">
                    Keep me signed in on this device
                  </span>
                </label>
              )}

              {errorMsg && (
                <p
                  role="alert"
                  className="text-[12px] font-medium text-[#9A3412] bg-[#FEF3C7]/60 border border-[#F59E0B]/30 rounded-lg px-3.5 py-2.5"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#225A3C] hover:bg-[#19452D] text-white text-[14px] font-medium py-3.5 px-5 rounded-lg transition-colors cursor-pointer"
              >
                <span>{isWelcome ? 'Create my account' : 'Sign in'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {isWelcome && (
                <p className="text-[11px] text-[#646E66]">
                  We&apos;ll send a verification link to your university email.
                </p>
              )}
            </form>

            {/* Footer Mode Switch Link */}
            <p className="mt-6 text-[12px] text-[#5E6860]">
              {isWelcome ? 'Already part of StudyCircle? ' : 'New to StudyCircle? '}
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  onSwitchMode(isWelcome ? 'signin' : 'welcome');
                }}
                className="text-[#1D5639] font-semibold hover:underline cursor-pointer"
              >
                {isWelcome ? 'Sign in' : 'Create an account'}
              </button>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
