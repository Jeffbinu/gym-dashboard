import {
  LayoutDashboard,
  Settings,
  GitBranch,
  Users,
  CreditCard,
  Activity
} from 'lucide-react';
import type { SaaSPlan } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentPlan: SaaSPlan;
  collapsed: boolean;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  currentPlan,
  collapsed,
  mobileOpen,
  setMobileOpen
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'branches', label: 'Manage Branches', icon: GitBranch },
    { id: 'plans', label: 'Membership Plans', icon: CreditCard },
    { id: 'admins', label: 'Staff & Admins', icon: Users },
    { id: 'analytics', label: 'Analytics & Reports', icon: Activity },
    { id: 'profile', label: 'Gym Settings & Billing', icon: Settings },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div
        className="logo-section"
        style={{
          justifyContent: collapsed ? 'center' : 'flex-start',
          padding: collapsed ? '2rem 0.5rem' : '2rem 1.25rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <div className="logo-icon">🏋️‍♂️</div>
        <div className={`logo-text-wrapper ${collapsed ? 'collapsed' : ''}`}>
          <div className="logo-text">
            GymOwner
          </div>
        </div>
      </div>

      <nav
        className="nav-menu"
        style={{
          padding: collapsed ? '1.5rem 0.5rem' : '1.5rem 0.85rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setMobileOpen(false);
              }}
              title={collapsed ? item.label : undefined}
              style={{
                justifyContent: collapsed ? 'center' : 'flex-start',
                padding: collapsed ? '0.85rem' : '0.85rem 1rem',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <Icon size={18} className="nav-icon" style={{ flexShrink: 0 }} />
              <span className={`nav-label-text ${collapsed ? 'collapsed' : ''}`}>
                {item.label}
              </span>
              {activeTab === item.id && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      <div
        className="sidebar-footer"
        style={{
          padding: collapsed ? '0.75rem' : '1.25rem 1rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <div
          className="saas-status-pill"
          onClick={() => setActiveTab('profile')}
          title={collapsed ? `${currentPlan.name} Active Tier` : undefined}
          style={{
            padding: collapsed ? '0.75rem 0.5rem' : '0.75rem 1rem',
            display: 'flex',
            justifyContent: collapsed ? 'center' : 'flex-start',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <div className="pill-left" style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className={`dot-pulse-glow ${currentPlan.name.toLowerCase()}`} />
            <div className={`pill-meta ${collapsed ? 'collapsed' : ''}`}>
              <span className="tier-name">{currentPlan.name} Tier</span>
              <span className="tier-details">
                {currentPlan.maxClients === Infinity
                  ? 'Unlimited scale'
                  : `${currentPlan.maxClients.toLocaleString()} limit`}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .sidebar {
          width: var(--sidebar-width);
          background-color: var(--bg-surface);
          border-right: 1px solid var(--border-light);
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          display: flex;
          flex-direction: column;
          z-index: 100;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .logo-section {
          padding: 2rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 1px solid var(--border-light);
        }

        .logo-icon {
          font-size: 1.75rem;
          background: linear-gradient(135deg, var(--accent-coral-glow), var(--accent-violet-glow));
          padding: 0.25rem;
          border-radius: 8px;
          flex-shrink: 0;
        }

        .logo-text-wrapper {
          opacity: 1;
          max-width: 200px;
          overflow: hidden;
          transition: opacity 0.2s ease, max-width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .logo-text-wrapper.collapsed {
          opacity: 0;
          max-width: 0;
          pointer-events: none;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.03em;
          white-space: nowrap;
        }

        .logo-text span {
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nav-menu {
          flex: 1;
          padding: 1.5rem 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          overflow-y: auto;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          color: var(--text-secondary);
          background: none;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-family: var(--font-sans);
          font-weight: 550;
          font-size: 0.95rem;
          text-align: left;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          width: 100%;
        }

        .nav-item:hover {
          color: #ffffff;
          background-color: var(--bg-elevated);
        }

        .nav-item.active {
          color: #ffffff;
          background-color: var(--bg-hover);
          font-weight: 600;
        }

        .nav-icon {
          transition: transform 0.2s ease;
        }

        .nav-item:hover .nav-icon {
          transform: scale(1.1);
        }

        .nav-label-text {
          opacity: 1;
          max-width: 200px;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          transition: opacity 0.2s ease, max-width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: inline-block;
        }

        .nav-label-text.collapsed {
          opacity: 0;
          max-width: 0;
          pointer-events: none;
        }

        .active-indicator {
          position: absolute;
          left: 0;
          top: 25%;
          height: 50%;
          width: 4px;
          border-radius: 0 4px 4px 0;
          background: linear-gradient(to bottom, var(--accent-coral), var(--accent-violet));
        }

        .sidebar-footer {
          padding: 1.25rem 1rem;
          border-top: 1px solid var(--border-light);
        }

        .saas-status-pill {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          padding: 0.75rem 1rem;
          cursor: pointer;
          transition: all 0.25s ease;
          width: 100%;
        }

        .saas-status-pill:hover {
          background: rgba(240, 126, 92, 0.04);
          border-color: rgba(240, 126, 92, 0.15);
        }

        .pill-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .pill-meta {
          display: flex;
          flex-direction: column;
          opacity: 1;
          max-width: 200px;
          overflow: hidden;
          white-space: nowrap;
          transition: opacity 0.2s ease, max-width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .pill-meta.collapsed {
          opacity: 0;
          max-width: 0;
          pointer-events: none;
        }

        .tier-name {
          font-size: 0.8rem;
          font-weight: 700;
          color: #ffffff;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .tier-details {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        .dot-pulse-glow {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
        }

        .dot-pulse-glow.bronze {
          background-color: #cd7f32;
          box-shadow: 0 0 8px #cd7f32;
        }

        .dot-pulse-glow.silver {
          background-color: #c0c0c0;
          box-shadow: 0 0 8px #c0c0c0;
        }

        .dot-pulse-glow.gold {
          background-color: #ffd700;
          box-shadow: 0 0 8px #ffd700;
        }

        .dot-pulse-glow.platinum {
          background-color: var(--accent-coral);
          box-shadow: 0 0 8px var(--accent-coral);
        }

        @media (max-width: 1024px) {
          .sidebar {
            transform: translateX(-100%);
            width: 280px !important;
          }
          .sidebar.mobile-open {
            transform: translateX(0);
            box-shadow: 0 0 40px rgba(0, 0, 0, 0.65);
          }
          .logo-text-wrapper.collapsed {
            opacity: 1;
            max-width: 200px;
            pointer-events: auto;
          }
          .nav-label-text.collapsed {
            opacity: 1;
            max-width: 200px;
            pointer-events: auto;
          }
          .pill-meta.collapsed {
            opacity: 1;
            max-width: 200px;
            pointer-events: auto;
          }
        }
      `}</style>
    </aside>
  );
}
