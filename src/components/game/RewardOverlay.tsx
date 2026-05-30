import { motion } from 'framer-motion';
import { Trophy, Zap, Shield, ChevronRight } from 'lucide-react';

export default function RewardOverlay({ onClaim }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md border border-[#A3FF12]/30 font-rajdhani">
      
      {/* Light sweep background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(163, 255, 18, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(163, 255, 18, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 w-full max-w-sm p-6 bg-[#0d0f2a] border border-[#A3FF12]/40 rounded-sm shadow-[0_0_25px_rgba(163,255,18,0.25)] flex flex-col items-center"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)' }}
      >
        <div className="w-12 h-12 rounded-full border-2 border-[#A3FF12] bg-[#A3FF12]/10 flex items-center justify-center mb-4 text-[#A3FF12] shadow-[0_0_12px_#A3FF12]">
          <Trophy size={24} className="animate-pulse" />
        </div>

        <h2 className="font-bebas text-3xl tracking-widest text-[#A3FF12] uppercase mb-1">
          CHALLENGER VANQUISHED
        </h2>
        <p className="font-rajdhani font-semibold text-[10px] tracking-[0.25em] text-[#00E0FF] uppercase mb-6">
          NEURAL GRID LOOT COLLECTED
        </p>

        {/* Reward cards list */}
        <div className="w-full space-y-3 mb-8">
          <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-sm">
            <div className="flex items-center gap-2">
              <Trophy size={14} className="text-[#A3FF12]" />
              <span className="font-rajdhani text-[11px] font-bold text-gray-400 tracking-wider">SCORE BONUS</span>
            </div>
            <span className="font-orbitron font-bold text-sm text-white">+100</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-sm">
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-[#A3FF12]" />
              <span className="font-rajdhani text-[11px] font-bold text-gray-400 tracking-wider">NEURAL GEMS</span>
            </div>
            <span className="font-orbitron font-bold text-sm text-white">+2</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-sm">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-[#A3FF12]" />
              <span className="font-rajdhani text-[11px] font-bold text-gray-400 tracking-wider">HEALTH RESTORED</span>
            </div>
            <span className="font-orbitron font-bold text-sm text-white">+20 HP</span>
          </div>
        </div>

        {/* Claim CTA */}
        <motion.button
          onClick={onClaim}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="w-full py-3.5 relative flex items-center justify-center gap-2 font-bebas text-lg tracking-widest text-white transition-all overflow-hidden"
          style={{
            clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
            background: 'linear-gradient(135deg, #A3FF12, #00A040)',
            boxShadow: '0 0 20px rgba(163, 255, 18, 0.4)',
            color: '#080815'
          }}
        >
          <span className="text-[#080815] font-bold">CLAIM & CONTINUE RUN</span>
          <ChevronRight size={16} className="text-[#080815] animate-pulse" />
        </motion.button>
      </motion.div>
    </div>
  );
}
