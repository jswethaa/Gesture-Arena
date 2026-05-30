import { useEffect } from 'react';
import { useGameEngine } from '../../hooks/useGameEngine';
import HUD from './HUD';
import RunnerScene from './RunnerScene';
import EncounterOverlay from './EncounterOverlay';
import FightScene from './FightScene';
import RewardOverlay from './RewardOverlay';
import GameOverScreen from './GameOverScreen';
import CameraFeed from '../CameraFeed';
import GestureControls from './GestureControls';

export default function GameContainer({ sharedWebcam, onBackToLobby }: { sharedWebcam: any; onBackToLobby: () => void }) {
  const {
    state,
    startNewRun,
    setGesture,
    handleClaim
  } = useGameEngine();

  // Automatically start game run when container mounts
  useEffect(() => {
    if (state.phase === 'idle') {
      startNewRun();
    }
  }, [state.phase, startNewRun]);

  return (
    <div className="relative flex-1 w-full max-w-6xl mx-auto flex flex-col bg-[#0a0b1a] overflow-hidden min-h-[80vh]">
      
      {/* Top Cockpit Stats HUD */}
      {state.phase !== 'idle' && (
        <HUD
          score={state.score}
          distance={state.distance}
          gems={state.gems}
          playerHp={state.playerHp}
        />
      )}

      {/* Main Viewport Content */}
      <div className="flex-1 flex flex-col relative justify-center">
        
        {/* RUNNING AND ENCOUNTER STATE SCENES */}
        {(state.phase === 'running' || state.phase === 'encounter') && (
          <div className="p-4 flex-1 flex flex-col justify-center gap-4">
            <RunnerScene
              currentGesture={state.currentGesture}
              distance={state.distance}
              rewards={state.rewards}
              enemies={state.enemies}
            />
            {state.phase === 'encounter' && <EncounterOverlay />}

            {/* Manual controls backup during running phase */}
            <div className="mt-2 relative z-20">
              <GestureControls onGesture={setGesture} />
            </div>
          </div>
        )}

        {/* FIGHTING AND REWARD STATE SCENES */}
        {(state.phase === 'fighting' || state.phase === 'reward') && (
          <div className="flex-1 flex flex-col justify-stretch relative">
            <FightScene
              sharedWebcam={sharedWebcam}
              playerHp={state.playerHp}
              enemyHp={state.enemyHp}
              enemyMaxHp={state.enemyMaxHp}
              combo={state.combo}
              isBlocking={state.isBlocking}
              currentGesture={state.currentGesture}
              onGesture={setGesture}
            />
            {state.phase === 'reward' && <RewardOverlay onClaim={handleClaim} />}
          </div>
        )}

        {/* GAMEOVER STATE SCENE */}
        {state.phase === 'gameover' && (
          <GameOverScreen
            score={state.score}
            distance={state.distance}
            gems={state.gems}
            onRestart={startNewRun}
            onBack={onBackToLobby}
          />
        )}

        {/* IDLE/LOAD STATE SCENE */}
        {state.phase === 'idle' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-500">
            <span className="font-rajdhani font-bold tracking-widest text-xs uppercase animate-pulse">
              SYNCHRONIZING CORE GAME LOOP...
            </span>
          </div>
        )}
      </div>

      {/* PIP camera feed during running phase to detect gestures */}
      {(state.phase === 'running' || state.phase === 'encounter') && (
        <div className="absolute bottom-28 right-4 z-40 w-32 md:w-40 aspect-video bg-black/90 border border-[#00E0FF]/40 rounded-sm shadow-[0_0_15px_rgba(0,224,255,0.2)] overflow-hidden">
          <CameraFeed
            sharedWebcam={sharedWebcam}
            onCameraReady={() => {}}
            onHandDetected={() => {}}
            onGestureDetected={setGesture}
          />
          <div className="absolute inset-0 pointer-events-none border border-[#00E0FF]/10" />
          <div className="absolute bottom-1 left-1 bg-[#00E0FF]/25 px-1 py-[2px] rounded-[1px]">
            <span className="font-mono text-[7px] text-[#00E0FF] tracking-widest uppercase font-bold">NEURAL_LINK_PIP</span>
          </div>
        </div>
      )}
    </div>
  );
}
