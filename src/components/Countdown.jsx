import { useEffect, useRef, useState } from 'react';

export default function Countdown() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    if (domRef.current) {
        observer.observe(domRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      className={`section-content ${isVisible ? 'animate-fade-in' : ''}`} 
      style={{ opacity: isVisible ? 1 : 0 }}
      ref={domRef}
    >
      <div className="floral-icon" style={{ opacity: 0.5 }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c4-4 8-8 8-12a8 8 0 0 0-16 0c0 4 4 8 8 12z"/>
          <path d="M12 22V12"/>
          <path d="M12 12c-2-2-4-4-4-6"/>
          <path d="M12 12c2-2 4-4 4-6"/>
        </svg>
      </div>

      <h2 className="heading-serif-dark" style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '2px' }}>DIKARENAKAN</h2>
      <p className="text-body-dark" style={{ marginBottom: '2rem', maxWidth: '600px' }}>
        Saya harus menghadiri acara wisuda adik kandung saya yang bertepatan pada tanggal yang sama.
      </p>
    </div>
  );
}
