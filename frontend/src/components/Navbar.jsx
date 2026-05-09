import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, User, LogOut, CheckSquare, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to={user ? "/dashboard" : "/"} className="nav-brand flex-center gap-2">
        <CheckSquare color="var(--primary)" />
        TeamFlow
      </Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard" className="btn btn-outline gap-2" style={{ border: 'none', background: 'transparent' }}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link to="/progress" className="btn btn-outline gap-2" style={{ border: 'none', background: 'transparent' }}>
              <BarChart3 size={18} /> Progress
            </Link>
            <Link to="/profile" className="btn btn-outline gap-2" style={{ border: 'none', background: 'transparent' }}>
              <User size={18} /> {user.name}
            </Link>
            <button onClick={handleLogout} className="btn btn-primary gap-2" style={{ marginLeft: '1rem' }}>
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Sign In</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
