import { Bell, Menu, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import type { GymProfile } from '../types';

interface HeaderProps {
  currentTab: string;
  gymProfile: GymProfile;
  setActiveTab: (tab: string) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (open: boolean) => void;
  onLogout: () => void;
  currentUser: { name: string; email: string } | null;
}

export default function Header({ 
  currentTab, 
  gymProfile, 
  setActiveTab,
  sidebarCollapsed,
  setSidebarCollapsed,
  mobileSidebarOpen,
  setMobileSidebarOpen,
  onLogout,
  currentUser
}: HeaderProps) {
  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'Overview';
      case 'profile': return 'Gym Settings & Billing';
      case 'branches': return 'Facilities & Branch Management';
      case 'admins': return 'Team Roles & Permissions';
      case 'plans': return 'Membership Plans';
      case 'analytics': return 'Performance Reports & BI';
      default: return 'Gym Owner Panel';
    }
  };

  return (
    <header className="global-header glass-card">
      <div className="header-left">
        {/* Toggle arrow on desktop, Menu hamburger on mobile */}
        <button 
          className="sidebar-toggle-btn desktop-only" 
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        <button 
          className="sidebar-toggle-btn mobile-only" 
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          title="Open Menu"
        >
          <Menu size={16} />
        </button>

        <h2 style={{ marginLeft: '0.4rem' }}>{getTabTitle(currentTab)}</h2>
        <span className="domain-pill" style={{ marginLeft: '0.4rem' }}>{gymProfile.domain || 'setup.gymowner.in'}</span>
      </div>

      <div className="header-right">
        <div className="icon-group">
          <button className="icon-btn notification-bell">
            <Bell size={18} />
            <span className="bell-badge" />
          </button>
        </div>

        <div className="user-profile-widget" onClick={() => setActiveTab('profile')} title="View Settings & Profile">
          {gymProfile.logoUrl ? (
            <img src={gymProfile.logoUrl} alt="Gym Logo" className="avatar-img" />
          ) : (
            <div className="avatar-fallback">{gymProfile.name ? gymProfile.name.charAt(0) : 'G'}</div>
          )}
          <div className="user-info">
            <span className="user-name">{currentUser ? currentUser.name : (gymProfile.name || 'Setup Gym')}</span>
            <span className="user-role">{currentUser ? currentUser.email : 'Owner Account'}</span>
          </div>
        </div>

        <button 
          className="icon-btn logout-btn" 
          onClick={onLogout} 
          title="Sign Out of Console"
          style={{ 
            color: 'rgba(239, 68, 68, 0.75)', 
            borderColor: 'rgba(239, 68, 68, 0.15)',
            background: 'rgba(239, 68, 68, 0.04)' 
          }}
        >
          <LogOut size={16} />
        </button>
      </div>

      <style>{`
        .global-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.85rem 1.75rem;
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 0;
          height: 70px;
          background: rgba(15, 17, 24, 0.6);
          position: sticky;
          top: 0;
          z-index: 90;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .sidebar-toggle-btn {
          background: rgba(220, 174, 29, 0.05);
          border: 1px solid rgba(220, 174, 29, 0.15);
          color: var(--accent-violet);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 0 10px rgba(220, 174, 29, 0.05);
          flex-shrink: 0;
        }

        .sidebar-toggle-btn:hover {
          background: rgba(220, 174, 29, 0.12);
          border-color: var(--accent-violet);
          color: #ffffff;
          box-shadow: 0 0 15px rgba(220, 174, 29, 0.25);
          transform: scale(1.05);
        }

        .sidebar-toggle-btn:active {
          transform: scale(0.95);
        }

        .header-left h2 {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        .domain-pill {
          background-color: var(--bg-elevated);
          color: var(--text-secondary);
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-family: var(--font-sans);
          border: 1px solid var(--border-light);
          font-weight: 550;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .billing-widget-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .billing-widget-btn:hover {
          border-color: var(--accent-coral);
          background: rgba(255, 107, 74, 0.05);
          transform: translateY(-1px);
        }

        .widget-icon-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--accent-coral);
          box-shadow: 0 0 8px var(--accent-coral);
        }

        .plan-name-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1;
        }

        .pricing-tag {
          font-size: 0.7rem;
          color: var(--text-secondary);
          line-height: 1;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          padding-left: 0.5rem;
        }

        .icon-group {
          display: flex;
          gap: 0.5rem;
        }

        .icon-btn {
          background: var(--bg-elevated);
          border: 1px solid var(--border-light);
          color: var(--text-secondary);
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .icon-btn:hover {
          color: #ffffff;
          border-color: var(--text-muted);
          background: var(--bg-hover);
        }

        .logout-btn:hover {
          color: #ef4444 !important;
          border-color: rgba(239, 68, 68, 0.4) !important;
          background: rgba(239, 68, 68, 0.1) !important;
          transform: translateY(-1px);
        }

        .notification-bell {
          position: relative;
        }

        .bell-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 7px;
          height: 7px;
          background-color: var(--accent-coral);
          border-radius: 50%;
          border: 1.5px solid var(--bg-surface);
        }

        .user-profile-widget {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .user-profile-widget:hover {
          background-color: rgba(255, 255, 255, 0.03);
        }

        .avatar-img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          border: 1.5px solid var(--border-violet);
        }

        .avatar-fallback {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-coral), var(--accent-violet));
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.95rem;
          border: 1px solid var(--border-light);
        }

        .user-info {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .user-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: #ffffff;
          line-height: 1.2;
        }

        .user-role {
          font-size: 0.7rem;
          color: var(--text-muted);
        }
      `}</style>
    </header>
  );
}
