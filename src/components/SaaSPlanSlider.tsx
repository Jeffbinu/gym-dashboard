import { useState } from 'react';
import { Check, Flame, Award, ShieldCheck, Zap } from 'lucide-react';
import type { SaaSPlan } from '../types';

interface SaaSPlanSliderProps {
  currentPlan: SaaSPlan;
  onPlanSelect: (plan: SaaSPlan) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const SAAS_PLANS: SaaSPlan[] = [
  {
    name: 'Bronze',
    maxClients: 150,
    price: '$29',
    priceNum: 29,
    branches: 1,
    features: [
      'Single Branch Setup',
      'Up to 150 Active Clients',
      'Manage Up to 2 Admins',
      'Basic Membership Tiers Builder',
      'Email Setup & Support',
      'Core Revenue Dashboard',
    ]
  },
  {
    name: 'Silver',
    maxClients: 500,
    price: '$59',
    priceNum: 59,
    branches: 3,
    features: [
      'Up to 3 Branches Setup',
      'Up to 500 Active Clients',
      'Manage Up to 5 Admins',
      'Full Membership Plans Designer',
      'Automatic Attendance Tracker',
      'SMS & Email Alert Systems',
      'Advanced Reporting Suite',
    ]
  },
  {
    name: 'Gold',
    maxClients: 1500,
    price: '$99',
    priceNum: 99,
    branches: 10,
    features: [
      'Up to 10 Branches Setup',
      'Up to 1500 Active Clients',
      'Manage Up to 15 Admins',
      'Complete White-label App Preview',
      'Dedicated Custom Domain Integration',
      'Financial Reports & Sales Analytics',
      'API access for website embedding',
      'Priority Phone Support',
    ]
  },
  {
    name: 'Platinum',
    maxClients: Infinity,
    price: '$199',
    priceNum: 199,
    branches: 999, // Represents Unlimited
    features: [
      'Unlimited Branches Setup',
      'Unlimited Active Clients',
      'Unlimited Admins & Staff Accounts',
      'Dedicated Database Instance',
      'Multi-tenant Corporate Portal',
      'AI-Powered Retention Prediction',
      'Custom Integrations & Custom Webhooks',
      '24/7 Dedicated Account Manager',
    ]
  }
];

export default function SaaSPlanSlider({ currentPlan, onPlanSelect }: SaaSPlanSliderProps) {
  const [clientCount, setClientCount] = useState<number>(currentPlan.maxClients === Infinity ? 3000 : currentPlan.maxClients);
  const [isYearly, setIsYearly] = useState<boolean>(false);

  // Map slider value (0-100) to client count and select active plan
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    // eslint-disable-next-line no-useless-assignment
    let estimatedCount = 0;

    if (value <= 25) {
      // 0 - 250 range
      estimatedCount = Math.round((value / 25) * 200);
    } else if (value <= 50) {
      // 250 - 750 range
      estimatedCount = 200 + Math.round(((value - 25) / 25) * 550);
    } else if (value <= 75) {
      // 750 - 2000 range
      estimatedCount = 750 + Math.round(((value - 50) / 25) * 1250);
    } else {
      // 2000 - 5000+ range
      estimatedCount = 2000 + Math.round(((value - 75) / 25) * 3000);
    }

    setClientCount(estimatedCount);

    // Auto snap to correct plan based on client count
    let selectedPlan = SAAS_PLANS[0];
    if (estimatedCount > 1500) {
      selectedPlan = SAAS_PLANS[3];
    } else if (estimatedCount > 500) {
      selectedPlan = SAAS_PLANS[2];
    } else if (estimatedCount > 150) {
      selectedPlan = SAAS_PLANS[1];
    }

    onPlanSelect(selectedPlan);
  };

  // Get current slider index matching currentPlan
  const getSliderValueForPlan = () => {
    if (currentPlan.name === 'Bronze') return 15;
    if (currentPlan.name === 'Silver') return 40;
    if (currentPlan.name === 'Gold') return 65;
    return 90;
  };

  const getPlanIcon = (planName: string) => {
    switch (planName) {
      case 'Bronze': return <ShieldCheck className="plan-icon-symbol" size={24} style={{ color: '#cd7f32' }} />;
      case 'Silver': return <Award className="plan-icon-symbol" size={24} style={{ color: '#c0c0c0' }} />;
      case 'Gold': return <Zap className="plan-icon-symbol" size={24} style={{ color: '#ffd700' }} />;
      default: return <Flame className="plan-icon-symbol" size={24} style={{ color: '#ff6b4a' }} />;
    }
  };

  const calculatePrice = (basePrice: number) => {
    if (isYearly) {
      // 20% discount billed annually
      return Math.round(basePrice * 0.8);
    }
    return basePrice;
  };

  return (
    <div className="saas-slider-container glass-card">
      <div className="slider-header text-center">
        <h3>Choose the Perfect Fit for Your Gym Size</h3>
        <p className="subtitle">
          Scale your subscription dynamically based on the active clients you manage.
        </p>

        <div className="billing-toggle-container">
          <span className={`toggle-label ${!isYearly ? 'active' : ''}`}>Monthly</span>
          <label className="switch-toggle">
            <input type="checkbox" checked={isYearly} onChange={() => setIsYearly(!isYearly)} />
            <span className="slider-switch" />
          </label>
          <span className={`toggle-label ${isYearly ? 'active' : ''}`}>
            Annually <span className="discount-tag">Save 20%</span>
          </span>
        </div>
      </div>

      <div className="interactive-slider-wrapper">
        <div className="client-stat-badge">
          <div className="stat-num">
            {clientCount >= 5000 ? '5,000+' : clientCount.toLocaleString()}
          </div>
          <div className="stat-label">Active Clients</div>
        </div>

        <div className="custom-slider-block">
          <input
            type="range"
            min="0"
            max="100"
            value={getSliderValueForPlan()}
            onChange={handleSliderChange}
            className="slider-range-input"
          />
          <div className="slider-ticks">
            <span className={currentPlan.name === 'Bronze' ? 'active-tick' : ''}>Bronze (150)</span>
            <span className={currentPlan.name === 'Silver' ? 'active-tick' : ''}>Silver (500)</span>
            <span className={currentPlan.name === 'Gold' ? 'active-tick' : ''}>Gold (1500)</span>
            <span className={currentPlan.name === 'Platinum' ? 'active-tick' : ''}>Platinum (5000+)</span>
          </div>
        </div>
      </div>

      <div className="plans-grid">
        {SAAS_PLANS.map((plan) => {
          const isActive = currentPlan.name === plan.name;
          const displayPrice = calculatePrice(plan.priceNum);

          return (
            <div
              key={plan.name}
              className={`plan-card ${isActive ? 'active-card' : ''}`}
              onClick={() => onPlanSelect(plan)}
            >
              {isActive && <div className="card-ribbon">Recommended</div>}

              <div className="plan-card-head">
                <div className="plan-type">
                  {getPlanIcon(plan.name)}
                  <h4>{plan.name} Tier</h4>
                </div>
                <div className="plan-price-wrapper">
                  <span className="currency">$</span>
                  <span className="price-number">{displayPrice}</span>
                  <span className="period">{isYearly ? '/mo (yearly)' : '/mo'}</span>
                </div>
                <div className="plan-limit">
                  For {plan.maxClients === Infinity ? 'Unlimited' : `up to ${plan.maxClients}`} clients
                </div>
              </div>

              <div className="plan-card-body">
                <div className="branch-count-info">
                  <strong>{plan.branches === 999 ? 'Unlimited' : plan.branches}</strong> {plan.branches === 1 ? 'Branch' : 'Branches'} Allowed
                </div>
                <ul className="plan-features-list">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="feature-item">
                      <Check className="feature-check-icon" size={14} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`btn btn-block plan-select-btn ${isActive ? 'btn-primary active-btn' : 'btn-secondary'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onPlanSelect(plan);
                }}
              >
                {isActive ? 'Active Subscription' : `Choose ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <style>{`
        .saas-slider-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-top: 1rem;
        }

        .slider-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .slider-header h3 {
          font-size: 1.8rem;
          font-weight: 750;
        }

        .subtitle {
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .billing-toggle-container {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 1rem;
          background-color: var(--bg-deep);
          padding: 0.4rem 1rem;
          border-radius: 100px;
          border: 1px solid var(--border-light);
        }

        .toggle-label {
          font-size: 0.85rem;
          font-weight: 550;
          color: var(--text-muted);
          transition: color 0.2s ease;
        }

        .toggle-label.active {
          color: #ffffff;
        }

        .discount-tag {
          background-color: var(--accent-coral-glow);
          color: var(--accent-coral);
          font-size: 0.7rem;
          padding: 0.15rem 0.4rem;
          border-radius: 6px;
          font-weight: 700;
          margin-left: 0.25rem;
          border: 1px solid rgba(255, 107, 74, 0.2);
        }

        /* Toggle Switch */
        .switch-toggle {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 22px;
        }

        .switch-toggle input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider-switch {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--bg-elevated);
          transition: .3s;
          border-radius: 34px;
          border: 1px solid var(--border-medium);
        }

        .slider-switch:before {
          position: absolute;
          content: "";
          height: 14px;
          width: 14px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s;
          border-radius: 50%;
        }

        input:checked + .slider-switch {
          background-color: var(--accent-coral);
        }

        input:focus + .slider-switch {
          box-shadow: 0 0 1px var(--accent-coral);
        }

        input:checked + .slider-switch:before {
          transform: translateX(22px);
        }

        /* Interactive Slider */
        .interactive-slider-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          background-color: var(--bg-input);
          padding: 1.75rem;
          border-radius: 12px;
          border: 1px solid var(--border-light);
        }

        .client-stat-badge {
          text-align: center;
          background: linear-gradient(135deg, rgba(255, 107, 74, 0.05), rgba(139, 92, 246, 0.05));
          border: 1px solid var(--border-accent);
          padding: 0.75rem 2rem;
          border-radius: 12px;
          min-width: 180px;
        }

        .stat-num {
          font-family: var(--font-heading);
          font-size: 2.25rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 0.25rem;
        }

        .custom-slider-block {
          width: 100%;
          max-width: 800px;
        }

        .slider-range-input {
          -webkit-appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 100px;
          background: linear-gradient(to right, var(--accent-coral), var(--accent-violet));
          outline: none;
          transition: all 0.2s ease;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.1);
        }

        .slider-range-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #ffffff;
          cursor: pointer;
          box-shadow: 0 0 12px rgba(255, 107, 74, 0.6);
          border: 3px solid var(--accent-coral);
          transition: transform 0.1s ease;
        }

        .slider-range-input::-webkit-slider-thumb:hover {
          transform: scale(1.15);
        }

        .slider-ticks {
          display: flex;
          justify-content: space-between;
          margin-top: 0.75rem;
          padding: 0 0.5rem;
        }

        .slider-ticks span {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .slider-ticks .active-tick {
          color: #ffffff;
          font-weight: 600;
        }

        /* Plans Grid */
        .plans-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
          margin-top: 1rem;
        }

        .plan-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .plan-card:hover {
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-4px);
        }

        .active-card {
          border-color: var(--accent-coral);
          background: linear-gradient(180deg, rgba(255, 107, 74, 0.03), rgba(15, 17, 24, 0.95));
          box-shadow: 0 8px 30px rgba(255, 107, 74, 0.08);
          animation: pulse-glow 3s infinite;
        }

        .card-ribbon {
          position: absolute;
          top: 12px;
          right: 12px;
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          color: #ffffff;
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }

        .plan-card-head {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 1rem;
        }

        .plan-type {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .plan-type h4 {
          font-size: 1.2rem;
          font-weight: 700;
        }

        .plan-price-wrapper {
          display: flex;
          align-items: baseline;
        }

        .currency {
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
        }

        .price-number {
          font-family: var(--font-heading);
          font-size: 2.25rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1;
        }

        .period {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-left: 0.25rem;
        }

        .plan-limit {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .plan-card-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .branch-count-info {
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .plan-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.3;
        }

        .feature-check-icon {
          color: var(--accent-emerald);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .plan-select-btn {
          width: 100%;
          font-size: 0.85rem;
          padding: 0.65rem;
        }

        .active-btn {
          box-shadow: 0 4px 12px rgba(255, 107, 74, 0.25);
        }
      `}</style>
    </div>
  );
}
