import { motion } from 'framer-motion';
import { Home, Swords, Target, Users, User } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'HOME', Icon: Home },
  { id: 'match', label: 'MATCH', Icon: Swords },
  { id: 'practice', label: 'PRACTICE', Icon: Target },
  { id: 'social', label: 'SOCIAL', Icon: Users },
  { id: 'profile', label: 'PROFILE', Icon: User },
];

export default function BottomNav({ activeTab = 'home', onTabChange }) {
  return (
    <div
      className="w-full relative z-50 border-t border-[rgba(255,77,141,0.15)] mt-auto"
      style={{
        background: '#1c1c28', // Matches the dark grey from the screenshot
      }}
    >
      <div className="flex items-center justify-around h-[70px] max-w-6xl mx-auto px-4">
        {navItems.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => { 
                if(onTabChange) onTabChange(id); 
              }}
              className="relative flex flex-col items-center justify-center h-full flex-1 group"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-active-bg"
                  className="absolute top-0 bottom-0 w-24 md:w-32"
                  style={{
                    background: '#FF4D8D', // solid neon pink
                    clipPath: 'polygon(15% 0, 100% 0, 85% 100%, 0% 100%)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              
              <div className="relative z-10 flex flex-col items-center gap-1 transition-transform group-hover:scale-110">
                <Icon
                  size={20}
                  style={{
                    color: isActive ? '#0a0b1a' : 'rgba(180, 190, 220, 0.6)',
                  }}
                />
                <span
                  className="font-rajdhani font-bold text-[11px] tracking-widest uppercase"
                  style={{
                    color: isActive ? '#0a0b1a' : 'rgba(180, 190, 220, 0.6)',
                  }}
                >
                  {label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
