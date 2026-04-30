import { useEffect, useState } from 'react';

export default function EnvelopeAnimation({ onComplete, mode = 'open' }) {
  const isClose = mode === 'close';

  // Close mode starts with letter raised and flap open (reverse starting point)
  const [flapOpen, setFlapOpen] = useState(isClose);
  const [letterUp, setLetterUp] = useState(isClose);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let timers;

    if (mode === 'open') {
      timers = [
        setTimeout(() => setFlapOpen(true), 450),
        setTimeout(() => setLetterUp(true), 1000),
        setTimeout(() => setFadeOut(true), 1900),
        setTimeout(onComplete, 2400),
      ];
    } else {
      // Reverse: letter descends → flap closes → overlay fades out
      timers = [
        setTimeout(() => setLetterUp(false), 300),
        setTimeout(() => setFlapOpen(false), 950),
        setTimeout(() => setFadeOut(true), 1750),
        setTimeout(onComplete, 2250),
      ];
    }

    return () => timers.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`env-overlay${fadeOut ? ' env-overlay--out' : ''}`}>
      <div className="env-scene">
        <div className="env-body">
          <div className="env-fold env-fold--left" />
          <div className="env-fold env-fold--right" />
          <div className="env-fold env-fold--bottom" />

          <div className={`env-letter${letterUp ? ' env-letter--up' : ''}`}>
            <div className="env-letter-ornament">✦</div>
            <div className="env-letter-line" />
            <div className="env-letter-line env-letter-line--short" />
            <div className="env-letter-line" />
          </div>

          <div className={`env-flap${flapOpen ? ' env-flap--open' : ''}`} />
        </div>
      </div>
    </div>
  );
}
