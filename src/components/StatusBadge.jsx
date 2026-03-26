import { Circle } from 'lucide-react';

const STATUS_CONFIG = {
  lost:      { label: 'Lost',      dot: '#ef4444' },
  found:     { label: 'Found',     dot: '#22c55e' },
  claimed:   { label: 'Claimed',   dot: '#8b5cf6' },
  matched:   { label: 'Matched',   dot: '#22c55e' },
  unclaimed: { label: 'Unclaimed', dot: '#f59e0b' },
  returned:  { label: 'Returned',  dot: '#2563eb' },
  admin:     { label: 'Admin',     dot: '#ec4899' },
  user:      { label: 'User',      dot: '#64748b' },
};

export function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || { label: status, dot: '#94a3b8' };
  return (
    <span className={`badge badge-${status}`}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
      {cfg.label}
    </span>
  );
}
