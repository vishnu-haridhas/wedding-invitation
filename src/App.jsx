import React, { useState } from 'react';
import Petals from './components/Petals';
import IntroEnvelope from './components/IntroEnvelope';
import Hero from './components/Hero';
import Families from './components/Families';
import Events from './components/Events';
import Countdown from './components/Countdown';
import RSVPFooter from './components/RSVPFooter';
import ModeTogglePill from './components/ModeTogglePill';
import { weddingData } from './data/weddingData';

function getInitialInviteMode() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get('type') || params.get('mode') || params.get('invite');
    if (modeParam) {
      const clean = modeParam.toLowerCase().trim();
      if (clean === 'all' || clean === 'full' || clean === 'wedding') return 'all';
      if (clean.includes('ceremony') || clean === 'whr') return 'ceremony';
      if (clean.includes('reception') || clean === 'cv') return 'reception';
    }
  }
  const defaultMode = (weddingData.defaultInviteMode || 'all').toLowerCase().trim();
  if (defaultMode.includes('ceremony')) return 'ceremony';
  if (defaultMode.includes('reception')) return 'reception';
  return 'all';
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [inviteMode, setInviteMode] = useState(getInitialInviteMode);

  const handleModeChange = (newMode) => {
    setInviteMode(newMode);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('type', newMode);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleOpen = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div>
      <Petals />
      <IntroEnvelope onOpen={handleOpen} />
      <main id="mainContent" className={isOpened ? 'show' : ''}>
        <div className="kasavu" />
        <Hero isOpened={isOpened} />
        <Families />
        <Events inviteMode={inviteMode} />
        <Countdown />
        <RSVPFooter />
      </main>
      <ModeTogglePill
        currentMode={inviteMode}
        onModeChange={handleModeChange}
      />
    </div>
  );
}
