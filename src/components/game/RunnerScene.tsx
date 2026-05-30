import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RewardItem from './RewardItem';
import EnemyRunner from './EnemyRunner';
import type { RewardEntity, EnemyEntity } from '../../types/game';

interface RunnerSceneProps {
  currentGesture: 'NONE' | 'PUNCH' | 'SWIPE' | 'BLOCK';
  distance: number;
  rewards: RewardEntity[];
  enemies: EnemyEntity[];
}

export default function RunnerScene({ currentGesture, distance, rewards, enemies }: RunnerSceneProps) {
  const [explosions, setExplosions] = useState<{ id: string; x: number; y: number }[]>([]);
  const [rewardPopups, setRewardPopups] = useState<{ id: string; x: number; y: number }[]>([]);
  const [runParticles, setRunParticles] = useState<{ id: string; x: number; y: number; size: number }[]>([]);
  
  const prevEnemiesRef = useRef<EnemyEntity[]>([]);
  const prevRewardsRef = useRef<RewardEntity[]>([]);

  // 1. Detect Runner Enemy Kills / Deflections (spawns shockwave & particle burst)
  useEffect(() => {
    const prevEnemies = prevEnemiesRef.current;
    prevEnemies.forEach(prevEnemy => {
      const isStillPresent = enemies.some(e => e.id === prevEnemy.id);
      if (!isStillPresent) {
        // Was it destroyed (vanished before crossing offscreen)?
        if (prevEnemy.x > 10) {
          const isDeflect = currentGesture === 'BLOCK';
          const newExplosion = {
            id: `${prevEnemy.id}-exp-${Date.now()}`,
            x: prevEnemy.x,
            y: prevEnemy.y,
            type: isDeflect ? 'deflect' : 'strike'
          };
          setExplosions(prev => [...prev, newExplosion]);
          setTimeout(() => {
            setExplosions(prev => prev.filter(exp => exp.id !== newExplosion.id));
          }, 800);
        }
      }
    });
    prevEnemiesRef.current = enemies;
  }, [enemies, currentGesture]);

  // 2. Detect Point Collection (spawns floating score indicators)
  useEffect(() => {
    const prevRewards = prevRewardsRef.current;
    rewards.forEach(reward => {
      const prev = prevRewards.find(r => r.id === reward.id);
      if (prev && !prev.collected && reward.collected) {
        const newPopup = {
          id: `${reward.id}-pop-${Date.now()}`,
          x: 15, // Fixed player horizontal position
          y: reward.y
        };
        setRewardPopups(prev => [...prev, newPopup]);
        setTimeout(() => {
          setRewardPopups(prev => prev.filter(p => p.id !== newPopup.id));
        }, 800);
      }
    });
    prevRewardsRef.current = rewards;
  }, [rewards]);

  // 3. Emit organic running spark/dust particles
  useEffect(() => {
    const interval = setInterval(() => {
      setRunParticles(prev => {
        const newParticle = {
          id: `part-${Math.random()}`,
          x: 17 + (Math.random() * 4 - 2), // centered under player feet
          y: 63 + (Math.random() * 4 - 2),
          size: Math.random() * 2.5 + 1
        };
        return [...prev.slice(-14), newParticle]; // limit count
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[300px] md:h-[400px] bg-[#070815] border border-gray-800 rounded-sm overflow-hidden flex flex-col justify-end">
      
      {/* Parallax Starfield/Sky Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 224, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 224, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      {/* Cyber Horizon Sun Glow */}
      <div 
        className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-32 rounded-t-full opacity-10 pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, #FF4D8D 0%, transparent 70%)',
        }}
      />

      {/* Horizon Line */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E0FF]/30 to-transparent pointer-events-none" />

      {/* Moving Track Grid */}
      <div className="relative w-full h-1/2 overflow-hidden bg-black/40 border-t border-[#00E0FF]/25">
        
        {/* Infinite scrolling lines */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'linear-gradient(90deg, #00E0FF 2px, transparent 2px)',
            backgroundSize: '120px 100%',
            animation: 'grid-scroll 1.2s linear infinite',
          }}
        />

        {/* 3 Lane guides */}
        <div className="absolute top-[30%] left-0 right-0 h-[1px] bg-white/5 border-t border-dashed border-white/10" />
        <div className="absolute top-[65%] left-0 right-0 h-[1px] bg-white/5 border-t border-dashed border-white/10" />

        {/* Render Foot Dust/Spark Particles */}
        {runParticles.map(p => (
          <motion.div
            key={p.id}
            className="absolute bg-[#FF4D8D] rounded-full shadow-[0_0_6px_#FF4D8D] pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size
            }}
            initial={{ x: 0, y: 0, opacity: 0.7 }}
            animate={{ x: -50, y: -5 + Math.random() * 10, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        ))}

        {/* Active Player Cyborg Fighter (Refined Organic Joints) */}
        <div 
          className="absolute left-[15%] top-[55%] -translate-y-1/2 z-20 flex flex-col items-center w-16 h-20"
        >
          <motion.div
            className="relative w-full h-full"
            animate={
              currentGesture === 'PUNCH'
                ? { x: [0, 10, 0], y: 0, rotate: [0, 5, 0] }
                : currentGesture === 'SWIPE'
                ? { rotate: [0, -12, 18, 0], x: [0, 4, 0] }
                : currentGesture === 'BLOCK'
                ? { rotate: -8, x: -2 }
                : { y: [-2, 2, -2] }
            }
            transition={{ duration: 0.45, repeat: currentGesture === 'NONE' ? Infinity : 0 }}
          >
            {/* Flowing Organic Scarf / Cape (Morphing SVG wave) */}
            <div className="absolute -left-5 top-4 w-7 h-5 overflow-visible pointer-events-none">
              <svg viewBox="0 0 30 20" className="w-full h-full">
                <motion.path
                  d="M 30,5 C 20,0 15,15 0,10 C 10,15 20,5 30,5"
                  fill="#FF4D8D"
                  opacity="0.8"
                  style={{ filter: 'drop-shadow(0 0 5px #FF4D8D)' }}
                  animate={{
                    d: [
                      "M 30,5 C 20,0 15,15 0,10 C 10,15 20,5 30,5",
                      "M 30,5 C 20,12 12,-5 0,6 C 10,12 18,-2 30,5",
                      "M 30,5 C 20,0 15,15 0,10 C 10,15 20,5 30,5"
                    ]
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>
            </div>

            {/* Left Leg (Back - segmented joint) */}
            <motion.div
              className="absolute bottom-1 left-4 w-2 h-4 bg-[#FF4D8D]/40 border border-[#FF4D8D]/60 origin-top rounded-full"
              animate={currentGesture === 'NONE' ? { rotate: [-35, 35, -35] } : { rotate: -20 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Left Shin */}
              <motion.div
                className="absolute top-3.5 left-0 w-2 h-4 bg-[#FF4D8D]/40 border border-[#FF4D8D]/60 origin-top rounded-full"
                animate={currentGesture === 'NONE' ? { rotate: [10, 50, 10] } : { rotate: 30 }}
                transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Right Leg (Front - segmented joint) */}
            <motion.div
              className="absolute bottom-1 left-7 w-2 h-4 bg-[#FF4D8D]/75 border border-[#FF4D8D] origin-top rounded-full shadow-[0_0_8px_#FF4D8D]"
              animate={currentGesture === 'NONE' ? { rotate: [35, -35, 35] } : { rotate: 15 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Right Shin */}
              <motion.div
                className="absolute top-3.5 left-0 w-2 h-4 bg-[#FF4D8D]/75 border border-[#FF4D8D] origin-top rounded-full shadow-[0_0_8px_#FF4D8D]"
                animate={currentGesture === 'NONE' ? { rotate: [50, 10, 50] } : { rotate: 15 }}
                transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Torso (sleek angled core) */}
            <div 
              className="absolute top-5 left-4 w-8 h-10 bg-gradient-to-b from-[#FF4D8D] to-[#FF4D8D]/60 border border-[#FF4D8D] shadow-[0_0_15px_#FF4D8D]"
              style={{ clipPath: 'polygon(15% 0%, 85% 0%, 100% 80%, 50% 100%, 0% 80%)' }}
            />

            {/* Head (with responsive tilt) */}
            <motion.div 
              className="absolute top-0 left-6 w-4 h-4 bg-white border border-[#FF4D8D] rounded-full shadow-[0_0_10px_#fff]"
              animate={
                currentGesture === 'PUNCH'
                  ? { rotate: 10, y: 1 }
                  : currentGesture === 'BLOCK'
                  ? { rotate: -15, y: -0.5 }
                  : { y: [-0.5, 0.5, -0.5] }
              }
              transition={{ duration: 0.5, repeat: currentGesture === 'NONE' ? Infinity : 0 }}
            >
              {/* Glowing cyan visor */}
              <div className="absolute top-1 right-0 w-2.5 h-1 bg-[#00E0FF] rounded-full shadow-[0_0_4px_#00E0FF]" />
            </motion.div>

            {/* Back Arm */}
            <motion.div
              className="absolute top-6 left-1.5 w-2 h-5 bg-[#FF4D8D]/40 border border-[#FF4D8D]/60 origin-top rounded-full"
              animate={currentGesture === 'NONE' ? { rotate: [20, -20, 20] } : { rotate: 10 }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Front Arm (Segmented joint) */}
            <motion.div
              className="absolute top-6 left-7 w-2.5 h-5 bg-[#FF4D8D] border border-[#FF4D8D] origin-top rounded-full shadow-[0_0_8px_#FF4D8D] z-10"
              animate={
                currentGesture === 'PUNCH'
                  ? { rotate: -90, x: 2 }
                  : currentGesture === 'SWIPE'
                  ? { rotate: [-10, -95, 35, -10] }
                  : currentGesture === 'BLOCK'
                  ? { rotate: -45, x: 1 }
                  : { rotate: [-25, 25, -25] }
              }
              transition={{ duration: currentGesture === 'NONE' ? 0.5 : 0.3, repeat: currentGesture === 'NONE' ? Infinity : 0 }}
            >
              {/* Forearm & blade extension */}
              <motion.div
                className="absolute top-4 left-0 w-2.5 h-4 bg-white border border-[#FF4D8D] origin-top rounded-full shadow-[0_0_6px_#FF4D8D]"
                animate={
                  currentGesture === 'PUNCH'
                    ? { rotate: 0, scaleY: 1.4 }
                    : currentGesture === 'SWIPE'
                    ? { rotate: -40, scaleY: 1.6 }
                    : { rotate: 0 }
                }
                transition={{ duration: 0.25 }}
              />
            </motion.div>

            {/* Strike Visual overlays */}
            {currentGesture === 'PUNCH' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, x: 12 }}
                animate={{ opacity: 1, scale: [1, 1.4, 1], x: 28 }}
                className="absolute top-6 left-10 w-9 h-2 bg-gradient-to-r from-white to-transparent shadow-[0_0_8px_#fff]"
              />
            )}

            {currentGesture === 'SWIPE' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -50 }}
                animate={{ opacity: [0, 1, 1, 0], scale: 1.4, rotate: 50, x: 20 }}
                transition={{ duration: 0.35 }}
                className="absolute top-2 left-10 w-12 h-12 border-r-4 border-t-4 border-[#00E0FF] rounded-full drop-shadow-[0_0_12px_#00E0FF]"
              />
            )}

            {/* Glowing Hexagonal Energy Shield */}
            {currentGesture === 'BLOCK' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.85, scale: 1.15 }}
                className="absolute -top-2 -left-2 w-20 h-24 border border-[#A3FF12] bg-[#A3FF12]/10 shadow-[0_0_20px_rgba(163,255,18,0.4)]"
                style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
              >
                <div className="absolute inset-2 border border-dashed border-[#A3FF12]/40 animate-pulse" />
              </motion.div>
            )}
          </motion.div>

          {/* Running Shadow */}
          <div className="w-12 h-1 bg-[#FF4D8D]/30 blur-sm rounded-full mt-1.5 animate-pulse" />
        </div>

        {/* Render Rewards */}
        {rewards.map((reward) => (
          <RewardItem
            key={reward.id}
            x={reward.x}
            y={reward.y}
            collected={reward.collected}
          />
        ))}

        {/* Render Enemies */}
        {enemies.map((enemy) => (
          <EnemyRunner
            key={enemy.id}
            x={enemy.x}
            y={enemy.y}
          />
        ))}

        {/* Render Floating Reward Popups (+10 Points) */}
        {rewardPopups.map((popup) => (
          <motion.span
            key={popup.id}
            className="absolute z-30 font-bebas text-xs text-[#A3FF12] tracking-wider drop-shadow-[0_0_8px_#A3FF12] pointer-events-none"
            style={{ left: `${popup.x}%`, top: `${popup.y - 6}%`, transform: 'translate(-50%, -50%)' }}
            initial={{ scale: 0.8, y: 5, opacity: 1 }}
            animate={{ scale: 1.3, y: -25, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            +10 PTS
          </motion.span>
        ))}

        {/* Render Enemy explosions (Strikes vs Deflections) */}
        {explosions.map((exp: any) => {
          const isDeflect = exp.type === 'deflect';
          const color = isDeflect ? '#00E0FF' : '#A3FF12';
          const text = isDeflect ? 'SHIELD DEFLECTED +100' : '+250 RP';
          return (
            <div
              key={exp.id}
              className="absolute pointer-events-none z-30"
              style={{ left: `${exp.x}%`, top: `${exp.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              {/* Shockwave */}
              <motion.div
                className="w-16 h-16 rounded-full border bg-black/20"
                style={{ borderColor: color, boxShadow: `0 0 10px ${color}30` }}
                initial={{ scale: 0.1, opacity: 1 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
              {/* Floating Score Popup */}
              <motion.span
                className="absolute -top-12 left-1/2 -translate-x-1/2 font-bebas text-lg tracking-widest whitespace-nowrap"
                style={{ color, filter: `drop-shadow(0 0 8px ${color})` }}
                initial={{ scale: 0.8, y: 10, opacity: 1 }}
                animate={{ scale: 1.2, y: -20, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                {text}
              </motion.span>
              {/* Spark particles */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 360) / 8;
                const distance = 40;
                const rad = (angle * Math.PI) / 180;
                const targetX = Math.cos(rad) * distance;
                const targetY = Math.sin(rad) * distance;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{ x: targetX, y: targetY, opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Cyber HUD distance info pill overlay */}
      <div className="absolute top-4 right-4 bg-black/60 border border-[#00E0FF]/30 px-3 py-1 font-rajdhani text-[10px] text-[#00E0FF] tracking-widest uppercase rounded-sm z-10 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00E0FF] animate-ping" />
        RADAR_RANGE: 120M
      </div>

      {/* Scroll Keyframe style injection */}
      <style>{`
        @keyframes grid-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-120px);
          }
        }
      `}</style>
    </div>
  );
}
