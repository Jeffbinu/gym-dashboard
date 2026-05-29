import React, { useState } from 'react';
import { Mail, Lock, User, Dumbbell, Globe } from 'lucide-react';
import type { SaaSPlan, GymProfile, GymBranch, AdminUser, ConsumerPlan } from '../types';
import { SAAS_PLANS } from './SaaSPlanSlider';

interface AuthTabProps {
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
}

export default function AuthTab({ onAuthSuccess }: AuthTabProps) {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gymName: '',
    subdomain: '',
    prefillData: false
  });
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubdomainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = e.target.value
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '');
    setFormData(prev => ({ ...prev, subdomain: sanitized }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError('Please enter both email and password.');
        return;
      }

      if (formData.email !== 'demo@gmail.com' || formData.password !== '87654321') {
        setError('Invalid credentials. Please use "demo@gmail.com" and password "87654321".');
        return;
      }

      // Successful login under demo credentials: load pristine clean slate setup
      onAuthSuccess(
        { name: 'Demo Owner', email: 'demo@gmail.com' },
        {
          gymProfile: {
            name: '',
            phone: '',
            email: 'demo@gmail.com',
            domain: '',
            logoUrl: '',
            facebook: '',
            instagram: '',
            twitter: '',
            amenities: []
          },
          branches: [],
          admins: [
            { id: 'usr-1', name: 'Demo Owner', email: 'demo@gmail.com', role: 'Super Admin', branches: ['All Branches'], status: 'Active' }
          ],
          consumerPlans: [],
          currentPlan: SAAS_PLANS[0] // Bronze Tier default for clean slate
        }
      );
    } else {
      if (!formData.name || !formData.email || !formData.password || !formData.gymName || !formData.subdomain) {
        setError('Please fill in all fields.');
        return;
      }

      if (formData.subdomain.length < 3) {
        setError('Subdomain must be at least 3 characters.');
        return;
      }

      if (formData.prefillData) {
        onAuthSuccess(
          { name: formData.name, email: formData.email },
          {
            gymProfile: {
              name: formData.gymName,
              phone: '+91 98765 43210',
              email: formData.email,
              domain: formData.subdomain,
              logoUrl: '',
              facebook: `${formData.subdomain}.fit`,
              instagram: `${formData.subdomain}.fit`,
              twitter: `${formData.subdomain}fit`,
              amenities: ['Cardio Zone', 'Heavy Weights', 'Steam Baths & Lockers', 'Personal Training', 'Yoga Deck']
            },
            branches: [
              { id: 'br-1', name: `${formData.gymName} Downtown`, address: 'Plot 42, Sector 5, HSR Layout, Bengaluru', manager: formData.name, phone: '+91 98765 43211', memberCount: 642, status: 'Active' },
              { id: 'br-2', name: `${formData.gymName} North Side`, address: 'Royal Galleria, Indiranagar, Bengaluru', manager: 'Coach Priya', phone: '+91 98765 43212', memberCount: 486, status: 'Active' },
              { id: 'br-3', name: `${formData.gymName} South Metro`, address: '3rd Floor, Metro Plaza, Jayanagar, Bengaluru', manager: 'Coach Sameer', phone: '+91 98765 43213', memberCount: 300, status: 'Active' }
            ],
            admins: [
              { id: 'usr-1', name: formData.name, email: formData.email, role: 'Super Admin', branches: ['All Branches'], status: 'Active' },
              { id: 'usr-2', name: 'Rahul Sharma', email: 'rahul@ironforge.in', role: 'Branch Manager', branches: [`${formData.gymName} Downtown`], status: 'Active' },
              { id: 'usr-3', name: 'Priya Patel', email: 'priya@ironforge.in', role: 'Branch Manager', branches: [`${formData.gymName} North Side`], status: 'Active' }
            ],
            consumerPlans: [
              { id: 'cpl-1', name: 'Basic Floor Access', price: 1299, billingPeriod: 'monthly', features: ['Access to single gym location', 'Standard strength & cardio machines', 'Locker room access'], branchAccess: 'Single Branch Only' },
              { id: 'cpl-2', name: 'Gold Club Member', price: 2499, billingPeriod: 'monthly', features: ['Access to all branches', 'Free access to Yoga & Spin group classes', 'Steam room access'], branchAccess: 'All Branches' }
            ],
            currentPlan: SAAS_PLANS[1]
          }
        );
      } else {
        onAuthSuccess(
          { name: formData.name, email: formData.email },
          {
            gymProfile: {
              name: formData.gymName,
              phone: '',
              email: formData.email,
              domain: formData.subdomain,
              logoUrl: '',
              facebook: '',
              instagram: '',
              twitter: '',
              amenities: []
            },
            branches: [],
            admins: [
              { id: 'usr-1', name: formData.name, email: formData.email, role: 'Super Admin', branches: ['All Branches'], status: 'Active' }
            ],
            consumerPlans: [],
            currentPlan: SAAS_PLANS[0]
          }
        );
      }
    }
  };

  const loadDemoAccount = () => {
    onAuthSuccess(
      { name: 'Jeffrin Binu', email: 'jeffrin@gymowner.in' },
      {
        gymProfile: {
          name: 'Iron Forge Club',
          phone: '+91 98765 43210',
          email: 'contact@ironforge.in',
          domain: 'ironforge',
          logoUrl: '',
          facebook: 'ironforge.fit',
          instagram: 'ironforge.fit',
          twitter: 'ironforgefit',
          amenities: ['Cardio Zone', 'Heavy Weights', 'Showers & Lockers', 'Personal Training']
        },
        branches: [
          { id: 'br-1', name: 'Iron Forge Downtown', address: 'Plot 42, Sector 5, HSR Layout, Bengaluru', manager: 'Coach Rahul', phone: '+91 98765 43211', memberCount: 642, status: 'Active' },
          { id: 'br-2', name: 'Iron Forge North Side', address: 'Royal Galleria, Indiranagar, Bengaluru', manager: 'Coach Priya', phone: '+91 98765 43212', memberCount: 486, status: 'Active' },
          { id: 'br-3', name: 'Iron Forge South Metro', address: '3rd Floor, Metro Plaza, Jayanagar, Bengaluru', manager: 'Coach Sameer', phone: '+91 98765 43213', memberCount: 300, status: 'Active' }
        ],
        admins: [
          { id: 'usr-1', name: 'Jeffrin Binu', email: 'jeffrin@gymowner.in', role: 'Super Admin', branches: ['All Branches'], status: 'Active' },
          { id: 'usr-2', name: 'Rahul Sharma', email: 'rahul@ironforge.in', role: 'Branch Manager', branches: ['Iron Forge Downtown'], status: 'Active' },
          { id: 'usr-3', name: 'Priya Patel', email: 'priya@ironforge.in', role: 'Branch Manager', branches: ['Iron Forge North Side'], status: 'Active' }
        ],
        consumerPlans: [
          { id: 'cpl-1', name: 'Basic Floor Access', price: 1299, billingPeriod: 'monthly', features: ['Access to single gym location', 'Standard strength & cardio machines', 'Locker room access'], branchAccess: 'Single Branch Only' },
          { id: 'cpl-2', name: 'Gold Club Member', price: 2499, billingPeriod: 'monthly', features: ['Access to all Iron Forge branches', 'Free access to Yoga & Spin group classes', 'Steam room access'], branchAccess: 'All Branches' },
          { id: 'cpl-3', name: 'Elite VIP Package', price: 4999, billingPeriod: 'monthly', features: ['Access to all branches', 'Unlimited group workouts & boxing events', 'Juice Bar discount (20% off)'], branchAccess: 'All Branches' }
        ],
        currentPlan: SAAS_PLANS[1]
      }
    );
  };

  return (
    <div className="auth-overlay-container">
      {/* Left Marketing Banner */}
      <div className="auth-left-banner">
        <div className="banner-glow-circle-1" />
        <div className="banner-glow-circle-2" />
        
        <div className="banner-content">
          <div className="banner-logo">
            <span className="logo-icon-banner">🏋️‍♂️</span>
            <h1>GymOwner<span>.in</span></h1>
          </div>
          
          <h2 className="banner-title">
            The Executive OS for physical fitness brands.
          </h2>
          <p className="banner-desc">
            Deploy digital franchise channels, assign facility managers, design retail membership passes, and sync your terminals in real-time.
          </p>

          <div className="banner-features">
            <div className="banner-feature-item">
              <span className="feature-check-sphere">✓</span>
              <div>
                <strong>Multi-Location Network Control</strong>
                <p>Track real-time capacity and branch telemetry.</p>
              </div>
            </div>
            
            <div className="banner-feature-item">
              <span className="feature-check-sphere">✓</span>
              <div>
                <strong>Glassmorphic Checkout Portals</strong>
                <p>Embed beautiful customer registration links.</p>
              </div>
            </div>

            <div className="banner-feature-item">
              <span className="feature-check-sphere">✓</span>
              <div>
                <strong>Staff Permission BI Suite</strong>
                <p>Delegate and revoke branch manager credentials.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="banner-footer">
          <span>Trusted by premium boutique wellness franchises</span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="auth-right-form-panel">
        <div className="auth-card glass-card">
          <div className="auth-card-header">
            {/* Logo shown only in mobile views when left banner is hidden */}
            <div className="mobile-only-logo">
              <span className="logo-icon-auth-mini">🏋️‍♂️</span>
              <h3>GymOwner<span>.in</span></h3>
            </div>
            
            <div className="auth-tabs">
              <button 
                type="button"
                className={`auth-tab-btn ${isLogin ? 'active' : ''}`}
                onClick={() => { setIsLogin(true); setError(''); }}
              >
                Sign In
              </button>
              <button 
                type="button"
                className={`auth-tab-btn ${!isLogin ? 'active' : ''}`}
                onClick={() => { setIsLogin(false); setError(''); }}
              >
                Register Brand
              </button>
            </div>
          </div>

          {error && <div className="auth-error-chip">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form-body">
            {!isLogin && (
              <div className="scroll-inputs-wrapper">
                <div className="form-group-auth">
                  <label className="form-label-auth">Full Name</label>
                  <div className="input-with-icon">
                    <User size={14} className="input-icon" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="form-control-auth"
                    />
                  </div>
                </div>

                <div className="form-group-auth">
                  <label className="form-label-auth">Gym Brand Name</label>
                  <div className="input-with-icon">
                    <Dumbbell size={14} className="input-icon" />
                    <input
                      type="text"
                      name="gymName"
                      value={formData.gymName}
                      onChange={handleInputChange}
                      placeholder="e.g. Iron Forge Club"
                      className="form-control-auth"
                    />
                  </div>
                </div>

                <div className="form-group-auth">
                  <label className="form-label-auth">Preferred Subdomain</label>
                  <div className="input-with-icon">
                    <Globe size={14} className="input-icon" />
                    <input
                      type="text"
                      name="subdomain"
                      value={formData.subdomain}
                      onChange={handleSubdomainChange}
                      placeholder="e.g. ironforge"
                      className="form-control-auth"
                      style={{ paddingRight: '110px' }}
                    />
                    <span className="subdomain-suffix">.gymowner.in</span>
                  </div>
                </div>
              </div>
            )}

            <div className="form-group-auth">
              <label className="form-label-auth">Email Address</label>
              <div className="input-with-icon">
                <Mail size={14} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="owner@gymbrand.com"
                  className="form-control-auth"
                />
              </div>
            </div>

            <div className="form-group-auth">
              <label className="form-label-auth">Console Password</label>
              <div className="input-with-icon">
                <Lock size={14} className="input-icon" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="form-control-auth"
                />
              </div>
            </div>

            {!isLogin && (
              <label className="prefill-checkbox-label">
                <input
                  type="checkbox"
                  name="prefillData"
                  checked={formData.prefillData}
                  onChange={handleInputChange}
                  className="prefill-checkbox"
                />
                <span className="checkbox-custom-sphere">
                  {formData.prefillData && '✓'}
                </span>
                <span className="checkbox-custom-text">Load Premium Demo Operational Pack</span>
              </label>
            )}

            <button type="submit" className="btn btn-primary btn-block auth-submit-btn">
              {isLogin ? 'Sign In to Workspace' : 'Deploy Digital Franchise'}
            </button>
          </form>

          <div className="auth-footer-divider">
            <span>OR</span>
          </div>

          <button 
            type="button" 
            onClick={loadDemoAccount} 
            className="btn btn-secondary btn-block demo-bypass-btn"
          >
            ⚡ Load Full Demo Account (Instant Bypass)
          </button>
        </div>
      </div>

      <style>{`
        .auth-overlay-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: #07080a;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          z-index: 9999;
          overflow: hidden; /* ABSOLUTELY NO SCROLLING */
        }

        /* Left side banner styling */
        .auth-left-banner {
          background-color: var(--bg-surface);
          border-right: 1px solid var(--border-light);
          padding: 4rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .banner-glow-circle-1 {
          position: absolute;
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, var(--accent-coral-glow) 0%, transparent 70%);
          top: -100px;
          left: -100px;
          pointer-events: none;
        }

        .banner-glow-circle-2 {
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, var(--accent-violet-glow) 0%, transparent 70%);
          bottom: -150px;
          right: -100px;
          pointer-events: none;
        }

        .banner-content {
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          margin-top: auto;
          margin-bottom: auto;
        }

        .banner-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon-banner {
          font-size: 2.25rem;
          background: linear-gradient(135deg, var(--accent-coral-glow), var(--accent-violet-glow));
          padding: 0.4rem;
          border-radius: 12px;
          border: 1px solid rgba(220, 174, 29, 0.15);
          line-height: 1;
        }

        .banner-logo h1 {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .banner-logo h1 span {
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .banner-title {
          font-size: 2.25rem;
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #ffffff;
        }

        .banner-desc {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.5;
          max-width: 480px;
        }

        .banner-features {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-top: 1rem;
        }

        .banner-feature-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .feature-check-sphere {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent-coral-glow);
          border: 1px solid rgba(240, 126, 92, 0.3);
          color: var(--accent-coral);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .banner-feature-item strong {
          color: #ffffff;
          font-size: 0.85rem;
          display: block;
        }

        .banner-feature-item p {
          color: var(--text-secondary);
          font-size: 0.75rem;
          margin-top: 0.15rem;
        }

        .banner-footer {
          z-index: 2;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 550;
        }

        /* Right side form panel styling */
        .auth-right-form-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.5rem;
          position: relative;
        }

        .auth-card {
          width: 100%;
          max-width: 440px;
          background: rgba(15, 17, 24, 0.65) !important;
          border: 1px solid rgba(255, 255, 255, 0.04) !important;
          padding: 2.25rem !important;
          border-radius: 20px !important;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4) !important;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          position: relative;
          overflow: hidden;
        }

        .auth-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, var(--accent-coral), var(--accent-violet));
        }

        .auth-card-header {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        /* Mini Logo displayed only on mobile */
        .mobile-only-logo {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }

        .logo-icon-auth-mini {
          font-size: 1.5rem;
          background: var(--accent-coral-glow);
          padding: 0.25rem;
          border-radius: 6px;
          border: 1px solid rgba(240, 126, 92, 0.15);
          line-height: 1;
        }

        .mobile-only-logo h3 {
          font-size: 1.35rem;
          font-weight: 800;
        }

        .mobile-only-logo h3 span {
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .auth-tabs {
          display: flex;
          background-color: var(--bg-deep);
          padding: 0.25rem;
          border-radius: 8px;
          border: 1px solid var(--border-light);
        }

        .auth-tab-btn {
          flex: 1;
          background: none;
          border: none;
          color: var(--text-secondary);
          padding: 0.5rem;
          border-radius: 6px;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .auth-tab-btn.active {
          background-color: var(--bg-elevated);
          color: #ffffff;
          border: 1px solid rgba(220, 174, 29, 0.2);
          box-shadow: 0 4px 12px rgba(220, 174, 29, 0.1);
        }

        .auth-error-chip {
          background-color: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          font-size: 0.75rem;
          padding: 0.5rem 0.85rem;
          border-radius: 6px;
          font-weight: 550;
        }

        .auth-form-body {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .scroll-inputs-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          max-height: 180px;
          overflow-y: auto;
          padding-right: 4px;
        }

        .form-group-auth {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .form-label-auth {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 10px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .form-control-auth {
          background-color: var(--bg-input);
          border: 1px solid var(--border-medium);
          border-radius: 6px;
          padding: 0.55rem 0.85rem 0.55rem 32px;
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          transition: all 0.2s ease;
          width: 100%;
        }

        .form-control-auth:focus {
          outline: none;
          border-color: var(--accent-coral);
          box-shadow: 0 0 10px var(--accent-coral-glow);
        }

        .subdomain-suffix {
          position: absolute;
          right: 10px;
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 600;
          pointer-events: none;
        }

        .prefill-checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          margin-top: 0.15rem;
          user-select: none;
        }

        .prefill-checkbox {
          display: none;
        }

        .checkbox-custom-sphere {
          width: 16px;
          height: 16px;
          border-radius: 4px;
          border: 1.5px solid var(--border-medium);
          background-color: var(--bg-input);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.6rem;
          color: #ffffff;
          font-weight: 700;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .prefill-checkbox:checked + .checkbox-custom-sphere {
          background-color: var(--accent-emerald);
          border-color: var(--accent-emerald);
        }

        .checkbox-custom-text {
          font-size: 0.72rem;
          color: var(--text-secondary);
          font-weight: 550;
        }

        .auth-submit-btn {
          margin-top: 0.25rem;
          padding: 0.65rem !important;
          font-size: 0.85rem;
          font-weight: 700;
        }

        .auth-footer-divider {
          display: flex;
          align-items: center;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.7rem;
          font-weight: 700;
        }

        .auth-footer-divider::before,
        .auth-footer-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--border-light);
        }

        .auth-footer-divider::before {
          margin-right: .75em;
        }

        .auth-footer-divider::after {
          margin-left: .75em;
        }

        .demo-bypass-btn {
          padding: 0.6rem !important;
          background: rgba(220, 174, 29, 0.04) !important;
          border-color: rgba(220, 174, 29, 0.12) !important;
          color: var(--accent-violet) !important;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .demo-bypass-btn:hover {
          background: rgba(220, 174, 29, 0.08) !important;
          border-color: var(--accent-violet) !important;
          color: #ffffff !important;
        }

        @media (max-width: 900px) {
          .auth-overlay-container {
            grid-template-columns: 1fr;
            overflow-y: auto; /* Fallback overflow on small viewports */
          }
          
          .auth-left-banner {
            display: none;
          }

          .mobile-only-logo {
            display: flex;
          }

          .auth-right-form-panel {
            padding: 1.5rem;
            min-height: 100vh;
            align-items: center;
          }

          .auth-card {
            max-width: 100%;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
