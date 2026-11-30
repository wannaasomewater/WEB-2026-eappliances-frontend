import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { logout } from '../store/slices/authSlice';
import { resetFilters } from '../store/slices/filterSlice';
import axios from 'axios';

export const BottomNav: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    try {
      // Пытаемся разлогиниться на сервере
      await axios.post('/api/logout', {}, { withCredentials: true });
    } catch (e) {
      // Если бэкенд вернул 404, мы просто игнорируем это
      console.warn('Сервер не поддерживает /api/logout, но мы всё равно выходим');
    }
    // В любом случае очищаем стейт
    dispatch(logout());
    dispatch(resetFilters());
    navigate('/');
  };

  const getClassName = (path: string) =>
    `nav-item ${location.pathname === path ? 'active' : ''}`;

  return (
    <nav className="bottom-nav">
      <Link to="/" className={getClassName('/')}>
        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14v-4z"/>
          <rect x="3" y="6" width="12" height="12" rx="2"/>
        </svg>
        <span>Лента</span>
      </Link>

      <Link to="/grid" className={getClassName('/grid')}>
        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
        </svg>
        <span>Плитка</span>
      </Link>

      <Link to="/add" className={getClassName('/add')}>
        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <path d="M12 8v8M8 12h8"/>
        </svg>
        <span>Добавление</span>
      </Link>

      {!isAuthenticated ? (
        <Link to="/login" className={getClassName('/login')}>
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span>Вход</span>
        </Link>
      ) : (
        <button onClick={handleLogout} className="nav-item">
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Выход</span>
        </button>
      )}
    </nav>
  );
};
