import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Target, Activity, Wifi, Sword, Flame } from 'lucide-react';
import GestureControls from './GestureControls';

interface FightSceneProps {
  sharedWebcam: any;
  playerHp: number;
  enemyHp: number | null;
  enemyMaxHp: number | null;
  combo: number;
  isBlocking: boolean;
  currentGesture: string;
  onGesture: (gesture: 'NONE' | 'PUNCH' | 'SWIPE' | 'BLOCK') => void;
}

export default function FightScene({ 
  sharedWebcam,
  playerHp, 
  enemyHp, 
  enemyMaxHp, 
  combo, 
  isBlocking, 
  currentGesture, 
  onGesture 
}: FightSceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [combatPopups, setCombatPopups] = useState<{ id: number; text: string; type: string }[]>([]);

  // Bind shared webcam stream to video element
  useEffect(() => {
    if (videoRef.current && sharedWebcam?.stream) {
      videoRef.current.srcObject = sharedWebcam.stream;
    }
  }, [sharedWebcam?.stream]);

  // Display combat popup notification text when action changes
  useEffect(() => {
    if (currentGesture === 'NONE') return;
    
    let text = '';
    let type = 'neutral';

    if (currentGesture === 'PUNCH') {
      text = '+240 JAB!';
      type = 'player';
    } else if (currentGesture === 'SWIPE') {
      text = '+350 SWIPE!';
      type = 'player';
    } else if (currentGesture === 'BLOCK') {
      text = 'SHIELD ENGAGED';
      type = 'block';
    }

    const newPopup = { id: Math.random(), text, type };
    setCombatPopups(prev => [...prev, newPopup]);

    const timer = setTimeout(() => {
      setCombatPopups(prev => prev.filter(p => p.id !== newPopup.id));
    }, 1200);

    return () => clearTimeout(timer);
  }, [currentGesture, combo]);

  const renderHPBar = (hp: number, max: number, color: 'pink' | 'blue') => {
    const totalSegments = 8;
    const filledSegments = Math.ceil((hp / max) * totalSegments);
    return (
      <div className="flex gap-1.5 w-full">
        {Array.from({ length: totalSegments }).map((_, idx) => {
          const isFilled = idx < filledSegments;
          return (
            <div
              key={idx}
              className={`h-4 flex-1 skew-x-12 transition-all duration-300 ${
                isFilled
                  ? color === 'pink'
                    ? 'bg-[#FF4D8D] shadow-[0_0_8px_#FF4D8D]'
                    : 'bg-[#00E0FF] shadow-[0_0_8px_#00E0FF]'
                  : 'bg-white/10'
              }`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between p-4 bg-[#080815] relative overflow-hidden">
      
      {/* Glitch Overlay scanline */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-grid z-0" />

      {/* Floating combat damage text */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 pointer-events-none z-30 select-none">
        <AnimatePresence>
          {combatPopups.map((popup) => (
            <motion.div
              key={popup.id}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: -70, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`font-bebas text-5xl tracking-widest ${
                popup.type === 'player'
                  ? 'text-[#A3FF12] drop-shadow-[0_0_12px_#A3FF12]'
                  : popup.type === 'block'
                  ? 'text-[#00E0FF] drop-shadow-[0_0_12px_#00E0FF]'
                  : 'text-[#FF4D8D] drop-shadow-[0_0_12px_#FF4D8D]'
              }`}
            >
              {popup.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Duel HUD bar (Player & Enemy stats) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-3 items-center gap-4 mb-4">
        {/* Left: Player stats */}
        <div className="flex flex-col items-start gap-1">
          <div className="flex justify-between w-full font-rajdhani font-bold text-[10px] text-gray-400 tracking-wider">
            <span>P1_NEO_KICKER</span>
            <span className="text-[#FF4D8D] font-mono">{playerHp}%</span>
          </div>
          {renderHPBar(playerHp, 100, 'pink')}
        </div>

        {/* Center: Timer / VS */}
        <div className="flex flex-col items-center">
          <span className="font-bebas text-3xl italic text-[#00E0FF] tracking-wider drop-shadow-[0_0_10px_#00E0FF]">
            DUEL PHASE
          </span>
          <span className="font-rajdhani font-bold text-[8px] text-gray-400 tracking-[0.25em] uppercase mt-0.5">
            ROUND 1
          </span>
        </div>

        {/* Right: Enemy stats */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex justify-between w-full font-rajdhani font-bold text-[10px] text-gray-400 tracking-wider flex-row-reverse">
            <span>ROBO_CHALLENGER</span>
            <span className="text-[#00E0FF] font-mono">{enemyHp}%</span>
          </div>
          {renderHPBar(enemyHp || 0, enemyMaxHp || 100, 'blue')}
        </div>
      </div>

      {/* Shield Block Overlay indicator */}
      {isBlocking && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto my-2 px-6 py-1.5 bg-[#A3FF12]/15 border border-[#A3FF12] text-[#A3FF12] font-rajdhani font-bold tracking-widest text-xs rounded-sm flex items-center gap-2 z-20 shadow-[0_0_12px_rgba(163,255,18,0.3)]"
          style={{ clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
        >
          <Shield size={14} className="animate-pulse" />
          NEURAL SHIELD ACTIVE (80% ENEMY DEFLECTION)
        </motion.div>
      )}

      {/* Main Cockpit grid (webcam vs robot scanning) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr_1.2fr] gap-4 items-center flex-1 py-4">
        {/* Left Webcam preview block (Player) */}
        <div 
          className="relative aspect-[4/3] w-full bg-black rounded-sm border border-[#FF4D8D]/40 shadow-[0_0_12px_rgba(255,77,141,0.15)] overflow-hidden"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)' }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
          {!sharedWebcam?.stream && (
            <div className="absolute inset-0 bg-[#0d0f2a]/80 flex items-center justify-center">
              <span className="font-rajdhani text-xs tracking-widest text-[#FF4D8D] font-bold">
                CALIBRATING FEED...
              </span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 bg-[#FF4D8D]/15 border border-[#FF4D8D]/50 px-2 py-0.5 z-20">
            <span className="font-rajdhani font-bold tracking-widest text-[9px] text-[#FF4D8D]">
              CALIBRATED
            </span>
          </div>
        </div>

        {/* Center Arena display */}
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <motion.div
            animate={{ scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-full py-1.5 bg-gradient-to-r from-[#FF4D8D]/10 via-[#FF4D8D]/30 to-[#FF4D8D]/10 border-y border-[#FF4D8D]/40 text-[#FF4D8D] font-bebas text-xl tracking-[0.25em] flex items-center justify-center gap-2"
          >
            ⚡ POWER BLAST!
          </motion.div>
          
          <div className="font-bebas text-gray-500 italic text-2xl">VS</div>

          {/* Combo displays */}
          {combo > 0 && (
            <motion.div
              initial={{ scale: 0.5, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              className="py-1 px-3 bg-[#FF4D8D] border border-[#FF4D8D]/50 text-white font-bebas text-lg italic tracking-widest"
              style={{ clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
            >
              {combo}x COMBO 🔥
            </motion.div>
          )}
        </div>

        {/* Right Drone visual scanner block */}
        <div 
          className="relative aspect-[4/3] w-full bg-black rounded-sm border border-[#00E0FF]/40 shadow-[0_0_12px_rgba(0,224,255,0.15)] overflow-hidden"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)' }}
        >
          <div className="w-full h-full bg-[#0a0b1f] flex flex-col items-center justify-center relative p-4">
            <div className="absolute inset-4 border border-[#00E0FF]/5 flex items-center justify-center rounded-full animate-pulse">
              <div className="w-2/3 h-2/3 border border-[#00E0FF]/10 flex items-center justify-center rounded-full">
                <div className="w-1/2 h-1/2 border border-[#00E0FF]/20 flex items-center justify-center rounded-full" />
              </div>
            </div>
            <Activity size={32} className="text-[#00E0FF]/30 animate-pulse" />
            <div className="absolute bottom-6 left-0 right-0 px-6 space-y-1 z-20">
              <div className="flex justify-between font-mono text-[7px] text-[#00E0FF]/60">
                <span>SIGNAL_STRENGTH</span>
                <span>98.2%</span>
              </div>
              <div className="w-full h-1 bg-[#00E0FF]/10">
                <div className="h-full bg-[#00E0FF]/60 w-[95%]" />
              </div>
            </div>
          </div>
          <div className="absolute bottom-3 right-3 bg-[#00E0FF]/15 border border-[#00E0FF]/50 px-2 py-0.5 z-20">
            <span className="font-rajdhani font-bold tracking-widest text-[9px] text-[#00E0FF]">
              TRACKING_ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* Input controls & stats bar */}
      <div className="w-full relative z-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
        {/* Simulator keys */}
        <GestureControls onGesture={onGesture} />

        {/* Diagnostic info panel */}
        <div className="flex flex-col items-end gap-0.5 font-mono text-[7px] text-gray-500 uppercase tracking-widest text-right">
          <span>LATENCY: 14MS</span>
          <span>FPS: 144</span>
          <span>CURRENT_MOVE: {currentGesture}</span>
          <span className="text-[#A3FF12] flex items-center gap-1 mt-0.5">
            <Wifi size={8} /> STABLE_CONNECTION
          </span>
        </div>
      </div>
    </div>
  );
}
