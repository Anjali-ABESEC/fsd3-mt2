function StatusBadge({ status }) {
  const classMap = {
    Pending: 'badge badge-pending',
    'In Progress': 'badge badge-progress',
    Resolved: 'badge badge-resolved',
  };

  return <span className={classMap[status] || 'badge'}>{status}</span>;
}

export default StatusBadge;