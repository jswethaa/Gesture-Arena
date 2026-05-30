import { useState } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import ArenaHome from './components/ArenaHome';
import MatchmakingScreen from './components/matchmaking/MatchmakingScreen';
import PreflightScreen from './components/PreflightScreen';
import GameContainer from './components/game/GameContainer';
import { useWebcam } from './hooks/useWebcam';

function LockedZone({ zoneName }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#0a0b1a] relative overflow-hidden min-h-[60vh]">
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 bg-grid"
      />
      <div className="relative z-10 text-center max-w-md p-6 bg-[#0d0f2a] border border-[#FF4D8D]/20 rounded-sm shadow-[0_0_15px_rgba(255,77,141,0.1)]">
        <h2 className="font-bebas text-3xl text-[#FF4D8D] tracking-widest uppercase mb-2">
          ZONE LOCKED
        </h2>
        <p className="font-rajdhani font-semibold text-xs tracking-widest text-[#00E0FF] uppercase mb-4">
          DECRYPTING NEURAL PROTOCOLS FOR: {zoneName}
        </p>
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#FF4D8D] to-[#00E0FF] animate-pulse w-2/3" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [appPhase, setAppPhase] = useState('home'); // 'home' | 'matchmaking' | 'preflight' | 'battle' | 'practice' | 'social' | 'profile'
  const sharedWebcam = useWebcam();

  const handleTabChange = (tabId) => {
    // Navigate appPhase based on bottom navigation tabs
    if (tabId === 'home') {
      setAppPhase('home');
    } else if (tabId === 'match') {
      setAppPhase('matchmaking');
    } else {
      setAppPhase(tabId); // practice, social, profile
    }
  };

  // Determine active tab for BottomNav highlights
  const getActiveTab = () => {
    if (['home', 'matchmaking', 'preflight', 'battle'].includes(appPhase)) {
      return appPhase === 'home' ? 'home' : 'match';
    }
    return appPhase; // 'practice' | 'social' | 'profile'
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#0a0b1a] text-white"
    >
      <Navbar />

      <main className="flex-1 flex flex-col">
        {appPhase === 'home' && (
          <ArenaHome onPlayNow={() => setAppPhase('matchmaking')} />
        )}
        {appPhase === 'matchmaking' && (
          <MatchmakingScreen
            onMatchComplete={() => setAppPhase('preflight')}
            onCancel={() => setAppPhase('home')}
          />
        )}
        {appPhase === 'preflight' && (
          <PreflightScreen
            sharedWebcam={sharedWebcam}
            onReady={() => setAppPhase('battle')}
            onBack={() => setAppPhase('home')}
          />
        )}
        {appPhase === 'battle' && (
          <GameContainer
            sharedWebcam={sharedWebcam}
            onBackToLobby={() => setAppPhase('home')}
          />
        )}
        {['practice', 'social', 'profile'].includes(appPhase) && (
          <LockedZone zoneName={appPhase} />
        )}
      </main>

      <BottomNav activeTab={getActiveTab()} onTabChange={handleTabChange} />
    </div>
  );
}
