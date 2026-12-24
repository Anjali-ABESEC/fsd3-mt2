const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const createComplaint = async (data) => {
  const res = await fetch(`${API_BASE}/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to submit complaint');
  return json;
};

export const getComplaints = async ({ rollNumber = '', category = 'All', status = 'All' } = {}) => {
  const params = new URLSearchParams();
  if (rollNumber.trim()) params.append('rollNumber', rollNumber.trim());
  if (category && category !== 'All') params.append('category', category);
  if (status && status !== 'All') params.append('status', status);

  const query = params.toString() ? `?${params.toString()}` : '';
  const res = await fetch(`${API_BASE}/complaints${query}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load complaints');
  return json;
};

export const getComplaintById = async (id) => {
  const res = await fetch(`${API_BASE}/complaints/${id}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load complaint details');
  return json;
};

export const updateComplaint = async (id, data) => {
  const res = await fetch(`${API_BASE}/complaints/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update complaint');
  return json;
};

export const deleteComplaint = async (id) => {
  const res = await fetch(`${API_BASE}/complaints/${id}`, {
    method: 'DELETE',
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete complaint');
  return json;
};