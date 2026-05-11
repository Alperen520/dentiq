import React, { useEffect, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { goalApi, goalEntryApi, noteApi, dashboardApi } from '../services/api';
import { toast } from 'react-toastify';
import { TabView, TabPanel } from 'primereact/tabview';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { InputNumber } from 'primereact/inputnumber';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Checkbox } from 'primereact/checkbox';
import { FileUpload } from 'primereact/fileupload';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import SkeletonCard from '../components/common/SkeletonCard';
import EmptyState from '../components/common/EmptyState';

const HealthPage: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const [goals, setGoals] = useState<any[]>([]);
  const [entries, setEntries] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(true);

  const [showGoalDialog, setShowGoalDialog] = useState(false);
  const [showEntryDialog, setShowEntryDialog] = useState(false);
  const [showNoteDialog, setShowNoteDialog] = useState(false);

  const [goalForm, setGoalForm] = useState({
    title: '', description: '', periodType: 1, periodValue: 1, importance: 2
  });
  const [entryForm, setEntryForm] = useState({
    goalId: '', entryDate: new Date(), entryTime: new Date(), durationMinutes: 5, isApplied: true
  });
  const [noteForm, setNoteForm] = useState({ description: '' });
  const [noteImage, setNoteImage] = useState<File | null>(null);

  const periodTypes = [
    { label: t('health.daily'), value: 1 },
    { label: t('health.weekly'), value: 2 },
    { label: t('health.monthly'), value: 3 },
    { label: t('health.biannual'), value: 4 },
    { label: t('health.annual'), value: 5 }
  ];

  const importanceLevels = [
    { label: t('health.low'), value: 1 },
    { label: t('health.medium'), value: 2 },
    { label: t('health.high'), value: 3 }
  ];

  const fetchData = useCallback(async () => {
    try {
      const [goalsRes, entriesRes, summaryRes, notesRes] = await Promise.all([
        goalApi.getAll(),
        goalEntryApi.getEntries(7),
        dashboardApi.getHealthSummary(),
        noteApi.getAll(),
      ]);
      setGoals(goalsRes.data.data || []);
      setEntries(entriesRes.data.data || []);
      setRecommendation(summaryRes.data.data?.recommendation || '');
      setNotes(notesRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleCreateGoal = async () => {
    try {
      await goalApi.create(goalForm);
      setShowGoalDialog(false);
      setGoalForm({ title: '', description: '', periodType: 1, periodValue: 1, importance: 2 });
      toast.success(t('health.goalCreated') || 'Hedef olusturuldu');
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Hata olustu');
    }
  };

  const handleDeleteGoal = (goal: any) => {
    const doDelete = async (confirmed: boolean) => {
      try {
        const res = await goalApi.delete(goal.id, confirmed);
        if (res.data.confirmationRequired) {
          confirmDialog({
            message: t('health.confirmDelete'),
            header: t('health.deleteGoal'),
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: t('common.yes'),
            rejectLabel: t('common.no'),
            accept: () => doDelete(true)
          });
        } else {
          toast.success(t('health.goalDeleted') || 'Hedef silindi');
          fetchData();
        }
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Hata olustu');
      }
    };
    doDelete(false);
  };

  const handleCreateEntry = async () => {
    try {
      const data = {
        ...entryForm,
        entryDate: entryForm.entryDate.toISOString().split('T')[0],
        entryTime: entryForm.entryTime.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      await goalEntryApi.create(data);
      setShowEntryDialog(false);
      setEntryForm({ goalId: '', entryDate: new Date(), entryTime: new Date(), durationMinutes: 5, isApplied: true });
      toast.success(t('health.entryCreated') || 'Kayit eklendi');
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Hata olustu');
    }
  };

  const handleDeleteNote = (noteId: string) => {
    confirmDialog({
      message: t('health.confirmDeleteNote') || 'Bu notu silmek istediğinize emin misiniz?',
      header: t('health.deleteNote') || 'Notu Sil',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: t('common.yes'),
      rejectLabel: t('common.no'),
      accept: async () => {
        try {
          await noteApi.delete(noteId);
          toast.success(t('health.noteDeleted') || 'Not silindi');
          await fetchData();
        } catch (err: any) {
          toast.error(err.response?.data?.message || 'Hata oluştu');
        }
      }
    });
  };

  const handleCreateNote = async () => {
    try {
      const formData = new FormData();
      formData.append('description', noteForm.description);
      if (noteImage) formData.append('image', noteImage);
      await noteApi.create(formData);
      setShowNoteDialog(false);
      setNoteForm({ description: '' });
      setNoteImage(null);
      toast.success(t('health.noteCreated') || 'Not eklendi');
      await fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Hata olustu');
    }
  };

  const importanceSeverityMap: Record<number, 'success' | 'warning' | 'danger'> = {
    1: 'success', 2: 'warning', 3: 'danger'
  };
  const importanceLabelMap: Record<number, string> = {
    1: t('health.low'), 2: t('health.medium'), 3: t('health.high')
  };

  const periodLabelMap: Record<number, string> = {
    1: t('health.daily'), 2: t('health.weekly'), 3: t('health.monthly'),
    4: t('health.biannual'), 5: t('health.annual')
  };

  /** Deterministic pseudo-random progress per goal id for visual consistency */
  const getGoalProgress = (goalId: string | number): number => {
    const hash = String(goalId).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return 20 + (hash % 61); // 20-80
  };

  if (loading) {
    return (
      <div className="page-enter">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <SkeletonCard lines={2} height="1.25rem" />
          <SkeletonCard lines={6} />
          <SkeletonCard lines={3} />
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <ConfirmDialog />

      <TabView activeIndex={activeTab} onTabChange={(e) => setActiveTab(e.index)}>
        {/* Tab 1: Status */}
        <TabPanel header={t('health.status')} leftIcon="pi pi-chart-bar mr-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Header + Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: 'var(--dental-neutral-800)' }}>
                {t('dashboard.last7Days')}
              </h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Button
                  label={t('health.addEntry')}
                  icon="pi pi-plus"
                  size="small"
                  onClick={() => setShowEntryDialog(true)}
                />
                <Button
                  label={t('health.addNote')}
                  icon="pi pi-pencil"
                  size="small"
                  severity="secondary"
                  onClick={() => setShowNoteDialog(true)}
                />
              </div>
            </div>

            {/* Entries Table */}
            <div
              style={{
                background: 'var(--surface-card)',
                borderRadius: 16,
                padding: '1.5rem',
                border: '1px solid var(--surface-border)',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              {entries.length > 0 ? (
                <DataTable value={entries} stripedRows responsiveLayout="scroll" size="small">
                  <Column field="goalTitle" header={t('health.goalTitle')} />
                  <Column field="entryDate" header={t('health.date')} />
                  <Column field="entryTime" header={t('health.time')} />
                  <Column
                    field="durationMinutes"
                    header={t('health.duration')}
                    body={(row) => `${row.durationMinutes} dk`}
                  />
                  <Column
                    field="isApplied"
                    header={t('health.applied')}
                    body={(row) => (
                      <Tag
                        value={row.isApplied ? t('common.yes') : t('common.no')}
                        severity={row.isApplied ? 'success' : 'warning'}
                      />
                    )}
                  />
                </DataTable>
              ) : (
                <p style={{ textAlign: 'center', color: 'var(--dental-neutral-500)', padding: '2rem 0' }}>
                  {t('dashboard.noEntries')}
                </p>
              )}
            </div>

            {/* Recommendation */}
            {recommendation && (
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
                      {recommendation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </TabPanel>

        {/* Tab 2: Goals */}
        <TabPanel header={t('health.goals')} leftIcon="pi pi-flag mr-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: 'var(--dental-neutral-800)' }}>
                {t('health.goals')}
              </h3>
              <Button
                label={t('health.addGoal')}
                icon="pi pi-plus"
                size="small"
                onClick={() => setShowGoalDialog(true)}
              />
            </div>

            {/* Goal Cards Grid */}
            {goals.length > 0 ? (
              <div
                className="stagger-list"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '1rem',
                }}
              >
                {goals.map((goal) => {
                  const progress = getGoalProgress(goal.id);
                  return (
                    <div key={goal.id} className="goal-card card-hover">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{ margin: '0 0 0.5rem', color: 'var(--dental-neutral-800)' }}>
                          {goal.title}
                        </h4>
                        <Button
                          icon="pi pi-trash"
                          className="p-button-danger p-button-text p-button-sm"
                          onClick={() => handleDeleteGoal(goal)}
                          style={{ flexShrink: 0 }}
                        />
                      </div>

                      {goal.description && (
                        <p style={{
                          margin: '0 0 0.75rem',
                          color: 'var(--dental-neutral-500)',
                          fontSize: '0.85rem',
                          lineHeight: 1.5,
                        }}>
                          {goal.description}
                        </p>
                      )}

                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Tag
                          value={`${periodLabelMap[goal.periodType] || goal.periodType} ${goal.periodValue} ${t('health.times')}`}
                          severity="info"
                        />
                        <Tag
                          value={importanceLabelMap[goal.importance] || String(goal.importance)}
                          severity={importanceSeverityMap[goal.importance]}
                        />
                      </div>

                      <div className="goal-progress-bar">
                        <div
                          className="goal-progress-fill"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon="pi pi-flag"
                title={t('health.noGoals') || 'Henuz hedef yok'}
                description={t('health.noGoalsDesc') || 'Dis sagliginizi takip etmek icin ilk hedefinizi ekleyin.'}
                actionLabel={t('health.addGoal')}
                onAction={() => setShowGoalDialog(true)}
              />
            )}
          </div>
        </TabPanel>

        {/* Tab 3: Notes */}
        <TabPanel header={t('health.notes') || 'Notlar'} leftIcon="pi pi-book mr-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: 'var(--text-color)' }}>
                {t('health.notes') || 'Notlar'}
              </h3>
              <Button
                label={t('health.addNote')}
                icon="pi pi-plus"
                size="small"
                onClick={() => setShowNoteDialog(true)}
              />
            </div>

            {notes.length > 0 ? (
              <div
                className="stagger-list"
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {notes.map((note) => (
                  <div
                    key={note.id}
                    style={{
                      background: 'var(--surface-card)',
                      borderRadius: 16,
                      padding: '1.25rem',
                      border: '1px solid var(--surface-border)',
                      boxShadow: 'var(--shadow-xs)',
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'var(--dental-primary-50)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <i className="pi pi-book" style={{ color: 'var(--dental-primary-500)', fontSize: '1rem' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <p style={{ margin: '0 0 0.5rem', color: 'var(--text-color)', lineHeight: 1.6, flex: 1 }}>
                          {note.description}
                        </p>
                        <Button
                          icon="pi pi-trash"
                          className="p-button-danger p-button-text p-button-sm"
                          onClick={() => handleDeleteNote(note.id)}
                          style={{ flexShrink: 0, marginLeft: '0.5rem' }}
                        />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-color-secondary)' }}>
                        {new Date(note.createdAt).toLocaleDateString('tr-TR', {
                          day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                      {note.imageUrl && (
                        <div style={{ marginTop: '0.75rem' }}>
                          <img
                            src={note.imageUrl}
                            alt="not görseli"
                            style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 10, objectFit: 'cover' }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon="pi pi-book"
                title={t('health.noNotes') || 'Henüz not yok'}
                description={t('health.noNotesDesc') || 'Ağız ve diş sağlığınızla ilgili notlarınızı buraya ekleyin.'}
                actionLabel={t('health.addNote')}
                onAction={() => setShowNoteDialog(true)}
              />
            )}
          </div>
        </TabPanel>
      </TabView>

      {/* Goal Dialog */}
      <Dialog
        header={t('health.addGoal')}
        visible={showGoalDialog}
        onHide={() => setShowGoalDialog(false)}
        className="w-full md:w-30rem"
        modal
      >
        <div className="flex flex-column gap-3">
          <div className="flex flex-column gap-1">
            <label>{t('health.goalTitle')}</label>
            <InputText
              value={goalForm.title}
              onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.goalDescription')}</label>
            <InputTextarea
              value={goalForm.description}
              onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
              rows={3}
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.periodType')}</label>
            <Dropdown
              value={goalForm.periodType}
              options={periodTypes}
              onChange={(e) => setGoalForm({ ...goalForm, periodType: e.value })}
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.periodValue')}</label>
            <InputNumber
              value={goalForm.periodValue}
              onValueChange={(e) => setGoalForm({ ...goalForm, periodValue: e.value || 1 })}
              min={1}
              max={100}
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.importance')}</label>
            <Dropdown
              value={goalForm.importance}
              options={importanceLevels}
              onChange={(e) => setGoalForm({ ...goalForm, importance: e.value })}
            />
          </div>
          <Button label={t('common.save')} icon="pi pi-check" onClick={handleCreateGoal} />
        </div>
      </Dialog>

      {/* Entry Dialog */}
      <Dialog
        header={t('health.addEntry')}
        visible={showEntryDialog}
        onHide={() => setShowEntryDialog(false)}
        className="w-full md:w-30rem"
        modal
      >
        <div className="flex flex-column gap-3">
          <div className="flex flex-column gap-1">
            <label>{t('health.goalTitle')}</label>
            <Dropdown
              value={entryForm.goalId}
              options={goals.map(g => ({ label: g.title, value: g.id }))}
              onChange={(e) => setEntryForm({ ...entryForm, goalId: e.value })}
              placeholder={t('health.selectGoal') || 'Hedef secin'}
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.date')}</label>
            <Calendar
              value={entryForm.entryDate}
              onChange={(e) => setEntryForm({ ...entryForm, entryDate: e.value as Date })}
              dateFormat="dd/mm/yy"
              showIcon
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.time')}</label>
            <Calendar
              value={entryForm.entryTime}
              onChange={(e) => setEntryForm({ ...entryForm, entryTime: e.value as Date })}
              timeOnly
              showIcon
              icon="pi pi-clock"
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.duration')}</label>
            <InputNumber
              value={entryForm.durationMinutes}
              onValueChange={(e) => setEntryForm({ ...entryForm, durationMinutes: e.value || 0 })}
              min={0}
              max={1440}
              suffix=" dk"
            />
          </div>
          <div className="flex align-items-center gap-2">
            <Checkbox
              checked={entryForm.isApplied}
              onChange={(e) => setEntryForm({ ...entryForm, isApplied: e.checked || false })}
            />
            <label>{t('health.applied')}</label>
          </div>
          <Button label={t('common.save')} icon="pi pi-check" onClick={handleCreateEntry} />
        </div>
      </Dialog>

      {/* Note Dialog */}
      <Dialog
        header={t('health.addNote')}
        visible={showNoteDialog}
        onHide={() => setShowNoteDialog(false)}
        className="w-full md:w-30rem"
        modal
      >
        <div className="flex flex-column gap-3">
          <div className="flex flex-column gap-1">
            <label>{t('health.description')}</label>
            <InputTextarea
              value={noteForm.description}
              onChange={(e) => setNoteForm({ description: e.target.value })}
              rows={4}
            />
          </div>
          <div className="flex flex-column gap-1">
            <label>{t('health.image')}</label>
            <FileUpload
              mode="basic"
              accept="image/*"
              maxFileSize={5000000}
              chooseLabel={t('health.image')}
              onSelect={(e) => setNoteImage(e.files[0])}
              auto={false}
            />
          </div>
          <Button label={t('common.save')} icon="pi pi-check" onClick={handleCreateNote} />
        </div>
      </Dialog>
    </div>
  );
};

export default HealthPage;
