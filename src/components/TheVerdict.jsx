import { useEffect, useRef, useState } from 'react';

export default function TheVerdict() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targetDate = new Date('May 2, 2026 10:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className={`section-content ${isVisible ? 'animate-fade-in' : ''}`} 
      style={{ opacity: isVisible ? 1 : 0 }}
      ref={domRef}
    >
      <div>
        <h2 className="heading-serif-dark" style={{ marginBottom: '1rem', letterSpacing: '4px' }}>SAYA TIDAK BISA HADIR</h2>
        
        {/* Decorative divider */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '2rem 0' }}>
            <span style={{ height: '1px', background: 'var(--color-accent)', width: '30%', opacity: 0.5 }}></span>
            <span style={{ margin: '0 15px', color: 'var(--color-accent)', fontSize: '1.2rem' }}>✦</span>
            <span style={{ height: '1px', background: 'var(--color-accent)', width: '30%', opacity: 0.5 }}></span>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <p className="text-body-dark" style={{ textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem', fontSize: '0.8rem' }}>
            PADA
          </p>
          <p className="heading-script" style={{ marginBottom: '0.5rem', fontSize: '2.5rem' }}>
            Sabtu, 02 Mei 2026
          </p>
          <p className="text-body-dark" style={{ marginBottom: '3rem' }}>
            Pukul : 08.00 WIB - Selesai
          </p>

          <div className="countdown-container" style={{ marginBottom: '3rem' }}>
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="countdown-block">
                <div className="countdown-number">
                  {String(value).padStart(2, '0')}
                </div>
                <div className="countdown-label">
                  {unit === 'days' ? 'Hari' : unit === 'hours' ? 'Jam' : unit === 'minutes' ? 'Menit' : 'Detik'}
                </div>
              </div>
            ))}
          </div>

          <p className="text-body-dark" style={{ marginBottom: '2rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            <strong>GEDUNG BAGAS RAYA</strong><br />
            Jl. Soekarno Hatta,<br />
            Way Dadi, Kec. Sukarame,<br />
            Kota Bandar Lampung.
          </p>

          <a href="https://maps.app.goo.gl/ffSGUnu2ZHcbj8Ns9" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', border: '1px solid var(--color-accent)', boxShadow: 'none' }}>
            <svg style={{width:'16px', height:'16px'}} aria-hidden="true" focusable="false" data-prefix="fas" data-icon="map-marker-alt" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"></path></svg>
            Lihat Lokasi
          </a>
        </div>
      </div>
    </div>
  );
}
