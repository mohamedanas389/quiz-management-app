import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h1>QuizMaster</h1>
      <div className="links">
        <span>Welcome, <strong>{user?.username}</strong> ({user?.role})</span>
        {user?.role === 'admin' && <Link to="/create-quiz">Create Quiz</Link>}
        <Link to="/">Dashboard</Link>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;