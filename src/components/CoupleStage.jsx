import React, { useState, useEffect } from 'react';

export default function CoupleStage({ isOpened }) {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (isOpened) {
      setReplayKey((prev) => prev + 1);
    }
  }, [isOpened]);

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div
      key={replayKey}
      className="couple-stage"
      title="Tap to replay animation"
      onClick={handleReplay}
    >
      <span className="couple-stage-hint">Tap to replay</span>
      <div className="runner runner-boy">
        <img
          className="runner-img"
          src="/assets/groom_transparent.png"
          alt="Groom Running"
        />
      </div>
      <div className="runner runner-girl">
        <img
          className="runner-img"
          src="/assets/bride_transparent.png"
          alt="Bride Running"
        />
      </div>
      <div className="hug-wrapper">
        <img
          className="hug-img"
          src="/assets/couple_transparent.png"
          alt="Couple Hugging"
        />
      </div>
      <div className="hearts-container">
        <span className="heart-pop">♥</span>
        <span className="heart-pop">✨</span>
        <span className="heart-pop">♥</span>
        <span className="heart-pop">✨</span>
        <span className="heart-pop">♥</span>
      </div>
    </div>
  );
}
