import React, { useMemo, useEffect, useState } from 'react';
import './Birds.css';

const Birds = () => {
  // Use state to only render birds on the client after hydration
  // to avoid any potential mismatch, and to ensure they start immediately
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const birds = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => {
      // Random vertical start (10% to 90% of screen height)
      const top = Math.random() * 80 + 10;
      // Random scale (0.3 to 0.8) to simulate depth/distance
      const scale = Math.random() * 0.5 + 0.3;
      // Random crossing duration (15s to 40s)
      const duration = Math.random() * 25 + 15;
      // Random delay so they don't all start at once (-20s to +20s) 
      // Negative delay means they start already partially across the screen!
      const delay = (Math.random() * 40) - 20; 
      // Vertical drift to end up higher or lower
      const yDrift = (Math.random() - 0.5) * 80;
      // 1 of 4 flight paths
      const pathType = Math.floor(Math.random() * 4) + 1;
      // Flapping speed
      const flapDuration = Math.random() * 0.3 + 0.4;
      // Subtle rotation to simulate banking (-10 to 10 deg)
      const rotation = (Math.random() - 0.5) * 20;

      return {
        id: i,
        top,
        scale,
        duration,
        delay,
        yDrift,
        pathType,
        flapDuration,
        rotation
      };
    });
  }, []);

  if (!mounted) return null;

  return (
    <div className="birds-container">
      {birds.map((bird) => (
        <div 
          key={bird.id}
          className={`bird fly-path-${bird.pathType}`}
          style={{
            top: `${bird.top}%`,
            '--drift': `${bird.yDrift}vh`,
            animationDuration: `${bird.duration}s`,
            animationDelay: `${bird.delay}s`,
            opacity: 0 // initial state before animation takes over
          }}
        >
          <div style={{ transform: `scale(${bird.scale}) rotate(${bird.rotation}deg)` }}>
            <svg viewBox="0 0 100 100" width="35" height="35" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M 10 50 Q 30 20 50 50 Q 70 20 90 50" 
                fill="none" 
                stroke="#454238" 
                strokeWidth="5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="bird-wing"
                style={{ animationDuration: `${bird.flapDuration}s` }}
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Birds;
