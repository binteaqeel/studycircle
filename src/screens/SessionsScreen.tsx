import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { StudyPartner, StudySessionItem } from '../types/study';
import { Avatar } from '../components/Avatar';

interface SessionsScreenProps {
  sessions: StudySessionItem[];
  partners: StudyPartner[];
  onFindPartner: () => void;
  onAcceptIncoming: (sessionId: string) => void;
  onDeclineIncoming: (sessionId: string) => void;
  onReschedule: (session: StudySessionItem) => void;
  onCancelSent: (sessionId: string) => void;
  onInfoNotice: (message: string) => void;
}

type SessionTab = 'incoming' | 'sent' | 'upcoming';

export function SessionsScreen({
  sessions,
  partners,
  onFindPartner,
  onAcceptIncoming,
  onDeclineIncoming,
  onReschedule,
  onCancelSent,
  onInfoNotice,
}: SessionsScreenProps) {
  const [activeTab, setActiveTab] = useState<SessionTab>('incoming');

  const incomingList = sessions.filter((s) => s.status === 'incoming');
  const sentList = sessions.filter((s) => s.status === 'sent');
  const upcomingList = sessions.filter((s) => s.status === 'upcoming');

  const featuredUpcoming = upcomingList[0];
  const featuredSent = sentList[0];

  function getPartner(partnerId: string): StudyPartner {
    return partners.find((p) => p.id === partnerId) ?? partners[0];
  }

  return (
    <main className="max-w-[1280px] mx-auto px-6 sm:px-10 py-8 lg:py-10">
      {/* Hero Header Band */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#1D5639]">
            GOOD PLANS. GREAT COMPANY.
          </p>
          <h1
            className="font-editorial text-[34px] sm:text-[42px] leading-[1.15] font-normal text-[#1F2922] mt-2"
            style={{ textWrap: 'balance' }}
          >
            Your next chapter of progress.
          </h1>
          <p className="mt-2.5 text-[15px] text-[#5E6860]">
            A home for every invite, shared agenda, and upcoming session.
          </p>
        </div>

        <button
          type="button"
          onClick={onFindPartner}
          className="inline-flex items-center gap-1.5 bg-[#1E5638] hover:bg-[#16422B] text-white text-[13px] font-medium px-4 py-2.5 rounded-lg whitespace-nowrap self-start sm:self-auto transition-colors cursor-pointer"
        >
          <span>Find a study partner</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Sub-Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Session categories"
        className="mt-8 border-b border-[#E6E8E1] flex items-center gap-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'incoming'}
          onClick={() => setActiveTab('incoming')}
          className={`pb-3.5 text-[14px] border-b-2 transition-colors cursor-pointer tabular-nums ${
            activeTab === 'incoming'
              ? 'border-[#1D5639] text-[#1F2922] font-semibold'
              : 'border-transparent text-[#5E6860] hover:text-[#1F2922] font-medium'
          }`}
        >
          Incoming <span className="ml-1">{incomingList.length}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'sent'}
          onClick={() => setActiveTab('sent')}
          className={`pb-3.5 text-[14px] border-b-2 transition-colors cursor-pointer tabular-nums ${
            activeTab === 'sent'
              ? 'border-[#1D5639] text-[#1F2922] font-semibold'
              : 'border-transparent text-[#5E6860] hover:text-[#1F2922] font-medium'
          }`}
        >
          Sent <span className="ml-1">{sentList.length}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'upcoming'}
          onClick={() => setActiveTab('upcoming')}
          className={`pb-3.5 text-[14px] border-b-2 transition-colors cursor-pointer tabular-nums ${
            activeTab === 'upcoming'
              ? 'border-[#1D5639] text-[#1F2922] font-semibold'
              : 'border-transparent text-[#5E6860] hover:text-[#1F2922] font-medium'
          }`}
        >
          Upcoming <span className="ml-1">{upcomingList.length}</span>
        </button>
      </div>

      {/* Main 2-Column Content */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left List Column */}
        <section className="lg:col-span-8">
          <p className="text-[12.5px] text-[#646E66] mb-4">
            {activeTab === 'incoming' &&
              (incomingList.length === 0
                ? 'No pending invitations right now.'
                : `${
                    incomingList.length === 2
                      ? 'Two invitations'
                      : `${incomingList.length} invitation${
                          incomingList.length === 1 ? '' : 's'
                        }`
                  }, a few new possibilities.`)}
            {activeTab === 'sent' &&
              'Proposals waiting for your study partner to confirm.'}
            {activeTab === 'upcoming' &&
              'Confirmed sessions on your campus schedule.'}
          </p>

          {/* INCOMING TAB */}
          {activeTab === 'incoming' && (
            <div className="space-y-4">
              {incomingList.length === 0 ? (
                <div className="bg-white border border-[#E3E5DC] rounded-2xl p-8 text-center">
                  <p className="font-editorial text-[22px] text-[#1F2922]">
                    All caught up on incoming requests.
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#5E6860]">
                    Browse Discover to propose a new session with a classmate.
                  </p>
                </div>
              ) : (
                incomingList.map((item) => {
                  const partner = getPartner(item.partnerId);
                  return (
                    <article
                      key={item.id}
                      className="bg-white border border-[#E3E5DC] rounded-2xl p-6"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <Avatar
                            src={partner.avatarUrl}
                            name={partner.name}
                            initials={partner.initials}
                            bgColor={partner.avatarBg}
                            textColor={partner.avatarText}
                          />
                          <div>
                            <h2 className="text-[15px] font-semibold text-[#1F2922]">
                              {partner.name}
                            </h2>
                            <p className="text-[12px] text-[#646E66]">
                              Wants to study with you
                            </p>
                          </div>
                        </div>

                        {item.timeAgo && (
                          <span className="text-[11.5px] text-[#788279] whitespace-nowrap">
                            {item.timeAgo}
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial text-[24px] leading-snug text-[#1F2922] font-normal mt-4">
                        {item.title}
                      </h3>

                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <span className="bg-[#EBF0E6] text-[#2B4C35] text-[11.5px] font-medium px-2.5 py-1 rounded-md">
                          {item.courseCode} · {item.courseName}
                        </span>
                        <span className="text-[12.5px] font-medium text-[#1F2922] tabular-nums">
                          {item.dateShort} · {item.timeRange}
                        </span>
                      </div>

                      <p className="mt-3 text-[12.5px] text-[#5E6860]">
                        {item.locationType === 'online'
                          ? `Online · ${item.locationDetail}`
                          : item.locationDetail}
                      </p>

                      <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <p className="text-[13px] text-[#5E6860] leading-relaxed max-w-lg">
                          {item.agenda}
                        </p>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onDeclineIncoming(item.id)}
                            className="bg-white hover:bg-[#F5F7F2] border border-[#D8DDD4] text-[#1F2922] text-[12.5px] font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                          >
                            Decline
                          </button>
                          <button
                            type="button"
                            onClick={() => onReschedule(item)}
                            className="bg-white hover:bg-[#F5F7F2] border border-[#D8DDD4] text-[#1F2922] text-[12.5px] font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            onClick={() => onAcceptIncoming(item.id)}
                            className="bg-[#1E5638] hover:bg-[#16422B] text-white text-[12.5px] font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                          >
                            Accept
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {/* SENT TAB */}
          {activeTab === 'sent' && (
            <div className="space-y-4">
              {sentList.length === 0 ? (
                <div className="bg-white border border-[#E3E5DC] rounded-2xl p-8 text-center">
                  <p className="font-editorial text-[22px] text-[#1F2922]">
                    No pending sent proposals.
                  </p>
                </div>
              ) : (
                sentList.map((item) => {
                  const partner = getPartner(item.partnerId);
                  return (
                    <article
                      key={item.id}
                      className="bg-white border border-[#E3E5DC] rounded-2xl p-6"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <Avatar
                            src={partner.avatarUrl}
                            name={partner.name}
                            initials={partner.initials}
                            bgColor={partner.avatarBg}
                            textColor={partner.avatarText}
                          />
                          <div>
                            <h2 className="text-[15px] font-semibold text-[#1F2922]">
                              {partner.name}
                            </h2>
                            <p className="text-[12px] text-[#646E66]">
                              {partner.year} · {partner.major}
                            </p>
                          </div>
                        </div>
                        <span className="bg-[#F3EAD8] text-[#6B532C] text-[11.5px] font-medium px-3 py-1 rounded-md">
                          Pending reply
                        </span>
                      </div>

                      <h3 className="font-editorial text-[24px] leading-snug text-[#1F2922] font-normal mt-4">
                        {item.title}
                      </h3>

                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <span className="bg-[#EBF0E6] text-[#2B4C35] text-[11.5px] font-medium px-2.5 py-1 rounded-md">
                          {item.courseCode} · {item.courseName}
                        </span>
                        <span className="text-[12.5px] font-medium text-[#1F2922] tabular-nums">
                          {item.dateShort} · {item.timeRange}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-[12.5px] text-[#5E6860]">
                          {item.locationDetail}
                        </p>
                        <button
                          type="button"
                          onClick={() => onCancelSent(item.id)}
                          className="text-[12.5px] font-medium text-[#646E66] hover:text-[#1F2922] underline cursor-pointer self-start sm:self-auto"
                        >
                          Withdraw proposal
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}

          {/* UPCOMING TAB */}
          {activeTab === 'upcoming' && (
            <div className="space-y-4">
              {upcomingList.map((item) => {
                const partner = getPartner(item.partnerId);
                return (
                  <article
                    key={item.id}
                    className="bg-white border border-[#E3E5DC] rounded-2xl p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <Avatar
                          src={partner.avatarUrl}
                          name={partner.name}
                          initials={partner.initials}
                          bgColor={partner.avatarBg}
                          textColor={partner.avatarText}
                        />
                        <div>
                          <h2 className="text-[15px] font-semibold text-[#1F2922]">
                            {partner.name}
                          </h2>
                          <p className="text-[12px] text-[#646E66]">
                            {partner.year} · {partner.major}
                          </p>
                        </div>
                      </div>
                      <span className="bg-[#DCE9C6] text-[#1D5639] text-[11.5px] font-medium px-3 py-1 rounded-md">
                        Confirmed
                      </span>
                    </div>

                    <h3 className="font-editorial text-[24px] leading-snug text-[#1F2922] font-normal mt-4">
                      {item.title}
                    </h3>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3">
                      <span className="bg-[#EBF0E6] text-[#2B4C35] text-[11.5px] font-medium px-2.5 py-1 rounded-md">
                        {item.courseCode} · {item.courseName}
                      </span>
                      <span className="text-[12.5px] font-medium text-[#1F2922] tabular-nums">
                        {item.dateShort} · {item.timeRange}
                      </span>
                    </div>

                    <p className="mt-3 text-[12.5px] text-[#5E6860]">
                      {item.locationDetail}
                    </p>
                    <p className="mt-2 text-[13px] text-[#5E6860]">{item.agenda}</p>
                  </article>
                );
              })}
            </div>
          )}

          <p className="mt-6 text-[12px] text-[#646E66]">
            Plans change. A quick reschedule keeps everyone on the same page.
          </p>
        </section>

        {/* Right Sidebar Cards */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Dark Forest Green ON YOUR CALENDAR Card */}
          {featuredUpcoming && (
            <div className="bg-[#1D5639] text-white rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-[0.07em] uppercase text-[#C9DEC9]">
                  ON YOUR CALENDAR
                </span>
                <span className="bg-[#DCE9C6] text-[#1D5639] text-[11px] font-semibold px-2.5 py-1 rounded-md">
                  Confirmed
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3.5">
                <span className="font-editorial text-[42px] leading-none text-white tabular-nums">
                  {featuredUpcoming.dayBigNum || '25'}
                </span>
                <div className="text-[10.5px] font-semibold tracking-[0.05em] uppercase text-[#C9DEC9] leading-snug whitespace-pre-line">
                  {featuredUpcoming.dayHeader || 'WEDNESDAY\nNOVEMBER 2026'}
                </div>
              </div>

              <h3 className="font-editorial text-[24px] leading-snug text-white font-normal mt-4">
                {featuredUpcoming.title}
              </h3>
              <p className="mt-1 text-[12px] text-[#C9DEC9]">
                {featuredUpcoming.courseCode} · {featuredUpcoming.courseName}
              </p>

              {(() => {
                const upPartner = getPartner(featuredUpcoming.partnerId);
                return (
                  <div className="mt-4 flex items-center gap-2.5">
                    <Avatar
                      src={upPartner.avatarUrl}
                      name={upPartner.name}
                      initials={upPartner.initials}
                      bgColor={upPartner.avatarBg}
                      textColor={upPartner.avatarText}
                      sizeClass="w-8 h-8"
                      textSizeClass="text-xs"
                    />
                    <span className="text-[13px] text-white">
                      With {upPartner.name}
                    </span>
                  </div>
                );
              })()}

              <p className="mt-4 text-[12px] text-[#DFECE0] tabular-nums">
                {featuredUpcoming.timeRange} · {featuredUpcoming.locationDetail}
              </p>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('upcoming');
                  onInfoNotice(`Agenda: ${featuredUpcoming.agenda}`);
                }}
                className="w-full mt-5 bg-white hover:bg-[#F5F7F2] text-[#1D5639] text-[13px] font-semibold py-2.5 px-4 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Review agenda</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* WAITING FOR A REPLY Card */}
          {featuredSent && (
            <div className="bg-white border border-[#E3E5DC] rounded-2xl p-6">
              <p className="text-[10px] font-bold tracking-[0.07em] uppercase text-[#646E66]">
                WAITING FOR A REPLY
              </p>

              {(() => {
                const sentPartner = getPartner(featuredSent.partnerId);
                return (
                  <div className="mt-3.5 flex items-center gap-3">
                    <Avatar
                      src={sentPartner.avatarUrl}
                      name={sentPartner.name}
                      initials={sentPartner.initials}
                      bgColor={sentPartner.avatarBg}
                      textColor={sentPartner.avatarText}
                      sizeClass="w-10 h-10"
                      textSizeClass="text-xs"
                    />
                    <span className="text-[14px] font-semibold text-[#1F2922]">
                      {sentPartner.name}
                    </span>
                  </div>
                );
              })()}

              <h3 className="font-editorial text-[21px] leading-snug text-[#1F2922] font-normal mt-4">
                {featuredSent.title}
              </h3>
              <p className="mt-1 text-[12px] text-[#646E66] tabular-nums">
                {featuredSent.dateShort} · {featuredSent.timeRange}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="bg-[#F3EAD8] text-[#6B532C] text-[11px] font-medium px-3 py-1 rounded-md">
                  Pending
                </span>

                <button
                  type="button"
                  onClick={() => setActiveTab('sent')}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D5639] hover:underline cursor-pointer"
                >
                  <span>View sent request</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}