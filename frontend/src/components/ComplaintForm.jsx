import { useState } from 'react';

const CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: 'Classroom',
  location: '',
  description: '',
};

function ComplaintForm({ onSubmit, submitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit(formData);
    if (ok) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input id="studentName" name="studentName" type="text" value={formData.studentName} onChange={handleChange} placeholder="Enter full name" required />
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input id="rollNumber" name="rollNumber" type="text" value={formData.rollNumber} onChange={handleChange} placeholder="e.g. 23CSE001" required />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="student@college.edu" required />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={formData.category} onChange={handleChange} required>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="form-group full-width">
        <label htmlFor="location">Location</label>
        <input id="location" name="location" type="text" value={formData.location} onChange={handleChange} placeholder="e.g. Block B, Room 204" required />
      </div>

      <div className="form-group full-width">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows="4" value={formData.description} onChange={handleChange} placeholder="Describe the facility issue..." required />
      </div>

      <div className="full-width">
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;