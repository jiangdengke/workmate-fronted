import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function MainLayout() {
  const { isLoggedIn, userName, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="nav">
        <NavLink to="/todos" className={({ isActive }) => isActive ? 'active' : ''}>Todos</NavLink>
        <NavLink to="/notes" className={({ isActive }) => isActive ? 'active' : ''}>Notes</NavLink>
        <NavLink to="/reminders" className={({ isActive }) => isActive ? 'active' : ''}>Reminders</NavLink>
        <div className="spacer" />
        {isLoggedIn ? (
          <>
            <span className="hint">{userName}</span>
            <button className="btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>Login</NavLink>
        )}
      </nav>
      <div className="container">
        <Outlet />
      </div>
    </>
  );
}
