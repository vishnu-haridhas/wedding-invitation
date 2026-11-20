import React from 'react';
import { weddingData } from '../data/weddingData';

export default function RSVPFooter() {
  return (
    <>
      <section id="rsvp">
        <p className="eyebrow">Kindly Join Us</p>
        <p style={{ fontSize: '17.5px', color: '#d8ceb6' }}>
          Your presence would mean the world to our families.
        </p>
        <a className="rsvp-btn big" href={weddingData.rsvp.phoneCall}>
          Call to RSVP · {weddingData.rsvp.displayPhone}
        </a>
      </section>

      <footer>
        <p className="sign">
          {weddingData.groom.name} &amp; {weddingData.bride.name}
        </p>
        <p className="fine">19th December 2026 · Mookuthala, Kerala</p>
      </footer>
    </>
  );
}
