import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import AuthTab from './AuthTab';
import LandingNav from './LandingNav';
import LandingHero from './LandingHero';
import LandingFeatures from './LandingFeatures';
import LandingPricing from './LandingPricing';
import LandingFaq from './LandingFaq';
import LandingFooter from './LandingFooter';
import type { GymProfile, GymBranch, AdminUser, ConsumerPlan, SaaSPlan } from '../types';

interface LandingPageProps {
  onAuthSuccess: (
    user: { name: string; email: string },
    gymData?: {
      gymProfile: GymProfile;
      branches: GymBranch[];
      admins: AdminUser[];
      consumerPlans: ConsumerPlan[];
      currentPlan: SaaSPlan;
    }
  ) => void;
  currentUser: { name: string; email: string } | null;
  onEnterDashboard: () => void;
}

export default function LandingPage({ onAuthSuccess, currentUser, onEnterDashboard }: LandingPageProps) {
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isYearly, setIsYearly] = useState<boolean>(false);
  
  // Parallax mouse position state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // Monitor scroll for navbar transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll-reveal animations (all direction and scale variations)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50px 0px', // slightly offset trigger to make entry feel more natural
      threshold: 0.15
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const hiddenElements = document.querySelectorAll(
      '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale'
    );
    hiddenElements.forEach(el => observer.observe(el));

    return () => {
      hiddenElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  // Cursor movement listener inside hero section for parallax particle displacement
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 30; // dampening factor
    const y = (e.clientY - rect.top - rect.height / 2) / 30;
    setMousePos({ x, y });
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCtaClick = () => {
    if (currentUser) {
      onEnterDashboard();
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <div className="landing-wrapper">
      {/* 1. Header Navigation */}
      <LandingNav 
        scrolled={scrolled}
        currentUser={currentUser}
        onEnterDashboard={onEnterDashboard}
        setShowAuthModal={setShowAuthModal}
        scrollToSection={scrollToSection}
      />

      {/* 2. Hero Banner */}
      <LandingHero 
        heroRef={heroRef}
        mousePos={mousePos}
        handleMouseMove={handleMouseMove}
        currentUser={currentUser}
        handleCtaClick={handleCtaClick}
        scrollToSection={scrollToSection}
      />

      {/* 3. Core Features Showcase */}
      <LandingFeatures />

      {/* 4. Platform Tiers Section */}
      <LandingPricing 
        isYearly={isYearly}
        setIsYearly={setIsYearly}
        handleCtaClick={handleCtaClick}
      />

      {/* 5. Expanding Accordion FAQ Section */}
      <LandingFaq 
        activeFaq={activeFaq}
        toggleFaq={toggleFaq}
      />

      {/* 6. Footer Section */}
      <LandingFooter 
        scrollToSection={scrollToSection}
        handleCtaClick={handleCtaClick}
      />

      {/* 7. Drawer Auth Modal encapsulating AuthTab */}
      {showAuthModal && (
        <div className="auth-modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="auth-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={() => setShowAuthModal(false)}>
              <X size={16} />
            </button>
            <AuthTab onAuthSuccess={(user, gymData) => {
              onAuthSuccess(user, gymData);
              setShowAuthModal(false);
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
