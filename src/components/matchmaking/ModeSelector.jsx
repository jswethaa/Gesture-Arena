import { motion } from 'framer-motion';
import { Trophy, Dice5, Target } from 'lucide-react';
import { useState } from 'react';

const modes = [
  { id: 'ranked', label: 'RANKED', Icon: Trophy },
  { id: 'casual', label: 'CASUAL', Icon: Dice5 },
  { id: 'practice', label: 'PRACTICE', Icon: Target },
];

export default function ModeSelector() {
  const [active, setActive] = useState('ranked');

  return (
    <div className="flex justify-center items-center gap-4 mt-8 mb-6 relative z-20">
      {modes.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <motion.button
            key={id}
            onClick={() => setActive(id)}
            className="relative px-8 py-2 min-w-[140px] flex items-center justify-center gap-2 group transition-colors"
            style={{
              clipPath: 'polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)',
              background: isActive ? 'rgba(255, 77, 141, 0.9)' : 'rgba(13, 15, 36, 0.8)',
              border: isActive ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: isActive ? '0 0 15px rgba(255, 77, 141, 0.6)' : 'none',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Outline overlay for inactive items to look like a border with clip-path */}
            {!isActive && (
              <div 
                className="absolute inset-0 pointer-events-none group-hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  clipPath: 'polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)',
                }}
              />
            )}
            
            <Icon 
              size={16} 
              style={{ 
                color: isActive ? '#0a0b1a' : 'rgba(180, 190, 220, 0.6)' 
              }} 
            />
            <span 
              className="font-rajdhani font-bold text-sm tracking-widest uppercase"
              style={{ 
                color: isActive ? '#0a0b1a' : 'rgba(180, 190, 220, 0.6)' 
              }}
            >
              {label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
