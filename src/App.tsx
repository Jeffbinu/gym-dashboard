import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import { SAAS_PLANS } from './components/SaaSPlanSlider';
import ProfileTab from './components/ProfileTab';
import BranchesTab from './components/BranchesTab';
import AdminsTab from './components/AdminsTab';
import MembershipTab from './components/MembershipTab';
import AnalyticsTab from './components/AnalyticsTab';
import type { 
  SaaSPlan, 
  GymProfile, 
  GymBranch, 
  AdminUser, 
  ConsumerPlan 
} from './types';
import { 
  ChevronRight,
  GitBranch,
  CreditCard,
  Users
} from 'lucide-react';

export default function App() {
   const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [setupCollapsed, setSetupCollapsed] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Landing page vs App dashboard view routing state
  const [viewMode, setViewMode] = useState<'landing' | 'app'>(() => {
    const saved = localStorage.getItem('gymowner_session');
    return saved ? 'app' : 'landing';
  });

  // 0. User Session state
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    const saved = localStorage.getItem('gymowner_session');
    return saved ? JSON.parse(saved) : null;
  });

  // 1. SaaS plan state (defaults to Silver)
  const [currentPlan, setCurrentPlan] = useState<SaaSPlan>(() => {
    const saved = localStorage.getItem('gymowner_current_plan');
    return saved ? JSON.parse(saved) : SAAS_PLANS[1];
  });

  // 2. Gym profile state
  const [gymProfile, setGymProfile] = useState<GymProfile>(() => {
    const saved = localStorage.getItem('gymowner_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Iron Forge Club',
      phone: '+91 98765 43210',
      email: 'contact@ironforge.in',
      domain: 'ironforge',
      logoUrl: '',
      facebook: 'ironforge.fit',
      instagram: 'ironforge.fit',
      twitter: 'ironforgefit',
      amenities: ['Cardio Zone', 'Heavy Weights', 'Showers & Lockers', 'Personal Training']
    };
  });

  // 3. Branches state
  const [branches, setBranches] = useState<GymBranch[]>(() => {
    const saved = localStorage.getItem('gymowner_branches');
    return saved ? JSON.parse(saved) : [
      { id: 'br-1', name: 'Iron Forge Downtown', address: 'Plot 42, Sector 5, HSR Layout, Bengaluru', manager: 'Jeffrin Binu', phone: '+91 98765 43211', memberCount: 642, status: 'Active' },
      { id: 'br-2', name: 'Iron Forge North Side', address: 'Royal Galleria, Indiranagar, Bengaluru', manager: 'Coach Priya', phone: '+91 98765 43212', memberCount: 486, status: 'Active' },
      { id: 'br-3', name: 'Iron Forge South Metro', address: '3rd Floor, Metro Plaza, Jayanagar, Bengaluru', manager: 'Coach Sameer', phone: '+91 98765 43213', memberCount: 300, status: 'Active' }
    ];
  });

  // 4. Admins state
  const [admins, setAdmins] = useState<AdminUser[]>(() => {
    const saved = localStorage.getItem('gymowner_admins');
    return saved ? JSON.parse(saved) : [
      { id: 'usr-1', name: 'Jeffrin Binu', email: 'jeffrin@gymowner.in', role: 'Super Admin', branches: ['All Branches'], status: 'Active' },
      { id: 'usr-2', name: 'Rahul Sharma', email: 'rahul@ironforge.in', role: 'Branch Manager', branches: ['Iron Forge Downtown'], status: 'Active' },
      { id: 'usr-3', name: 'Priya Patel', email: 'priya@ironforge.in', role: 'Branch Manager', branches: ['Iron Forge North Side'], status: 'Active' },
      { id: 'usr-4', name: 'Karan Singh', email: 'karan@ironforge.in', role: 'Trainer Lead', branches: ['Iron Forge South Metro'], status: 'Pending' }
    ];
  });

  // 5. Gym Consumer Plans state
  const [consumerPlans, setConsumerPlans] = useState<ConsumerPlan[]>(() => {
    const saved = localStorage.getItem('gymowner_consumer_plans');
    return saved ? JSON.parse(saved) : [
      { id: 'cpl-1', name: 'Basic Floor Access', price: 1299, billingPeriod: 'monthly', features: ['Access to single gym location', 'Standard strength & cardio machines', 'Locker room access'], branchAccess: 'Single Branch Only' },
      { id: 'cpl-2', name: 'Gold Club Member', price: 2499, billingPeriod: 'monthly', features: ['Access to all Iron Forge branches', 'Free access to Yoga & Spin group classes', 'Steam room access'], branchAccess: 'All Branches' },
      { id: 'cpl-3', name: 'Elite VIP Package', price: 4999, billingPeriod: 'monthly', features: ['Access to all branches', 'Unlimited group workouts & boxing events', 'Juice Bar discount (20% off)'], branchAccess: 'All Branches' }
    ];
  });

  // Dynamic persistence sync effects
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('gymowner_session', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('gymowner_session');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('gymowner_current_plan', JSON.stringify(currentPlan));
  }, [currentPlan]);

  useEffect(() => {
    localStorage.setItem('gymowner_profile', JSON.stringify(gymProfile));
  }, [gymProfile]);

  useEffect(() => {
    localStorage.setItem('gymowner_branches', JSON.stringify(branches));
  }, [branches]);

  useEffect(() => {
    localStorage.setItem('gymowner_admins', JSON.stringify(admins));
  }, [admins]);

  useEffect(() => {
    localStorage.setItem('gymowner_consumer_plans', JSON.stringify(consumerPlans));
  }, [consumerPlans]);

  // Auth flow callbacks
   const handleAuthSuccess = (
    user: { name: string; email: string },
    gymData?: {
      gymProfile: GymProfile;
      branches: GymBranch[];
      admins: AdminUser[];
      consumerPlans: ConsumerPlan[];
      currentPlan: SaaSPlan;
    }
  ) => {
    setCurrentUser(user);
    if (gymData) {
      setGymProfile(gymData.gymProfile);
      setBranches(gymData.branches);
      setAdmins(gymData.admins);
      setConsumerPlans(gymData.consumerPlans);
      setCurrentPlan(gymData.currentPlan);
    }
    setActiveTab('dashboard');
    setViewMode('app');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('gymowner_session');
    setActiveTab('dashboard');
    setViewMode('landing');
  };

  // Tab routing controllers
  const handleProfileUpdate = (updatedProfile: GymProfile) => setGymProfile(updatedProfile);
  const handleAddBranch = (branch: GymBranch) => setBranches(prev => [...prev, branch]);
  const handleToggleBranchStatus = (id: string) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, status: b.status === 'Active' ? 'Inactive' : 'Active' } : b));
  };
  const handleInviteAdmin = (admin: AdminUser) => setAdmins(prev => [...prev, admin]);
  const handleRevokeAccess = (id: string) => setAdmins(prev => prev.filter(u => u.id !== id));
  const handleAddPlan = (plan: ConsumerPlan) => setConsumerPlans(prev => [...prev, plan]);
  const handleDeletePlan = (id: string) => setConsumerPlans(prev => prev.filter(p => p.id !== id));

  // Calculated properties
  const totalGymMembers = branches.reduce((sum, b) => sum + (b.status === 'Active' ? b.memberCount : 0), 0);

  // Custom Setup Checklist metrics
  const checklistItems = [
    { id: 'profile', text: 'Define Gym Identity & Logo', done: !!gymProfile.name && !!gymProfile.email },
    { id: 'branches', text: 'Register Operational Branches', done: branches.length > 0 },
    { id: 'admins', text: 'Delegate Access to Managers', done: admins.length > 1 },
    { id: 'plans', text: 'Design Membership Products', done: consumerPlans.length > 0 },
    { id: 'billing', text: 'Select gymowner.in Platform Tier', done: !!currentPlan.name }
  ];
  
  const completedSteps = checklistItems.filter(item => item.done).length;

   if (viewMode === 'landing') {
    return (
      <LandingPage 
        onAuthSuccess={handleAuthSuccess} 
        currentUser={currentUser} 
        onEnterDashboard={() => setViewMode('app')} 
      />
    );
  }

  return (
    <div className="app-container" style={{ '--sidebar-width': sidebarCollapsed ? '74px' : '280px' } as React.CSSProperties}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentPlan={currentPlan} 
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      {mobileSidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <div className="main-content">
        <Header 
          currentTab={activeTab} 
          gymProfile={gymProfile} 
          setActiveTab={setActiveTab} 
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          mobileSidebarOpen={mobileSidebarOpen}
          setMobileSidebarOpen={setMobileSidebarOpen}
          onLogout={handleLogout}
          currentUser={currentUser}
        />

        <main className="content-body">
          {activeTab === 'dashboard' && (
            <div className="dashboard-root-panel">
              {/* Onboarding steps list card - Auto Hides if complete */}
              {completedSteps < checklistItems.length && (
                setupCollapsed ? (
                  <div className="glass-card collapsible-header-banner flex-between" style={{ padding: '0.85rem 1.5rem', animation: 'fadeIn 0.3s ease-out', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <span className="success-badge">🎉 Setup Progress ({completedSteps}/{checklistItems.length})</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 550 }}>
                        Franchise configuration is operational. Expand to manage brand settings.
                      </span>
                    </div>
                    <button className="collapsible-trigger-btn" onClick={() => setSetupCollapsed(false)}>
                      Configure Setup
                    </button>
                  </div>
                ) : (
                  <div className="glass-card welcome-hero-card">
                    <div className="welcome-banner-flex">
                      <div className="banner-left">
                        <span className="setup-badge">Suite Configuration</span>
                        <h3>Set Up {gymProfile.name || 'Your Gym'}</h3>
                        <p className="welcome-desc">
                          Complete your brand settings to deploy and publish your digital franchise operations.
                        </p>
                        
                        <div className="progress-bar-block">
                          <div className="flex-between progress-bar-label">
                            <span>Configuration Progress</span>
                            <strong>{completedSteps} of {checklistItems.length} steps</strong>
                          </div>
                          <div className="bar-outer">
                            <div 
                              className="bar-inner" 
                              style={{ width: `${(completedSteps / checklistItems.length) * 100}%` }} 
                            />
                          </div>
                        </div>

                        <button className="collapsible-trigger-btn" style={{ marginTop: '1.25rem' }} onClick={() => setSetupCollapsed(true)}>
                          Hide Checklist
                        </button>
                      </div>

                      <div className="banner-right">
                        <div className="step-checklist">
                          {checklistItems.map((item) => (
                            <div key={item.id} className="checklist-row" onClick={() => setActiveTab(item.id)}>
                              <span className={`check-icon-sphere ${item.done ? 'checked' : ''}`}>
                                {item.done ? '✓' : ''}
                              </span>
                              <span className={`check-text ${item.done ? 'strikethrough' : ''}`}>
                                {item.text}
                              </span>
                              <ChevronRight size={14} className="chevron-icon" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}

              {/* Quick Metrics Summary Grid (Pure Statistics, No Duplicate Navigation Clicks) */}
              <div className="grid-3 dashboard-quick-metrics" style={{ marginTop: 0 }}>
                <div className="glass-card overview-metric-tile-static">
                  <div className="metric-header flex-between">
                    <span className="metric-title-lbl">Locations Scope</span>
                    <GitBranch size={14} style={{ color: 'var(--accent-cyan)' }} />
                  </div>
                  <div className="metric-big-val">
                    {branches.length} <span className="metric-lbl-span">Branches</span>
                  </div>
                  <p className="metric-subtext">Across India. Active operation tracking.</p>
                </div>

                <div className="glass-card overview-metric-tile-static">
                  <div className="metric-header flex-between">
                    <span className="metric-title-lbl">Available Tiers</span>
                    <CreditCard size={14} style={{ color: 'var(--accent-coral)' }} />
                  </div>
                  <div className="metric-big-val">
                    {consumerPlans.length} <span className="metric-lbl-span">Plans</span>
                  </div>
                  <p className="metric-subtext">Active packages visible on customer checkout.</p>
                </div>

                <div className="glass-card overview-metric-tile-static">
                  <div className="metric-header flex-between">
                    <span className="metric-title-lbl">Authorized Admins</span>
                    <Users size={14} style={{ color: 'var(--accent-violet)' }} />
                  </div>
                  <div className="metric-big-val">
                    {admins.length} <span className="metric-lbl-span">Staff</span>
                  </div>
                  <p className="metric-subtext">Managing system operations and terminals.</p>
                </div>
              </div>

              {/* Active Franchise Network Grid */}
              <div className="glass-card active-franchise-scope-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'rgba(15, 17, 24, 0.65)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '16px' }}>
                <div className="panel-head flex-between">
                  <div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>Active Franchise Network</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>Visual status and load metrics of your registered physical facility channels.</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                  {branches.map(branch => (
                    <div key={branch.id} style={{
                      background: 'var(--bg-input)',
                      border: '1px solid rgba(255, 255, 255, 0.03)',
                      borderRadius: '12px',
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.85rem',
                      transition: 'all 0.2s ease'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <div style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '8px',
                            background: 'rgba(6, 182, 212, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-cyan)'
                          }}>
                            <GitBranch size={14} />
                          </div>
                          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>{branch.name}</span>
                        </div>
                        <span className={`success-badge`} style={{
                          fontSize: '0.65rem',
                          background: branch.status === 'Active' ? 'rgba(16, 185, 129, 0.06)' : 'rgba(239, 68, 68, 0.06)',
                          borderColor: branch.status === 'Active' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                          color: branch.status === 'Active' ? 'var(--accent-emerald)' : '#ef4444'
                        }}>
                          {branch.status}
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        <span>Manager: <strong>{branch.manager}</strong></span>
                        <span>Hotline: <strong>{branch.phone.split(' ')[1] || branch.phone}</strong></span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                          <span>Capacity Ratio</span>
                          <strong>{branch.memberCount} Members</strong>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '100px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.02)' }}>
                          <div style={{
                            height: '100%',
                            width: `${Math.min((branch.memberCount / 800) * 100, 100)}%`,
                            background: 'linear-gradient(to right, var(--accent-cyan), var(--accent-violet))',
                            borderRadius: '100px'
                          }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ecosystem Overview */}
              <div className="grid-2 dashboard-ecosystem-panels">
                <div className="glass-card live-status-panel glowing-card-pulse" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="panel-head flex-between">
                    <h4>Ecosystem Client Allocation</h4>
                    <span className="success-badge">Synced Live</span>
                  </div>
                  <div className="live-telemetry-box">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                      <div className="primary-number-large" style={{ margin: 0 }}>
                        {totalGymMembers.toLocaleString()}
                        <span className="lbl-mini">Active Members</span>
                      </div>
                      <div className="gauge-percentage-pill" style={{
                        background: 'rgba(139, 92, 246, 0.08)',
                        border: '1px solid rgba(139, 92, 246, 0.2)',
                        color: 'var(--accent-violet)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.25rem 0.5rem',
                        borderRadius: '6px'
                      }}>
                        {currentPlan.maxClients === Infinity ? '0.1%' : `${((totalGymMembers / currentPlan.maxClients) * 100).toFixed(0)}% SaaS Capacity`}
                      </div>
                    </div>
                    
                    <div className="capacity-bar-details">
                      <div className="capacity-bar-outer" style={{ height: '8px' }}>
                        <div 
                          className="capacity-bar-inner" 
                          style={{ 
                            height: '100%',
                            width: `${currentPlan.maxClients === Infinity ? 10 : Math.min((totalGymMembers / currentPlan.maxClients) * 100, 100)}%`,
                            background: `linear-gradient(to right, var(--accent-coral), var(--accent-violet))`
                          }} 
                        />
                      </div>
                      <p className="subscription-cap-warning" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        {currentPlan.name === 'Platinum' ? (
                          'Platinum Tier active: Enjoy unlimited franchise scale capabilities.'
                        ) : (
                          `Capacity limit is ${currentPlan.maxClients.toLocaleString()} active members. Increase limits in "SaaS Plan Billing" if close to capacity.`
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-card recent-activity-panel">
                  <div className="panel-head flex-between">
                    <h4>Franchise Brand Activity</h4>
                    <span className="domain-pill">Recent Actions</span>
                  </div>
                  <div className="logs-scroller">
                    <div className="log-row">
                      <span className="log-badge-dot emerald-dot" />
                      <div className="log-body">
                        <span className="log-time">Just Now</span>
                        <p>Plan <strong>"Basic Floor Access"</strong> edited by Jeffrin Binu</p>
                      </div>
                    </div>
                    <div className="log-row">
                      <span className="log-badge-dot orange-dot" />
                      <div className="log-body">
                        <span className="log-time">14 mins ago</span>
                        <p>Downtown Branch manager assigned to <strong>Coach Rahul</strong></p>
                      </div>
                    </div>
                    <div className="log-row">
                      <span className="log-badge-dot violet-dot" />
                      <div className="log-body">
                        <span className="log-time">2 hours ago</span>
                        <p>Credential invite sent to <strong>karan@ironforge.in</strong></p>
                      </div>
                    </div>
                    <div className="log-row">
                      <span className="log-badge-dot cyan-dot" />
                      <div className="log-body">
                        <span className="log-time">Yesterday</span>
                        <p>Domain active at <strong>ironforge.gymowner.in</strong></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <ProfileTab 
              gymProfile={gymProfile} 
              onProfileUpdate={handleProfileUpdate} 
              currentPlan={currentPlan}
              onPlanSelect={setCurrentPlan}
            />
          )}

          {activeTab === 'branches' && (
            <BranchesTab 
              branches={branches} 
              onAddBranch={handleAddBranch} 
              onToggleBranchStatus={handleToggleBranchStatus} 
            />
          )}

          {activeTab === 'admins' && (
            <AdminsTab 
              admins={admins} 
              branches={branches} 
              onInviteAdmin={handleInviteAdmin} 
              onRevokeAccess={handleRevokeAccess} 
            />
          )}

          {activeTab === 'plans' && (
            <MembershipTab 
              plans={consumerPlans} 
              onAddPlan={handleAddPlan} 
              onDeletePlan={handleDeletePlan} 
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsTab />
          )}
        </main>
      </div>

      <style>{`
        /* App.tsx Layout CSS overrides */
        .dashboard-root-panel {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          animation: fadeIn 0.4s ease-out;
        }

        .welcome-hero-card {
          padding: 2.25rem !important;
          background: linear-gradient(135deg, rgba(15, 17, 24, 0.9), rgba(22, 26, 36, 0.9)) !important;
          border-color: rgba(255,255,255,0.06);
          position: relative;
        }

        .welcome-banner-flex {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 2.5rem;
          align-items: center;
        }

        @media (max-width: 900px) {
          .welcome-banner-flex {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .setup-badge {
          background-color: var(--accent-coral-glow);
          color: var(--accent-coral);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.6rem;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border: 1px solid rgba(255, 107, 74, 0.25);
          display: inline-block;
          margin-bottom: 0.5rem;
        }

        .banner-left h3 {
          font-size: 1.95rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
        }

        .welcome-desc {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.45;
          margin-bottom: 1.5rem;
        }

        .progress-bar-block {
          background-color: var(--bg-input);
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid var(--border-light);
        }

        .progress-bar-label {
          font-size: 0.75rem;
          margin-bottom: 0.5rem;
          color: var(--text-secondary);
        }

        .progress-bar-label strong {
          color: #ffffff;
        }

        .bar-outer {
          height: 8px;
          background-color: var(--bg-hover);
          border-radius: 100px;
          overflow: hidden;
        }

        .bar-inner {
          height: 100%;
          border-radius: 100px;
          background: linear-gradient(to right, var(--accent-coral), var(--accent-violet));
          transition: width 0.4s ease;
        }

        /* Onboarding steps list style */
        .step-checklist {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .checklist-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.85rem;
          background-color: rgba(255, 255, 255, 0.015);
          border: 1px solid var(--border-light);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .checklist-row:hover {
          background-color: var(--bg-hover);
          transform: translateX(3px);
          border-color: rgba(255,255,255,0.1);
        }

        .check-icon-sphere {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 1.5px solid var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          color: transparent;
          font-weight: 700;
          transition: all 0.2s ease;
        }

        .check-icon-sphere.checked {
          background-color: var(--accent-emerald);
          border-color: var(--accent-emerald);
          color: #ffffff;
        }

        .check-text {
          font-size: 0.8rem;
          font-weight: 550;
          color: var(--text-secondary);
          flex: 1;
        }

        .check-text.strikethrough {
          text-decoration: line-through;
          color: var(--text-muted);
          font-weight: 400;
        }

        .chevron-icon {
          color: var(--text-muted);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .checklist-row:hover .chevron-icon {
          opacity: 1;
        }

        /* Metrics grid */
        .dashboard-quick-metrics {
          margin-top: 0.5rem;
        }

        .overview-metric-tile-static {
          padding: 1.25rem 1.5rem !important;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          cursor: default;
          transition: all 0.3s ease;
        }

        .overview-metric-tile-static:hover {
          border-color: rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .metric-header {
          margin-bottom: 0.5rem;
        }

        .metric-title-lbl {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .bullet-glow {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .cyan-bullet {
          background-color: var(--accent-cyan);
          box-shadow: 0 0 8px var(--accent-cyan);
        }

        .orange-bullet {
          background-color: var(--accent-coral);
          box-shadow: 0 0 8px var(--accent-coral);
        }

        .violet-bullet {
          background-color: var(--accent-violet);
          box-shadow: 0 0 8px var(--accent-violet);
        }

        .metric-big-val {
          font-family: var(--font-heading);
          font-size: 2.1rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
        }

        .metric-lbl-span {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 550;
          color: var(--text-secondary);
        }

        .metric-subtext {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
        }

        /* Ecosystem status layouts */
        .dashboard-ecosystem-panels {
          gap: 1.5rem;
        }

        .live-status-panel, .recent-activity-panel {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .panel-head h4 {
          font-size: 1.1rem;
        }

        .primary-number-large {
          font-family: var(--font-heading);
          font-size: 3.25rem;
          font-weight: 800;
          color: #ffffff;
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          line-height: 1;
        }

        .lbl-mini {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 550;
        }

        .capacity-bar-details {
          margin-top: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .cap-labels {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .capacity-bar-outer {
          height: 6px;
          background-color: var(--bg-input);
          border-radius: 100px;
          overflow: hidden;
          border: 1px solid var(--border-light);
        }

        .capacity-bar-inner {
          height: 100%;
          border-radius: 100px;
        }

        .subscription-cap-warning {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
        }

        /* Logs scroll styles */
        .logs-scroller {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 220px;
          overflow-y: auto;
          padding-right: 5px;
        }

        .log-row {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .log-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .emerald-dot { background-color: var(--accent-emerald); }
        .orange-dot { background-color: var(--accent-coral); }
        .violet-dot { background-color: var(--accent-violet); }
        .cyan-dot { background-color: var(--accent-cyan); }

        .log-body {
          display: flex;
          flex-direction: column;
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.35;
        }

        .log-time {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 550;
        }

        .log-body strong {
          color: #ffffff;
        }
      `}</style>
    </div>
  );
}
