import { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { STUDY_PARTNERS } from './data/partners';
import { ScreenId, StudyPartner } from './types/study';
import { Navbar } from './components/Navbar';
import { AuthScreen } from './screens/AuthScreen';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { StudentProfileScreen } from './screens/StudentProfileScreen';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [userName, setUserName] = useState('Alex Morgan');
  const [selectedPartnerId, setSelectedPartnerId] = useState('maya-chen');
  const [invitedPartnerIds, setInvitedPartnerIds] = useState<string[]>([]);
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

  function handleAuthSuccess(name: string) {
    setUserName(name);
    setScreen('discover');
    setToastMessage(`Signed in as ${name}. Welcome to StudyCircle.`);
  }

  function handleViewProfile(partnerId: string) {
    setSelectedPartnerId(partnerId);
    setScreen('profile');
  }

  function handleInvitePartner(partner: StudyPartner, selectedBlockLabel?: string) {
    const alreadyInvited = invitedPartnerIds.includes(partner.id);
    if (alreadyInvited) {
      setInvitedPartnerIds((prev) => prev.filter((id) => id !== partner.id));
      setToastMessage(`Removed study invitation for ${partner.name}.`);
    } else {
      setInvitedPartnerIds((prev) => [...prev, partner.id]);
      setToastMessage(
        selectedBlockLabel
          ? `Study invite sent to ${partner.name} for ${selectedBlockLabel}.`
          : `Study invite sent to ${partner.name}.`
      );
    }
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
        onInfoNotice={(msg) => setToastMessage(msg)}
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
          onInvitePartner={(partner) => handleInvitePartner(partner)}
        />
      )}

      {screen === 'profile' && (
        <StudentProfileScreen
          partner={selectedPartner}
          isInvited={invitedPartnerIds.includes(selectedPartner.id)}
          onBack={() => setScreen('discover')}
          onInvite={handleInvitePartner}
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
