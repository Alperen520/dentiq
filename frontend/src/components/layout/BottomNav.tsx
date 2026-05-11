import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const BottomNav: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { path: '/', icon: 'pi pi-home', label: t('nav.home') },
    { path: '/health', icon: 'pi pi-heart', label: t('nav.health') },
    { path: '/profile', icon: 'pi pi-user', label: t('nav.profile') }
  ];

  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <div
          key={item.path}
          className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <i className={item.icon} />
          <span>{item.label}</span>
        </div>
      ))}
    </nav>
  );
};

export default BottomNav;
