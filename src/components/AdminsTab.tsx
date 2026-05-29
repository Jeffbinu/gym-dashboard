import { useState } from 'react';
import { Shield, Plus, X, Search, ShieldAlert, BadgeCheck, Mail, GitFork } from 'lucide-react';
import type { AdminUser, GymBranch } from '../types';

interface AdminsTabProps {
  admins: AdminUser[];
  branches: GymBranch[];
  onInviteAdmin: (admin: AdminUser) => void;
  onRevokeAccess: (id: string) => void;
}

export default function AdminsTab({ admins, branches, onInviteAdmin, onRevokeAccess }: AdminsTabProps) {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [newAdmin, setNewAdmin] = useState<Partial<AdminUser>>({
    name: '',
    email: '',
    role: 'Trainer Lead',
    branches: [],
    status: 'Pending'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewAdmin(prev => ({ ...prev, [name]: value }));
  };

  const handleBranchCheckboxChange = (branchName: string) => {
    const currentSelected = newAdmin.branches || [];
    const updatedSelected = currentSelected.includes(branchName)
      ? currentSelected.filter(b => b !== branchName)
      : [...currentSelected, branchName];

    setNewAdmin(prev => ({ ...prev, branches: updatedSelected }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdmin.name || !newAdmin.email) return;

    const adminToSubmit: AdminUser = {
      id: `usr-${Date.now()}`,
      name: newAdmin.name,
      email: newAdmin.email,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      role: newAdmin.role as any,
      branches: newAdmin.branches && newAdmin.branches.length > 0 ? newAdmin.branches : ['All Branches'],
      status: 'Pending'
    };

    onInviteAdmin(adminToSubmit);
    setShowModal(false);
    setNewAdmin({
      name: '',
      email: '',
      role: 'Trainer Lead',
      branches: [],
      status: 'Pending'
    });
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Super Admin': return 'var(--accent-coral)';
      case 'Branch Manager': return 'var(--accent-violet)';
      case 'Trainer Lead': return 'var(--accent-cyan)';
      default: return 'var(--accent-emerald)';
    }
  };

  const filteredAdmins = admins.filter(admin =>
    admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    admin.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admins-tab-container">
      <div className="admins-action-header flex-between glass-card">
        <div className="search-filter-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search by name, role or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} />
          <span>Invite Team Member</span>
        </button>
      </div>

      <div className="glass-card table-card" style={{ background: 'rgba(15, 17, 24, 0.65)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '16px' }}>
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th style={{ padding: '1.25rem 1.75rem', fontSize: '0.7rem' }}>Name & Contact</th>
                <th style={{ padding: '1.25rem 1.75rem', fontSize: '0.7rem' }}>Security Role</th>
                <th style={{ padding: '1.25rem 1.75rem', fontSize: '0.7rem' }}>Branches Scope</th>
                <th style={{ padding: '1.25rem 1.75rem', fontSize: '0.7rem' }}>Status</th>
                <th className="text-right" style={{ padding: '1.25rem 1.75rem', fontSize: '0.7rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAdmins.length > 0 ? (
                filteredAdmins.map((admin) => (
                  <tr key={admin.id} className="table-row" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.02)' }}>
                    <td style={{ padding: '1.2rem 1.75rem' }}>
                      <div className="admin-profile-cell">
                        <div className="avatar-fallback" style={{
                          fontSize: '0.75rem',
                          width: '30px',
                          height: '30px',
                          background: `linear-gradient(135deg, ${getRoleColor(admin.role)}, rgba(139, 92, 246, 0.2))`,
                          border: 'none',
                          fontWeight: 700,
                          borderRadius: '50%'
                        }}>
                          {admin.name.charAt(0)}
                        </div>
                        <div className="admin-name-meta">
                          <span className="admin-name-cell" style={{ fontSize: '0.85rem' }}>{admin.name}</span>
                          <span className="admin-email-cell" style={{ fontSize: '0.7rem' }}><Mail size={9} /> {admin.email}</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1.2rem 1.75rem' }}>
                      <span className="role-badge" style={{
                        borderColor: `${getRoleColor(admin.role)}25`,
                        background: `${getRoleColor(admin.role)}08`,
                        color: getRoleColor(admin.role),
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        borderRadius: '6px'
                      }}>
                        <Shield size={10} style={{ marginRight: '4px' }} />
                        {admin.role}
                      </span>
                    </td>
                    <td style={{ padding: '1.2rem 1.75rem' }}>
                      <div className="branch-scope-cell" style={{ fontSize: '0.8rem' }}>
                        <GitFork size={12} className="scope-icon" />
                        <span>{admin.branches.join(', ')}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1.2rem 1.75rem' }}>
                      {admin.status === 'Active' ? (
                        <span className="success-badge" style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.15)', fontSize: '0.7rem' }}><BadgeCheck size={11} /> Active</span>
                      ) : (
                        <span className="warning-badge" style={{ background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.15)', fontSize: '0.7rem' }}><ShieldAlert size={11} /> Pending</span>
                      )}
                    </td>
                    <td className="text-right" style={{ padding: '1.2rem 1.75rem' }}>
                      <button
                        className="btn-revoke"
                        onClick={() => onRevokeAccess(admin.id)}
                        style={{ fontSize: '0.75rem', border: '1px solid rgba(239, 68, 68, 0.25)', background: 'rgba(239, 68, 68, 0.05)', padding: '0.25rem 0.6rem', borderRadius: '6px', transition: 'all 0.2s ease' }}
                      >
                        Revoke Scope
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center no-records">
                    No matching staff members found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content glass-card">
            <div className="modal-header flex-between">
              <h4>Invite Team Administrator</h4>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={newAdmin.name}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g. Marcus Aurelius"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Corporate Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={newAdmin.email}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="name@gym.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">System Security Role</label>
                <select
                  name="role"
                  value={newAdmin.role}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="Super Admin">Super Admin (All permissions)</option>
                  <option value="Branch Manager">Branch Manager (Physical oversight)</option>
                  <option value="Trainer Lead">Trainer Lead (Personal training focus)</option>
                  <option value="Receptionist">Receptionist (Check-in desk scope)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Authorized Branches</label>
                <div className="branch-checklist-box">
                  {branches.map(branch => (
                    <label key={branch.id} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={newAdmin.branches?.includes(branch.name) || false}
                        onChange={() => handleBranchCheckboxChange(branch.name)}
                      />
                      <span>{branch.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block modal-submit-btn">
                Send Invitation Token
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admins-tab-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .admins-action-header {
          padding: 1rem 1.5rem;
        }

        .search-filter-wrap {
          display: flex;
          align-items: center;
          background-color: var(--bg-input);
          border: 1px solid var(--border-medium);
          border-radius: 8px;
          padding: 0 0.75rem;
          width: 350px;
        }

        @media (max-width: 576px) {
          .search-filter-wrap {
            width: 100%;
          }
        }

        .search-icon {
          color: var(--text-muted);
        }

        .search-input {
          border: none !important;
          box-shadow: none !important;
          background: none !important;
        }

        .table-card {
          padding: 0 !important;
          overflow: hidden;
        }

        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }

        .custom-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .custom-table th {
          background-color: rgba(255,255,255,0.01);
          color: var(--text-secondary);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .custom-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-light);
          font-size: 0.85rem;
          color: var(--text-primary);
          vertical-align: middle;
        }

        .table-row {
          transition: background-color 0.2s ease;
        }

        .table-row:hover {
          background-color: rgba(255, 255, 255, 0.015);
        }

        .admin-profile-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .admin-name-meta {
          display: flex;
          flex-direction: column;
        }

        .admin-name-cell {
          font-weight: 600;
          color: #ffffff;
        }

        .admin-email-cell {
          font-size: 0.7rem;
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          margin-top: 0.15rem;
        }

        .role-badge {
          display: inline-flex;
          align-items: center;
          background-color: rgba(255,255,255,0.01);
          border: 1px solid;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .branch-scope-cell {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-secondary);
        }

        .scope-icon {
          color: var(--accent-violet);
        }

        .btn-revoke {
          background: none;
          border: none;
          color: #ef4444;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .btn-revoke:hover {
          color: #ff6b6b;
          text-decoration: underline;
        }

        .text-right {
          text-align: right;
        }

        .text-center {
          text-align: center;
        }

        .no-records {
          color: var(--text-muted);
          padding: 2.5rem !important;
          font-style: italic;
        }

        /* Checkbox selectors */
        .branch-checklist-box {
          background-color: var(--bg-input);
          border: 1px solid var(--border-medium);
          border-radius: 8px;
          padding: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-height: 120px;
          overflow-y: auto;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-primary);
          cursor: pointer;
        }

        .checkbox-label input {
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
