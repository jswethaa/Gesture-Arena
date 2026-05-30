import { motion } from 'framer-motion';
import { Sword, Flame, Shield } from 'lucide-react';

export default function GestureControls({ onGesture }) {
  return (
    <div className="w-full max-w-md mx-auto p-4 bg-[#0d0f2a]/90 border border-gray-800 rounded-sm font-rajdhani">
      <div className="text-center font-rajdhani font-bold text-[9px] text-gray-500 tracking-[0.25em] uppercase mb-3">
        MANUAL GESTURE SIMULATOR
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* PUNCH BUTTON */}
        <motion.button
          onClick={() => onGesture('PUNCH')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative py-3 px-2 flex flex-col items-center justify-center gap-1.5 font-bebas text-lg tracking-widest text-white transition-all overflow-hidden"
          style={{
            clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
            background: 'linear-gradient(135deg, #FF4D8D, #FF2070)',
            boxShadow: '0 0 10px rgba(255, 77, 141, 0.4)',
          }}
        >
          <Sword size={16} />
          <span>PUNCH</span>
          <span className="font-mono text-[8px] text-white/50 tracking-wider">10 DMG</span>
        </motion.button>

        {/* SWIPE BUTTON */}
        <motion.button
          onClick={() => onGesture('SWIPE')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative py-3 px-2 flex flex-col items-center justify-center gap-1.5 font-bebas text-lg tracking-widest text-white transition-all overflow-hidden"
          style={{
            clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
            background: 'linear-gradient(135deg, #00E0FF, #0080FF)',
            boxShadow: '0 0 10px rgba(0, 224, 255, 0.4)',
          }}
        >
          <Flame size={16} />
          <span>SWIPE</span>
          <span className="font-mono text-[8px] text-white/50 tracking-wider">15 DMG</span>
        </motion.button>

        {/* BLOCK BUTTON */}
        <motion.button
          onClick={() => onGesture('BLOCK')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative py-3 px-2 flex flex-col items-center justify-center gap-1.5 font-bebas text-lg tracking-widest text-white transition-all overflow-hidden"
          style={{
            clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
            background: 'linear-gradient(135deg, #A3FF12, #00A040)',
            boxShadow: '0 0 10px rgba(163, 255, 18, 0.4)',
            color: '#080815'
          }}
        >
          <Shield size={16} className="text-[#080815]" />
          <span className="text-[#080815]">BLOCK</span>
          <span className="font-mono text-[8px] text-black/50 tracking-wider">80% REDUCE</span>
        </motion.button>
      </div>

      <div className="mt-3 text-center">
        <p className="font-rajdhani text-[9px] text-gray-500 uppercase tracking-widest leading-relaxed">
          Note: Click any button to emit a gesture action. In combat mode, these actions immediately damage the enemy or raise your shield.
        </p>
      </div>
    </div>
  );
}
