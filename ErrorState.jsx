export default function ErrorState({ message, onRetry }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '50vh', gap: '1rem', textAlign: 'center', padding: '1rem' }}>
      <div style={{ fontSize: '3rem' }}>⚠️</div>
      <h3 style={{ color: '#dc3545', margin: '0' }}>حدث خطأ في جلب البيانات</h3>
      <p style={{ color: '#666', maxWidth: '400px' }}>{message || 'عذراً، لم نتمكن من تحميل البيانات المطلوبة. يرجى التحقق من اتصالك والمحاولة مرة أخرى.'}</p>
      
      {onRetry && (
        <button 
          onClick={onRetry}
          style={{ background: '#333', color: 'white', border: 'none', padding: '0.5rem 1.2rem', borderRadius: '4px', cursor: 'pointer', marginTop: '0.5rem' }}
        >
          إعادة المحاولة
        </button>
      )}
    </div>
  );
}