import { useEffect, useRef, useState } from 'react';

export default function Greeting() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      className={`section-content ${isVisible ? 'animate-fade-in' : ''}`} 
      style={{ opacity: isVisible ? 1 : 0 }}
      ref={domRef}
    >
      <div className="floral-icon">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c4-4 8-8 8-12a8 8 0 0 0-16 0c0 4 4 8 8 12z"/>
          <path d="M12 22V12"/>
          <path d="M12 12c-2-2-4-4-4-6"/>
          <path d="M12 12c2-2 4-4 4-6"/>
        </svg>
      </div>

      <div className="divider-line" style={{ height: '30px' }}></div>

      <h2 className="statement-text">
        <strong>ASSALAMU'ALAIKUM WR. WB.</strong> TERIMA KASIH ATAS UNDANGAN YANG LUAR BIASA INI. MENDENGAR KABAR BAHAGIA DARI KALIAN BERDUA ADALAH <strong>SEBUAH KEGEMBIRAAN</strong> BESAR.
      </h2>

      <div className="text-body-dark" style={{ marginTop: '2rem', textAlign: 'center', maxWidth: '700px', margin: '2rem auto 0', fontSize: '1.05rem' }}>
        Dengan segala kerendahan hati, melalui pesan ini saya menyertakan form RSVP ini. Saya mendoakan kelancaran menuju hari H.
      </div>
    </div>
  );
}
