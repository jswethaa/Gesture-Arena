import { motion } from 'framer-motion';
import { ShieldAlert, Crosshair } from 'lucide-react';

export default function EncounterOverlay() {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm border border-[#FF4D8D]/40 font-rajdhani overflow-hidden">
      
      {/* Red grid scanners */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 77, 141, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 77, 141, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 animate-pulse"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(255, 77, 141, 0.1) 50%, transparent 50%)',
          backgroundSize: '100% 8px'
        }}
      />

      {/* Warning layout */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [1, 1.1, 1], opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="relative z-10 flex flex-col items-center p-6 border-y border-[#FF4D8D]/60 w-full text-center bg-[#FF4D8D]/5"
      >
        <ShieldAlert size={48} className="text-[#FF4D8D] mb-4 drop-shadow-[0_0_15px_#FF4D8D]" />
        
        <h2 className="font-bebas text-5xl tracking-[0.25em] text-[#FF4D8D] drop-shadow-[0_0_15px_#FF4D8D] uppercase">
          COMBAT INITIATED
        </h2>
        
        <p className="font-rajdhani font-bold text-sm text-white tracking-[0.3em] uppercase mt-2">
          Syncing Neural Gauntlets...
        </p>

        {/* Small detail cards */}
        <div className="mt-4 flex items-center gap-4 text-gray-500 font-mono text-[9px] tracking-widest">
          <span className="flex items-center gap-1.5"><Crosshair size={10} className="text-[#FF4D8D]" /> TARGET_LOCKED</span>
          <span className="text-[#00E0FF] animate-pulse">HOSTILE_CONTACT</span>
        </div>
      </motion.div>
    </div>
  );
}
