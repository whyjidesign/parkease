import React, { useMemo } from 'react';

const Confetti: React.FC = () => {
  const confettiPieces = useMemo(() => {
    const pieces = [];
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#ffeb3b', '#ffc107', '#ff9800'];
    const count = 150;

    for (let i = 0; i < count; i++) {
      pieces.push({
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          animationDuration: `${Math.random() * 3 + 3}s`, // 3-6 seconds
          animationDelay: `${Math.random() * 2}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
          width: `${Math.random() * 0.5 + 0.5}rem`, // 8-16px
          height: `${Math.random() * 0.75 + 0.25}rem`, // 4-16px
        },
      });
    }
    return pieces;
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-0 animate-confetti-fall rounded-full"
          style={piece.style}
        />
      ))}
    </div>
  );
};

export default Confetti;