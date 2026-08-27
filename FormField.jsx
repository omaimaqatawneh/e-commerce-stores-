export default function FormField({ label, type = 'text', name, value, onChange, placeholder, error }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem' }}>
      {label && <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{label}</label>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: '0.6rem',
          border: error ? '1px solid #dc3545' : '1px solid #ced4da',
          borderRadius: '4px',
          fontSize: '1rem'
        }}
      />
      {error && <span style={{ color: '#dc3545', fontSize: '0.8rem' }}>{error}</span>}
    </div>
  );
}