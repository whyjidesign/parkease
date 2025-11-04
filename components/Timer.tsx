import React, { useState, useEffect } from 'react';
import ClockIcon from './icons/ClockIcon';

interface TimerProps {
  durationMinutes: number;
}

const Timer: React.FC<TimerProps> = ({ durationMinutes }) => {
  const [remainingSeconds, setRemainingSeconds] = useState(durationMinutes * 60);

  useEffect(() => {
    // Reset the timer if the duration changes
    setRemainingSeconds(durationMinutes * 60);
  }, [durationMinutes]);

  useEffect(() => {
    if (remainingSeconds <= 0) {
      return;
    }

    const intervalId = setInterval(() => {
      setRemainingSeconds((prevSeconds) => prevSeconds - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [remainingSeconds]);

  const formatTime = (totalSeconds: number) => {
    if (totalSeconds <= 0) {
      return "00:00";
    }
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    
    if (hours > 0) {
      const formattedHours = String(hours).padStart(2, '0');
      return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    }

    return `${formattedMinutes}:${formattedSeconds}`;
  };
  
  const isTimeUp = remainingSeconds <= 0;

  return (
    <div className={`w-full text-center p-3 rounded-lg transition-colors duration-500 ${isTimeUp ? 'bg-red-500/30' : 'bg-white/10'}`}>
      <div className="flex items-center justify-center gap-2">
        <ClockIcon className={`w-5 h-5 ${isTimeUp ? 'text-red-300' : 'text-slate-300'}`} />
        <span className={`font-mono text-xl font-bold tracking-wider ${isTimeUp ? 'text-red-200' : 'text-white'}`}>
          {isTimeUp ? "Time's Up!" : formatTime(remainingSeconds)}
        </span>
      </div>
      <p className="text-xs text-slate-400 mt-1">{isTimeUp ? "Your parking time has expired." : "Time Remaining"}</p>
    </div>
  );
};

export default Timer;
