import React from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useI18n } from '../context/I18nContext';

export default function MainLayout() {
  const { isLoggedIn, userName, logout } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const { t, locale, setLocale } = useI18n();
  const isNotes = location.pathname.startsWith('/notes');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="nav">
        <NavLink to="/todos" className={({ isActive }) => isActive ? 'active' : ''}>{t('nav.todos')}</NavLink>
        <NavLink to="/notes" className={({ isActive }) => isActive ? 'active' : ''}>{t('nav.notes')}</NavLink>
        <NavLink to="/reminders" className={({ isActive }) => isActive ? 'active' : ''}>{t('nav.reminders')}</NavLink>
        <div className="spacer" />
        <div className="lang-toggle" role="group" aria-label="Language switch">
          <button
            type="button"
            className={`opt ${locale==='en'?'active':''}`}
            onClick={() => setLocale('en')}
          >EN</button>
          <button
            type="button"
            className={`opt ${locale==='zh'?'active':''}`}
            onClick={() => setLocale('zh')}
          >中</button>
        </div>
        {isLoggedIn ? (
          <>
            <span className="hint">{userName}</span>
            <button className="btn" onClick={handleLogout}>{t('common.logout')}</button>
          </>
        ) : (
          <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>{t('common.login')}</NavLink>
        )}
      </nav>
      <div className={`container ${isNotes ? 'wide' : ''}`}>
        <Outlet />
      </div>
    </>
  );
}
