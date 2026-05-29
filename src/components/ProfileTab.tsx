import { useState } from 'react';
import { Save, Smartphone, MapPin, Phone, Mail, Award } from 'lucide-react';
import type { GymProfile, SaaSPlan } from '../types';
import SaaSPlanSlider from './SaaSPlanSlider';

interface ProfileTabProps {
  gymProfile: GymProfile;
  onProfileUpdate: (updatedProfile: GymProfile) => void;
  currentPlan: SaaSPlan;
  onPlanSelect: (plan: SaaSPlan) => void;
}

const AVAILABLE_AMENITIES = [
  '24/7 Access', 'Showers & Lockers', 'Personal Training', 'Group Classes',
  'Free WiFi', 'Juice Bar', 'Cardio Zone', 'Heavy Weights',
  'Sauna / Steam Room', 'Yoga Studio', 'Swimming Pool', 'Physiotherapy'
];

export default function ProfileTab({ gymProfile, onProfileUpdate, currentPlan, onPlanSelect }: ProfileTabProps) {
  const [profile, setProfile] = useState<GymProfile>({ ...gymProfile });
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleAmenityToggle = (amenity: string) => {
    const updatedAmenities = profile.amenities.includes(amenity)
      ? profile.amenities.filter(a => a !== amenity)
      : [...profile.amenities, amenity];
    
    setProfile(prev => ({ ...prev, amenities: updatedAmenities }));
    setIsSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProfileUpdate(profile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="profile-tab-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="profile-tab-grid">
      <div className="profile-form-section glass-card">
        <div className="section-title">
          <h3>Brand Settings</h3>
          <p>Configure your franchise domain, contact details, logo, and active facilities.</p>
        </div>

        <form onSubmit={handleSubmit} className="setup-form">
          <div className="grid-2-col">
            <div className="form-group">
              <label className="form-label">Gym Franchise Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g. Iron Forge Gym"
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Subdomain Setup (gymowner.in)</label>
              <div className="input-group-subdomain">
                <input
                  type="text"
                  name="domain"
                  value={profile.domain}
                  onChange={handleInputChange}
                  className="form-control domain-input"
                  placeholder="ironforge"
                  required
                />
                <span className="domain-suffix">.gymowner.in</span>
              </div>
            </div>
          </div>

          <div className="grid-2-col">
            <div className="form-group">
              <label className="form-label">Primary Contact Phone</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleInputChange}
                className="form-control"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Billing/Support Email</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleInputChange}
                className="form-control"
                placeholder="support@ironforge.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Mock Logo URL</label>
            <input
              type="text"
              name="logoUrl"
              value={profile.logoUrl}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Paste image URL (optional)"
            />
          </div>

          <div className="social-links-section">
            <label className="form-label">Social Media Profiles</label>
            <div className="grid-3-col">
              <input
                type="text"
                name="instagram"
                value={profile.instagram}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Instagram handle"
              />
              <input
                type="text"
                name="facebook"
                value={profile.facebook}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Facebook page"
              />
              <input
                type="text"
                name="twitter"
                value={profile.twitter}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Twitter handle"
              />
            </div>
          </div>

          <div className="amenities-selection">
            <label className="form-label">Select Amenities Offered</label>
            <div className="amenities-checklist">
              {AVAILABLE_AMENITIES.map((amenity) => {
                const isChecked = profile.amenities.includes(amenity);
                return (
                  <button
                    type="button"
                    key={amenity}
                    className={`amenity-chip ${isChecked ? 'active-chip' : ''}`}
                    onClick={() => handleAmenityToggle(amenity)}
                  >
                    {isChecked ? '✓ ' : '+ '}
                    {amenity}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-save">
              <Save size={16} />
              <span>Save Profile Config</span>
            </button>
            {isSaved && (
              <span className="success-badge save-confirmation">
                Config Saved and Pushed to live DB!
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Sleek Mobile Screen Preview Panel */}
      <div className="preview-panel-section">
        <div className="preview-header flex-between">
          <h4><Smartphone size={16} /> Customer Live App View</h4>
          <span className="domain-pill">Live Preview</span>
        </div>
        
        <div className="mobile-frame-wrapper">
          <div className="phone-notch"></div>
          <div className="phone-screen">
            <div className="screen-header">
              <div className="app-time">09:41</div>
              <div className="app-status-bar">📶 🔋</div>
            </div>
            
            <div className="mobile-app-content">
              {/* Luxury Glass Membership Pass (The Client End) */}
              <div className="luxury-pass-card" style={{
                background: 'linear-gradient(135deg, rgba(255,107,74,0.12), rgba(139,92,246,0.12))',
                border: '1px solid rgba(255,107,74,0.25)',
                borderRadius: '16px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.85rem',
                position: 'relative',
                boxShadow: '0 8px 24px rgba(255, 107, 74, 0.15)',
                animation: 'glow-pulse 3s infinite ease-in-out'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.6rem', letterSpacing: '0.1em', fontWeight: 800, color: 'var(--accent-coral)' }}>MEMBER CARD</span>
                  <span className="success-badge" style={{ fontSize: '0.6rem', padding: '0.1rem 0.4rem', border: '1px solid rgba(16, 185, 129, 0.4)', background: 'rgba(16, 185, 129, 0.1)' }}>✓ SCAN READY</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', marginTop: '0.2rem' }}>
                  {profile.logoUrl ? (
                    <img src={profile.logoUrl} alt="Logo" className="preview-logo" style={{ width: '28px', height: '28px', border: '1px solid var(--accent-coral)' }} />
                  ) : (
                    <div className="preview-logo-fallback" style={{ width: '28px', height: '28px', fontSize: '0.8rem' }}>🏋️‍♂️</div>
                  )}
                  <div>
                    <h6 style={{ fontSize: '0.8rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>{profile.name || 'Iron Forge Gym'}</h6>
                    <p style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', margin: 0 }}>{profile.domain ? `${profile.domain}.gymowner.in` : 'brand.gymowner.in'}</p>
                  </div>
                </div>

                {/* Digital Barcode Graphics */}
                <div className="mock-barcode-container" style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px',
                  width: '100%',
                  height: '42px',
                  justifyContent: 'center',
                  marginTop: '0.25rem'
                }}>
                  {[1, 3, 1, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 1, 2, 1, 4, 2, 1, 3].map((val, idx) => (
                    <div key={idx} style={{
                      width: `${val}px`,
                      height: '100%',
                      backgroundColor: idx % 3 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.85)',
                      borderRadius: '1px'
                    }} />
                  ))}
                </div>
                <span style={{ fontSize: '0.55rem', color: 'var(--text-muted)', letterSpacing: '0.2em', fontFamily: 'monospace' }}>#9876543210</span>
              </div>

              <div className="gym-quick-info" style={{ marginTop: '0.25rem' }}>
                <div className="info-row">
                  <MapPin size={12} className="info-icon" />
                  <span>Main Campus Branch</span>
                </div>
                <div className="info-row">
                  <Phone size={12} className="info-icon" />
                  <span>{profile.phone || '+91 98765 43210'}</span>
                </div>
                <div className="info-row">
                  <Mail size={12} className="info-icon" />
                  <span>{profile.email || 'support@gym.com'}</span>
                </div>
              </div>

              <div className="preview-amenities-scroller">
                <h6>Gym Amenities</h6>
                <div className="amenities-horizontal-list">
                  {profile.amenities.length > 0 ? (
                    profile.amenities.map((amenity, i) => (
                      <span key={i} className="app-amenity-badge">
                        {amenity}
                      </span>
                    ))
                  ) : (
                    <span className="no-amenities-text">No amenities selected yet</span>
                  )}
                </div>
              </div>

              <div className="preview-action-block">
                <button type="button" className="app-cta-btn">
                  Join Member Portal
                </button>
                <div className="referral-box">
                  <Award size={14} className="referral-icon" />
                  <span>Refer and Earn Free Sessions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-tab-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 2rem;
        }

        @media (max-width: 1024px) {
          .profile-tab-grid {
            grid-template-columns: 1fr;
          }
        }

        .section-title {
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 1rem;
        }

        .section-title h3 {
          font-size: 1.4rem;
          margin-bottom: 0.25rem;
        }

        .section-title p {
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        .grid-2-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        @media (max-width: 576px) {
          .grid-2-col {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }

        .grid-3-col {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }

        @media (max-width: 576px) {
          .grid-3-col {
            grid-template-columns: 1fr;
          }
        }

        .input-group-subdomain {
          display: flex;
          align-items: center;
          background-color: var(--bg-input);
          border: 1px solid var(--border-medium);
          border-radius: 8px;
          overflow: hidden;
        }

        .domain-input {
          border: none !important;
          border-radius: 0 !important;
          flex: 1;
        }

        .domain-suffix {
          background-color: var(--bg-hover);
          color: var(--text-secondary);
          padding: 0.75rem 0.85rem;
          font-size: 0.85rem;
          font-weight: 600;
          border-left: 1px solid var(--border-light);
        }

        .social-links-section {
          margin-bottom: 1.5rem;
        }

        .amenities-selection {
          margin-bottom: 2rem;
        }

        .amenities-checklist {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .amenity-chip {
          background-color: var(--bg-elevated);
          border: 1px solid var(--border-light);
          color: var(--text-secondary);
          padding: 0.4rem 0.85rem;
          border-radius: 100px;
          font-size: 0.8rem;
          font-family: var(--font-sans);
          font-weight: 550;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .amenity-chip:hover {
          color: #ffffff;
          border-color: var(--text-muted);
          background-color: var(--bg-hover);
        }

        .amenity-chip.active-chip {
          background: linear-gradient(135deg, rgba(255, 107, 74, 0.15), rgba(139, 92, 246, 0.15));
          border-color: var(--accent-coral);
          color: var(--accent-coral);
          font-weight: 600;
        }

        .form-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          border-top: 1px solid var(--border-light);
          padding-top: 1.5rem;
        }

        .btn-save {
          min-width: 180px;
        }

        .save-confirmation {
          animation: fadeIn 0.3s ease;
        }

        /* Mobile Device Frame styling */
        .preview-panel-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .preview-header {
          width: 100%;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 0.75rem;
        }

        .mobile-frame-wrapper {
          width: 290px;
          height: 560px;
          border: 10px solid #1c1d24;
          border-radius: 40px;
          background-color: #0d0e12;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 2px rgba(255,255,255,0.05);
          position: relative;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .phone-notch {
          width: 110px;
          height: 18px;
          background-color: #1c1d24;
          border-bottom-left-radius: 12px;
          border-bottom-right-radius: 12px;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          z-index: 50;
        }

        .phone-screen {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 0.6rem;
          color: #ffffff;
          overflow: hidden;
          font-size: 0.85rem;
        }

        .screen-header {
          display: flex;
          justify-content: space-between;
          padding: 0.25rem 0.6rem;
          font-size: 0.65rem;
          color: var(--text-secondary);
          z-index: 40;
        }

        .mobile-app-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          margin-top: 0.25rem;
          gap: 1rem;
          padding-right: 2px;
        }

        /* Hide scrollbars inside mobile preview to feel like a real app */
        .mobile-app-content::-webkit-scrollbar {
          display: none;
        }

        .gym-banner-graphic {
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          height: 90px;
          border-radius: 14px;
          position: relative;
          display: flex;
          align-items: flex-end;
          padding: 0.6rem;
          overflow: hidden;
          box-shadow: inset 0 -40px 40px rgba(0,0,0,0.5);
        }

        .gym-tag {
          font-size: 0.55rem;
          font-weight: 800;
          background-color: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(4px);
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          letter-spacing: 0.05em;
        }

        .gym-brand-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0 0.25rem;
        }

        .preview-logo {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid var(--accent-coral);
        }

        .preview-logo-fallback {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--bg-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .brand-titles h5 {
          font-size: 0.95rem;
          font-weight: 700;
          line-height: 1.1;
        }

        .sub-domain-label {
          font-size: 0.6rem;
          color: var(--accent-coral);
          font-weight: 550;
        }

        .gym-quick-info {
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 10px;
          padding: 0.6rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.65rem;
          color: var(--text-secondary);
        }

        .info-icon {
          color: var(--accent-violet);
        }

        .preview-amenities-scroller {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          padding: 0 0.25rem;
        }

        .preview-amenities-scroller h6 {
          font-size: 0.75rem;
          font-weight: 600;
          color: #ffffff;
        }

        .amenities-horizontal-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.3rem;
        }

        .app-amenity-badge {
          background-color: var(--bg-hover);
          color: #ffffff;
          font-size: 0.55rem;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.05);
        }

        .no-amenities-text {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .preview-action-block {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding-bottom: 0.5rem;
        }

        .app-cta-btn {
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          border: none;
          color: #ffffff;
          width: 100%;
          padding: 0.6rem;
          border-radius: 8px;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(255, 107, 74, 0.2);
        }

        .referral-box {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.3rem;
          font-size: 0.55rem;
          color: var(--text-secondary);
          border: 1px dashed rgba(255,255,255,0.1);
          padding: 0.35rem;
          border-radius: 6px;
        }

        .referral-icon {
          color: var(--accent-amber);
        }
      `}</style>
    </div>

    {/* Consolidated SaaS Subscription Scale Area */}
    <div className="profile-billing-section" style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <SaaSPlanSlider currentPlan={currentPlan} onPlanSelect={onPlanSelect} />
    </div>
  </div>
  );
}
