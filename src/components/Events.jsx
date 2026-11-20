import React from 'react';
import { weddingData } from '../data/weddingData';

export default function Events({ inviteMode }) {
  const showCeremony = inviteMode === 'all' || inviteMode === 'ceremony';
  const showReception = inviteMode === 'all' || inviteMode === 'reception';

  const eyebrowText =
    inviteMode === 'reception'
      ? 'Wedding Reception'
      : inviteMode === 'ceremony'
        ? 'Wedding Ceremony'
        : 'Wedding & Reception';

  return (
    <section id="events">
      <p className="eyebrow">{eyebrowText}</p>
      <div className="luxury-wedding-card">
        {showCeremony && (
          <div className="card-event-block muhurtham-block">
            <div className="block-header">
              <span className="block-badge">Wedding Ceremony</span>
            </div>
            <div className="block-details">
              <div className="detail-row">
                <span className="detail-label">WEDDING DAY</span>
                <span className="detail-val">
                  {weddingData.dates.dateFormatted}{' '}
                  <small>({weddingData.dates.chingamDate})</small>
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">MUHURTHAM</span>
                <span className="detail-val">
                  {weddingData.weddingCeremony.muhurtham} @{' '}
                  <strong>{weddingData.weddingCeremony.weddingvenue}</strong>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">TIME &amp; WEDDING CEREMONY VENUE</span>
                <span className="detail-val">
                  {weddingData.weddingCeremony.time} @{' '}
                  <strong>{weddingData.weddingCeremony.venue}</strong>,{' '}
                  {weddingData.weddingCeremony.location}
                </span>
                <a
                  className="mini-map-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={weddingData.weddingCeremony.bamasMapsUrl}
                >
                  📍 Auditorium Map
                </a>
              </div>
            </div>
          </div>
        )}

        {showCeremony && showReception && <div className="card-divider" />}

        {showReception && (
          <div className="card-event-block reception-block">
            <div className="block-header">
              <span className="block-badge">Wedding Reception</span>
            </div>
            <div className="block-details">
              <div className="detail-row">
                <span className="detail-label">RECEPTION TIME</span>
                <span className="detail-val">
                  {weddingData.reception.time}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">RECEPTION VENUE</span>
                <span className="detail-val">
                  <strong>{weddingData.reception.venue}</strong>,{' '}
                  {weddingData.reception.location}
                </span>
                <a
                  className="mini-map-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={weddingData.reception.googleMapsUrl}
                >
                  📍 Venue Map
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
