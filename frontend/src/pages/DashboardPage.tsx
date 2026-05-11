import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../services/api';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import SkeletonCard from '../components/common/SkeletonCard';

interface HealthSummary {
  totalGoals: number;
  completedToday: number;
  recommendation?: string;
}

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState<any>(null);
  const [healthSummary, setHealthSummary] = useState<HealthSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashRes, summaryRes] = await Promise.all([
          dashboardApi.getDashboard(),
          dashboardApi.getHealthSummary(),
        ]);
        setDashboard(dashRes.data.data);
        setHealthSummary(summaryRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const todayFormatted = new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  if (loading) {
    return (
      <div className="page-enter">
        <div className="bento-grid stagger-list">
          <div style={{ gridColumn: 'span 8' }}>
            <SkeletonCard lines={2} height="1.5rem" />
          </div>
          <div style={{ gridColumn: 'span 4' }}>
            <SkeletonCard lines={4} />
          </div>
          <div style={{ gridColumn: 'span 8' }}>
            <SkeletonCard lines={6} />
          </div>
          <div style={{ gridColumn: 'span 4' }}>
            <SkeletonCard lines={3} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="bento-grid stagger-list">
        {/* Welcome Banner */}
        <div
          style={{
            gridColumn: 'span 8',
            background: 'linear-gradient(135deg, var(--dental-primary-50), var(--surface-card))',
            borderRadius: 16,
            padding: '2rem',
            border: '1px solid var(--surface-border)',
          }}
        >
          <h2 style={{ margin: '0 0 0.5rem', color: 'var(--text-color)' }}>
            {t('dashboard.welcome')}, {dashboard?.userFullName || user?.fullName}!
          </h2>
          <p style={{ margin: 0, color: 'var(--dental-neutral-500)', fontSize: '0.9rem' }}>
            {todayFormatted}
          </p>
        </div>

        {/* Stat Cards */}
        <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="stat-card card-hover">
            <div
              className="stat-icon"
              style={{ background: 'var(--dental-primary-100)', color: 'var(--dental-primary-600)' }}
            >
              <i className="pi pi-flag" />
            </div>
            <div>
              <div className="stat-value">{healthSummary?.totalGoals ?? 0}</div>
              <div className="stat-label">{t('dashboard.totalGoals') || 'Toplam Hedef'}</div>
            </div>
          </div>
          <div className="stat-card card-hover">
            <div
              className="stat-icon"
              style={{ background: '#dcfce7', color: '#16a34a' }}
            >
              <i className="pi pi-check-circle" />
            </div>
            <div>
              <div className="stat-value">{healthSummary?.completedToday ?? 0}</div>
              <div className="stat-label">{t('dashboard.completedToday') || 'Bugun Tamamlanan'}</div>
            </div>
          </div>
        </div>

        {/* Recent Entries */}
        <div
          style={{
            gridColumn: 'span 8',
            background: 'var(--surface-card)',
            borderRadius: 16,
            padding: '1.5rem',
            border: '1px solid var(--surface-border)',
            boxShadow: 'var(--shadow-xs)',
          }}
        >
          <h3 style={{ margin: '0 0 1rem', color: 'var(--text-color)' }}>
            {t('dashboard.last7Days')}
          </h3>
          {dashboard?.recentEntries?.length > 0 ? (
            <DataTable
              value={dashboard.recentEntries}
              stripedRows
              responsiveLayout="scroll"
              size="small"
            >
              <Column field="goalTitle" header={t('health.goalTitle')} />
              <Column field="entryDate" header={t('health.date')} />
              <Column field="entryTime" header={t('health.time')} />
              <Column
                field="durationMinutes"
                header={t('health.duration')}
                body={(row: any) => `${row.durationMinutes} dk`}
              />
              <Column
                field="isApplied"
                header={t('health.applied')}
                body={(row: any) => (
                  <Tag
                    value={row.isApplied ? t('common.yes') : t('common.no')}
                    severity={row.isApplied ? 'success' : 'warning'}
                  />
                )}
              />
            </DataTable>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--dental-neutral-500)' }}>
              {t('dashboard.noEntries')}
            </p>
          )}
        </div>

        {/* Recommendation */}
        <div style={{ gridColumn: 'span 4' }}>
          <div className="recommendation-card">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <i
                className="pi pi-lightbulb"
                style={{ fontSize: '1.5rem', color: '#f59e0b', flexShrink: 0, marginTop: 2 }}
              />
              <div>
                <h4 style={{ margin: '0 0 0.5rem', color: 'var(--dental-neutral-800)' }}>
                  {t('dashboard.recommendation')}
                </h4>
                <p style={{ margin: 0, color: 'var(--dental-neutral-700)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                  {healthSummary?.recommendation ||
                    dashboard?.recommendation ||
                    'Dislerinizi gunde en az 2 kez fircalayin.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
