import { motion } from 'framer-motion';
import { Globe, X } from 'lucide-react';

export default function VSRadar({ onCancel }) {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto relative h-full min-h-[400px]">
      
      {/* Radar Main Circle */}
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="relative w-64 h-64 md:w-80 md:h-80 radar-grid flex items-center justify-center"
        style={{
          border: '2px solid rgba(0, 224, 255, 0.4)',
          boxShadow: '0 0 40px rgba(0, 224, 255, 0.15), inset 0 0 40px rgba(0, 224, 255, 0.1)',
        }}
      >
        {/* Pulsing rings */}
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            className="absolute inset-0 rounded-full border border-[#00E0FF]"
            initial={{ scale: 0.2, opacity: 0.8 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: ring * 0.8,
              ease: "easeOut"
            }}
          />
        ))}

        {/* Sweeping Radar gradient */}
        <div 
          className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none"
          style={{
            background: 'conic-gradient(from 0deg, transparent 70%, rgba(0, 224, 255, 0.4) 100%)',
            borderRight: '2px solid #00E0FF',
          }}
        />

        {/* Center Glowing VS */}
        <motion.div 
          className="font-bebas text-7xl md:text-8xl italic z-10"
          style={{
            color: '#00E0FF',
            textShadow: '0 0 20px #00E0FF, 0 0 40px rgba(0, 224, 255, 0.6)',
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          VS
        </motion.div>

        {/* Finding Opponent Text */}
        <div className="absolute bottom-10 left-0 right-0 text-center z-10">
          <span className="font-rajdhani text-sm tracking-[0.3em] text-[#00E0FF] opacity-80 uppercase">
            FINDING OPPONENT...
          </span>
        </div>
      </motion.div>

      {/* Region Selector */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex flex-col items-center gap-2"
      >
        <span className="font-rajdhani text-[9px] tracking-widest text-gray-500 uppercase font-bold">
          CURRENT REGION
        </span>
        <button className="flex items-center gap-3 px-4 py-1.5 bg-[#1a1b35] border border-gray-700 rounded-sm hover:border-[#00E0FF] transition-colors">
          <Globe size={14} className="text-gray-400" />
          <span className="font-rajdhani text-sm text-gray-300 font-bold tracking-widest">
            US-EAST (ARENA-01)
          </span>
        </button>
      </motion.div>

      {/* Cancel Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-12 w-64 h-12 relative flex items-center justify-center gap-2 group"
        style={{
          clipPath: 'polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)',
          background: '#0d0f24',
          border: '1px solid rgba(255, 77, 141, 0.3)',
          boxShadow: '0 0 15px rgba(255, 77, 141, 0.1)',
        }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255, 77, 141, 0.4)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onCancel}
      >
        <div className="absolute inset-0 border border-[#FF4D8D]/30 pointer-events-none" />
        <X size={16} className="text-[#FF4D8D] group-hover:text-white transition-colors" />
        <span className="font-rajdhani font-bold tracking-widest text-[#FF4D8D] group-hover:text-white transition-colors">
          CANCEL SEARCH
        </span>
      </motion.button>
    </div>
  );
}
