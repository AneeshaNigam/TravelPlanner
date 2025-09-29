import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link to="/dashboard">Dashboard</Link>
      <button onClick={logout} style={{ marginLeft: '20px' }}>Logout</button>
    </nav>
  );
}

export default Navbar;
