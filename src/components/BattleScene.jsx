import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sword, RotateCcw, Home, Shield, Flame, Activity, Wifi } from 'lucide-react';

export default function BattleScene({ onBackToLobby }) {
  const [playerHP, setPlayerHP] = useState(85);
  const [enemyHP, setEnemyHP] = useState(42);
  const [currentGesture, setCurrentGesture] = useState('NONE');
  const [combo, setCombo] = useState(3);
  const [combatLogs, setCombatLogs] = useState([]);
  const [timerCount, setTimerCount] = useState(45);
  const [isHitFlash, setIsHitFlash] = useState(false);
  const [isBlockedFlash, setIsBlockedFlash] = useState(false);

  // Live Camera stream in Battle
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 320, height: 240 } 
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn('Webcam not accessible in Battle Scene, using mockup.');
      }
    }
    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Simulating Battle timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimerCount(c => (c > 0 ? c - 1 : 99));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulating gestures in Battle (simulates inputs from preflight gauntlets)
  useEffect(() => {
    const gestures = ['NONE', 'PUNCH', 'SWIPE', 'NONE', 'BLOCK', 'NONE'];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % gestures.length;
      const gesture = gestures[index];
      setCurrentGesture(gesture);

      // Trigger interactive combat actions on gesture detection
      if (gesture === 'PUNCH') {
        // Player strikes bot
        setEnemyHP(prev => Math.max(0, prev - 12));
        setCombo(prev => prev + 1);
        addCombatLog({ text: '+240 JAB!', type: 'player' });
      } else if (gesture === 'SWIPE') {
        // Player swipes bot
        setEnemyHP(prev => Math.max(0, prev - 18));
        setCombo(prev => prev + 1);
        addCombatLog({ text: '+350 POWER SWIPE!', type: 'player' });
      } else if (gesture === 'BLOCK') {
        // Shield active
        addCombatLog({ text: 'BLOCK ACTIVATE!', type: 'block' });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Simulating bot attacks
  useEffect(() => {
    const interval = setInterval(() => {
      if (enemyHP <= 0) return;

      // Bot attempts to hit player
      const botWillAttack = Math.random() > 0.3;
      if (botWillAttack) {
        if (currentGesture === 'BLOCK') {
          // Blocked attack
          setIsBlockedFlash(true);
          setTimeout(() => setIsBlockedFlash(false), 300);
          addCombatLog({ text: 'ENEMY ATTACK BLOCKED!', type: 'block' });
        } else {
          // Take damage
          setIsHitFlash(true);
          setTimeout(() => setIsHitFlash(false), 300);
          setPlayerHP(prev => Math.max(0, prev - 15));
          setCombo(1); // reset combo
          addCombatLog({ text: '-15 DMG RECEIVED!', type: 'enemy' });
        }
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [currentGesture, enemyHP]);

  const addCombatLog = (log) => {
    const id = Math.random();
    setCombatLogs(prev => [...prev, { ...log, id }]);
    setTimeout(() => {
      setCombatLogs(prev => prev.filter(l => l.id !== id));
    }, 1500);
  };

  const handleRestart = () => {
    setPlayerHP(100);
    setEnemyHP(100);
    setCombo(0);
    setTimerCount(60);
    addCombatLog({ text: 'MATCH RESET!', type: 'neutral' });
  };

  // Render health segment bars
  const renderHPBar = (hp, colorClass) => {
    const totalSegments = 8;
    const filledSegments = Math.ceil((hp / 100) * totalSegments);
    return (
      <div className="flex gap-1.5 w-full">
        {Array.from({ length: totalSegments }).map((_, idx) => {
          const isFilled = idx < filledSegments;
          return (
            <div
              key={idx}
              className={`h-4 flex-1 skew-x-12 transition-all duration-300 ${
                isFilled 
                  ? colorClass === 'pink' 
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
    <div className="relative flex-1 w-full flex flex-col bg-[#080815] py-4 px-4 overflow-hidden min-h-[90vh]">
      {/* Background visual details */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-grid z-0" />
      
      {/* Glitch hit overlay */}
      <AnimatePresence>
        {isHitFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#FF4D8D] pointer-events-none z-40"
          />
        )}
        {isBlockedFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#00E0FF] pointer-events-none z-40"
          />
        )}
      </AnimatePresence>

      {/* Floating combat values */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 pointer-events-none z-30 select-none">
        <AnimatePresence>
          {combatLogs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: -80, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className={`font-bebas text-5xl tracking-widest ${
                log.type === 'player'
                  ? 'text-[#A3FF12] drop-shadow-[0_0_12px_#A3FF12]'
                  : log.type === 'enemy'
                  ? 'text-[#FF4D8D] drop-shadow-[0_0_12px_#FF4D8D]'
                  : 'text-[#00E0FF] drop-shadow-[0_0_12px_#00E0FF]'
              }`}
            >
              {log.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Control Strip (Restart/Back to Lobby) */}
      <div className="relative z-30 flex items-center justify-between max-w-6xl mx-auto w-full border-b border-white/5 pb-2 mb-4">
        <span className="font-rajdhani text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase">
          COCKPIT SYSTEM v1.0.4
        </span>
        <div className="flex gap-4">
          <button
            onClick={handleRestart}
            className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 hover:border-[#00E0FF] rounded-sm text-xs font-rajdhani font-bold tracking-widest text-gray-300 transition-colors uppercase"
          >
            <RotateCcw size={12} />
            RESTART MATCH
          </button>
          <button
            onClick={onBackToLobby}
            className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 hover:border-[#FF4D8D] rounded-sm text-xs font-rajdhani font-bold tracking-widest text-gray-300 transition-colors uppercase"
          >
            <Home size={12} />
            BACK TO LOBBY
          </button>
        </div>
      </div>

      {/* Top HUD bar (Player & Enemy stats) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-3 items-center gap-4 mb-8">
        {/* Left: Player stats */}
        <div className="flex flex-col items-start gap-1">
          <div className="flex justify-between w-full font-rajdhani font-bold text-[11px] text-gray-400 tracking-wider">
            <span>P1_NEO_KICKER</span>
            <span className="text-[#FF4D8D] font-mono">{playerHP}%</span>
          </div>
          {renderHPBar(playerHP, 'pink')}
        </div>

        {/* Center: Timer / Round */}
        <div className="flex flex-col items-center">
          <div className="font-orbitron font-bold text-4xl text-[#00E0FF] tracking-wider drop-shadow-[0_0_12px_rgba(0,224,255,0.6)]">
            0:{timerCount < 10 ? `0${timerCount}` : timerCount}
          </div>
          <span className="font-rajdhani font-bold text-[9px] text-gray-400 tracking-[0.25em] uppercase mt-0.5">
            ROUND 2
          </span>
        </div>

        {/* Right: Opponent stats */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex justify-between w-full font-rajdhani font-bold text-[11px] text-gray-400 tracking-wider flex-row-reverse">
            <span>BOT_Z3RO</span>
            <span className="text-[#00E0FF] font-mono">{enemyHP}%</span>
          </div>
          {renderHPBar(enemyHP, 'blue')}
        </div>
      </div>

      {/* Center Arena Grid */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1.4fr] gap-6 items-center flex-1 pb-4">
        {/* Left Webcam preview block (Player) */}
        <div 
          className="relative aspect-[4/3] w-full bg-black rounded-sm border border-[#FF4D8D]/40 shadow-[0_0_15px_rgba(255,77,141,0.15)] overflow-hidden"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)'
          }}
        >
          {/* Inner Glow on box */}
          <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(255,77,141,0.2)] pointer-events-none z-10" />

          {/* Render real video preview if available, otherwise mock background */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
          {!streamRef.current && (
            <div className="absolute inset-0 bg-[#0d0f2a]/80 flex items-center justify-center">
              <span className="font-rajdhani text-xs tracking-widest text-[#FF4D8D] font-bold">
                CALIBRATING FEED...
              </span>
            </div>
          )}

          {/* Status Overlay tag */}
          <div className="absolute bottom-3 left-3 bg-[#FF4D8D]/15 border border-[#FF4D8D]/50 px-2 py-0.5 z-20">
            <span className="font-rajdhani font-bold tracking-widest text-[9px] text-[#FF4D8D]">
              CALIBRATED
            </span>
          </div>
        </div>

        {/* Center VS banner & animations */}
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          {/* POWER BLAST banner */}
          <motion.div
            animate={{ scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-full py-2 bg-gradient-to-r from-[#FF4D8D]/10 via-[#FF4D8D]/30 to-[#FF4D8D]/10 border-y border-[#FF4D8D]/40 text-[#FF4D8D] font-bebas text-2xl tracking-[0.25em] flex items-center justify-center gap-2"
            style={{ transform: 'skewX(-12deg)' }}
          >
            ⚡ POWER BLAST!
          </motion.div>

          {/* Player vs Bot circle displays */}
          <div className="flex items-center justify-center gap-4 relative">
            <div className="w-16 h-16 border-2 border-[#FF4D8D]/50 p-0.5 rounded-sm overflow-hidden bg-black shadow-[0_0_12px_rgba(255,77,141,0.3)]">
              <img src="/player_avatar.png" alt="Player" className="w-full h-full object-cover" />
            </div>
            <span className="font-bebas text-2xl text-gray-500 italic">VS</span>
            <div className="w-16 h-16 border-2 border-[#00E0FF]/50 p-0.5 rounded-sm overflow-hidden bg-black shadow-[0_0_12px_rgba(0,224,255,0.3)]">
              <img src="/opponent_avatar.png" alt="Bot" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Right Robot diagnostic tracker block */}
        <div 
          className="relative aspect-[4/3] w-full bg-black rounded-sm border border-[#00E0FF]/40 shadow-[0_0_15px_rgba(0,224,255,0.15)] overflow-hidden"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)'
          }}
        >
          {/* Scanning interface design */}
          <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,224,255,0.2)] pointer-events-none z-10" />

          {/* Dummy visual analyzer representation */}
          <div className="w-full h-full bg-[#0a0b1f] flex flex-col items-center justify-center relative p-4">
            <div className="absolute inset-4 border border-[#00E0FF]/5 flex items-center justify-center rounded-full animate-pulse">
              <div className="w-2/3 h-2/3 border border-[#00E0FF]/10 flex items-center justify-center rounded-full">
                <div className="w-1/2 h-1/2 border border-[#00E0FF]/20 flex items-center justify-center rounded-full" />
              </div>
            </div>

            <Activity size={32} className="text-[#00E0FF]/30 animate-pulse" />
            
            {/* Cyber graph metrics */}
            <div className="absolute bottom-10 left-0 right-0 px-6 space-y-1 z-20">
              <div className="flex justify-between font-mono text-[7px] text-[#00E0FF]/60">
                <span>SIGNAL_STRENGTH</span>
                <span>98.2%</span>
              </div>
              <div className="w-full h-1 bg-[#00E0FF]/10">
                <div className="h-full bg-[#00E0FF]/60 w-[95%]" />
              </div>
            </div>
          </div>

          {/* Status Overlay tag */}
          <div className="absolute bottom-3 right-3 bg-[#00E0FF]/15 border border-[#00E0FF]/50 px-2 py-0.5 z-20">
            <span className="font-rajdhani font-bold tracking-widest text-[9px] text-[#00E0FF]">
              TRACKING_ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* Bottom HUD panel */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-6 items-end mt-4">
        {/* Left Combo Badge */}
        <div 
          className="py-3 px-6 bg-gradient-to-r from-[#FF4D8D] to-[#FF4D8D]/30 border border-[#FF4D8D]/50 text-white font-rajdhani font-bold flex flex-col justify-center max-w-[200px]"
          style={{ clipPath: 'polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)' }}
        >
          <span className="font-bebas text-3xl italic tracking-wider leading-none">{combo}x</span>
          <span className="text-[10px] tracking-widest uppercase flex items-center gap-1 mt-0.5 text-white/95">
            COMBO 🔥
          </span>
        </div>

        {/* Center: MOVE_READY Gesture Panel */}
        <div className="flex flex-col items-center">
          <div className="font-rajdhani font-bold text-[9px] text-gray-500 tracking-[0.25em] uppercase mb-2 border border-gray-800 px-3 py-0.5 bg-black/40">
            MOVE_READY
          </div>

          <div className="flex justify-center gap-4 bg-[#0a0b1a]/90 border border-gray-800 p-4 rounded-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
            {[
              { id: 'JAB', label: 'JAB', active: currentGesture === 'PUNCH', icon: Sword },
              { id: 'SWIPE', label: 'SWIPE', active: currentGesture === 'SWIPE', icon: Flame },
              { id: 'PUSH', label: 'PUSH', active: currentGesture === 'NONE', icon: Activity },
              { id: 'BLOCK', label: 'BLOCK', active: currentGesture === 'BLOCK', icon: Shield },
            ].map((gesture) => {
              const Icon = gesture.icon;
              return (
                <div key={gesture.id} className="flex flex-col items-center gap-1.5 w-14">
                  <div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      gesture.active
                        ? gesture.id === 'BLOCK'
                          ? 'border-[#FF4D8D] bg-[#FF4D8D]/15 text-[#FF4D8D] shadow-[0_0_12px_#FF4D8D]'
                          : 'border-[#00E0FF] bg-[#00E0FF]/15 text-[#00E0FF] shadow-[0_0_12px_#00E0FF]'
                        : 'border-white/10 text-gray-500 bg-white/2'
                    }`}
                  >
                    <Icon size={16} className={gesture.active ? 'animate-bounce' : ''} />
                  </div>
                  <span
                    className={`font-rajdhani font-bold text-[9px] tracking-widest uppercase transition-colors duration-300 ${
                      gesture.active 
                        ? gesture.id === 'BLOCK' ? 'text-[#FF4D8D]' : 'text-[#00E0FF]'
                        : 'text-gray-500'
                    }`}
                  >
                    {gesture.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Diagnostic text */}
        <div className="flex flex-col items-end gap-0.5 font-mono text-[8px] text-gray-500 uppercase tracking-widest text-right">
          <span>LATENCY: 14MS</span>
          <span>FPS: 144</span>
          <span>PACKET_LOSS: 0%</span>
          <span className="text-[#A3FF12] flex items-center gap-1 mt-0.5">
            <Wifi size={8} /> STABLE_CONNECTION
          </span>
        </div>
      </div>
    </div>
  );
}

