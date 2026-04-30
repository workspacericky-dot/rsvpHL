import React from 'react';
import '../landing.css';

export default function Cover({ onOpen }) {
  return (
    <div className="landing-page animate-fade-in">
      <div className="landing-left">
        <div className="landing-top-icon">
          {/* Intertwined rings with heart SVG */}
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
             <circle cx="35" cy="55" r="18" />
             <circle cx="65" cy="55" r="18" />
             <path d="M50 30 C50 30 40 15 30 25 C20 35 35 50 50 50 C65 50 80 35 70 25 C60 15 50 30 50 30 Z" fill="currentColor" stroke="none" />
             <circle cx="35" cy="55" r="14" strokeWidth="1" />
             <circle cx="65" cy="55" r="14" strokeWidth="1" />
          </svg>
        </div>
        
        <p className="landing-subtitle">WEDDING INVITATION RESPONSE</p>
        
        <h1 className="landing-title">
          Harrys<br />& Laili
        </h1>
        
        <div className="landing-guest">
          <p className="landing-guest-label">DARI</p>
          <p className="landing-guest-name">Ricky Pramoedya Hermawan</p>
        </div>

        <button className="landing-btn" onClick={onOpen}>
          BUKA JAWABAN
        </button>
      </div>

      <div className="landing-right">
        <div className="landing-image-container">
           {/* Using the existing hero-image.png */}
           <img src="/hero-image.png" alt="Harrys and Laili" className="landing-image" />
           
           {/* Decorative floral overlay at the bottom matching the reference */}
           <svg className="landing-floral-overlay" viewBox="0 0 400 100" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
             <path d="M0 80 Q 200 80 400 80" strokeWidth="1"/>
             <path d="M50 80 Q 100 30 150 80 Q 200 130 250 80 Q 300 30 350 80" />
             <path d="M100 55 Q 120 40 130 60 Q 110 70 100 55 Z" fill="white" />
             <path d="M300 55 Q 280 40 270 60 Q 290 70 300 55 Z" fill="white" />
             <path d="M200 105 Q 180 120 170 100 Q 190 90 200 105 Z" fill="white" />
             <path d="M200 55 Q 220 40 230 60 Q 210 70 200 55 Z" fill="white" />
             <path d="M250 105 Q 270 120 280 100 Q 260 90 250 105 Z" fill="white" />
             <path d="M150 105 Q 130 120 120 100 Q 140 90 150 105 Z" fill="white" />
             <path d="M150 80 L 170 60" />
             <path d="M250 80 L 230 60" />
           </svg>
        </div>
        
        <div className="landing-date-vertical">
          <span>02</span>
          <span>05</span>
          <span>26</span>
          <span className="save-date">SAVE THE DATE</span>
        </div>
      </div>
    </div>
  );
}
