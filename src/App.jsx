import { useState, useRef } from 'react';
import Cover from './components/Cover';
import Greeting from './components/Greeting';
import TheVerdict from './components/TheVerdict';
import Countdown from './components/Countdown';
import Wishes from './components/Wishes';
import Birds from './components/Birds';
import EnvelopeAnimation from './components/EnvelopeAnimation';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const contentRef = useRef(null);
  const audioRef = useRef(null);

  const handleOpen = () => {
    setIsAnimating(true);
    audioRef.current?.play();
    setIsPlaying(true);
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
    setIsOpen(true);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleClose = () => {
    setIsClosing(true);
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const handleCloseComplete = () => {
    setIsClosing(false);
    setIsOpen(false);
    window.scrollTo({ top: 0 });
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(prev => !prev);
  };

  return (
    <div className="app-container">
      <Birds />
      <audio ref={audioRef} src="/untukku-novocal.mp3" loop />
      {!isOpen && <Cover onOpen={handleOpen} />}
      {isAnimating && <EnvelopeAnimation mode="open" onComplete={handleAnimationComplete} />}
      {isClosing && <EnvelopeAnimation mode="close" onComplete={handleCloseComplete} />}

      {isOpen && (
        <>
          <button
            className={`music-toggle${isPlaying ? ' music-toggle--playing' : ''}`}
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
          >
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          <div ref={contentRef} style={{ paddingBottom: '4rem' }}>
            <Greeting />
            <TheVerdict />
            <Countdown />
            <Wishes />
            <div className="back-to-cover">
              <button className="btn-back" onClick={handleClose}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
                </svg>
                Tutup Surat
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
