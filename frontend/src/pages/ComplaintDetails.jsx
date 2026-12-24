import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import {
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service';

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await getComplaintById(id);
        setComplaint(data);
        setNewStatus(data.status);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [id]);

  const handleUpdate = async () => {
    setMessage('');
    setError('');
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaint(updated);
      setMessage('Status updated successfully');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this complaint permanently?')) return;
    try {
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading details...</p>;
  if (error && !complaint) return <p className="error-msg">{error}</p>;
  if (!complaint) return <p>Complaint not found.</p>;

  return (
    <section>
      <div className="details-header">
        <h1>Complaint Details</h1>
        <Link className="btn" to="/complaints">Back to List</Link>
      </div>

      {message && <p className="success-msg">{message}</p>}
      {error && <p className="error-msg">{error}</p>}

      <div className="card details-card">
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Student Name</span>
            <span className="detail-value">{complaint.studentName}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Roll Number</span>
            <span className="detail-value">{complaint.rollNumber}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{complaint.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Category</span>
            <span className="detail-value"><span className="category-tag">{complaint.category}</span></span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">{complaint.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Current Status</span>
            <span className="detail-value"><StatusBadge status={complaint.status} /></span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Created At</span>
            <span className="detail-value">{new Date(complaint.createdAt).toLocaleString()}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Updated At</span>
            <span className="detail-value">{new Date(complaint.updatedAt).toLocaleString()}</span>
          </div>
        </div>

        <div className="detail-description">
          <span className="detail-label">Description</span>
          <p className="detail-value">{complaint.description}</p>
        </div>

        <div className="status-update-row">
          <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <button className="btn btn-primary" onClick={handleUpdate}>Update Status</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </section>
  );
}

export default ComplaintDetails;