import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ComplaintList({ complaints, onStatusChange, onDelete }) {
  if (!complaints.length) {
    return <p className="empty-state">No complaints found.</p>;
  }

  return (
    <div className="table-wrap card">
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((item) => (
            <tr key={item._id}>
              <td className="roll-cell">{item.rollNumber}</td>
              <td>{item.studentName}</td>
              <td><span className="category-tag">{item.category}</span></td>
              <td>{item.location}</td>
              <td><StatusBadge status={item.status} /></td>
              <td className="actions-cell">
                <Link className="btn btn-small" to={`/complaints/${item._id}`}>View</Link>
                {item.status !== 'In Progress' && (
                  <button className="btn btn-small btn-warn" onClick={() => onStatusChange(item._id, 'In Progress')}>In Progress</button>
                )}
                {item.status !== 'Resolved' && (
                  <button className="btn btn-small btn-success" onClick={() => onStatusChange(item._id, 'Resolved')}>Resolve</button>
                )}
                <button className="btn btn-small btn-danger" onClick={() => onDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;