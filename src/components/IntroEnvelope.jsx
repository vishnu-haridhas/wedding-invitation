import React, { useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';


// Put transparent PNGs in /public/images, or set groom.image / bride.image
// in weddingData and they will be used instead of these defaults.
const DEFAULT_GROOM_IMG = '/images/groom.png';
const DEFAULT_BRIDE_IMG = '/images/bride.png';
const OPEN_DELAY_MS = 1800; // matches the door animation length

export default function IntroEnvelope({ onOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const timerRef = useRef(null);

  const { groom, bride } = weddingData;
  const groomImg = groom.image || DEFAULT_GROOM_IMG;
  const brideImg = bride.image || DEFAULT_BRIDE_IMG;

  // Clear the timer if the component unmounts before it fires
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleOpen = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    timerRef.current = setTimeout(() => {
      if (typeof onOpen === 'function') onOpen();
    }, OPEN_DELAY_MS);
  }, [isOpen, onOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  // Hide a broken image instead of showing the browser's broken icon
  const hideBroken = (e) => {
    e.currentTarget.style.visibility = 'hidden';
  };

  return (
    <div id="intro" className={isOpen ? 'hide' : ''} aria-hidden={isOpen}>
      <p className="intro-line">You are invited</p>

      <div
        className={`door-scene ${isOpen ? 'open' : ''}`}
        tabIndex={isOpen ? -1 : 0}
        role="button"
        aria-label="Open wedding invitation"
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
      >
        <div className="arch">
          <div className="arch-glow" />
          <div className="couple">
            <img
              className="person groom"
              src={groomImg}
              alt={groom.name}
              onError={hideBroken}
            />
            <img
              className="person bride"
              src={brideImg}
              alt={bride.name}
              onError={hideBroken}
            />
          </div>
          <div className="couple-names">
            <span>{groom.name}</span>
            <i>weds</i>
            <span>{bride.name}</span>
          </div>
        </div>

        <div className="door door-left">
          <span className="knob" />
        </div>
        <div className="door door-right">
          <span className="knob" />
        </div>

        <div className="door-seal">
          <span>{groom.name.charAt(0).toUpperCase()}</span>
          <em>&amp;</em>
          <span>{bride.name.charAt(0).toUpperCase()}</span>
        </div>
      </div>

      <p className="env-hint">Tap the doors to open</p>
    </div>
  );
}