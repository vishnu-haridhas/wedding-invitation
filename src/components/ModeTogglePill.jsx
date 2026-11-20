import React from 'react';

export default function ModeTogglePill({ currentMode, onModeChange }) {
  const modes = [
    { key: 'all', label: 'All' },
    { key: 'ceremony', label: 'Ceremony' },
    { key: 'reception', label: 'Reception' }
  ];

  return (
    <div className="mode-toggle-pill" role="toolbar" aria-label="Event view mode">
      <span className="pill-title">View:</span>
      {modes.map((m) => (
        <button
          key={m.key}
          type="button"
          className={`pill-btn ${currentMode === m.key ? 'active' : ''}`}
          onClick={() => onModeChange(m.key)}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
