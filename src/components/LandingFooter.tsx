import { Dumbbell, Compass, Activity, Globe } from 'lucide-react';

interface LandingFooterProps {
  scrollToSection: (id: string) => void;
  handleCtaClick: () => void;
}

export default function LandingFooter({ scrollToSection, handleCtaClick }: LandingFooterProps) {
  return (
    <footer className="landing-footer scroll-reveal-scale" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.04)' }}>
      <div className="footer-content" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>
        <div className="footer-brand">
          <div className="landing-logo" style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Dumbbell size={20} />
            <span>GymOwner.in</span>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
            The unified executive OS and customer checkout builder built exclusively for boutique gym franchises and regional fitness chains.
          </p>
          <div className="footer-socials" style={{ marginTop: '1.25rem', display: 'flex', gap: '0.65rem' }}>
            <div className="social-circle"><Compass size={14} /></div>
            <div className="social-circle"><Activity size={14} /></div>
            <div className="social-circle"><Globe size={14} /></div>
          </div>
        </div>

        <div className="footer-col">
          <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', color: '#ffffff' }}>
            Explore Platform
          </h4>
          <div className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="footer-link" onClick={() => scrollToSection('features')} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Core Platform Features</span>
            <span className="footer-link" onClick={() => scrollToSection('pricing')} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>SaaS Subscription Tiers</span>
            <span className="footer-link" onClick={() => scrollToSection('faq')} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Platform System FAQ</span>
            <span className="footer-link" onClick={handleCtaClick} style={{ fontSize: '0.8rem', color: 'var(--accent-coral)', cursor: 'pointer', fontWeight: 600 }}>Franchise Console Login</span>
          </div>
        </div>

        <div className="footer-col">
          <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', color: '#ffffff' }}>
            Platform Scopes
          </h4>
          <div className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="footer-link" onClick={handleCtaClick} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Multi-Branch Facilities</span>
            <span className="footer-link" onClick={handleCtaClick} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Delegate Team Roles</span>
            <span className="footer-link" onClick={handleCtaClick} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Retail Membership Plans</span>
            <span className="footer-link" onClick={handleCtaClick} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Live Operations Analytics</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.04)', paddingTop: '2rem', marginTop: '4rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>&copy; {new Date().getFullYear()} GymOwner.in (Gym-board Platform). All rights reserved.</span>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Crafted in India for professional fitness franchise systems.</span>
      </div>
    </footer>
  );
}
