import { useState, useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Check, Clock, Search, ChevronDown } from 'lucide-react';
import { AVAILABLE_COURSES, STUDY_TOPICS } from '../data/partners';
import { FilterState, StudyIntent, StudyPartner } from '../types/study';
import { Avatar } from '../components/Avatar';

interface DiscoverScreenProps {
  partners: StudyPartner[];
  invitedPartnerIds: string[];
  onViewProfile: (partnerId: string) => void;
  onInvitePartner: (partner: StudyPartner) => void;
}

const DEFAULT_FILTERS: FilterState = {
  search: '',
  courses: ['CS 201', 'MATH 204'],
  topic: 'All topics',
  intents: [],
  location: 'all',
  sharedAvailabilityOnly: true,
  sortBy: 'best',
};

const PAGE_SIZE = 6;

export function DiscoverScreen({
  partners,
  invitedPartnerIds,
  onViewProfile,
  onInvitePartner,
}: DiscoverScreenProps) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  function toggleCourse(code: string) {
    setPage(1);
    setFilters((prev) => ({
      ...prev,
      courses: prev.courses.includes(code)
        ? prev.courses.filter((c) => c !== code)
        : [...prev.courses, code],
    }));
  }

  function toggleIntent(intent: StudyIntent) {
    setPage(1);
    setFilters((prev) => ({
      ...prev,
      intents: prev.intents.includes(intent)
        ? prev.intents.filter((i) => i !== intent)
        : [...prev.intents, intent],
    }));
  }

  function resetFilters() {
    setPage(1);
    setFilters(DEFAULT_FILTERS);
  }

  const filteredPartners = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const list = partners.filter((p) => {
      if (filters.courses.length > 0) {
        const hasCourse = p.courses.some((c) => filters.courses.includes(c));
        if (!hasCourse) return false;
      }

      if (filters.topic !== 'All topics') {
        if (!p.topics.includes(filters.topic)) return false;
      }

      if (filters.intents.length > 0) {
        if (!filters.intents.includes(p.intent)) return false;
      }

      if (filters.location === 'campus') {
        if (p.locationMode === 'Online') return false;
      } else if (filters.location === 'online') {
        if (p.locationMode === 'On campus') return false;
      }

      if (filters.sharedAvailabilityOnly && !p.sharedAvailability) {
        return false;
      }

      if (q) {
        const hay = [
          p.name,
          p.major,
          p.primaryCourseName,
          p.primaryCourseCode,
          p.bio,
          ...p.topics,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (filters.sortBy === 'earliest') {
      return [...list].sort((a, b) => a.availabilityOrder - b.availabilityOrder);
    }
    if (filters.sortBy === 'courses') {
      return [...list].sort((a, b) => b.sharedCourses.length - a.sharedCourses.length);
    }
    return [...list].sort((a, b) => b.matchScore - a.matchScore);
  }, [partners, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredPartners.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedPartners = filteredPartners.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <main className="max-w-[1280px] mx-auto px-6 sm:px-10 py-8 lg:py-10">
      {/* Hero Header Band */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#1D5639]">
            YOUR CAMPUS. YOUR PEOPLE.
          </p>
          <h1
            className="font-editorial text-[34px] sm:text-[42px] leading-[1.15] font-normal text-[#1F2922] mt-2"
            style={{ textWrap: 'balance' }}
          >
            A little company. A lot of progress.
          </h1>
          <p className="mt-2.5 text-[15px] text-[#5E6860]">
            Find someone who gets your course, your goals, and your schedule.
          </p>
        </div>

        <aside className="bg-[#DCE9C6] rounded-xl px-6 py-5 lg:w-[275px] shrink-0">
          <p className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#2A5132]">
            BETTER, TOGETHER
          </p>
          <p className="mt-1.5 text-[16px] font-medium leading-[1.38] text-[#1F2922]">
            Your next breakthrough could start with a hello.
          </p>
        </aside>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="mt-8 flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Filter Sidebar */}
        <aside className="w-full lg:w-[238px] shrink-0 bg-white border border-[#E3E5DC] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold text-[#1F2922]">Find your people</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[12px] font-medium text-[#1D5639] hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Courses Filter */}
          <div className="mt-5">
            <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#5E6860] mb-3">
              COURSES
            </p>
            <div className="space-y-2.5">
              {AVAILABLE_COURSES.map((course) => {
                const checked = filters.courses.includes(course.code);
                return (
                  <label
                    key={course.code}
                    className="flex items-start gap-2.5 cursor-pointer select-none"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleCourse(course.code)}
                      className={`mt-0.5 w-4 h-4 rounded-[4px] flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#5B665D] border-[#5B665D] text-white'
                          : 'bg-white border-[#C5CCC2]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </button>
                    <span className="text-[12.5px] text-[#2F3A32] leading-snug">
                      {course.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#ECEEE7] my-5" />

          {/* Study Topic Dropdown */}
          <div>
            <label
              htmlFor="filter-topic"
              className="block text-[13px] font-semibold text-[#1F2922] mb-2.5"
            >
              Study topic
            </label>
            <div className="relative">
              <select
                id="filter-topic"
                value={filters.topic}
                onChange={(e) => {
                  setPage(1);
                  setFilters((prev) => ({ ...prev, topic: e.target.value }));
                }}
                className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] rounded-lg px-3.5 py-2.5 pr-8 text-[12.5px] text-[#1F2922] focus:border-[#1D5639] focus:outline-none cursor-pointer"
              >
                {STUDY_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Study Intent */}
          <div className="mt-5">
            <p className="text-[13px] font-semibold text-[#1F2922] mb-3">Study intent</p>
            <div className="space-y-2.5">
              {(['Learn together', 'Get help', 'Offer help'] as StudyIntent[]).map(
                (intent) => {
                  const checked = filters.intents.includes(intent);
                  return (
                    <label
                      key={intent}
                      className="flex items-center gap-2.5 cursor-pointer select-none"
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleIntent(intent)}
                        className={`w-4 h-4 rounded-[4px] flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#5B665D] border-[#5B665D] text-white'
                            : 'bg-white border-[#C5CCC2]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>
                      <span className="text-[12.5px] text-[#2F3A32]">{intent}</span>
                    </label>
                  );
                }
              )}
            </div>
          </div>

          {/* Location Dropdown */}
          <div className="mt-5">
            <label
              htmlFor="filter-location"
              className="block text-[13px] font-semibold text-[#1F2922] mb-2.5"
            >
              Location
            </label>
            <div className="relative">
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) => {
                  setPage(1);
                  setFilters((prev) => ({
                    ...prev,
                    location: e.target.value as FilterState['location'],
                  }));
                }}
                className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] rounded-lg px-3.5 py-2.5 pr-8 text-[12.5px] text-[#1F2922] focus:border-[#1D5639] focus:outline-none cursor-pointer"
              >
                <option value="all">On campus &amp; online</option>
                <option value="campus">On campus only</option>
                <option value="online">Online only</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Shared Availability Checkbox */}
          <label className="mt-5 pt-1 flex items-center gap-2.5 cursor-pointer select-none">
            <button
              type="button"
              role="checkbox"
              aria-checked={filters.sharedAvailabilityOnly}
              onClick={() => {
                setPage(1);
                setFilters((prev) => ({
                  ...prev,
                  sharedAvailabilityOnly: !prev.sharedAvailabilityOnly,
                }));
              }}
              className={`w-4 h-4 rounded-[4px] flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
                filters.sharedAvailabilityOnly
                  ? 'bg-[#5B665D] border-[#5B665D] text-white'
                  : 'bg-white border-[#C5CCC2]'
              }`}
            >
              {filters.sharedAvailabilityOnly && (
                <Check className="w-3 h-3 stroke-[3]" />
              )}
            </button>
            <span className="text-[12.5px] text-[#2F3A32]">
              Shared availability only
            </span>
          </label>
        </aside>

        {/* Right Results Column */}
        <section className="flex-1 min-w-0 w-full">
          {/* Search & Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#788279] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => {
                  setPage(1);
                  setFilters((prev) => ({ ...prev, search: e.target.value }));
                }}
                placeholder="Search by name, course, or topic..."
                aria-label="Search study partners"
                className="w-full bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-[13px] text-[#1F2922] placeholder:text-[#788279] transition-colors"
              />
            </div>

            <div className="relative sm:w-[195px]">
              <select
                aria-label="Sort study partners"
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    sortBy: e.target.value as FilterState['sortBy'],
                  }))
                }
                className="w-full appearance-none bg-white border border-[#D8DDD4] focus:border-[#1D5639] focus:outline-none rounded-xl px-4 py-2.5 pr-9 text-[13px] font-medium text-[#1F2922] cursor-pointer"
              >
                <option value="best">Best match</option>
                <option value="earliest">Earliest available</option>
                <option value="courses">Most shared courses</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Partner Count Row */}
          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="text-[16px] font-semibold text-[#1F2922] tabular-nums">
              {filteredPartners.length} study{' '}
              {filteredPartners.length === 1 ? 'partner' : 'partners'}
            </p>
            <p className="text-[12px] text-[#646E66]">
              Matching your courses and availability
            </p>
          </div>

          {/* Partner Cards Grid */}
          {paginatedPartners.length === 0 ? (
            <div className="mt-4 bg-white border border-[#E3E5DC] rounded-2xl p-10 text-center">
              <p className="font-editorial text-[22px] text-[#1F2922]">
                No study partners match your filters.
              </p>
              <p className="mt-2 text-[13px] text-[#5E6860]">
                Try broadening your selected courses, study intent, or search term.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 bg-[#1E5638] hover:bg-[#16422B] text-white text-[13px] font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {paginatedPartners.map((partner) => {
                const isInvited = invitedPartnerIds.includes(partner.id);
                const isOfferHelp = partner.intent === 'Offer help';

                return (
                  <article
                    key={partner.id}
                    className="bg-white border border-[#E3E5DC] hover:border-[#C9D2C4] rounded-2xl p-5 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      {/* Top Identity Row */}
                      <div className="flex items-center gap-3.5">
                        <Avatar
                          src={partner.avatarUrl}
                          name={partner.name}
                          initials={partner.initials}
                          bgColor={partner.avatarBg}
                          textColor={partner.avatarText}
                        />
                        <div className="min-w-0">
                          <h3 className="text-[15px] font-semibold text-[#1F2922] truncate">
                            {partner.name}
                          </h3>
                          <p className="text-[12px] text-[#646E66] truncate">
                            {partner.year} · {partner.major}
                          </p>
                        </div>
                      </div>

                      {/* Course & Intent Tags */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="bg-[#EBF0E6] text-[#2B4C35] text-[11px] font-medium px-2.5 py-1 rounded-md whitespace-nowrap">
                          {partner.primaryCourseName}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2.5 py-1 rounded-md whitespace-nowrap ${
                            isOfferHelp
                              ? 'bg-[#F3EAD8] text-[#6B532C]'
                              : 'bg-[#EBF0E6] text-[#2B4C35]'
                          }`}
                        >
                          {partner.intent}
                        </span>
                      </div>

                      {/* Short Bio */}
                      <p className="mt-3.5 text-[13px] text-[#2B352D] leading-snug">
                        {partner.bio}
                      </p>

                      {/* Availability */}
                      <p className="mt-3.5 flex items-center gap-1.5 text-[12px] font-medium text-[#1D5639]">
                        <Clock className="w-3.5 h-3.5 shrink-0 opacity-85" />
                        <span>{partner.availabilityLabel}</span>
                      </p>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-4 pt-3.5 border-t border-[#ECEEE7] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onViewProfile(partner.id)}
                        className="text-[12.5px] font-semibold text-[#1F2922] hover:text-[#1D5639] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        View profile
                      </button>

                      <button
                        type="button"
                        onClick={() => onInvitePartner(partner)}
                        className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isInvited
                            ? 'bg-[#EBF0E6] text-[#1D5639] hover:bg-[#DCE9C6]'
                            : 'bg-[#1E5638] hover:bg-[#16422B] text-white'
                        }`}
                      >
                        {isInvited ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Invited</span>
                          </>
                        ) : (
                          <>
                            <span>Invite to study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination Row */}
          {filteredPartners.length > 0 && (
            <div className="mt-7 flex items-center justify-between text-[12px] text-[#646E66]">
              <p className="tabular-nums">
                Showing {paginatedPartners.length} of {filteredPartners.length} peers
              </p>

              <div className="flex items-center gap-4">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    aria-current={currentPage === num ? 'page' : undefined}
                    className={`tabular-nums cursor-pointer transition-colors ${
                      currentPage === num
                        ? 'font-bold text-[#1F2922]'
                        : 'text-[#646E66] hover:text-[#1F2922]'
                    }`}
                  >
                    {num}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                  className={`inline-flex items-center gap-1 font-medium transition-colors ${
                    currentPage >= totalPages
                      ? 'text-[#A2ABA4] cursor-not-allowed'
                      : 'text-[#1F2922] hover:text-[#1D5639] cursor-pointer'
                  }`}
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
