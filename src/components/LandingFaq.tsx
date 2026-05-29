import { Compass, ChevronDown } from 'lucide-react';

interface LandingFaqProps {
  activeFaq: number | null;
  toggleFaq: (index: number) => void;
}

export default function LandingFaq({ activeFaq, toggleFaq }: LandingFaqProps) {
  return (
    <section id="faq" className="faq-section">
      <div className="section-header scroll-reveal-scale">
        <div className="hero-badge">
          <Compass size={12} fill="var(--accent-violet)" />
          <span>Platform Answers</span>
        </div>
        <h2>Frequently Asked Questions</h2>
        <p>Find concise answers about GymOwner.in franchise platform setup, pricing tiers, and branch scoping below.</p>
      </div>

      <div className="faq-wrapper scroll-reveal-scale delay-200" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* FAQ 1 */}
        <div className={`faq-item ${activeFaq === 0 ? 'active' : ''}`}>
          <button type="button" className="faq-trigger" onClick={() => toggleFaq(0)}>
            <span className="faq-question">What is GymOwner.in exactly?</span>
            <ChevronDown size={16} className="faq-icon" />
          </button>
          <div 
            className="faq-content" 
            style={{ 
              maxHeight: activeFaq === 0 ? '160px' : '0px', 
              transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)', 
              overflow: 'hidden' 
            }}
          >
            <p className="faq-answer">
              GymOwner.in is a B2B SaaS platform specifically crafted for gym franchise owners and physical boutique wellness operators. It provides a complete administrative suite to register multiple facility branches, delegate staff access, build flexible customer checkout passes, and view financial performance metrics.
            </p>
          </div>
        </div>

        {/* FAQ 2 */}
        <div className={`faq-item ${activeFaq === 1 ? 'active' : ''}`}>
          <button type="button" className="faq-trigger" onClick={() => toggleFaq(1)}>
            <span className="faq-question">Can I manage multiple branch physical locations?</span>
            <ChevronDown size={16} className="faq-icon" />
          </button>
          <div 
            className="faq-content" 
            style={{ 
              maxHeight: activeFaq === 1 ? '160px' : '0px', 
              transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)', 
              overflow: 'hidden' 
            }}
          >
            <p className="faq-answer">
              Yes! Depending on your chosen subscription tier (Bronze, Silver, Gold, or Platinum), you can register anywhere from a single branch up to unlimited branches. Each branch has its own managers, capacity limits, hotline numbers, and detailed telemetry charts visible inside your executive dashboard.
            </p>
          </div>
        </div>

        {/* FAQ 3 */}
        <div className={`faq-item ${activeFaq === 2 ? 'active' : ''}`}>
          <button type="button" className="faq-trigger" onClick={() => toggleFaq(2)}>
            <span className="faq-question">How does client checkout embedding work?</span>
            <ChevronDown size={16} className="faq-icon" />
          </button>
          <div 
            className="faq-content" 
            style={{ 
              maxHeight: activeFaq === 2 ? '165px' : '0px', 
              transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)', 
              overflow: 'hidden' 
            }}
          >
            <p className="faq-answer">
              When you design membership products in your dashboard, the system automatically creates localized checkout passes. Under the Gold and Platinum tiers, you can configure dedicated domains and API credentials to embed checkout forms cleanly on your own website, matching your exact brand aesthetics.
            </p>
          </div>
        </div>

        {/* FAQ 4 */}
        <div className={`faq-item ${activeFaq === 3 ? 'active' : ''}`}>
          <button type="button" className="faq-trigger" onClick={() => toggleFaq(3)}>
            <span className="faq-question">Can I delegate logins to my branch managers?</span>
            <ChevronDown size={16} className="faq-icon" />
          </button>
          <div 
            className="faq-content" 
            style={{ 
              maxHeight: activeFaq === 3 ? '160px' : '0px', 
              transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)', 
              overflow: 'hidden' 
            }}
          >
            <p className="faq-answer">
              Absolutely. Under the "Admins Tab" of the console, you can invite specific emails (such as Branch Managers or Trainer Leads) and select which branches they are authorized to manage. You can revoke credentials instantly at any time to preserve database integrity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
