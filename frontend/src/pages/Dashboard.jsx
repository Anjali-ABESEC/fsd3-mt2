import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  const total = stats.totalComplaints || 0;
  const resolvedPct = total ? Math.round((stats.resolvedComplaints / total) * 100) : 0;
  const progressPct = total ? Math.round((stats.inProgressComplaints / total) * 100) : 0;
  const pendingPct = total ? Math.max(0, 100 - resolvedPct - progressPct) : 0;

  return (
    <section>
      <div className="dashboard-hero">
        <div>
          <span className="hero-badge">Campus Facility Portal</span>
          <h1>Dashboard</h1>
          <p className="page-subtitle">Overview of campus facility complaints and resolution progress</p>
        </div>
        <div className="quick-actions">
          <Link className="btn btn-hero-primary" to="/submit">+ Submit New Complaint</Link>
          <Link className="btn btn-hero-secondary" to="/complaints">Manage Complaints</Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-card-top">
            <h3>Total Complaints</h3>
            <span className="stat-icon" aria-hidden="true">📋</span>
          </div>
          <p className="stat-num">{stats.totalComplaints}</p>
        </div>
        <div className="card stat-card pending">
          <div className="stat-card-top">
            <h3>Pending</h3>
            <span className="stat-icon" aria-hidden="true">⏳</span>
          </div>
          <p className="stat-num">{stats.pendingComplaints}</p>
        </div>
        <div className="card stat-card progress">
          <div className="stat-card-top">
            <h3>In Progress</h3>
            <span className="stat-icon" aria-hidden="true">🔧</span>
          </div>
          <p className="stat-num">{stats.inProgressComplaints}</p>
        </div>
        <div className="card stat-card resolved">
          <div className="stat-card-top">
            <h3>Resolved</h3>
            <span className="stat-icon" aria-hidden="true">✅</span>
          </div>
          <p className="stat-num">{stats.resolvedComplaints}</p>
        </div>
      </div>

      <div className="card progress-card">
        <div className="progress-header">
          <span>Resolution Overview</span>
          <span>{resolvedPct}% Resolved</span>
        </div>
        <div className="progress-track" aria-label="Complaint resolution breakdown">
          <div className="progress-seg resolved" style={{ width: `${resolvedPct}%` }} />
          <div className="progress-seg progress" style={{ width: `${progressPct}%` }} />
          <div className="progress-seg pending" style={{ width: `${pendingPct}%` }} />
        </div>
        <div className="progress-legend">
          <span className="legend-item"><span className="legend-dot resolved" /> Resolved ({stats.resolvedComplaints})</span>
          <span className="legend-item"><span className="legend-dot progress" /> In Progress ({stats.inProgressComplaints})</span>
          <span className="legend-item"><span className="legend-dot pending" /> Pending ({stats.pendingComplaints})</span>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;