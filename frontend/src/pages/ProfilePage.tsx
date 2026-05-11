import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { userApi } from '../services/api';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { toast } from 'react-toastify';
import SkeletonCard from '../components/common/SkeletonCard';

const ProfilePage: React.FC = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '', birthDate: null as Date | null
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await userApi.getProfile();
        const data = response.data.data;
        setForm({
          email: data.email,
          password: '',
          firstName: data.firstName,
          lastName: data.lastName,
          birthDate: new Date(data.birthDate)
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email) e.email = t('auth.emailRequired');
    if (!form.password) e.password = t('auth.passwordRequired');
    else if (form.password.length < 8) e.password = t('auth.passwordMin');
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(form.password))
      e.password = t('auth.passwordPattern');
    if (!form.firstName) e.firstName = t('auth.firstNameRequired');
    if (!form.lastName) e.lastName = t('auth.lastNameRequired');
    if (!form.birthDate) e.birthDate = t('auth.birthDateRequired');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await userApi.updateProfile({
        ...form,
        birthDate: form.birthDate?.toISOString()
      });
      toast.success(t('profile.updateSuccess'));
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Guncelleme basarisiz');
    } finally {
      setSaving(false);
    }
  };

  const update = (field: string, value: any) => setForm(prev => ({ ...prev, [field]: value }));

  const initials = `${form.firstName.charAt(0)}${form.lastName.charAt(0)}`.toUpperCase();

  if (loading) {
    return (
      <div className="page-enter" style={{ maxWidth: 480, margin: '0 auto' }}>
        <SkeletonCard lines={5} />
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        {/* Avatar Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <div className="avatar" style={{ marginBottom: '1rem' }}>
            {initials || '?'}
          </div>
          <h2 style={{ margin: '0 0 0.25rem', color: 'var(--dental-neutral-800)' }}>
            {form.firstName} {form.lastName}
          </h2>
          <p style={{ margin: 0, color: 'var(--dental-neutral-500)', fontSize: '0.9rem' }}>
            {form.email}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Section: Personal Info */}
          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--dental-neutral-500)',
              margin: '0 0 1rem',
            }}
          >
            {t('profile.personalInfo') || 'Kisisel Bilgiler'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--dental-neutral-700)' }}>
                {t('auth.firstName')}
              </label>
              <InputText
                value={form.firstName}
                onChange={(e) => update('firstName', e.target.value)}
                className={errors.firstName ? 'p-invalid w-full' : 'w-full'}
              />
              {errors.firstName && <small className="p-error">{errors.firstName}</small>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--dental-neutral-700)' }}>
                {t('auth.lastName')}
              </label>
              <InputText
                value={form.lastName}
                onChange={(e) => update('lastName', e.target.value)}
                className={errors.lastName ? 'p-invalid w-full' : 'w-full'}
              />
              {errors.lastName && <small className="p-error">{errors.lastName}</small>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--dental-neutral-700)' }}>
                {t('auth.birthDate')}
              </label>
              <Calendar
                value={form.birthDate}
                onChange={(e) => update('birthDate', e.value)}
                dateFormat="dd/mm/yy"
                showIcon
                className={errors.birthDate ? 'p-invalid w-full' : 'w-full'}
              />
              {errors.birthDate && <small className="p-error">{errors.birthDate}</small>}
            </div>
          </div>

          {/* Divider */}
          <hr style={{ border: 'none', borderTop: '1px solid var(--surface-border)', margin: '0 0 1.5rem' }} />

          {/* Section: Account */}
          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--dental-neutral-500)',
              margin: '0 0 1rem',
            }}
          >
            {t('profile.account') || 'Hesap'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--dental-neutral-700)' }}>
                {t('auth.email')}
              </label>
              <InputText
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className={errors.email ? 'p-invalid w-full' : 'w-full'}
              />
              {errors.email && <small className="p-error">{errors.email}</small>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--dental-neutral-700)' }}>
                {t('auth.password')}
              </label>
              <Password
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                className={errors.password ? 'p-invalid' : ''}
                toggleMask
                inputClassName="w-full"
              />
              {errors.password && <small className="p-error">{errors.password}</small>}
            </div>
          </div>

          {/* Save Button */}
          <Button
            type="submit"
            label={t('profile.update')}
            icon="pi pi-save"
            loading={saving}
            className="w-full"
          />
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
