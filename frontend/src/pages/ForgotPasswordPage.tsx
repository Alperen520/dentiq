import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { authApi } from '../services/api';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { toast } from 'react-toastify';
import ToothIcon from '../components/common/ToothIcon';

const ForgotPasswordPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [verified, setVerified] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error(t('auth.emailRequired'));
      return;
    }
    setLoading(true);
    try {
      await authApi.verifyEmail(email);
      setVerified(true);
      toast.success(t('auth.emailVerified'));
    } catch (err: any) {
      toast.error(err.response?.data?.message || t('auth.verifyFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error(t('auth.passwordMin'));
      return;
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(newPassword)) {
      toast.error(t('auth.passwordPattern'));
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error(t('auth.passwordMismatch'));
      return;
    }
    setLoading(true);
    try {
      await authApi.resetPassword({ email, newPassword, confirmPassword });
      toast.success(t('auth.resetSuccess'));
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      toast.error(err.response?.data?.message || t('auth.resetFailed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Brand Panel */}
      <div className="auth-brand-panel">
        <ToothIcon size={64} color="white" className="float-animation" />
        <h1 className="text-4xl font-bold mt-4 mb-2" style={{ color: 'white' }}>
          {t('app.title')}
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.8)' }}>
          {t('app.forgotSubtitle')}
        </p>

        {/* Decorative floating circles */}
        <svg
          className="float-animation"
          style={{ position: 'absolute', bottom: '18%', right: '12%', opacity: 0.1 }}
          width="100" height="100"
        >
          <circle cx="50" cy="50" r="50" fill="white" />
        </svg>
        <svg
          className="float-animation"
          style={{ position: 'absolute', top: '22%', left: '10%', opacity: 0.07, animationDelay: '1.2s' }}
          width="50" height="50"
        >
          <circle cx="25" cy="25" r="25" fill="white" />
        </svg>
      </div>

      {/* Form Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-inner">
          <div className="mb-4">
            <h2 className="text-2xl font-bold m-0 mb-1" style={{ color: 'var(--dental-neutral-800)' }}>
              {t('auth.forgotPassword')}
            </h2>
            <p className="m-0" style={{ color: 'var(--dental-neutral-500)' }}>
              {!verified ? t('auth.forgotSubtitleForm') : t('auth.resetSubtitleForm')}
            </p>
          </div>

          {/* Step indicator */}
          <div className="flex align-items-center gap-2 mb-4">
            <div
              className="flex align-items-center justify-content-center"
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'var(--dental-primary-500)',
                color: 'white',
                fontWeight: 700,
                fontSize: '0.875rem'
              }}
            >
              {verified ? <i className="pi pi-check" style={{ fontSize: '0.875rem' }} /> : '1'}
            </div>
            <div
              style={{
                flex: 1,
                height: 2,
                background: verified ? 'var(--dental-primary-400)' : 'var(--dental-neutral-200)',
                borderRadius: 1,
                transition: 'background 0.4s ease'
              }}
            />
            <div
              className="flex align-items-center justify-content-center"
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: verified ? 'var(--dental-primary-500)' : 'var(--dental-neutral-200)',
                color: verified ? 'white' : 'var(--dental-neutral-400)',
                fontWeight: 700,
                fontSize: '0.875rem',
                transition: 'all 0.4s ease'
              }}
            >
              2
            </div>
          </div>

          {/* Step transition wrapper */}
          <div
            style={{
              transition: 'opacity 0.3s ease, transform 0.3s ease',
              opacity: 1,
              transform: 'translateX(0)'
            }}
          >
            {!verified ? (
              <form onSubmit={handleVerify} className="flex flex-column gap-3">
                <div className="flex flex-column gap-1">
                  <label htmlFor="email" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                    {t('auth.email')}
                  </label>
                  <InputText
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full"
                    placeholder="ornek@email.com"
                  />
                </div>
                <Button
                  type="submit"
                  label={t('auth.verifyEmail')}
                  icon="pi pi-check"
                  loading={loading}
                  className="w-full mt-1"
                />
              </form>
            ) : (
              <form onSubmit={handleReset} className="stagger-list flex flex-column gap-3">
                <div className="flex flex-column gap-1">
                  <label htmlFor="newPassword" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                    {t('auth.newPassword')}
                  </label>
                  <Password
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full"
                    toggleMask
                    inputClassName="w-full"
                  />
                </div>
                <div className="flex flex-column gap-1">
                  <label htmlFor="confirmNewPassword" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                    {t('auth.confirmPassword')}
                  </label>
                  <Password
                    id="confirmNewPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full"
                    feedback={false}
                    toggleMask
                    inputClassName="w-full"
                  />
                </div>
                <Button
                  type="submit"
                  label={t('auth.resetPassword')}
                  icon="pi pi-refresh"
                  loading={loading}
                  className="w-full mt-1"
                />
              </form>
            )}
          </div>

          <div className="text-center mt-4">
            <Link
              to="/login"
              className="no-underline font-semibold"
              style={{ color: 'var(--dental-primary-600)' }}
            >
              <i className="pi pi-arrow-left mr-1" style={{ fontSize: '0.8rem' }} />
              {t('auth.backToLogin')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
