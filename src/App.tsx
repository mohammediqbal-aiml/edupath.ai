import { useEffect, useState } from 'react';
import { CtaSection } from './components/CtaSection';
import { DashboardPreviewSection } from './components/DashboardPreviewSection';
import { FeaturePreviewModal } from './components/FeaturePreviewModal';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { InfoModal } from './components/InfoModal';
import { Navbar } from './components/Navbar';
import { WhyChooseSection } from './components/WhyChooseSection';
import { EduPathProvider, useEduPath } from './context/EduPathContext';
import { FEATURES, FeatureItem, InfoModalTopic } from './data/landingData';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { OnboardingPage } from './pages/OnboardingPage';

function HomeLandingPage() {
  const { navigate } = useEduPath();
  const [activeFeaturePreview, setActiveFeaturePreview] = useState<FeatureItem | null>(null);
  const [highlightedFeatureId, setHighlightedFeatureId] = useState<string | null>(null);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveFeaturePreview(null);
        setInfoTopic(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleExploreFeatures = () => {
    const featuresEl = document.getElementById('features');
    if (featuresEl) {
      featuresEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavSelectFeature = (featureId: string) => {
    setHighlightedFeatureId(featureId);
    const matched = FEATURES.find((f) => f.id === featureId);
    if (matched) {
      setHighlightedFeatureId(matched.id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1120]">
      <Navbar
        onOpenAuth={(mode) => navigate(mode === 'login' ? '/login' : '/register')}
        onSelectFeature={handleNavSelectFeature}
      />

      <main className="flex-1">
        <HeroSection
          onStartLearning={() => navigate('/register')}
          onExploreFeatures={handleExploreFeatures}
        />

        <FeaturesSection
          selectedFeatureId={highlightedFeatureId}
          onSelectFeature={(feature) => {
            setHighlightedFeatureId(feature.id);
            setActiveFeaturePreview(feature);
          }}
        />

        <HowItWorksSection onStartJourney={() => navigate('/register')} />

        <DashboardPreviewSection />

        <WhyChooseSection />

        <CtaSection onStartJourney={() => navigate('/register')} />
      </main>

      <Footer onOpenInfo={(topic) => setInfoTopic(topic)} />

      {activeFeaturePreview && (
        <FeaturePreviewModal
          feature={activeFeaturePreview}
          onClose={() => setActiveFeaturePreview(null)}
          onStartLearning={() => navigate('/register')}
        />
      )}

      {infoTopic && <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />}
    </div>
  );
}

function AppRouter() {
  const { currentRoute } = useEduPath();

  if (currentRoute === '/login') {
    return <AuthPage key="login" initialMode="login" />;
  }

  if (currentRoute === '/register') {
    return <AuthPage key="register" initialMode="register" />;
  }

  if (currentRoute === '/onboarding') {
    return <OnboardingPage />;
  }

  if (currentRoute.startsWith('/dashboard')) {
    return <DashboardPage />;
  }

  return <HomeLandingPage />;
}

export default function App() {
  return (
    <EduPathProvider>
      <AppRouter />
    </EduPathProvider>
  );
}
