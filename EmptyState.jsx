export default function EmptyState({ title, description, actionText, onAction }) {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 1rem', background: '#f8f9fa', borderRadius: '8px', margin: '2rem 0' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
      <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>{title || 'لا توجد بيانات'}</h3>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>{description || 'عذراً، لا توجد عناصر لعرضها في الوقت الحالي.'}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {actionText}
        </button>
      )}
    </div>
  );
}