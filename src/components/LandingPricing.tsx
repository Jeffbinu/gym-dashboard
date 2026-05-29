import { DollarSign, ShieldCheck, Award, Zap } from 'lucide-react';
import { SAAS_PLANS } from './SaaSPlanSlider';

interface LandingPricingProps {
  isYearly: boolean;
  setIsYearly: (yearly: boolean) => void;
  handleCtaClick: () => void;
}

export default function LandingPricing({
  isYearly,
  setIsYearly,
  handleCtaClick
}: LandingPricingProps) {
  return (
    <section id="pricing" className="pricing-section scroll-reveal-scale" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Soft background light beams */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(220, 174, 29, 0.04) 0%, transparent 70%)',
        top: '20%',
        left: '20%',
        pointerEvents: 'none',
        zIndex: 1
      }} />
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(240, 126, 92, 0.04) 0%, transparent 70%)',
        bottom: '20%',
        right: '20%',
        pointerEvents: 'none',
        zIndex: 1
      }} />

      <div className="section-header" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-badge" style={{ background: 'rgba(240, 126, 92, 0.1)', color: 'var(--accent-coral)' }}>
          <DollarSign size={12} fill="var(--accent-coral)" />
          <span>Executive SaaS Tiers</span>
        </div>
        <h2 style={{ fontSize: '2.8rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>
          Unleash Enterprise Scale.
        </h2>
        <p style={{ maxWidth: '640px', color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.55 }}>
          Whether you operate a boutique single-location studio or manage a national wellness franchise chain,
          select the digital workspace built to fuel your physical brand empire.
        </p>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 10 }}>
        {/* Custom Premium Billing Toggle Selector */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
          <div style={{
            background: 'rgba(17, 23, 38, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '100px',
            padding: '0.35rem 0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}>
            <button
              onClick={() => setIsYearly(false)}
              style={{
                background: !isYearly ? 'linear-gradient(135deg, var(--accent-coral), var(--accent-violet))' : 'transparent',
                border: 'none',
                color: !isYearly ? '#ffffff' : 'var(--text-secondary)',
                padding: '0.5rem 1.25rem',
                borderRadius: '100px',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: !isYearly ? '0 4px 15px rgba(255, 107, 74, 0.2)' : 'none'
              }}
            >
              Billed Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              style={{
                background: isYearly ? 'linear-gradient(135deg, var(--accent-coral), var(--accent-violet))' : 'transparent',
                border: 'none',
                color: isYearly ? '#ffffff' : 'var(--text-secondary)',
                padding: '0.5rem 1.25rem',
                borderRadius: '100px',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: isYearly ? '0 4px 15px rgba(255, 107, 74, 0.2)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <span>Billed Annually</span>
              <span style={{
                background: isYearly ? 'rgba(255,255,255,0.2)' : 'rgba(255, 107, 74, 0.1)',
                color: isYearly ? '#ffffff' : 'var(--accent-coral)',
                fontSize: '0.65rem',
                padding: '0.15rem 0.45rem',
                borderRadius: '100px',
                fontWeight: 800,
                border: isYearly ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(255, 107, 74, 0.2)'
              }}>
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="plans-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
          {SAAS_PLANS.map((plan, index) => {
            const displayPrice = isYearly ? Math.round(plan.priceNum * 0.8) : plan.priceNum;
            const isBronze = plan.name === 'Bronze';
            const isSilver = plan.name === 'Silver';
            const isGold = plan.name === 'Gold';
            const isPlatinum = plan.name === 'Platinum';

            // Custom stagger transition delay classes
            const delayClass = index === 0 ? 'delay-100' : index === 1 ? 'delay-200' : index === 2 ? 'delay-300' : 'delay-400';

            return (
              <div
                key={plan.name}
                className={`plan-card scroll-reveal-scale ${delayClass}`}
                style={{
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem',
                  background: isGold
                    ? 'linear-gradient(180deg, rgba(220, 174, 29, 0.05) 0%, rgba(17, 23, 38, 0.95) 100%)'
                    : isSilver
                      ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(17, 23, 38, 0.95) 100%)'
                      : 'rgba(17, 23, 38, 0.65)',
                  border: isGold
                    ? '1px solid rgba(220, 174, 29, 0.35)'
                    : isSilver
                      ? '1px solid rgba(255, 255, 255, 0.08)'
                      : '1px solid rgba(255, 255, 255, 0.04)',
                  boxShadow: isGold
                    ? '0 15px 40px rgba(220, 174, 29, 0.06), 0 0 25px rgba(220, 174, 29, 0.02)'
                    : '0 10px 30px rgba(0, 0, 0, 0.2)',
                  borderRadius: '24px',
                  position: 'relative',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  if (isGold) {
                    e.currentTarget.style.borderColor = 'rgba(220, 174, 29, 0.7)';
                    e.currentTarget.style.boxShadow = '0 20px 45px rgba(220, 174, 29, 0.12), 0 0 30px rgba(220, 174, 29, 0.04)';
                  } else {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  if (isGold) {
                    e.currentTarget.style.borderColor = 'rgba(220, 174, 29, 0.35)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(220, 174, 29, 0.06)';
                  } else {
                    e.currentTarget.style.borderColor = isSilver ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
                  }
                }}
              >
                {/* Premium Glow Top Border for Gold Plan */}
                {isGold && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: '10%',
                    right: '10%',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, #ffd700, transparent)',
                    boxShadow: '0 0 10px #ffd700'
                  }} />
                )}

                {/* Ribbon tags */}
                {isGold && (
                  <div style={{
                    position: 'absolute',
                    top: '1.25rem',
                    right: '1.25rem',
                    background: 'rgba(220, 174, 29, 0.12)',
                    border: '1px solid rgba(220, 174, 29, 0.3)',
                    color: 'var(--accent-violet)',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '100px'
                  }}>
                    Best Value
                  </div>
                )}

                {isSilver && (
                  <div style={{
                    position: 'absolute',
                    top: '1.25rem',
                    right: '1.25rem',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-primary)',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '100px'
                  }}>
                    Popular
                  </div>
                )}

                {/* 1. Header segment */}
                <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', paddingBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isBronze ? 'rgba(205,127,50,0.08)' : isSilver ? 'rgba(192,192,192,0.08)' : isGold ? 'rgba(220,174,29,0.1)' : 'rgba(240,126,92,0.1)',
                      border: isBronze ? '1px solid rgba(205,127,50,0.2)' : isSilver ? '1px solid rgba(192,192,192,0.2)' : isGold ? '1px solid rgba(220,174,29,0.3)' : '1px solid rgba(240,126,92,0.3)',
                      color: isBronze ? '#cd7f32' : isSilver ? '#c0c0c0' : isGold ? 'var(--accent-violet)' : 'var(--accent-coral)'
                    }}>
                      {isBronze && <ShieldCheck size={16} />}
                      {isSilver && <Award size={16} />}
                      {isGold && <Zap size={16} />}
                      {isPlatinum && <Zap size={16} />}
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {plan.name} Tier
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', margin: '0.65rem 0 0.35rem 0' }}>
                    <span style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', marginRight: '0.1rem' }}>$</span>
                    <span style={{ fontSize: '3.15rem', fontWeight: 900, color: '#ffffff', lineHeight: 1, fontFamily: 'var(--font-heading)', letterSpacing: '-0.03em' }}>
                      {displayPrice}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: '0.35rem', fontWeight: 550 }}>
                      {isYearly ? '/month' : '/month'}
                    </span>
                  </div>

                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    Supports <strong style={{ color: '#ffffff' }}>{plan.maxClients === Infinity ? 'Unlimited' : plan.maxClients.toLocaleString()}</strong> active members
                  </span>
                </div>

                {/* 2. Features segment */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: isGold ? 'var(--accent-violet)' : 'var(--accent-coral)' }} />
                    <span>Configure {plan.branches === 999 ? 'Unlimited' : plan.branches} physical {plan.branches === 1 ? 'branch' : 'branches'}</span>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {plan.features.slice(0, 5).map((feature, i) => {
                      // Highlight key phrases in the bullet list for high-end look
                      const words = feature.split(' ');
                      const firstThree = words.slice(0, 3).join(' ');
                      const rest = words.slice(3).join(' ');

                      return (
                        <li key={i} style={{ display: 'flex', gap: '0.65rem', fontSize: '0.78rem', color: 'var(--text-secondary)', alignItems: 'flex-start', lineHeight: 1.4 }}>
                          <div style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: 'rgba(16,185,129,0.08)',
                            border: '1px solid rgba(16,185,129,0.2)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-emerald)',
                            fontSize: '0.65rem',
                            fontWeight: 900,
                            flexShrink: 0,
                            marginTop: '2px'
                          }}>
                            ✓
                          </div>
                          <span>
                            <strong style={{ color: '#ffffff' }}>{firstThree}</strong> {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* 3. Action button */}
                <button
                  onClick={handleCtaClick}
                  style={{
                    width: '100%',
                    fontSize: '0.85rem',
                    padding: '0.85rem',
                    fontWeight: 750,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    border: isGold ? 'none' : '1px solid rgba(255,255,255,0.06)',
                    background: isGold
                      ? 'linear-gradient(135deg, var(--accent-violet), var(--accent-coral))'
                      : isSilver
                        ? 'rgba(255, 255, 255, 0.05)'
                        : 'rgba(255, 255, 255, 0.02)',
                    color: '#ffffff',
                    boxShadow: isGold ? '0 4px 20px rgba(220, 174, 29, 0.25)' : 'none',
                    transition: 'all 0.2s ease',
                    textAlign: 'center',
                    display: 'inline-block'
                  }}
                  onMouseEnter={(e) => {
                    if (isGold) {
                      e.currentTarget.style.transform = 'scale(1.02)';
                      e.currentTarget.style.boxShadow = '0 6px 25px rgba(220, 174, 29, 0.35)';
                    } else {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (isGold) {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(220, 174, 29, 0.25)';
                    } else {
                      e.currentTarget.style.background = isSilver ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                    }
                  }}
                >
                  Deploy {plan.name} console
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
