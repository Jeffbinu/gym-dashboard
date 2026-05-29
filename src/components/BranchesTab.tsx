import { useState } from 'react';
import { MapPin, Phone, User, Plus, X, GitBranch } from 'lucide-react';
import type { GymBranch } from '../types';

interface BranchesTabProps {
  branches: GymBranch[];
  onAddBranch: (branch: GymBranch) => void;
  onToggleBranchStatus: (id: string) => void;
}

export default function BranchesTab({ branches, onAddBranch, onToggleBranchStatus }: BranchesTabProps) {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [newBranch, setNewBranch] = useState<Partial<GymBranch>>({
    name: '',
    address: '',
    manager: '',
    phone: '',
    memberCount: 0,
    status: 'Active'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewBranch(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranch.name || !newBranch.address) return;
    
    const branchToSubmit: GymBranch = {
      id: `br-${Date.now()}`,
      name: newBranch.name,
      address: newBranch.address,
      manager: newBranch.manager || 'Unassigned',
      phone: newBranch.phone || 'N/A',
      memberCount: 0,
      status: 'Active'
    };

    onAddBranch(branchToSubmit);
    setShowModal(false);
    setNewBranch({
      name: '',
      address: '',
      manager: '',
      phone: '',
      memberCount: 0,
      status: 'Active'
    });
  };

  return (
    <div className="branches-tab-container">
      <div className="branches-action-header flex-between glass-card">
        <div className="header-meta">
          <h3>Franchise Branches</h3>
          <p>Manage your operational facilities and track branch capacities.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} />
          <span>Add New Branch</span>
        </button>
      </div>

      <div className="branches-grid-layout">
        {branches.map((branch) => (
          <div key={branch.id} className="glass-card branch-detail-card">
            <div className="branch-card-header flex-between">
              <div className="branch-title-wrap">
                <div className="branch-avatar">
                  <GitBranch size={16} />
                </div>
                <h4>{branch.name}</h4>
              </div>
              <button 
                className={`status-toggle-badge ${branch.status === 'Active' ? 'active-status' : 'inactive-status'}`}
                onClick={() => onToggleBranchStatus(branch.id)}
                title="Click to toggle status"
              >
                {branch.status}
              </button>
            </div>

            <div className="branch-card-stats grid-3">
              <div className="stat-mini-box">
                <span className="stat-mini-label">Active Members</span>
                <span className="stat-mini-val">{branch.memberCount.toLocaleString()}</span>
              </div>
              <div className="stat-mini-box">
                <span className="stat-mini-label">Monthly Growth</span>
                <span className="stat-mini-val text-emerald">+12.4%</span>
              </div>
              <div className="stat-mini-box">
                <span className="stat-mini-label">Capacity Limit</span>
                <span className="stat-mini-val">85%</span>
              </div>
            </div>

            <div className="branch-card-details">
              <div className="detail-item">
                <MapPin size={14} className="detail-icon" />
                <span>{branch.address}</span>
              </div>
              <div className="detail-item">
                <User size={14} className="detail-icon" />
                <span>Manager: <strong>{branch.manager}</strong></span>
              </div>
              <div className="detail-item">
                <Phone size={14} className="detail-icon" />
                <span>{branch.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Creation Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content glass-card">
            <div className="modal-header flex-between">
              <h4>Create Operational Branch</h4>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Branch Name</label>
                <input
                  type="text"
                  name="name"
                  value={newBranch.name}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g. Iron Forge Downtown"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Physical Address</label>
                <input
                  type="text"
                  name="address"
                  value={newBranch.address}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Street name, City, ZIP code"
                  required
                />
              </div>

              <div className="grid-2-col">
                <div className="form-group">
                  <label className="form-label">Assign Branch Manager</label>
                  <input
                    type="text"
                    name="manager"
                    value={newBranch.manager}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="e.g. Coach Sarah"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Branch Hotline</label>
                  <input
                    type="tel"
                    name="phone"
                    value={newBranch.phone}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block modal-submit-btn">
                Create Branch Live
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .branches-tab-container {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .branches-action-header {
          padding: 1.25rem 1.75rem;
        }

        .header-meta h3 {
          font-size: 1.25rem;
        }

        .header-meta p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .header-meta strong {
          color: var(--accent-coral);
        }

        .branches-grid-layout {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 1.5rem;
        }

        @media (max-width: 576px) {
          .branches-grid-layout {
            grid-template-columns: 1fr;
          }
        }

        .branch-detail-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          background: rgba(15, 17, 24, 0.8);
          border: 1px solid var(--border-light);
        }

        .branch-card-header {
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 0.75rem;
        }

        .branch-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .branch-avatar {
          background-color: var(--bg-hover);
          color: var(--accent-coral);
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-light);
        }

        .branch-title-wrap h4 {
          font-size: 1.1rem;
          font-weight: 700;
        }

        .status-toggle-badge {
          border: none;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .active-status {
          background-color: var(--accent-emerald-glow);
          color: var(--accent-emerald);
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .inactive-status {
          background-color: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .branch-card-stats {
          background-color: var(--bg-input);
          padding: 0.75rem;
          border-radius: 10px;
          border: 1px solid var(--border-light);
          gap: 0.75rem !important;
        }

        .stat-mini-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .stat-mini-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .stat-mini-val {
          font-size: 0.95rem;
          font-weight: 750;
          color: #ffffff;
        }

        .text-emerald {
          color: var(--accent-emerald);
        }

        .branch-card-details {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .detail-icon {
          color: var(--accent-violet);
          flex-shrink: 0;
        }

        .branch-card-actions {
          margin-top: auto;
          border-top: 1px solid var(--border-light);
          padding-top: 1rem;
        }

        /* Modal backdrop & content */
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          animation: fadeIn 0.25s ease-out;
        }

        .modal-content {
          width: 500px;
          max-width: 90%;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-medium);
          padding: 2rem;
          animation: slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .modal-header {
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 0.85rem;
          margin-bottom: 1.25rem;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .close-btn:hover {
          color: #ffffff;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .modal-submit-btn {
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
}
