import { Link } from 'react-router-dom';
import { Users, LogOut, Activity } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isAuthenticated, onLogout }) => {
  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <Activity className="brand-icon" />
          <span className="text-gradient">AI Performance</span>
        </Link>
        
        {isAuthenticated && (
          <div className="navbar-links">
            <Link to="/" className="nav-link">
              <Users size={18} /> Employees
            </Link>
            <button onClick={onLogout} className="btn btn-secondary btn-sm">
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
