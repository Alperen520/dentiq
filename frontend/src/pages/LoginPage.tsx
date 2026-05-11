import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { toast } from 'react-toastify';
import ToothIcon from '../components/common/ToothIcon';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = t('auth.emailRequired');
    if (!password) newErrors.password = t('auth.passwordRequired');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await authApi.login({ email, password });
      const { token, email: userEmail, fullName } = response.data.data;
      login(token, userEmail, fullName);
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || t('auth.loginFailed'));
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
          {t('app.subtitle')}
        </p>

        {/* Decorative floating circles */}
        <svg
          className="float-animation"
          style={{ position: 'absolute', top: '15%', right: '10%', opacity: 0.15 }}
          width="80" height="80"
        >
          <circle cx="40" cy="40" r="40" fill="white" />
        </svg>
        <svg
          className="float-animation"
          style={{ position: 'absolute', bottom: '20%', left: '8%', opacity: 0.1, animationDelay: '1s' }}
          width="60" height="60"
        >
          <circle cx="30" cy="30" r="30" fill="white" />
        </svg>
        <svg
          className="float-animation"
          style={{ position: 'absolute', top: '60%', right: '25%', opacity: 0.08, animationDelay: '2s' }}
          width="40" height="40"
        >
          <circle cx="20" cy="20" r="20" fill="white" />
        </svg>
      </div>

      {/* Form Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-inner">
          <div className="mb-4">
            <h2 className="text-2xl font-bold m-0 mb-1" style={{ color: 'var(--dental-neutral-800)' }}>
              {t('auth.login')}
            </h2>
            <p className="m-0" style={{ color: 'var(--dental-neutral-500)' }}>
              {t('auth.loginSubtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-column gap-3">
            <div className="flex flex-column gap-1">
              <label htmlFor="email" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                {t('auth.email')}
              </label>
              <InputText
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full ${errors.email ? 'p-invalid' : ''}`}
                placeholder="ornek@email.com"
              />
              {errors.email && <small className="p-error">{errors.email}</small>}
            </div>

            <div className="flex flex-column gap-1">
              <label htmlFor="password" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                {t('auth.password')}
              </label>
              <Password
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full ${errors.password ? 'p-invalid' : ''}`}
                feedback={false}
                toggleMask
                inputClassName="w-full"
              />
              {errors.password && <small className="p-error">{errors.password}</small>}
            </div>

            <div className="flex justify-content-end">
              <Link
                to="/forgot-password"
                className="no-underline font-semibold"
                style={{ color: 'var(--dental-primary-600)', fontSize: '0.875rem' }}
              >
                {t('auth.forgotPasswordLink')}
              </Link>
            </div>

            <Button
              type="submit"
              label={t('auth.loginButton')}
              icon="pi pi-sign-in"
              loading={loading}
              className="w-full mt-1"
            />

            <div className="text-center mt-3">
              <span style={{ color: 'var(--dental-neutral-500)' }}>{t('auth.noAccount')} </span>
              <Link
                to="/register"
                className="no-underline font-bold"
                style={{ color: 'var(--dental-primary-600)' }}
              >
                {t('auth.register')}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
