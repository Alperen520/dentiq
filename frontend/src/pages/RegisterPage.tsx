import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { toast } from 'react-toastify';
import ToothIcon from '../components/common/ToothIcon';

const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '', password: '', confirmPassword: '',
    firstName: '', lastName: '', birthDate: null as Date | null
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email) e.email = t('auth.emailRequired');
    if (!form.password) e.password = t('auth.passwordRequired');
    else if (form.password.length < 8) e.password = t('auth.passwordMin');
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(form.password))
      e.password = t('auth.passwordPattern');
    if (form.password !== form.confirmPassword) e.confirmPassword = t('auth.passwordMismatch');
    if (!form.firstName) e.firstName = t('auth.firstNameRequired');
    if (!form.lastName) e.lastName = t('auth.lastNameRequired');
    if (!form.birthDate) e.birthDate = t('auth.birthDateRequired');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await authApi.register({
        ...form,
        birthDate: form.birthDate?.toISOString()
      });
      const { token, email, fullName } = response.data.data;
      login(token, email, fullName);
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || t('auth.registerFailed'));
    } finally {
      setLoading(false);
    }
  };

  const update = (field: string, value: any) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 1);

  return (
    <div className="auth-container">
      {/* Brand Panel */}
      <div className="auth-brand-panel">
        <ToothIcon size={64} color="white" className="float-animation" />
        <h1 className="text-4xl font-bold mt-4 mb-2" style={{ color: 'white' }}>
          {t('app.title')}
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.8)' }}>
          {t('app.registerSubtitle')}
        </p>

        {/* Decorative floating circles */}
        <svg
          className="float-animation"
          style={{ position: 'absolute', top: '12%', left: '15%', opacity: 0.12 }}
          width="90" height="90"
        >
          <circle cx="45" cy="45" r="45" fill="white" />
        </svg>
        <svg
          className="float-animation"
          style={{ position: 'absolute', bottom: '15%', right: '10%', opacity: 0.08, animationDelay: '1.5s' }}
          width="70" height="70"
        >
          <circle cx="35" cy="35" r="35" fill="white" />
        </svg>
      </div>

      {/* Form Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-inner">
          <div className="mb-4">
            <h2 className="text-2xl font-bold m-0 mb-1" style={{ color: 'var(--dental-neutral-800)' }}>
              {t('auth.register')}
            </h2>
            <p className="m-0" style={{ color: 'var(--dental-neutral-500)' }}>
              {t('auth.registerSubtitleForm')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="stagger-list flex flex-column gap-3">
            <div className="flex gap-3">
              <div className="flex flex-column gap-1 flex-1">
                <label htmlFor="firstName" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                  {t('auth.firstName')}
                </label>
                <InputText
                  id="firstName"
                  value={form.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  className={`w-full ${errors.firstName ? 'p-invalid' : ''}`}
                />
                {errors.firstName && <small className="p-error">{errors.firstName}</small>}
              </div>

              <div className="flex flex-column gap-1 flex-1">
                <label htmlFor="lastName" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                  {t('auth.lastName')}
                </label>
                <InputText
                  id="lastName"
                  value={form.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  className={`w-full ${errors.lastName ? 'p-invalid' : ''}`}
                />
                {errors.lastName && <small className="p-error">{errors.lastName}</small>}
              </div>
            </div>

            <div className="flex flex-column gap-1">
              <label htmlFor="email" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                {t('auth.email')}
              </label>
              <InputText
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className={`w-full ${errors.email ? 'p-invalid' : ''}`}
              />
              {errors.email && <small className="p-error">{errors.email}</small>}
            </div>

            <div className="flex flex-column gap-1">
              <label htmlFor="birthDate" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                {t('auth.birthDate')}
              </label>
              <Calendar
                id="birthDate"
                value={form.birthDate}
                onChange={(e) => update('birthDate', e.value)}
                dateFormat="dd/mm/yy"
                showIcon
                maxDate={maxDate}
                className={`w-full ${errors.birthDate ? 'p-invalid' : ''}`}
              />
              {errors.birthDate && <small className="p-error">{errors.birthDate}</small>}
            </div>

            <div className="flex flex-column gap-1">
              <label htmlFor="password" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                {t('auth.password')}
              </label>
              <Password
                id="password"
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                className={`w-full ${errors.password ? 'p-invalid' : ''}`}
                toggleMask
                inputClassName="w-full"
              />
              {errors.password && <small className="p-error">{errors.password}</small>}
            </div>

            <div className="flex flex-column gap-1">
              <label htmlFor="confirmPassword" className="font-semibold" style={{ color: 'var(--dental-neutral-700)' }}>
                {t('auth.confirmPassword')}
              </label>
              <Password
                id="confirmPassword"
                value={form.confirmPassword}
                onChange={(e) => update('confirmPassword', e.target.value)}
                className={`w-full ${errors.confirmPassword ? 'p-invalid' : ''}`}
                feedback={false}
                toggleMask
                inputClassName="w-full"
              />
              {errors.confirmPassword && <small className="p-error">{errors.confirmPassword}</small>}
            </div>

            <Button
              type="submit"
              label={t('auth.registerButton')}
              icon="pi pi-user-plus"
              loading={loading}
              className="w-full mt-1"
            />

            <div className="text-center mt-2">
              <span style={{ color: 'var(--dental-neutral-500)' }}>{t('auth.hasAccount')} </span>
              <Link
                to="/login"
                className="no-underline font-bold"
                style={{ color: 'var(--dental-primary-600)' }}
              >
                {t('auth.login')}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
