import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function EnemyRunner({ x, y }) {
  return (
    <motion.div
      className="absolute z-10 flex flex-col items-center pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      animate={{ scale: [0.95, 1.05, 0.95] }}
      transition={{ duration: 0.8, repeat: Infinity }}
    >
      {/* Alert Indicator */}
      <span className="font-mono text-[7px] text-[#FF4D8D] bg-[#FF4D8D]/10 border border-[#FF4D8D]/40 px-1 py-0.5 rounded-sm animate-pulse mb-1 tracking-widest uppercase">
        WARNING_APPROACHING
      </span>

      {/* Drone Shape */}
      <div 
        className="w-10 h-10 bg-black border-2 border-[#FF4D8D] flex items-center justify-center shadow-[0_0_15px_rgba(255,77,141,0.5)]"
        style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 40%, 50% 100%, 0% 40%)' }}
      >
        <ShieldAlert size={16} className="text-[#FF4D8D] animate-bounce" />
      </div>
    </motion.div>
  );
}
