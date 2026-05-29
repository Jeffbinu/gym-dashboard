import { useState } from 'react';
import { Plus, X, Check, Sparkles, Building, Trash } from 'lucide-react';
import type { ConsumerPlan } from '../types';

interface MembershipTabProps {
  plans: ConsumerPlan[];
  onAddPlan: (plan: ConsumerPlan) => void;
  onDeletePlan: (id: string) => void;
}

export default function MembershipTab({ plans, onAddPlan, onDeletePlan }: MembershipTabProps) {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [newPlan, setNewPlan] = useState<Partial<ConsumerPlan>>({
    name: '',
    price: 0,
    billingPeriod: 'monthly',
    features: [],
    branchAccess: 'All Branches'
  });

  const [featureInput, setFeatureInput] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewPlan(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value
    }));
  };

  const handleAddFeature = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && featureInput.trim()) {
      e.preventDefault();
      const currentFeatures = newPlan.features || [];
      if (!currentFeatures.includes(featureInput.trim())) {
        setNewPlan(prev => ({
          ...prev,
          features: [...currentFeatures, featureInput.trim()]
        }));
      }
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (feature: string) => {
    const currentFeatures = newPlan.features || [];
    setNewPlan(prev => ({
      ...prev,
      features: currentFeatures.filter(f => f !== feature)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlan.name || !newPlan.price) return;

    const planToSubmit: ConsumerPlan = {
      id: `cpl-${Date.now()}`,
      name: newPlan.name,
      price: newPlan.price,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      billingPeriod: newPlan.billingPeriod as any,
      features: newPlan.features && newPlan.features.length > 0 ? newPlan.features : ['Standard gym floor access'],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      branchAccess: newPlan.branchAccess as any
    };

    onAddPlan(planToSubmit);
    setShowModal(false);
    setNewPlan({
      name: '',
      price: 0,
      billingPeriod: 'monthly',
      features: [],
      branchAccess: 'All Branches'
    });
  };

  const getBillingPeriodLabel = (period: string) => {
    if (period === 'monthly') return '/mo';
    if (period === 'quarterly') return '/qt';
    return '/yr';
  };

  return (
    <div className="membership-tab-container">
      <div className="membership-action-header flex-between glass-card">
        <div className="header-meta">
          <h3>Membership Plans</h3>
          <p>Publish and edit retail plans visible on customer checkout pages.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} />
          <span>Create New Plan</span>
        </button>
      </div>

      <div className="membership-plans-grid">
        {plans.map((plan) => (
          <div key={plan.id} className="glass-card gym-consumer-plan-card" style={{
            background: 'rgba(15, 17, 24, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.04)',
            borderRadius: '16px',
            overflow: 'hidden',
            padding: 0
          }}>
            {/* Elegant Sunset Accent Header */}
            <div style={{
              height: '4px',
              background: 'linear-gradient(to right, var(--accent-coral), var(--accent-violet))',
              width: '100%'
            }} />
            
            <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
              <button 
                className="delete-plan-btn"
                onClick={() => onDeletePlan(plan.id)}
                title="Delete member plan"
                style={{ top: '15px', right: '15px' }}
              >
                <Trash size={13} />
              </button>

              <div className="card-top">
                <div className="plan-icon-wrapper" style={{
                  background: 'rgba(220, 174, 29, 0.08)',
                  borderColor: 'rgba(220, 174, 29, 0.2)',
                  color: 'var(--accent-violet)'
                }}>
                  <Sparkles size={16} />
                </div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginTop: '0.5rem' }}>{plan.name}</h4>
                
                <div className="consumer-price" style={{ marginTop: '0.25rem' }}>
                  <span className="cur" style={{ color: 'var(--accent-violet)', fontWeight: 700 }}>₹</span>
                  <span className="amt" style={{ fontSize: '2.1rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff' }}>
                    {plan.price.toLocaleString()}
                  </span>
                  <span className="per" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {getBillingPeriodLabel(plan.billingPeriod)}
                  </span>
                </div>
              </div>

              <div className="card-divider" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }} />

              <div className="card-details">
                <div className="access-info-row" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '8px',
                  padding: '0.4rem 0.6rem',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--text-secondary)'
                }}>
                  <Building size={14} className="access-icon" style={{ color: 'var(--accent-coral)' }} />
                  <span>Scope: <strong style={{ color: '#ffffff' }}>{plan.branchAccess}</strong></span>
                </div>

                <ul className="consumer-features-list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
                  {plan.features.map((feat, i) => (
                    <li key={i} className="consumer-feat-item" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                      <Check size={12} className="feat-check" style={{ color: 'var(--accent-violet)', flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Plan Designer Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content glass-card large-modal">
            <div className="modal-header flex-between">
              <h4>Design Consumer Membership Plan</h4>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="modal-body-split">
              {/* Designer Form */}
              <form onSubmit={handleSubmit} className="modal-form flex-form">
                <div className="form-group">
                  <label className="form-label">Plan Display Title</label>
                  <input
                    type="text"
                    name="name"
                    value={newPlan.name}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. Bronze Cardio Tier, VIP Access"
                    required
                  />
                </div>

                <div className="grid-2-col">
                  <div className="form-group">
                    <label className="form-label">Retail Price (INR)</label>
                    <input
                      type="number"
                      name="price"
                      value={newPlan.price || ''}
                      onChange={handleInputChange}
                      className="form-control"
                      placeholder="₹ 1,999"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Billing Recurrence</label>
                    <select
                      name="billingPeriod"
                      value={newPlan.billingPeriod}
                      onChange={handleInputChange}
                      className="form-control"
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Facility Access Level</label>
                  <select
                    name="branchAccess"
                    value={newPlan.branchAccess}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="All Branches">All Franchise Branches</option>
                    <option value="Single Branch Only">Single Location Access Only</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Key Features & Privileges</label>
                  <input
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={handleAddFeature}
                    className="form-control"
                    placeholder="Type feature and press Enter..."
                  />
                  <div className="tags-display">
                    {newPlan.features?.map((feat, i) => (
                      <span key={i} className="feature-tag">
                        {feat}
                        <button type="button" className="tag-remove-btn" onClick={() => handleRemoveFeature(feat)}>
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-block modal-submit-btn">
                  Publish Plan to Mobile App
                </button>
              </form>

              {/* Real-time Designer Live Preview Card */}
              <div className="designer-preview-panel">
                <span className="live-pill">Live Customizer Preview</span>
                <div className="gym-consumer-plan-card preview-card-widget">
                  <div className="card-top">
                    <div className="plan-icon-wrapper font-glow-orange">
                      <Sparkles size={16} />
                    </div>
                    <h4>{newPlan.name || 'Fighter Core Tier'}</h4>
                    <div className="consumer-price">
                      <span className="cur">₹</span>
                      <span className="amt">{(newPlan.price || 0).toLocaleString()}</span>
                      <span className="per">{getBillingPeriodLabel(newPlan.billingPeriod || 'monthly')}</span>
                    </div>
                  </div>

                  <div className="card-divider" />

                  <div className="card-details">
                    <div className="access-info-row">
                      <Building size={14} className="access-icon" />
                      <span>Access: <strong>{newPlan.branchAccess}</strong></span>
                    </div>

                    <ul className="consumer-features-list">
                      {newPlan.features && newPlan.features.length > 0 ? (
                        newPlan.features.map((feat, i) => (
                          <li key={i} className="consumer-feat-item">
                            <Check size={12} className="feat-check" />
                            <span>{feat}</span>
                          </li>
                        ))
                      ) : (
                        <li className="consumer-feat-item placeholder-feat">
                          <Check size={12} className="feat-check" />
                          <span>Standard gym floor access</span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .membership-tab-container {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .membership-action-header {
          padding: 1.25rem 1.75rem;
        }

        .membership-plans-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .gym-consumer-plan-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          padding: 1.75rem;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .gym-consumer-plan-card:hover {
          border-color: var(--border-violet);
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.05);
        }

        .delete-plan-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          opacity: 0;
          transition: all 0.2s ease;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gym-consumer-plan-card:hover .delete-plan-btn {
          opacity: 1;
        }

        .delete-plan-btn:hover {
          color: #ef4444;
          background-color: rgba(239, 68, 68, 0.1);
        }

        .card-top {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0.5rem;
        }

        .plan-icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--accent-violet-glow), var(--accent-coral-glow));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-violet);
          border: 1px solid var(--border-light);
        }

        .font-glow-orange {
          color: var(--accent-coral) !important;
        }

        .card-top h4 {
          font-size: 1.15rem;
          font-weight: 750;
        }

        .consumer-price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          margin-top: 0.25rem;
        }

        .consumer-price .cur {
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
          margin-right: 1px;
        }

        .consumer-price .amt {
          font-family: var(--font-heading);
          font-size: 2.1rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.02em;
        }

        .consumer-price .per {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-left: 0.15rem;
        }

        .card-divider {
          height: 1px;
          background-color: var(--border-light);
          width: 100%;
        }

        .card-details {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .access-info-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
          background-color: var(--bg-input);
          padding: 0.4rem 0.6rem;
          border-radius: 8px;
          border: 1px solid var(--border-light);
        }

        .access-icon {
          color: var(--accent-coral);
        }

        .consumer-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .consumer-feat-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.3;
        }

        .feat-check {
          color: var(--accent-emerald);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .placeholder-feat {
          opacity: 0.5;
        }

        /* Large Modal & Split Designer Styling */
        .large-modal {
          width: 820px !important;
        }

        .modal-body-split {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 2rem;
          margin-top: 1rem;
        }

        @media (max-width: 768px) {
          .modal-body-split {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .flex-form {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .designer-preview-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          background-color: var(--bg-input);
          border: 1px solid var(--border-light);
          border-radius: 12px;
          padding: 1.5rem;
          justify-content: center;
        }

        .live-pill {
          background-color: var(--accent-coral-glow);
          border: 1px solid var(--border-accent);
          color: var(--accent-coral);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .preview-card-widget {
          width: 100%;
          border-color: var(--accent-coral) !important;
          background-color: var(--bg-surface) !important;
        }

        /* Feature Input Tags */
        .tags-display {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-top: 0.5rem;
        }

        .feature-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background-color: var(--bg-hover);
          color: #ffffff;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          border: 1px solid var(--border-light);
        }

        .tag-remove-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
        }

        .tag-remove-btn:hover {
          color: #ef4444;
        }
      `}</style>
    </div>
  );
}
