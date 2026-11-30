import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LandingPage } from '@/LandingPage';
import { Builder } from '@/Builder';
import { TermsPage } from '@/TermsPage';
import { PrivacyPage } from '@/PrivacyPage';
import { RefundsPage } from '@/RefundsPage';
import { setUpgraded } from '@/freemium';

type View = 'landing' | 'builder' | 'terms' | 'privacy' | 'refunds';

function currentPathView(): View {
  if (typeof window === 'undefined') return 'landing';
  switch (window.location.pathname) {
    case '/terms': return 'terms';
    case '/privacy': return 'privacy';
    case '/refunds': return 'refunds';
    default: return 'landing';
  }
}

export default function App() {
  const [view, setView] = useState<View>(() => {
    const pathView = currentPathView();
    if (pathView === 'landing' && typeof window !== 'undefined' && window.location.hash === '#builder') {
      return 'builder';
    }
    return pathView;
  });
  const [showUnlockedBanner, setShowUnlockedBanner] = useState(false);

  useEffect(() => {
    // Auto-unlock after returning from checkout with ?unlocked=true
    const params = new URLSearchParams(window.location.search);
    if (params.get('unlocked') === 'true') {
      setUpgraded();
      setShowUnlockedBanner(true);
      // Clean the URL so a refresh doesn't re-trigger the banner
      params.delete('unlocked');
      const qs = params.toString();
      window.history.replaceState(
        {}, '',
        window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash
      );
      setTimeout(() => setShowUnlockedBanner(false), 8000);
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      setView(currentPathView());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onHash = () => {
      setView(window.location.hash === '#builder' ? 'builder' : currentPathView());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (v: View) => {
    window.location.hash = v === 'builder' ? 'builder' : '';
    setView(v);
    window.scrollTo(0, 0);
  };

  if (view === 'terms') return <TermsPage />;
  if (view === 'privacy') return <PrivacyPage />;
  if (view === 'refunds') return <RefundsPage />;

  return (
    <>
      {showUnlockedBanner && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] no-print animate-fade-up">
          <div className="flex items-center gap-2.5 bg-emerald-600 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/30">
            <CheckCircle2 className="w-5 h-5" />
            Pro Access Unlocked! Enjoy unlimited proposals.
          </div>
        </div>
      )}
      {view === 'builder' ? (
        <Builder onBack={() => go('landing')} />
      ) : (
        <LandingPage onStart={() => go('builder')} />
      )}
    </>
  );
}
