export default function Button({ text, onClick, variant = 'primary', type = 'button' }) {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'danger': return '#dc3545';
      case 'success': return '#28a745';
      case 'warning': return '#ffc107';
      default: return '#007bff';
    }
  };

  const textColor = variant === 'warning' ? '#000' : '#fff';

  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: getBackgroundColor(),
        color: textColor,
        padding: '0.6rem 1.2rem',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1rem'
      }}
    >
      {text}
    </button>
  );
}