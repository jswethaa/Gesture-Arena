import { useEffect, useState } from 'react';
import ModeSelector from './ModeSelector';
import PlayerCard from './PlayerCard';
import VSRadar from './VSRadar';
import OpponentCard from './OpponentCard';
import MatchmakingOverlay from './MatchmakingOverlay';

export default function MatchmakingScreen({ onMatchComplete, onCancel }) {
  const [opponentFound, setOpponentFound] = useState(false);
  const [matchStep, setMatchStep] = useState(0); // 0: Searching, 1: Syncing, 2: Found

  useEffect(() => {
    // Stage 1: Searching to Syncing (after 1.2s)
    const syncTimer = setTimeout(() => {
      setMatchStep(1);
    }, 1200);

    // Stage 2: Syncing to Found (after 2.4s)
    const foundTimer = setTimeout(() => {
      setMatchStep(2);
      setOpponentFound(true);
    }, 2400);

    // Stage 3: Transition to Preflight (after 3.8s)
    const completeTimer = setTimeout(() => {
      if (onMatchComplete) {
        onMatchComplete();
      }
    }, 3800);

    return () => {
      clearTimeout(syncTimer);
      clearTimeout(foundTimer);
      clearTimeout(completeTimer);
    };
  }, [onMatchComplete]);

  return (
    <div className="relative flex-1 w-full flex flex-col bg-[#0a0b1a] overflow-hidden min-h-[80vh]">
      {/* Background Grid & Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 77, 141, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 224, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      <div 
        className="absolute inset-0 pointer-events-none animate-crt-scanline z-50 opacity-20"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(0,224,255,0.2) 10%, transparent 20%)',
          height: '20vh',
        }}
      />

      {/* Mode Selector Top */}
      <ModeSelector />

      {/* Connection Logs Overlay */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-8 mb-4">
        <MatchmakingOverlay currentStep={matchStep} />
      </div>

      {/* Main 3-Column Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 flex-1 pb-12">
        
        {/* Left Column: Player */}
        <div className="flex flex-col justify-center">
          <PlayerCard />
        </div>

        {/* Center Column: Radar */}
        <div className="flex flex-col justify-center items-center">
          <VSRadar onCancel={onCancel} />
        </div>

        {/* Right Column: Opponent */}
        <div className="flex flex-col justify-center">
          <OpponentCard isFound={opponentFound} />
        </div>

      </div>
    </div>
  );
}
