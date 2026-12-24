import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      await createComplaint(formData);
      setSuccess('Complaint submitted successfully with status: Pending');
      setTimeout(() => navigate('/complaints'), 1200);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <h1>Submit Complaint</h1>
        <p className="page-subtitle">Report a classroom, lab, hostel, or campus infrastructure issue</p>
      </div>
      {error && <p className="error-msg">{error}</p>}
      {success && <p className="success-msg">{success}</p>}
      <ComplaintForm onSubmit={handleSubmit} submitting={submitting} />
    </section>
  );
}

export default SubmitComplaint;