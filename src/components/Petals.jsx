import React, { useMemo } from 'react';

export default function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, index) => ({
        id: index,
        left: `${Math.random() * 100}vw`,
        animationDuration: `${16 + Math.random() * 10}s`,
        animationDelay: `${Math.random() * 14}s`,
        opacity: 0.12 + Math.random() * 0.15
      })),
    []
  );

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: petal.left,
            animationDuration: petal.animationDuration,
            animationDelay: petal.animationDelay,
            opacity: petal.opacity
          }}
        />
      ))}
    </div>
  );
}
