import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function RewardItem({ x, y, collected }) {
  if (collected) return null;

  return (
    <motion.div
      className="absolute z-10 w-6 h-6 flex items-center justify-center pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      animate={{ y: [`${y - 2}%`, `${y + 2}%`, `${y - 2}%`] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div 
        className="w-5 h-5 bg-[#A3FF12] border border-white flex items-center justify-center shadow-[0_0_12px_#A3FF12]"
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
      >
        <Zap size={10} className="text-black" fill="black" />
      </div>
    </motion.div>
  );
}
