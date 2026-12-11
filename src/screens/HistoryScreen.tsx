import { useState, useMemo } from 'react';
import { ArrowUpRight, Check, ChevronDown, Search } from 'lucide-react';
import { AVAILABLE_COURSES } from '../data/partners';
import { StudyPartner, StudySessionItem } from '../types/study';
import { Avatar } from '../components/Avatar';

interface HistoryScreenProps {
  completedSessions: StudySessionItem[];
  partners: StudyPartner[];
  onStudyAgain: (session: StudySessionItem) => void;
}

export function HistoryScreen({
  completedSessions,
  partners,
  onStudyAgain,
}: HistoryScreenProps) {
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('Nov 2026');

  function getPartner(partnerId: string): StudyPartner {
    return partners.find((p) => p.id === partnerId) ?? partners[0];
  }

  const filteredSessions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return completedSessions.filter((s) => {
      if (selectedCourse !== 'all' && s.courseCode !== selectedCourse) {
        return false;
      }
      if (selectedMonth !== 'all' && (s.monthTag || 'Nov 2026') !== selectedMonth) {
        return false;
      }
      if (q) {
        const partner = getPartner(s.partnerId);
        const hay = [partner.name,s.title,s.courseCode,s.courseName,s.topic,s.dateShort,s.locationDetail,].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [completedSessions, search, selectedCourse, selectedMonth, partners]);

  const totalHours = useMemo(() => {
    const mins = filteredSessions.reduce((acc, s) => acc + s.durationMinutes, 0);
    return Math.round((mins / 60) * 10) / 10;
  }, [filteredSessions]);

  return (
    <main className="max-w-[1280px] mx-auto px-6 sm:px-10 py-8 lg:py-10">
      {/* Hero Header Band */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#1D5639]">
            KEEP THE MOMENTUM.
          </p>
          <h1
            className="font-editorial text-[34px] sm:text-[42px] leading-[1.15] font-normal text-[#1F2922] mt-2"
            style={{ textWrap: 'balance' }}
          >
            Good sessions are worth repeating.
          </h1>
          <p className="mt-2.5 text-[15px] text-[#5E6860]">
            Your shared progress, all in one place.
          </p>
        </div>

        <aside className="bg-[#DCE9C6] rounded-xl px-6 py-4 sm:w-[235px] shrink-0">
          <p className="font-editorial text-[34px] leading-none text-[#1F2922] tabular-nums">
            {completedSessions.length}
          </p>
          <p className="mt-2 text-[12.5px] font-medium text-[#2A5132]">
            completed sessions
          </p>
        </aside>
      </div>

      {/* Search & Filter Row */}
      <div className="mt-7 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#788279] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by partner, subject, or date..."
            aria-label="Search study history"
            className="w-full bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-[13px] text-[#1F2922] placeholder:text-[#788279] transition-colors"
          />
        </div>

        <div className="relative sm:w-[175px]">
          <select
            aria-label="Filter by course"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full appearance-none bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-xl px-4 py-2.5 pr-9 text-[13px] font-medium text-[#1F2922] cursor-pointer"
          >
            <option value="all">All courses</option>
            {AVAILABLE_COURSES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="relative sm:w-[155px]">
          <select
            aria-label="Filter by month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full appearance-none bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-xl px-4 py-2.5 pr-9 text-[13px] font-medium text-[#1F2922] cursor-pointer"
          >
            <option value="Nov 2026">Nov 2026</option>
            <option value="all">All months</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Month Divider Bar */}
      <div className="mt-7 flex items-center justify-between text-[11px] font-bold tracking-[0.06em] uppercase text-[#646E66]">
        <span>NOVEMBER 2026</span>
        <span className="font-medium normal-case tracking-normal text-[12px] tabular-nums">
          {filteredSessions.length}{' '}
          {filteredSessions.length === 1 ? 'session' : 'sessions'} · {totalHours} hours
          of shared progress
        </span>
      </div>

      {/* History Table Card */}
      <div className="mt-3 bg-white border border-[#E3E5DC] rounded-2xl overflow-hidden">
        {/* Column Headers (Desktop) */}
        <div className="hidden md:grid md:grid-cols-12 px-6 py-3.5 border-b border-[#ECEEE7] text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#646E66]">
          <div className="col-span-3">STUDY PARTNER</div>
          <div className="col-span-5">SESSION &amp; COURSE</div>
          <div className="col-span-2">WHEN &amp; WHERE</div>
          <div className="col-span-2 text-right sr-only">Action</div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-editorial text-[22px] text-[#1F2922]">
              No completed sessions match your search.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#ECEEE7]">
            {filteredSessions.map((session) => {
              const partner = getPartner(session.partnerId);
              return (
                <div
                  key={session.id}
                  className="px-6 py-4.5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#FAF9F5]/60 transition-colors"
                >
                  {/* Study Partner */}
                  <div className="md:col-span-3 flex items-center gap-3.5">
                    <Avatar
                      src={partner.avatarUrl}
                      name={partner.name}
                      initials={partner.initials}
                      bgColor={partner.avatarBg}
                      textColor={partner.avatarText}
                      sizeClass="w-11 h-11"
                    />
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#1F2922] truncate">
                        {partner.name}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#1D5639]">
                        <Check className="w-3 h-3" />
                        <span>Completed</span>
                      </p>
                    </div>
                  </div>

                  {/* Session & Course */}
                  <div className="md:col-span-5">
                    <p className="text-[14px] font-semibold text-[#1F2922]">
                      {session.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#646E66]">
                      {session.courseCode} · {session.courseName}
                    </p>
                  </div>

                  {/* When & Where */}
                  <div className="md:col-span-2">
                    <p className="text-[13px] font-semibold text-[#1F2922] tabular-nums">
                      {session.dateShort}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#646E66] tabular-nums">
                      {session.durationMinutes} min · {session.locationDetail}
                    </p>
                  </div>

                  {/* Study Again Action */}
                  <div className="md:col-span-2 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => onStudyAgain(session)}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F5F7F2] border border-[#D8DDD4] text-[#1F2922] text-[12.5px] font-medium px-3.5 py-2 rounded-lg whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <span>Study Again</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Promo Callout Card */}
      <div className="mt-6 bg-[#EFF2EA] border border-[#E3E6DC] rounded-2xl p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-[24px] leading-snug text-[#1F2922] font-normal">
            Same partner. New progress.
          </h2>
          <p className="mt-1 text-[13px] text-[#5E6860]">
            Choose &ldquo;Study Again&rdquo; to reuse your partner, course, topic, and
            agenda. Just pick a new time.
          </p>
        </div>

        <span className="bg-[#DCE9C6] text-[#1D5639] text-[10px] font-bold tracking-[0.07em] uppercase px-3 py-1.5 rounded-md whitespace-nowrap self-start sm:self-auto">
          LESS PLANNING. MORE LEARNING.
        </span>
      </div>

      <p className="mt-4 text-[12px] text-[#646E66]">
        You&apos;ve reached the beginning of your study story.
      </p>
    </main>
  );
}