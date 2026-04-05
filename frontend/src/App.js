import { useState } from "react";
import "@/App.css";
import { AnimatePresence } from "framer-motion";

// Components
import SplashScreen from "./components/SplashScreen";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import GlobalInvitation from "./components/GlobalInvitation";
import AboutSection from "./components/AboutSection";
import CommitteesSection from "./components/CommitteesSection";
import DelegatePackages from "./components/DelegatePackages";
import SocialEventsSection from "./components/SocialEventsSection";
import BenefitsSection from "./components/BenefitsSection";
import MediaSection from "./components/MediaSection";
import CertificatesSection from "./components/CertificatesSection";
import SafetySection from "./components/SafetySection";
import ExploreCultureSection from "./components/ExploreCultureSection";
import VenueSection from "./components/VenueSection";
import PartnersSection from "./components/PartnersSection";
import CollaborationSection from "./components/CollaborationSection";
import ApplySection from "./components/ApplySection";
import Footer from "./components/Footer";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleEnterSummit = () => {
    setShowSplash(false);
  };

  return (
    <div className="App" data-testid="app-container">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onEnter={handleEnterSummit} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <>
          <Navigation />
          <main>
            <HeroSection />
            <GlobalInvitation />
            <AboutSection />
            <CommitteesSection />
            <DelegatePackages />
            <SocialEventsSection />
            <BenefitsSection />
            <MediaSection />
            <CertificatesSection />
            <SafetySection />
            <ExploreCultureSection />
            <VenueSection />
            <PartnersSection />
            <CollaborationSection />
            <ApplySection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
