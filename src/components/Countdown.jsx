import React, { useState, useEffect } from 'react';
import { weddingData } from '../data/weddingData';

const pad = (n) => String(n).padStart(2, '0');

function getTimeLeft(targetTime) {
  const diff = Math.max(0, targetTime - Date.now());
  return {
    days: pad(Math.floor(diff / (1000 * 60 * 60 * 24))),
    hours: pad(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))),
    mins: pad(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))),
    secs: pad(Math.floor((diff % (1000 * 60)) / 1000)),
  };
}

export default function Countdown() {
  const targetIso = weddingData.dates?.isoTarget || '2026-12-19T10:00:00+05:30';
  const targetTime = new Date(targetIso).getTime();

  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetTime));

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(targetTime));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const units = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.mins, label: 'Minutes' },
    { value: timeLeft.secs, label: 'Seconds' },
  ];

  return (
    <section id="countdown-section">
      <p className="eyebrow">Counting Down</p>
      <div className="countdown">
        {units.map(({ value, label }) => (
          <div className="flip-unit" key={label}>
            <div className="flip-card">
              <div className="fc-base">{value}</div>
              <div className="fc-tear">{value}</div>
            </div>
            <div className="cd-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}  