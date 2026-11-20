import React from 'react';
import { weddingData } from '../data/weddingData';

export default function Events({ inviteMode }) {
  const normalized = (inviteMode || '').toLowerCase().trim();
  const showCeremony = normalized === 'all' || normalized.includes('ceremony') || normalized === 'whr' || normalized === 'full' || normalized === 'wedding';
  const showReception = normalized === 'all' || normalized.includes('reception') || normalized === 'cv' || normalized === 'full';

  const eyebrowText =
    !showCeremony && showReception
      ? 'Wedding Reception'
      : showCeremony && !showReception
        ? 'Wedding Ceremony'
        : 'Wedding & Reception';

  const ceremonyMapUrl =
    weddingData.weddingCeremony.MapsUrl ||
    weddingData.weddingCeremony.bamasMapsUrl ||
    weddingData.weddingCeremony.googleMapsUrl;

  const receptionMapUrl =
    weddingData.reception.googleMapsUrl ||
    weddingData.reception.MapsUrl;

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
                  {weddingData.dates.dateFormatted}
                  {weddingData.dates.chingamDate ? (
                    <> <small>({weddingData.dates.chingamDate})</small></>
                  ) : null}
                </span>
              </div>

              {weddingData.weddingCeremony.muhurtham && (
                <div className="detail-row">
                  <span className="detail-label">MUHURTHAM</span>
                  <span className="detail-val">
                    {weddingData.weddingCeremony.muhurtham}
                    {weddingData.weddingCeremony.weddingvenue && (
                      <> @ <strong>{weddingData.weddingCeremony.weddingvenue}</strong></>
                    )}
                  </span>
                </div>
              )}

              <div className="detail-row">
                <span className="detail-label">TIME &amp; WEDDING CEREMONY VENUE</span>
                <span className="detail-val">
                  {weddingData.weddingCeremony.time} @{' '}
                  <strong>{weddingData.weddingCeremony.venue}</strong>,{' '}
                  {weddingData.weddingCeremony.location}
                </span>
                {ceremonyMapUrl && (
                  <a
                    className="mini-map-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={ceremonyMapUrl}
                  >
                    📍 Auditorium Map
                  </a>
                )}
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
                {receptionMapUrl && (
                  <a
                    className="mini-map-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={receptionMapUrl}
                  >
                    📍 Venue Map
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
