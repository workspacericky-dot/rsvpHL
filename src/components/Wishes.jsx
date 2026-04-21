import { useEffect, useRef, useState } from 'react';

export default function Wishes() {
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
      style={{ opacity: isVisible ? 1 : 0, width: '100%' }}
      ref={domRef}
    >
      <div style={{ width: '100%', maxWidth: '700px', margin: '0 auto' }}>
        <h2 className="heading-hero-small" style={{ marginBottom: '2rem' }}>Pesan & Doa</h2>
        
        <div className="guestbook-entry">
          <div className="guestbook-text">
            "Semoga Allah memberkahi pernikahan kalian, mempersatukan kalian dalam kebaikan, dan menjadikan keluarga yang sakinah, mawaddah, warahmah. Semoga cinta kalian abadi di dunia maupun di akhirat nanti!"
          </div>
          <div className="guestbook-author">— Ricky Pramoedya Hermawan</div>
        </div>

        <div className="signature-stamp">
          <span>With love,</span>
          <div className="script-name">Ricky</div>
        </div>
      </div>
    </div>
  );
}
