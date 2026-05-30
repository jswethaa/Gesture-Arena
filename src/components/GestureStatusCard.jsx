import { motion } from 'framer-motion';
import { Target, Zap, Shield } from 'lucide-react';

const gestureDetails = {
  PUNCH: {
    icon: Zap,
    color: '#FF4D8D', // Neon Pink
    shadow: '0 0 15px rgba(255, 77, 141, 0.4)'
  },
  SWIPE: {
    icon: Target,
    color: '#00E0FF', // Neon Blue
    shadow: '0 0 15px rgba(0, 224, 255, 0.4)'
  },
  BLOCK: {
    icon: Shield,
    color: '#A3FF12', // Neon Green
    shadow: '0 0 15px rgba(163, 255, 18, 0.4)'
  }
};

export default function GestureStatusCard({ title, description, active }) {
  const normalizedTitle = title.toUpperCase();
  const config = gestureDetails[normalizedTitle] || {
    icon: Target,
    color: '#ffffff',
    shadow: 'none'
  };

  const IconComponent = config.icon;

  return (
    <motion.div
      animate={{
        borderColor: active ? config.color : 'rgba(255, 255, 255, 0.08)',
        boxShadow: active ? config.shadow : 'none',
        background: active ? 'rgba(25, 26, 50, 0.9)' : 'rgba(13, 15, 36, 0.6)'
      }}
      transition={{ duration: 0.3 }}
      className="w-full relative flex items-center gap-4 p-4 border rounded-sm overflow-hidden"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)'
      }}
    >
      {/* Glow highlight on side */}
      <div 
        className="absolute top-0 bottom-0 left-0 w-1 transition-all duration-300"
        style={{
          backgroundColor: active ? config.color : 'transparent',
          boxShadow: active ? `0 0 10px ${config.color}` : 'none'
        }}
      />

      {/* Icon Circle */}
      <div 
        className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          border: `1.5px solid ${active ? config.color : 'rgba(255,255,255,0.2)'}`,
          backgroundColor: active ? `${config.color}15` : 'transparent',
          color: active ? config.color : 'rgba(180, 190, 220, 0.6)'
        }}
      >
        <IconComponent size={18} className={active ? 'animate-pulse' : ''} />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center">
        <h3 
          className="font-bebas text-lg tracking-wider transition-colors duration-300"
          style={{
            color: active ? config.color : 'rgba(255, 255, 255, 0.9)',
            textShadow: active ? `0 0 6px ${config.color}60` : 'none'
          }}
        >
          {title}
        </h3>
        <p className="font-rajdhani text-[11px] font-semibold text-gray-500 uppercase tracking-widest leading-none mt-1">
          {description}
        </p>
      </div>

      {/* Active Dot Status */}
      <div className="flex items-center justify-center">
        <span 
          className="w-2.5 h-2.5 rounded-full border transition-all duration-300"
          style={{
            backgroundColor: active ? config.color : 'transparent',
            borderColor: active ? config.color : 'rgba(255,255,255,0.2)',
            boxShadow: active ? `0 0 8px ${config.color}` : 'none'
          }}
        />
      </div>
    </motion.div>
  );
}
