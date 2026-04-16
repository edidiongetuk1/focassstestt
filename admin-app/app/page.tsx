'use client';

import { useState, useEffect } from 'react';
import './dashboard.css';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUserData(token);
      fetchUsers(token);
    } else {
      window.location.href = '/login';
    }
  }, []);

  const fetchUserData = async (token: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    }
  };

  const fetchUsers = async (token: string) => {
    try {
      setLoading(true);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="dashboard-wrapper">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">F</div>
          <div className="logo-text">
            <h2>FOCOSA</h2>
            <p>Admin</p>
          </div>
        </div>
        <div className="sidebar-content">
          <div className="sidebar-group-label">Main</div>
          <div
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span>📊 Dashboard</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <span>👥 Users</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'announcements' ? 'active' : ''}`}
            onClick={() => setActiveTab('announcements')}
          >
            <span>📢 Announcements</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            <span>📅 Events</span>
          </div>
        </div>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>
            🚪 Logout
          </button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <h1>FOCOSA Admin Panel</h1>
          </div>
          <div className="topbar-right">
            {user && <div className="avatar">{user.full_name?.charAt(0)}</div>}
          </div>
        </header>

        <main className="main-content">
          {activeTab === 'dashboard' && (
            <div className="page active">
              <h2>Welcome, Admin!</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-value">{users.length}</div>
                  <div className="stat-label">Total Users</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">
                    {users.filter((u: any) => u.is_verified).length}
                  </div>
                  <div className="stat-label">Verified Users</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="page active">
              <h2>User Management</h2>
              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className="card">
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Verified</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u: any) => (
                          <tr key={u.id}>
                            <td>{u.full_name}</td>
                            <td>{u.email}</td>
                            <td>{u.role}</td>
                            <td>
                              {u.is_verified ? (
                                <span className="badge badge-green">✓</span>
                              ) : (
                                <span className="badge badge-red">✗</span>
                              )}
                            </td>
                            <td>
                              {u.is_active ? (
                                <span className="badge badge-green">Active</span>
                              ) : (
                                <span className="badge badge-red">Inactive</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="page active">
              <h2>Announcements</h2>
              <p>Announcements management coming soon...</p>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="page active">
              <h2>Events</h2>
              <p>Events management coming soon...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
