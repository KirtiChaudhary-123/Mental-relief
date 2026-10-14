/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewTab, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AuraChatbot } from './components/AuraChatbot';
import { ClinicalAssessment } from './components/ClinicalAssessment';
import { DailyRoutines } from './components/DailyRoutines';
import { PlansPage } from './components/PlansPage';
import { AboutPage } from './components/AboutPage';
import { AuthRequiredCard } from './components/AuthRequiredCard';
import { BoxBreathingModal } from './components/BoxBreathingModal';
import { ArtworkModal } from './components/ArtworkModal';
import { CrisisModal } from './components/CrisisModal';
import { AuthModal } from './components/AuthModal';
import { NotificationModal } from './components/NotificationModal';
import { Footer } from './components/Footer';
import { Bot } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewTab>('home');
  const [pendingView, setPendingView] = useState<ViewTab | null>(null);
  const [privacyBlur, setPrivacyBlur] = useState<boolean>(false);
  
  // Modals
  const [isCrisisOpen, setIsCrisisOpen] = useState(false);
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const [isArtworkOpen, setIsArtworkOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState<number>(() => {
    return parseInt(localStorage.getItem('mental_relief_unread_notifications_count') || '0', 10);
  });
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  // Key to ensure chatbot ALWAYS restarts fresh from the beginning upon sign in / sign out
  const [chatInstanceKey, setChatInstanceKey] = useState<number>(() => Date.now());

  // Listen for real payment events to update badge in real time
  React.useEffect(() => {
    const handleNewNotif = () => {
      setUnreadNotificationsCount(prev => prev + 1);
    };
    window.addEventListener('new_payment_notification', handleNewNotif);
    return () => window.removeEventListener('new_payment_notification', handleNewNotif);
  }, []);

  // User auth state: persistent in localStorage
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('mental_relief_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleSetUser = (u: UserProfile) => {
    setUser(u);
    localStorage.setItem('mental_relief_user', JSON.stringify(u));
    // Clear old chat cache and reset timer to 5 minutes so new chat starts from the beginning
    const userEmailKey = encodeURIComponent((u.email || u.uid || 'guest').toLowerCase().trim());
    localStorage.removeItem(`aura_email_chats_${userEmailKey}`);
    localStorage.setItem(`aura_email_timer_5min_${userEmailKey}`, '300');
    // Force chatbot to restart fresh from step 1
    setChatInstanceKey(Date.now());
    if (pendingView) {
      setCurrentView(pendingView);
      setPendingView(null);
    }
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('mental_relief_user');
    // Reset chatbot session instance key on sign out as well
    setChatInstanceKey(Date.now());
    setCurrentView('home');
  };

  const handleNavigate = (view: ViewTab) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // If not authenticated and navigating to protected clinical services, trigger login modal
    if (!user && (view === 'chat' || view === 'assessment' || view === 'routine' || view === 'dashboard')) {
      setPendingView(view);
      handleOpenAuth('signin');
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-stone-50 text-stone-800 antialiased selection:bg-teal-100 selection:text-teal-900 w-full max-w-full overflow-x-hidden ${privacyBlur ? 'select-none' : ''}`}>
      
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenCrisis={() => setIsCrisisOpen(true)}
        privacyBlur={privacyBlur}
        onTogglePrivacyBlur={() => setPrivacyBlur(!privacyBlur)}
        user={user}
        onOpenAuth={handleOpenAuth}
        onSignOut={handleSignOut}
        onOpenNotifications={() => {
          setIsNotificationOpen(true);
          setUnreadNotificationsCount(0);
          localStorage.setItem('mental_relief_unread_notifications_count', '0');
        }}
        unreadNotificationsCount={unreadNotificationsCount}
      />

      {/* Main Content Router */}
      <main className="flex-1 w-full max-w-full">
        {currentView === 'home' && (
          <HeroSection
            onNavigate={handleNavigate}
            onOpenBreathingModal={() => setIsBreathingOpen(true)}
            onOpenArtworkModal={() => setIsArtworkOpen(true)}
            user={user}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {currentView === 'chat' && (
          <div className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full animate-fade-in">
            {user ? (
              <AuraChatbot
                key={`aura_chat_${user.email}_${chatInstanceKey}`}
                user={user}
                onOpenCrisis={() => setIsCrisisOpen(true)}
                onNavigateHome={() => handleNavigate('home')}
                onNavigatePlans={() => handleNavigate('plans')}
              />
            ) : (
              <AuthRequiredCard
                service="chat"
                onOpenAuth={handleOpenAuth}
                onNavigateHome={() => handleNavigate('home')}
              />
            )}
          </div>
        )}

        {currentView === 'assessment' && (
          <div className="animate-fade-in">
            {user ? (
              <ClinicalAssessment
                onNavigate={handleNavigate}
                onOpenCrisis={() => setIsCrisisOpen(true)}
              />
            ) : (
              <AuthRequiredCard
                service="assessment"
                onOpenAuth={handleOpenAuth}
                onNavigateHome={() => handleNavigate('home')}
              />
            )}
          </div>
        )}

        {(currentView === 'routine' || currentView === 'dashboard') && (
          <div className="animate-fade-in">
            {user ? (
              <DailyRoutines
                onNavigate={handleNavigate}
              />
            ) : (
              <AuthRequiredCard
                service={currentView}
                onOpenAuth={handleOpenAuth}
                onNavigateHome={() => handleNavigate('home')}
              />
            )}
          </div>
        )}

        {currentView === 'plans' && (
          <PlansPage
            onNavigate={handleNavigate}
            userEmail={user?.email}
            onPlanActivated={() => {
              if (user) {
                const updated = {
                  ...user,
                  plan: 'pro_3_months_offer' as const,
                  planStatus: 'active' as const
                };
                setUser(updated);
                localStorage.setItem('mental_relief_user', JSON.stringify(updated));
              }
              setChatInstanceKey(Date.now());
            }}
          />
        )}

        {currentView === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Floating Action Trigger for AI Therapist if not currently on chat screen */}
      {currentView !== 'chat' && (
        <div className="fixed bottom-6 right-6 z-30">
          <button
            type="button"
            onClick={() => handleNavigate('chat')}
            className="flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-teal-800 to-emerald-700 hover:from-teal-900 hover:to-emerald-800 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
            title="Chat with Aura (AI Therapist)"
          >
            <div className="relative">
              <Bot className="w-5 h-5 text-teal-100" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-teal-800 animate-pulse" />
            </div>
            <span className="text-xs font-bold tracking-wide">
              Aura AI Therapist
            </span>
          </button>
        </div>
      )}

      {/* Modals */}
      <BoxBreathingModal
        isOpen={isBreathingOpen}
        onClose={() => setIsBreathingOpen(false)}
      />

      <ArtworkModal
        isOpen={isArtworkOpen}
        onClose={() => setIsArtworkOpen(false)}
      />

      <CrisisModal
        isOpen={isCrisisOpen}
        onClose={() => setIsCrisisOpen(false)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleSetUser}
      />

      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenCrisis={() => setIsCrisisOpen(true)}
      />
    </div>
  );
}
