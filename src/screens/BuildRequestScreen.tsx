import { useState, FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { AVAILABLE_COURSES } from '../data/partners';
import { ProposalPrefill, StudyPartner, StudySessionItem } from '../types/study';
import { Avatar } from '../components/Avatar';

interface BuildRequestScreenProps {
  partner: StudyPartner;
  prefill?: ProposalPrefill | null;
  onBack: () => void;
  onSubmitProposal: (newSession: StudySessionItem) => void;
}

const TOPIC_OPTIONS = [
  'Graph traversal',
  'Trees & Graphs',
  'Recursion',
  'Big O & Complexity',
  'Linked Lists',
  'Eigenvalues',
  'Vector Spaces',
  'Matrix operations',
  'Mechanics',
];

const DATE_OPTIONS = [
  { short: 'Mon, Nov 23, 2026', label: 'Monday, November 23', tabShort: 'Mon, Nov 23' },
  { short: 'Tue, Nov 24, 2026', label: 'Tuesday, November 24', tabShort: 'Tue, Nov 24' },
  { short: 'Wed, Nov 25, 2026', label: 'Wednesday, November 25', tabShort: 'Wed, Nov 25' },
  { short: 'Thu, Nov 26, 2026', label: 'Thursday, November 26', tabShort: 'Thu, Nov 26' },
  { short: 'Fri, Nov 27, 2026', label: 'Friday, November 27', tabShort: 'Fri, Nov 27' },
];

const TIME_OPTIONS = ['10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM',];

function parseMinutes(timeStr: string): number {
  const [time, period] = timeStr.split(' ');
  const [hStr, mStr] = time.split(':');
  let hours = parseInt(hStr, 10);
  const mins = parseInt(mStr, 10);
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

export function BuildRequestScreen({
  partner,
  prefill,
  onBack,
  onSubmitProposal,
}: BuildRequestScreenProps) {
  const defaultCourse = prefill?.courseCode || partner.primaryCourseCode || 'CS 201';
  const defaultTopic =
    prefill?.topic ||
    partner.sharedCourses[0]?.needsHelp ||
    partner.topics[0] ||
    'Graph traversal';

  const [courseCode, setCourseCode] = useState(defaultCourse);
  const [topic, setTopic] = useState(defaultTopic);
  const [title, setTitle] = useState(
    prefill?.title || "Let's work through BFS & DFS"
  );
  const [agenda, setAgenda] = useState(
    prefill?.agenda ||
      '1. Compare breadth-first and depth-first search\n2. Work through practice problems 4–6\n3. Review time complexity and open questions'
  );
  const [dateShort, setDateShort] = useState(
    prefill?.dateShort || 'Tue, Nov 24, 2026'
  );
  const [startTime, setStartTime] = useState(prefill?.startTime || '2:00 PM');
  const [endTime, setEndTime] = useState(prefill?.endTime || '3:30 PM');
  const [locationType, setLocationType] = useState<'campus' | 'online'>(
    prefill?.locationType || 'campus'
  );
  const [locationDetail, setLocationDetail] = useState(
    prefill?.locationDetail || 'Main Library · Quiet Room 2'
  );

  const selectedCourseObj =
    AVAILABLE_COURSES.find((c) => c.code === courseCode) || AVAILABLE_COURSES[0];
  const selectedDateObj =
    DATE_OPTIONS.find((d) => d.short === dateShort) || DATE_OPTIONS[1];

  const diffMins = parseMinutes(endTime) - parseMinutes(startTime);
  const durationMinutes = diffMins > 0 ? diffMins : 90;

  // Format range like "2:00–3:30 PM" when both share AM/PM
  const startParts = startTime.split(' ');
  const endParts = endTime.split(' ');
  const formattedRange =
    startParts[1] === endParts[1]
      ? `${startParts[0]}–${endTime}`
      : `${startTime}–${endTime}`;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const newSession: StudySessionItem = {
      id: `sent-${partner.id}-${Date.now()}`,
      partnerId: partner.id,
      status: 'sent',
      courseCode: selectedCourseObj.code,
      courseName: selectedCourseObj.shortName,
      topic,
      title: title.trim() || `Study session with ${partner.firstName}`,
      agenda: agenda.trim(),
      dateShort: selectedDateObj.tabShort,
      dateFull: selectedDateObj.label,
      timeRange: formattedRange,
      durationMinutes,
      locationType,
      locationDetail:
        locationType === 'campus'
          ? locationDetail.trim() || 'Main Library · Quiet Room 2'
          : locationDetail.trim() || 'Zoom / Campus Meet link',
      timeAgo: 'Just now',
    };
    onSubmitProposal(newSession);
  }

  return (
    <main className="max-w-[1280px] mx-auto px-6 sm:px-10 py-7 lg:py-9">
      {/* Back link */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#1D5639] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to {partner.firstName}&apos;s profile</span>
      </button>

      {/* Page Hero */}
      <div className="mt-4">
        <h1
          className="font-editorial text-[34px] sm:text-[42px] leading-[1.15] font-normal text-[#1F2922]"
          style={{ textWrap: 'balance' }}
        >
          Make room for a breakthrough.
        </h1>
        <p className="mt-2 text-[15px] text-[#5E6860]">
          A clear plan is the first step. Send {partner.firstName} a study proposal.
        </p>
      </div>

      {/* Main Form + Live Preview Grid */}
      <form onSubmit={handleSubmit} className="mt-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form Card */}
          <div className="lg:col-span-8 bg-white border border-[#E3E5DC] rounded-2xl p-6 sm:p-8">
            <h2 className="text-[18px] font-semibold text-[#1F2922]">Your study plan</h2>
            <p className="mt-1 text-[13px] text-[#646E66]">
              A little structure. A more productive session.
            </p>

            {/* Course & Target Topic */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="req-course"
                  className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                >
                  Course
                </label>
                <div className="relative">
                  <select
                    id="req-course"
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:outline-none rounded-lg px-3.5 py-2.5 pr-9 text-[13px] text-[#1F2922] cursor-pointer"
                  >
                    {AVAILABLE_COURSES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-topic"
                  className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                >
                  Target topic
                </label>
                <div className="relative">
                  <select
                    id="req-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:outline-none rounded-lg px-3.5 py-2.5 pr-9 text-[13px] text-[#1F2922] cursor-pointer"
                  >
                    {!TOPIC_OPTIONS.includes(topic) && (
                      <option value={topic}>{topic}</option>
                    )}
                    {TOPIC_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Session Title */}
            <div className="mt-5">
              <label
                htmlFor="req-title"
                className="block text-[12px] font-semibold text-[#1F2922] mb-2"
              >
                Session title
              </label>
              <input
                id="req-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Let's work through BFS & DFS"
                className="w-full bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:bg-white focus:outline-none rounded-lg px-3.5 py-2.5 text-[13px] text-[#1F2922] transition-colors"
              />
            </div>

            {/* Agenda */}
            <div className="mt-5">
              <label
                htmlFor="req-agenda"
                className="block text-[12px] font-semibold text-[#1F2922] mb-2"
              >
                Agenda
              </label>
              <textarea
                id="req-agenda"
                rows={4}
                value={agenda}
                onChange={(e) => setAgenda(e.target.value)}
                className="w-full bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:bg-white focus:outline-none rounded-lg px-3.5 py-3 text-[13px] leading-[1.6] text-[#1F2922] transition-colors resize-none"
              />
            </div>

            {/* Date, Start time, End time */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="req-date"
                  className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                >
                  Date
                </label>
                <div className="relative">
                  <select
                    id="req-date"
                    value={dateShort}
                    onChange={(e) => setDateShort(e.target.value)}
                    className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:outline-none rounded-lg px-3.5 py-2.5 pr-8 text-[13px] text-[#1F2922] cursor-pointer"
                  >
                    {DATE_OPTIONS.map((d) => (
                      <option key={d.short} value={d.short}>
                        {d.short}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-start"
                  className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                >
                  Start time
                </label>
                <div className="relative">
                  <select
                    id="req-start"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:outline-none rounded-lg px-3.5 py-2.5 pr-8 text-[13px] text-[#1F2922] tabular-nums cursor-pointer"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-end"
                  className="block text-[12px] font-semibold text-[#1F2922] mb-2"
                >
                  End time
                </label>
                <div className="relative">
                  <select
                    id="req-end"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full appearance-none bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:outline-none rounded-lg px-3.5 py-2.5 pr-8 text-[13px] text-[#1F2922] tabular-nums cursor-pointer"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5E6860] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Location Toggle + Input */}
            <div className="mt-5">
              <p className="text-[12px] font-semibold text-[#1F2922] mb-2">Location</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setLocationType('campus');
                      if (locationDetail === 'Video call link (shared on accept)') {
                        setLocationDetail('Main Library · Quiet Room 2');
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-[12.5px] font-medium border transition-colors cursor-pointer ${
                      locationType === 'campus'
                        ? 'bg-[#DCE9C6] border-[#C5D8A8] text-[#1D5639]'
                        : 'bg-[#F7F7F3] border-[#DFE2D9] text-[#5E6860] hover:text-[#1F2922]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        locationType === 'campus'
                          ? 'bg-[#1D5639]'
                          : 'border border-[#8B958D]'
                      }`}
                    />
                    <span>On campus</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLocationType('online');
                      if (locationDetail === 'Main Library · Quiet Room 2') {
                        setLocationDetail('Video call link (shared on accept)');
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-[12.5px] font-medium border transition-colors cursor-pointer ${
                      locationType === 'online'
                        ? 'bg-[#DCE9C6] border-[#C5D8A8] text-[#1D5639]'
                        : 'bg-[#F7F7F3] border-[#DFE2D9] text-[#5E6860] hover:text-[#1F2922]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        locationType === 'online'
                          ? 'bg-[#1D5639]'
                          : 'border border-[#8B958D]'
                      }`}
                    />
                    <span>Online</span>
                  </button>
                </div>

                <input
                  type="text"
                  aria-label="Study location details"
                  value={locationDetail}
                  onChange={(e) => setLocationDetail(e.target.value)}
                  placeholder={
                    locationType === 'campus'
                      ? 'e.g., Main Library · Quiet Room 2'
                      : 'e.g., Campus Zoom / Google Meet'
                  }
                  className="flex-1 bg-[#F7F7F3] border border-[#DFE2D9] focus:border-[#1D5639] focus:bg-white focus:outline-none rounded-lg px-3.5 py-2.5 text-[13px] text-[#1F2922] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right Live Preview Column */}
          <aside className="lg:col-span-4 space-y-4">
            {/* Live Summary Card */}
            <div className="bg-white border border-[#E3E5DC] rounded-2xl p-6">
              <p className="text-[10px] font-bold tracking-[0.07em] uppercase text-[#646E66]">
                YOUR STUDY PARTNER
              </p>

              <div className="mt-3.5 flex items-center gap-3.5">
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

              <div className="border-t border-[#ECEEE7] my-5" />

              <h4 className="font-editorial text-[24px] leading-[1.2] text-[#1F2922] font-normal">
                {title.trim() || 'Untitled study session'}
              </h4>
              <p className="mt-1.5 text-[12px] text-[#646E66]">
                {selectedCourseObj.code} · {topic}
              </p>

              <div className="mt-4 space-y-1 text-[13px] text-[#2F3A32] tabular-nums">
                <p>{selectedDateObj.label}</p>
                <p>
                  {formattedRange} · {durationMinutes} minutes
                </p>
                <p className="text-[#5E6860]">{locationDetail}</p>
              </div>

              <div className="mt-5">
                <span className="inline-flex items-center gap-1.5 bg-[#DCE9C6] text-[#1D5639] text-[11.5px] font-medium px-3 py-1.5 rounded-md">
                  <Check className="w-3.5 h-3.5" />
                  <span>You&apos;re both available</span>
                </span>
              </div>
            </div>

            {/* Proposal Disclaimer Card */}
            <div className="bg-[#EFF2EA] border border-[#E3E6DC] rounded-2xl p-6">
              <h3 className="text-[15px] font-semibold text-[#1F2922]">
                A proposal, not a commitment.
              </h3>
              <p className="mt-2 text-[12.5px] leading-[1.55] text-[#5E6860]">
                {partner.firstName} can accept, decline, or suggest a new time. Once
                accepted, your session will appear in Upcoming.
              </p>
              <p className="mt-4 text-[11px] text-[#788279]">
                Campus time (EST) · Only visible to {partner.firstName}
              </p>
            </div>
          </aside>
        </div>

        {/* Bottom Footer Action Bar */}
        <div className="mt-7 pt-5 border-t border-[#E6E8E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[#646E66]">
            Save a little time for introductions, too.
          </p>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={onBack}
              className="bg-white hover:bg-[#F5F7F2] border border-[#D8DDD4] text-[#1F2922] text-[13px] font-medium px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#1E5638] hover:bg-[#16422B] text-white text-[13px] font-medium px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              <span>Send study proposal</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}