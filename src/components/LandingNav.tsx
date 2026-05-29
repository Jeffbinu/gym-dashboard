import { Dumbbell, ArrowRight } from 'lucide-react';

interface LandingNavProps {
  scrolled: boolean;
  currentUser: { name: string; email: string } | null;
  onEnterDashboard: () => void;
  setShowAuthModal: (show: boolean) => void;
  scrollToSection: (id: string) => void;
}

export default function LandingNav({ 
  scrolled, 
  currentUser, 
  onEnterDashboard, 
  setShowAuthModal, 
  scrollToSection 
}: LandingNavProps) {
  return (
    <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="landing-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Dumbbell size={24} style={{ color: 'var(--accent-coral)' }} />
        <span>GymOwner<span style={{ fontSize: '0.9rem', opacity: 0.8 }}>.in</span></span>
      </div>

      <div className="landing-nav-links">
        <span className="landing-nav-link" onClick={() => scrollToSection('features')}>Features</span>
        <span className="landing-nav-link" onClick={() => scrollToSection('pricing')}>Pricing</span>
        <span className="landing-nav-link" onClick={() => scrollToSection('faq')}>FAQ</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {currentUser ? (
          <button className="btn btn-primary" onClick={onEnterDashboard}>
            <span>Enter Dashboard</span>
            <ArrowRight size={14} />
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => setShowAuthModal(true)}>
            <span>Go to Console</span>
          </button>
        )}
      </div>
    </nav>
  );
}
