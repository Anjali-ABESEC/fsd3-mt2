import { useEffect, useState, useCallback } from 'react';
import ComplaintList from '../components/ComplaintList';
import {
  getComplaints,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service';

const CATEGORIES = [
  'All',
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const STATUSES = ['All', 'Pending', 'In Progress', 'Resolved'];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollNumber, setRollNumber] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaints({ rollNumber, category, status });
      setComplaints(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [rollNumber, category, status]);

  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateComplaint(id, { status: newStatus });
      loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    try {
      await deleteComplaint(id);
      loadComplaints();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="page-header">
        <h1>All Complaints</h1>
        <p className="page-subtitle">Search by roll number, filter by category or status, and manage updates</p>
      </div>

      <div className="filters card">
        <input
          type="text"
          placeholder="Search by Roll Number..."
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {error && <p className="error-msg">{error}</p>}
      {loading ? (
        <p>Loading complaints...</p>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </section>
  );
}

export default Complaints;