import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

export default function OpponentCard({ isFound }) {
  if (isFound) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative flex flex-col rounded-sm overflow-hidden"
        style={{
          background: 'rgba(13, 15, 36, 0.8)',
          border: '1px solid rgba(0, 224, 255, 0.3)',
          boxShadow: '0 0 20px rgba(0, 224, 255, 0.15)',
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
        }}
      >
        <div className="absolute top-2 right-2 z-10 px-2 py-0.5 bg-[rgba(0,224,255,0.2)] text-[#00E0FF] font-rajdhani text-[9px] font-bold tracking-widest border border-[#00E0FF]/30">
          OPPONENT
        </div>

        <div className="relative w-full aspect-square border-b border-[rgba(0,224,255,0.2)] bg-black overflow-hidden">
          {/* Glitch Entrance Effect */}
          <motion.div 
            className="absolute inset-0 z-20 bg-[#00E0FF]"
            animate={{ opacity: [1, 0.5, 0.8, 0, 0.3, 0] }}
            transition={{ duration: 0.4 }}
            style={{ mixBlendMode: 'overlay' }}
          />

          <img 
            src="/opponent_avatar.png" 
            alt="Opponent Avatar" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,224,255,0.3)] pointer-events-none" />
          
          <div className="absolute bottom-4 left-4 z-10">
            <h2 className="font-bebas text-3xl tracking-widest text-white drop-shadow-[0_0_10px_rgba(0,224,255,0.8)]">
              MECHA_RONIN
            </h2>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3 relative">
          <div className="flex justify-between items-end">
            <div>
              <div className="font-rajdhani text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase mb-1">
                RANK
              </div>
              <div className="font-bebas text-2xl tracking-wider text-[#A3FF12] drop-shadow-[0_0_8px_rgba(163,255,18,0.6)]">
                PLATINUM I
              </div>
            </div>
            <div className="w-10 h-10 border border-[#A3FF12]/40 bg-[#A3FF12]/10 flex items-center justify-center relative" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <Shield size={16} className="text-[#A3FF12]" />
            </div>
          </div>

          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-1">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#00E0FF] to-[#0080FF]"
              initial={{ width: 0 }}
              animate={{ width: '10%' }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  // Loading State
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative flex flex-col rounded-sm overflow-hidden animate-flicker"
      style={{
        background: 'rgba(13, 15, 36, 0.4)',
        border: '1px solid rgba(0, 224, 255, 0.1)',
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
      }}
    >
      <div className="absolute top-2 right-2 z-10 px-2 py-0.5 bg-[rgba(0,224,255,0.1)] text-[#00E0FF] font-rajdhani text-[9px] font-bold tracking-widest border border-[#00E0FF]/20">
        OPPONENT
      </div>

      <div className="relative w-full aspect-square border-b border-[rgba(0,224,255,0.1)] flex items-center justify-center bg-[#0a0b1a]">
        <motion.div 
          className="font-bebas text-7xl tracking-widest text-[#00E0FF] opacity-30"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ???
        </motion.div>
      </div>

      <div className="p-4 flex flex-col gap-6 relative opacity-30">
        <div>
          <div className="font-rajdhani text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase mb-2">
            PLAYER IDENTITY
          </div>
          <div className="h-4 bg-gray-700/50 w-32 rounded-sm" />
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <div className="font-rajdhani text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase mb-2">
              RANK
            </div>
            <div className="h-6 bg-gray-700/50 w-24 rounded-sm" />
          </div>
          <div className="w-10 h-10 border border-gray-600/30 bg-gray-800/50" style={{ transform: 'rotate(45deg)' }} />
        </div>
      </div>
    </motion.div>
  );
}
