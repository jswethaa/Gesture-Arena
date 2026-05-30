import { motion } from 'framer-motion';
import { Shield, Flame } from 'lucide-react';

export default function PlayerCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative flex flex-col rounded-sm overflow-hidden"
      style={{
        background: 'rgba(13, 15, 36, 0.8)',
        border: '1px solid rgba(255, 77, 141, 0.3)',
        boxShadow: '0 0 20px rgba(255, 77, 141, 0.15)',
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
      }}
    >
      {/* Top small tag */}
      <div 
        className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-[rgba(255,77,141,0.2)] text-[#FF4D8D] font-rajdhani text-[9px] font-bold tracking-widest border border-[#FF4D8D]/30"
      >
        YOU
      </div>

      {/* Avatar Image container */}
      <div className="relative w-full aspect-square border-b border-[rgba(255,77,141,0.2)] bg-black">
        <img 
          src="/player_avatar.png" 
          alt="Player Avatar" 
          className="w-full h-full object-cover opacity-90"
        />
        {/* Inner glow on avatar */}
        <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(255,77,141,0.3)] pointer-events-none" />
        
        {/* Username overlay */}
        <div className="absolute bottom-4 left-4 z-10">
          <h2 className="font-bebas text-3xl tracking-widest text-white drop-shadow-[0_0_10px_rgba(255,77,141,0.8)]">
            Fighter#1234
          </h2>
        </div>
      </div>

      {/* Bottom Info Section */}
      <div className="p-4 flex flex-col gap-3 relative">
        <div className="flex justify-between items-end">
          <div>
            <div className="font-rajdhani text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase mb-1">
              RANK
            </div>
            <div className="font-bebas text-2xl tracking-wider text-[#00E0FF] drop-shadow-[0_0_8px_rgba(0,224,255,0.6)]">
              GOLD IV
            </div>
          </div>
          
          {/* Rank Badge */}
          <div className="w-10 h-10 border border-[#00E0FF]/40 bg-[#00E0FF]/10 flex items-center justify-center relative" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
            <Shield size={16} className="text-[#00E0FF]" />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-1">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#FF4D8D] to-[#FF8CC8]"
            initial={{ width: 0 }}
            animate={{ width: '75%' }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>

        {/* Win Streak */}
        <div className="flex items-center gap-1.5 mt-2">
          <Flame size={14} className="text-[#A3FF12] drop-shadow-[0_0_4px_#A3FF12]" />
          <span className="font-rajdhani text-xs font-bold text-[#A3FF12] tracking-widest uppercase">
            5 WIN STREAK
          </span>
        </div>
      </div>
    </motion.div>
  );
}
