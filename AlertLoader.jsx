export default function AlertLoader({ type = 'loading', message }) {
  if (type === 'loading') {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#007bff', fontWeight: 'bold' }}>
        <p>⏳ جاري التحميل، يرجى الانتظار...</p>
      </div>
    );
  }

  const isError = type === 'error';
  const bgColor = isError ? '#f8d7da' : '#d4edda';
  const textColor = isError ? '#721c24' : '#155724';
  const borderColor = isError ? '#f5c6cb' : '#c3e6cb';

  return (
    <div style={{
      background: bgColor, color: textColor, border: `1px solid ${borderColor}`,
      padding: '1rem', borderRadius: '4px', margin: '1rem 0', textAlign: 'center'
    }}>
      <p style={{ margin: 0 }}>{message || (isError ? 'حدث خطأ ما!' : 'تمت العملية بنجاح!')}</p>
    </div>
  );
}