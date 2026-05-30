import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield } from 'lucide-react';

export default function EquipmentCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
      className="relative flex flex-col rounded-sm overflow-hidden h-full"
      style={{
        background: 'rgba(13, 15, 36, 0.9)',
        border: '1px solid rgba(163, 255, 18, 0.2)',
        boxShadow: '0 0 30px rgba(0,0,0,0.5), inset 0 0 30px rgba(163,255,18,0.03)',
      }}
    >
      {/* Tag */}
      <div
        className="absolute top-3 left-3 z-10 px-2 py-0.5 font-rajdhani font-bold text-[9px] tracking-[0.15em] uppercase rounded-sm"
        style={{
          background: 'rgba(163, 255, 18, 0.1)',
          color: '#A3FF12',
          border: '1px solid rgba(163,255,18,0.3)',
        }}
      >
        EQUIPMENT
      </div>

      {/* Glove image */}
      <div
        className="relative w-full"
        style={{
          background: 'linear-gradient(180deg, #0d1a0a 0%, #0a0f12 100%)',
          minHeight: '200px',
        }}
      >
        {/* Glow behind glove */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(163,255,18,0.15) 0%, transparent 70%)',
          }}
        />
        <motion.img
          src="/glove.png"
          alt="Neon Striker V2 glove"
          className="w-full h-48 object-cover"
          animate={{
            y: [0, -6, 0],
            filter: [
              'drop-shadow(0 0 15px rgba(163,255,18,0.4))',
              'drop-shadow(0 0 30px rgba(163,255,18,0.7))',
              'drop-shadow(0 0 15px rgba(163,255,18,0.4))',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          onError={(e) => {
            // fallback if image not loaded
            e.target.style.display = 'none';
          }}
        />
        {/* Fallback visual */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ zIndex: -1 }}
        >
          <Shield
            size={80}
            style={{
              color: '#A3FF12',
              filter: 'drop-shadow(0 0 20px rgba(163,255,18,0.6))',
              opacity: 0.3,
            }}
          />
        </div>
      </div>

      {/* Info section */}
      <div className="flex flex-col items-center gap-1 py-4 px-4">
        <motion.h3
          className="font-bebas text-xl tracking-widest"
          style={{
            color: '#A3FF12',
            textShadow: '0 0 12px rgba(163,255,18,0.6)',
          }}
          animate={{ textShadow: ['0 0 10px rgba(163,255,18,0.5)', '0 0 20px rgba(163,255,18,0.8)', '0 0 10px rgba(163,255,18,0.5)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          NEON STRIKER V2
        </motion.h3>
        <p
          className="font-rajdhani text-xs tracking-[0.2em] uppercase"
          style={{ color: 'rgba(180,190,220,0.5)' }}
        >
          EPIC HANDWEAR
        </p>

        {/* View Armory Button */}
        <motion.button
          className="mt-3 w-full py-2.5 font-bebas tracking-[0.2em] text-sm"
          style={{
            background: 'transparent',
            border: '1px solid rgba(163, 255, 18, 0.5)',
            color: '#A3FF12',
            boxShadow: '0 0 10px rgba(163,255,18,0.2)',
          }}
          whileHover={{
            background: 'rgba(163, 255, 18, 0.08)',
            boxShadow: '0 0 20px rgba(163,255,18,0.4), inset 0 0 10px rgba(163,255,18,0.05)',
            scale: 1.02,
          }}
          whileTap={{ scale: 0.97 }}
          onClick={() => console.log('VIEW ARMORY clicked')}
        >
          VIEW ARMORY
        </motion.button>
      </div>
    </motion.div>
  );
}
