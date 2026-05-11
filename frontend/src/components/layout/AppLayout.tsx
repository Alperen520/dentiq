import React from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import ToothIcon from '../common/ToothIcon';
import BottomNav from './BottomNav';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import 'primeflex/primeflex.css';

const AppLayout: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const scrollY = useScrollPosition();
  const { isDark, toggleTheme } = useTheme();

  const languages = [
    { label: 'Turkce', value: 'tr' },
    { label: 'English', value: 'en' }
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    {
      label: t('nav.home'),
      icon: 'pi pi-home',
      command: () => navigate('/'),
      className: location.pathname === '/' ? 'active-menu-item' : ''
    },
    {
      label: t('nav.health'),
      icon: 'pi pi-heart',
      command: () => navigate('/health'),
      className: location.pathname === '/health' ? 'active-menu-item' : ''
    },
    {
      label: t('nav.profile'),
      icon: 'pi pi-user',
      command: () => navigate('/profile'),
      className: location.pathname === '/profile' ? 'active-menu-item' : ''
    }
  ];

  const start = (
    <Link
      to="/"
      className="flex align-items-center gap-2"
      style={{ textDecoration: 'none' }}
    >
      <ToothIcon size={28} color="var(--dental-primary-500)" />
      <span className="text-xl font-bold" style={{ color: 'var(--dental-primary-700)' }}>
        {t('app.title')}
      </span>
    </Link>
  );

  const desktopEnd = (
    <div className="flex align-items-center gap-3">
      <Button
        icon={isDark ? 'pi pi-sun' : 'pi pi-moon'}
        className="p-button-text p-button-rounded"
        onClick={toggleTheme}
        aria-label={isDark ? t('theme.light', 'Light mode') : t('theme.dark', 'Dark mode')}
        tooltip={isDark ? t('theme.light', 'Light mode') : t('theme.dark', 'Dark mode')}
        tooltipOptions={{ position: 'bottom' }}
      />
      <Dropdown
        value={i18n.language}
        options={languages}
        onChange={(e) => changeLanguage(e.value)}
        className="w-8rem"
      />
      <span className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
        {user?.fullName}
      </span>
      <Button
        label={t('nav.logout')}
        icon="pi pi-sign-out"
        className="p-button-danger p-button-text"
        onClick={handleLogout}
      />
    </div>
  );

  const mobileEnd = (
    <div className="flex align-items-center gap-2">
      <Button
        icon={isDark ? 'pi pi-sun' : 'pi pi-moon'}
        className="p-button-text p-button-rounded"
        onClick={toggleTheme}
        aria-label={isDark ? t('theme.light', 'Light mode') : t('theme.dark', 'Dark mode')}
      />
      <Dropdown
        value={i18n.language}
        options={languages}
        onChange={(e) => changeLanguage(e.value)}
        className="w-7rem"
      />
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-ground)' }}>
      {/* Desktop menubar */}
      <div className="hidden md:block">
        <Menubar
          model={menuItems.map(item => ({
            label: item.label,
            icon: item.icon,
            command: item.command,
            className: item.className
          }))}
          start={start}
          end={desktopEnd}
          className={`sticky top-0 z-5 ${scrollY > 50 ? 'scrolled' : ''}`}
        />
      </div>

      {/* Mobile top bar */}
      <div className="md:hidden">
        <Menubar
          model={[]}
          start={start}
          end={mobileEnd}
          className={`sticky top-0 z-5 ${scrollY > 50 ? 'scrolled' : ''}`}
        />
      </div>

      {/* Main content */}
      <div
        className="p-3 md:p-5 mx-auto"
        style={{
          maxWidth: 'var(--content-max-width)',
          paddingBottom: 'calc(var(--mobile-bottom-nav-height) + 1rem)'
        }}
      >
        <div className="page-enter" key={location.pathname}>
          <Outlet />
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  );
};

export default AppLayout;
