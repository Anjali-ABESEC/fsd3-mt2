import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-brand">
        <span className="nav-logo" aria-hidden="true">🏛️</span>
        <span>Campus Complaint System</span>
      </div>
      <nav className="nav-links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/submit">Submit Complaint</NavLink>
        <NavLink to="/complaints">All Complaints</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;