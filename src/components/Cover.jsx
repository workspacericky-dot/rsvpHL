export default function Cover({ onOpen }) {
  return (
    <div className="hero-section animate-fade-in">
      <div className="delay-2 animate-fade-in" style={{ zIndex: 20, marginTop: 'auto', marginBottom: '5rem' }}>
        <button className="btn-primary" onClick={onOpen} style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.3)', padding: '15px 40px', fontSize: '1.1rem' }}>
          Buka Jawaban
        </button>
      </div>
    </div>
  );
}
