const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getDashboardStats = async () => {
  const res = await fetch(`${API_BASE}/dashboard`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to load dashboard stats');
  return json;
};