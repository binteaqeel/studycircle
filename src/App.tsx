import { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { STUDY_PARTNERS } from './data/partners';
import { INITIAL_SESSIONS } from './data/sessions';
import {
  ProposalPrefill,
  ScreenId,
  StudyPartner,
  StudySessionItem,
} from './types/study';
import { Navbar } from './components/Navbar';
import { AuthScreen } from './screens/AuthScreen';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { StudentProfileScreen } from './screens/StudentProfileScreen';
import { BuildRequestScreen } from './screens/BuildRequestScreen';
import { SessionsScreen } from './screens/SessionsScreen';
import { HistoryScreen } from './screens/HistoryScreen';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [userName, setUserName] = useState('Alex Morgan');
  const [selectedPartnerId, setSelectedPartnerId] = useState('maya-chen');
  const [sessions, setSessions] = useState<StudySessionItem[]>(INITIAL_SESSIONS);
  const [proposalPrefill, setProposalPrefill] = useState<ProposalPrefill | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen, selectedPartnerId]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const selectedPartner =
    STUDY_PARTNERS.find((p) => p.id === selectedPartnerId) ?? STUDY_PARTNERS[0];

  const invitedPartnerIds = sessions
    .filter((s) => s.status === 'sent' || s.status === 'upcoming')
    .map((s) => s.partnerId);

  function handleAuthSuccess(name: string) {
    setUserName(name);
    setScreen('discover');
    setToastMessage(`Signed in as ${name}. Welcome to StudyCircle.`);
  }

  function handleViewProfile(partnerId: string) {
    setSelectedPartnerId(partnerId);
    setScreen('profile');
  }

  function handleOpenProposalBuilder(
    partner: StudyPartner,
    selectedBlockLabel?: string
  ) {
    setSelectedPartnerId(partner.id);
    if (selectedBlockLabel) {
      // Example: "TUE 24 (2:00–5:00 PM)"
      const dayMatch = selectedBlockLabel.match(/^([A-Z]+)\s+(\d+)/);
      const dayShort = dayMatch ? dayMatch[1] : 'TUE';
      const dateMap: Record<string, string> = {
        MON: 'Mon, Nov 23, 2026',
        TUE: 'Tue, Nov 24, 2026',
        WED: 'Wed, Nov 25, 2026',
        THU: 'Thu, Nov 26, 2026',
        FRI: 'Fri, Nov 27, 2026',
      };
      setProposalPrefill({
        courseCode: partner.primaryCourseCode,
        topic: partner.sharedCourses[0]?.needsHelp || partner.topics[0],
        title: `Let's work through ${
          partner.sharedCourses[0]?.needsHelp || partner.primaryCourseName
        }`,
        dateShort: dateMap[dayShort] || 'Tue, Nov 24, 2026',
      });
    } else {
      setProposalPrefill(null);
    }
    setScreen('build-request');
  }

  function handleSubmitProposal(newSession: StudySessionItem) {
    setSessions((prev) => [newSession, ...prev]);
    setProposalPrefill(null);
    setScreen('sessions');
    setToastMessage(`Study proposal sent to ${selectedPartner.name}.`);
  }

  function handleAcceptIncoming(sessionId: string) {
    const target = sessions.find((s) => s.id === sessionId);
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: 'upcoming' } : s))
    );
    const partner = STUDY_PARTNERS.find((p) => p.id === target?.partnerId);
    setToastMessage(
      `Accepted ${partner ? partner.firstName + "'s" : 'the'} study invite! Added to Upcoming.`
    );
  }

  function handleDeclineIncoming(sessionId: string) {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    setToastMessage('Study invitation declined.');
  }

  function handleReschedule(session: StudySessionItem) {
    setSelectedPartnerId(session.partnerId);
    setProposalPrefill({
      courseCode: session.courseCode,
      topic: session.topic,
      title: session.title,
      agenda: session.agenda,
      locationType: session.locationType,
      locationDetail: session.locationDetail,
    });
    setScreen('build-request');
  }

  function handleCancelSent(sessionId: string) {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    setToastMessage('Study proposal withdrawn.');
  }

  function handleStudyAgain(session: StudySessionItem) {
    setSelectedPartnerId(session.partnerId);
    setProposalPrefill({
      courseCode: session.courseCode,
      topic: session.topic,
      title: session.title,
      agenda: session.agenda,
      locationType: session.locationType,
      locationDetail: session.locationDetail,
    });
    setScreen('build-request');
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1F2922]">
      <Navbar
        screen={screen}
        userName={userName}
        onNavigate={(nextScreen) => {
          if (nextScreen === 'profile') {
            setSelectedPartnerId('maya-chen');
          }
          setScreen(nextScreen);
        }}
      />

      {screen === 'welcome' && (
        <AuthScreen
          mode="welcome"
          onSwitchMode={(mode) => setScreen(mode)}
          onSuccess={handleAuthSuccess}
          onInfoNotice={(msg) => setToastMessage(msg)}
        />
      )}

      {screen === 'signin' && (
        <AuthScreen
          mode="signin"
          onSwitchMode={(mode) => setScreen(mode)}
          onSuccess={handleAuthSuccess}
          onInfoNotice={(msg) => setToastMessage(msg)}
        />
      )}

      {screen === 'discover' && (
        <DiscoverScreen
          partners={STUDY_PARTNERS}
          invitedPartnerIds={invitedPartnerIds}
          onViewProfile={handleViewProfile}
          onInvitePartner={(partner) => handleOpenProposalBuilder(partner)}
        />
      )}

      {screen === 'profile' && (
        <StudentProfileScreen
          partner={selectedPartner}
          isInvited={invitedPartnerIds.includes(selectedPartner.id)}
          onBack={() => setScreen('discover')}
          onInvite={handleOpenProposalBuilder}
        />
      )}

      {screen === 'build-request' && (
        <BuildRequestScreen
          partner={selectedPartner}
          prefill={proposalPrefill}
          onBack={() => setScreen('profile')}
          onSubmitProposal={handleSubmitProposal}
        />
      )}

      {screen === 'sessions' && (
        <SessionsScreen
          sessions={sessions}
          partners={STUDY_PARTNERS}
          onFindPartner={() => setScreen('discover')}
          onAcceptIncoming={handleAcceptIncoming}
          onDeclineIncoming={handleDeclineIncoming}
          onReschedule={handleReschedule}
          onCancelSent={handleCancelSent}
          onInfoNotice={(msg) => setToastMessage(msg)}
        />
      )}

      {screen === 'history' && (
        <HistoryScreen
          completedSessions={sessions.filter((s) => s.status === 'completed')}
          partners={STUDY_PARTNERS}
          onStudyAgain={handleStudyAgain}
        />
      )}

      {/* Lightweight Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-[#1F2922] text-white text-[13px] px-4 py-3 rounded-xl shadow-lg max-w-sm"
        >
          <Check className="w-4 h-4 text-[#DCE9C6] shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage(null)}
            className="text-white/70 hover:text-white ml-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}