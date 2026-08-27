export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const backgroundColor = type === 'success' ? '#28a745' : '#dc3545';

  return (
    <div style={{
      position: 'fixed', bottom: '20px', right: '20px',
      backgroundColor: backgroundColor, color: 'white',
      padding: '1rem 1.5rem', borderRadius: '4px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)', zIndex: 1100,
      display: 'flex', alignItems: 'center', gap: '1rem'
    }}>
      <span>{message}</span>
      <button 
        onClick={onClose}
        style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem' }}
      >
        ✕
      </button>
    </div>
  );
}