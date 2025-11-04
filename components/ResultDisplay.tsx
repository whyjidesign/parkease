import React, { useState, useEffect } from 'react';
import type { ParkingInfo } from '../types';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';
import ClockIcon from './icons/ClockIcon';
import WarningIcon from './icons/WarningIcon';
import TranslateIcon from './icons/TranslateIcon';
import Confetti from './Confetti';
import Timer from './Timer';

interface ResultDisplayProps {
  info: ParkingInfo;
}

const ResultCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-black/20 backdrop-blur-sm p-4 rounded-xl border border-white/10">
        <div className="flex items-center mb-2">
            {icon}
            <h3 className="text-md font-semibold text-white ml-3">{title}</h3>
        </div>
        <div className="text-slate-300 text-sm">
            {children}
        </div>
    </div>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ info }) => {
  const [timerStarted, setTimerStarted] = useState(false);
  const canPark = info.canParkNow;

  // Reset timer when a new result comes in
  useEffect(() => {
    setTimerStarted(false);
  }, [info]);

  return (
    <div className="w-full space-y-4 animate-fade-in">
      <div
        className={`relative overflow-hidden p-6 rounded-2xl text-white shadow-lg flex flex-col items-center text-center backdrop-blur-md ${
          canPark ? 'bg-green-500/80' : 'bg-red-600/80'
        } ${!canPark ? 'animate-shake' : ''}`}
      >
        {canPark && <Confetti />}
        <div className="relative z-10 flex flex-col items-center">
            {canPark ? (
            <CheckCircleIcon className="w-16 h-16 mb-3 opacity-90" />
            ) : (
            <XCircleIcon className="w-16 h-16 mb-3 opacity-90" />
            )}
            <h2 className="text-3xl font-bold mb-1">
            {canPark ? 'Yes, You Can Park!' : 'No, Don’t Park Here!'}
            </h2>
            <p className="text-lg opacity-90">{info.decisionSummary}</p>

            {canPark && info.parkingDurationMinutes && info.parkingDurationMinutes > 0 && (
              <div className="mt-5 w-full max-w-xs">
                {!timerStarted ? (
                  <button
                    onClick={() => setTimerStarted(true)}
                    className="w-full bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-4 focus:ring-white/50 transition-all duration-300 backdrop-blur-sm"
                  >
                    Start Timer
                  </button>
                ) : (
                  <Timer durationMinutes={info.parkingDurationMinutes} />
                )}
              </div>
            )}
        </div>
      </div>
      
      <div className="space-y-3 pt-2">
        <ResultCard icon={<ClockIcon className="w-6 h-6 text-blue-400" />} title="Time Breakdown">
            <p>{info.timeBreakdown}</p>
        </ResultCard>

        {info.notesAndExceptions && info.notesAndExceptions.length > 0 && (
            <ResultCard icon={<WarningIcon className="w-6 h-6 text-yellow-400" />} title="Notes & Exceptions">
                <ul className="list-disc list-inside space-y-1">
                    {info.notesAndExceptions.map((note, index) => (
                        <li key={index}>{note}</li>
                    ))}
                </ul>
            </ResultCard>
        )}

        <ResultCard icon={<TranslateIcon className="w-6 h-6 text-purple-400" />} title="Resumen en Español">
            <p className="italic">{info.spanishSummary}</p>
        </ResultCard>
      </div>

    </div>
  );
};

export default ResultDisplay;
