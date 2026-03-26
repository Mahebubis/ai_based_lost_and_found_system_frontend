export function DotsLoader({ size = 'md', color }) {
  const sz = size === 'lg' ? '14px' : size === 'sm' ? '6px' : '9px';
  return (
    <span className="dots-loader">
      {[0,1,2].map(i => (
        <span key={i} style={{ width: sz, height: sz, ...(color ? { background: color } : {}) }} />
      ))}
    </span>
  );
}

export function AILoadingOverlay({ message = 'AI is processing...', subtext = 'This may take a moment' }) {
  return (
    <div className="ai-loading-overlay fade-in">
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          border: '3px solid rgba(59,130,246,0.2)',
          borderTopColor: 'var(--blue-light)',
          animation: 'spin 1s linear infinite',
          marginBottom: 8
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          fontSize: '1.8rem'
        }}>🔍</div>
      </div>
      <span className="dots-loader big-dots" style={{ gap: 10 }}>
        {[0,1,2].map(i => (
          <span key={i} style={{ width: 16, height: 16, background: 'var(--blue-light)', borderRadius: '50%',
            animation: 'dotBounce 1.2s ease-in-out infinite',
            animationDelay: `${i * 0.2}s` }} />
        ))}
      </span>
      <p style={{ color: 'white', fontSize: '1.1rem', fontWeight: 600 }}>{message}</p>
      <small style={{ color: 'rgba(255,255,255,0.6)', fontSize: '.85rem' }}>{subtext}</small>
    </div>
  );
}
