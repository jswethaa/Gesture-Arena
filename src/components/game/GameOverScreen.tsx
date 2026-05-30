import { motion } from 'framer-motion';
import { Skull, RotateCcw, Home } from 'lucide-react';

export default function GameOverScreen({ score, distance, gems, onRestart, onBack }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md border border-[#FF4D8D]/30 font-rajdhani">
      
      {/* Red scanner background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 77, 141, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 77, 141, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 w-full max-w-sm p-6 bg-[#0d0f2a] border border-[#FF4D8D]/40 rounded-sm shadow-[0_0_25px_rgba(255,77,141,0.25)] flex flex-col items-center"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)' }}
      >
        <div className="w-12 h-12 rounded-full border-2 border-[#FF4D8D] bg-[#FF4D8D]/10 flex items-center justify-center mb-4 text-[#FF4D8D] shadow-[0_0_12px_#FF4D8D]">
          <Skull size={24} className="animate-pulse" />
        </div>

        <h2 className="font-bebas text-4xl tracking-widest text-[#FF4D8D] uppercase mb-1">
          SYSTEM SHUTDOWN
        </h2>
        <p className="font-rajdhani font-semibold text-[10px] tracking-[0.25em] text-[#00E0FF] uppercase mb-6 text-center">
          Neural Uplink Severed — Vitality Depleted
        </p>

        {/* Stats grid */}
        <div className="w-full grid grid-cols-3 gap-2.5 mb-8 text-center">
          <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
            <span className="block font-rajdhani text-[8px] text-gray-500 font-bold uppercase tracking-wider mb-1">SCORE</span>
            <span className="font-orbitron font-bold text-sm text-white">{score}</span>
          </div>

          <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
            <span className="block font-rajdhani text-[8px] text-gray-500 font-bold uppercase tracking-wider mb-1">DISTANCE</span>
            <span className="font-orbitron font-bold text-sm text-white">{Math.floor(distance)}m</span>
          </div>

          <div className="p-3 bg-black/40 border border-white/5 rounded-sm">
            <span className="block font-rajdhani text-[8px] text-gray-500 font-bold uppercase tracking-wider mb-1">GEMS</span>
            <span className="font-orbitron font-bold text-sm text-white">{gems}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="w-full flex flex-col gap-3">
          {/* Restart */}
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="w-full py-3 relative flex items-center justify-center gap-2 font-bebas text-lg tracking-widest text-white transition-all overflow-hidden"
            style={{
              clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
              background: 'linear-gradient(135deg, #FF4D8D, #FF2070)',
              boxShadow: '0 0 20px rgba(255, 77, 141, 0.4)',
            }}
          >
            <RotateCcw size={16} />
            <span>RESTART RUN</span>
          </motion.button>

          {/* Return lobby */}
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="w-full py-3 relative flex items-center justify-center gap-2 font-bebas text-lg tracking-widest text-white transition-all overflow-hidden"
            style={{
              clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <Home size={16} />
            <span>BACK TO LOBBY</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
