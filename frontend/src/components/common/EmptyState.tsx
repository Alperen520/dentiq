import React from 'react';
import { Button } from 'primereact/button';

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, actionLabel, onAction }) => (
  <div className="flex flex-column align-items-center justify-content-center py-6 px-3" style={{ animation: 'fadeIn 0.5s ease' }}>
    <div
      style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'var(--dental-primary-50)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem'
      }}
    >
      <i className={icon} style={{ fontSize: '2rem', color: 'var(--dental-primary-500)' }} />
    </div>
    <h3 style={{ margin: '0 0 0.5rem', color: 'var(--dental-neutral-800)', fontWeight: 600 }}>{title}</h3>
    {description && (
      <p style={{ margin: '0 0 1.5rem', color: 'var(--dental-neutral-500)', textAlign: 'center', maxWidth: 320, lineHeight: 1.6 }}>
        {description}
      </p>
    )}
    {actionLabel && onAction && (
      <Button label={actionLabel} icon="pi pi-plus" onClick={onAction} />
    )}
  </div>
);

export default EmptyState;
