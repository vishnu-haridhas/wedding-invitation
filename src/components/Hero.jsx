import React from 'react';
import CoupleStage from './CoupleStage';
import { weddingData } from '../data/weddingData';

export default function Hero({ isOpened }) {
  return (
    <section className="hero">
      <CoupleStage isOpened={isOpened} />
      <p className="together">Together with their families</p>
      <h1 className="names">
        {weddingData.groom.name}
        <span className="weds">weds</span>
        {weddingData.bride.name}
      </h1>
      <p className="hero-date">
        {weddingData.dates.dateFormatted}
        {weddingData.dates.chingamDate ? ` · ${weddingData.dates.chingamDate}` : ''}
      </p>
      <div className="scroll-cue">
        <span>Scroll for details</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
