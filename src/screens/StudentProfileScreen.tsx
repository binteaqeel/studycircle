import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { StudyPartner } from '../types/study';
import { Avatar } from '../components/Avatar';

interface StudentProfileScreenProps {
  partner: StudyPartner;
  isInvited: boolean;
  onBack: () => void;
  onInvite: (partner: StudyPartner, selectedBlockLabel?: string) => void;
}

export function StudentProfileScreen({
  partner,
  isInvited,
  onBack,
  onInvite,
}: StudentProfileScreenProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const openBlocks = partner.weeklyBlocks.filter((b) => b.timeRange !== null);
  const selectedBlock = partner.weeklyBlocks.find((b) => b.dayShort === selectedDay);

  return (
    <main className="max-w-[1280px] mx-auto px-6 sm:px-10 py-7 lg:py-9">
      {/* Back Navigation */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#1D5639] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to discovery</span>
      </button>

      {/* 2-Column Student Profile Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Profile Card */}
        <aside className="lg:col-span-4 bg-white border border-[#E3E5DC] rounded-2xl overflow-hidden">
          <div className="bg-[#DCE9C6] px-6 pt-5 pb-14">
            <p className="text-[10px] font-bold tracking-[0.06em] uppercase text-[#1D5639]">
              A GOOD STUDY DAY STARTS HERE.
            </p>
          </div>

          <div className="px-6 -mt-12 flex items-end justify-between gap-3">
            <div className="ring-4 ring-white rounded-full bg-white">
              <Avatar
                src={partner.avatarUrl}
                name={partner.name}
                initials={partner.initials}
                bgColor={partner.avatarBg}
                textColor={partner.avatarText}
                sizeClass="w-24 h-24"
                textSizeClass="text-2xl"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 bg-[#F4F6F0] border border-[#E2E6DC] text-[#1D5639] text-[12px] font-medium px-3 py-1.5 rounded-md mb-2 whitespace-nowrap">
              <Check className="w-3.5 h-3.5" />
              <span>Campus verified</span>
            </span>
          </div>

          <div className="p-6 pt-4">
            <h1 className="font-editorial text-[30px] leading-tight text-[#1F2922] font-normal">
              {partner.name}
            </h1>
            <p className="mt-1 text-[13px] text-[#5E6860]">
              {partner.year} · {partner.major}
            </p>
            <p className="mt-0.5 text-[13px] text-[#5E6860]">{partner.university}</p>

            <p className="mt-5 text-[14px] leading-[1.6] text-[#1F2922]">{partner.quote}</p>

            {/* Intent & Location Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="bg-[#EBF0E6] text-[#2B4C35] text-[12px] font-medium px-3 py-1.5 rounded-md whitespace-nowrap">
                {partner.intent}
              </span>
              <span className="bg-[#EBF0E6] text-[#2B4C35] text-[12px] font-medium px-3 py-1.5 rounded-md whitespace-nowrap">
                {partner.locationMode}
              </span>
            </div>

            <div className="border-t border-[#ECEEE7] my-5" />

            <div>
              <h2 className="text-[13px] font-semibold text-[#1F2922] mb-2.5">
                A little more about my study style
              </h2>
              <ul className="space-y-1.5 text-[13px] text-[#5E6860]">
                {partner.studyStyle.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onInvite(
                  partner,
                  selectedBlock?.timeRange
                    ? `${selectedBlock.dayShort} ${selectedBlock.dateNum} (${selectedBlock.timeRange})`
                    : undefined
                )
              }
              className={`w-full mt-6 text-[13px] font-medium py-3 px-4 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                isInvited
                  ? 'bg-[#EBF0E6] text-[#1D5639] hover:bg-[#DCE9C6]'
                  : 'bg-[#1E5638] hover:bg-[#16422B] text-white'
              }`}
            >
              {isInvited ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Study invite sent to {partner.firstName}</span>
                </>
              ) : (
                <>
                  <span>
                    Invite {partner.firstName} to study
                    {selectedBlock?.timeRange ? ` · ${selectedBlock.dayShort} ${selectedBlock.dateNum}` : ''}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>

            <p className="text-center text-[11.5px] text-[#646E66] mt-3">
              {partner.responseTime}
            </p>
          </div>
        </aside>

        {/* Right Syllabus & Availability Column */}
        <section className="lg:col-span-8">
          <h2
            className="font-editorial text-[32px] sm:text-[36px] leading-[1.15] font-normal text-[#1F2922]"
            style={{ textWrap: 'balance' }}
          >
            A familiar syllabus. A fresh perspective.
          </h2>
          <p className="mt-2 text-[14px] text-[#5E6860]">
            You share {partner.sharedCourses.length}{' '}
            {partner.sharedCourses.length === 1 ? 'course' : 'courses'} and{' '}
            {openBlocks.length} open study{' '}
            {openBlocks.length === 1 ? 'block' : 'blocks'}.
          </p>

          {/* Shared Courses Card */}
          <div className="mt-6 bg-white border border-[#E3E5DC] rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[17px] font-semibold text-[#1F2922]">
                What we&apos;re working on
              </h3>
              <span className="text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#1D5639] whitespace-nowrap">
                {partner.sharedCourses.length} SHARED{' '}
                {partner.sharedCourses.length === 1 ? 'COURSE' : 'COURSES'}
              </span>
            </div>

            <div className="mt-5 divide-y divide-[#ECEEE7]">
              {partner.sharedCourses.map((course) => (
                <div
                  key={course.code}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[10.5px] font-bold tracking-[0.04em] uppercase text-[#1D5639]">
                      {course.code}
                    </p>
                    <p className="text-[15px] font-semibold text-[#1F2922] mt-0.5">
                      {course.name}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <span className="bg-[#F3EAD8] text-[#6B532C] text-[12px] font-medium px-3 py-1.5 rounded-md">
                      Needs help · {course.needsHelp}
                    </span>
                    <span className="bg-[#EBF0E6] text-[#2B4C35] text-[12px] font-medium px-3 py-1.5 rounded-md">
                      Can help · {course.canHelp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Shared Availability Card */}
          <div className="mt-5 bg-white border border-[#E3E5DC] rounded-2xl p-6">
            <h3 className="text-[17px] font-semibold text-[#1F2922]">
              Find a time that works for both of you
            </h3>
            <p className="mt-1 text-[12px] text-[#646E66]">November 23–27, 2026</p>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {partner.weeklyBlocks.map((day) => {
                const isFree = day.timeRange !== null;
                const isSelected = selectedDay === day.dayShort;

                return (
                  <div
                    key={day.dayShort}
                    className={`rounded-xl p-3.5 flex flex-col justify-between min-h-[155px] border transition-colors ${
                      isFree
                        ? 'bg-[#F7F7F3] border-[#E3E5DC]'
                        : 'bg-[#F7F7F3] border-[#ECEEE7]'
                    }`}
                  >
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.06em] uppercase text-[#646E66]">
                        {day.dayShort}
                      </p>
                      <p className="text-[22px] font-semibold text-[#1F2922] tabular-nums mt-0.5">
                        {day.dateNum}
                      </p>
                    </div>

                    {isFree ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedDay((prev) =>
                            prev === day.dayShort ? null : day.dayShort
                          )
                        }
                        aria-pressed={isSelected}
                        className={`w-full text-left rounded-lg p-2.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#1D5639] text-white ring-2 ring-[#1D5639] ring-offset-1'
                            : 'bg-[#DCE9C6] hover:bg-[#D0E1B4] text-[#1F2922]'
                        }`}
                      >
                        <p
                          className={`text-[11px] font-semibold leading-snug tabular-nums ${
                            isSelected ? 'text-white' : 'text-[#1D5639]'
                          }`}
                        >
                          {day.timeRange}
                        </p>
                        <p
                          className={`text-[10.5px] mt-1 ${
                            isSelected ? 'text-[#DCE9C6]' : 'text-[#2B4C35]'
                          }`}
                        >
                          {isSelected ? 'Selected block' : day.note}
                        </p>
                      </button>
                    ) : (
                      <p className="text-[11px] text-[#788279] pb-1">{day.note}</p>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-[11.5px] text-[#646E66]">
              Times shown in campus time (EST). Choose a block when you send an invite.
            </p>
          </div>

          <p className="mt-4 text-[12px] text-[#646E66]">
            Thoughtful plans make better study sessions.
          </p>
        </section>
      </div>
    </main>
  );
}
