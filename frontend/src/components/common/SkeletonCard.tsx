import React from 'react';

interface SkeletonCardProps {
  lines?: number;
  height?: string;
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({ lines = 3, height = '1rem' }) => (
  <div style={{ background: 'white', borderRadius: 16, padding: '1.5rem', border: '1px solid var(--surface-border)' }}>
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className="skeleton"
        style={{
          height,
          width: i === lines - 1 ? '60%' : '100%',
          marginBottom: i < lines - 1 ? '0.75rem' : 0
        }}
      />
    ))}
  </div>
);

export default SkeletonCard;
