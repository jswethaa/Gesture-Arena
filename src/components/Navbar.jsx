import { motion } from 'framer-motion';
import { Diamond, Settings, Bell } from 'lucide-react';
import { useState } from 'react';

const navLinks = ['ARENA', 'DOJO', 'RANKINGS'];

export default function Navbar() {
  const [active, setActive] = useState('ARENA');

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: 'rgba(10, 11, 26, 0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 77, 141, 0.2)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      }}
    >
      {/* Logo */}
      <motion.div
        className="font-bebas text-xl tracking-widest cursor-pointer select-none"
        style={{
          color: '#FF4D8D',
          textShadow: '0 0 10px #FF4D8D, 0 0 30px #FF4D8D60',
          fontStyle: 'italic',
        }}
        whileHover={{ scale: 1.05 }}
      >
        GESTURE ARENA
      </motion.div>

      {/* Center Nav Links */}
      <div className="flex items-center gap-8">
        {navLinks.map((link) => (
          <motion.button
            key={link}
            onClick={() => setActive(link)}
            className="relative font-rajdhani font-semibold text-sm tracking-widest transition-colors duration-200"
            style={{
              color: active === link ? '#ffffff' : 'rgba(200, 210, 240, 0.6)',
            }}
            whileHover={{ scale: 1.08 }}
          >
            {link}
            {/* Active underline glow */}
            {active === link && (
              <motion.span
                layoutId="nav-underline"
                className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                style={{
                  background: '#FF4D8D',
                  boxShadow: '0 0 8px #FF4D8D, 0 0 16px #FF4D8D80',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {/* Hover underline */}
            {active !== link && (
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full opacity-0 hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(255,77,141,0.4)' }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Gems */}
        <motion.div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer"
          style={{
            background: 'rgba(0, 224, 255, 0.08)',
            border: '1px solid rgba(0, 224, 255, 0.3)',
            boxShadow: '0 0 10px rgba(0, 224, 255, 0.2)',
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 16px rgba(0,224,255,0.4)' }}
        >
          <Diamond size={14} className="text-neon-blue" style={{ color: '#00E0FF', filter: 'drop-shadow(0 0 4px #00E0FF)' }} />
          <span className="font-rajdhani font-bold text-sm tracking-wider" style={{ color: '#00E0FF' }}>
            9,999 GEMS
          </span>
        </motion.div>

        {/* Battle Button */}
        <motion.button
          className="px-5 py-1.5 font-bebas tracking-widest text-base clip-skew"
          style={{
            background: 'linear-gradient(135deg, #FF4D8D, #FF2070)',
            color: '#fff',
            boxShadow: '0 0 15px #FF4D8D80, 0 0 30px #FF4D8D40',
            clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
          }}
          whileHover={{
            scale: 1.07,
            boxShadow: '0 0 25px #FF4D8D, 0 0 50px #FF4D8D60',
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => console.log('BATTLE clicked')}
        >
          BATTLE
        </motion.button>

        {/* Bell */}
        <motion.button
          className="p-2 rounded-full hover:bg-white/5 transition-colors"
          whileHover={{ scale: 1.1 }}
          style={{ color: 'rgba(200, 210, 240, 0.6)' }}
        >
          <Bell size={18} />
        </motion.button>

        {/* Settings */}
        <motion.button
          className="p-2 rounded-full hover:bg-white/5 transition-colors"
          whileHover={{ scale: 1.1, rotate: 30 }}
          transition={{ type: 'spring', stiffness: 300 }}
          style={{ color: 'rgba(200, 210, 240, 0.6)' }}
        >
          <Settings size={18} />
        </motion.button>

        {/* Profile avatar */}
        <motion.div
          className="w-9 h-9 rounded-full overflow-hidden cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #FF4D8D, #9B59B6)',
            border: '2px solid rgba(255, 77, 141, 0.5)',
            boxShadow: '0 0 10px rgba(255, 77, 141, 0.4)',
          }}
          whileHover={{ scale: 1.1, boxShadow: '0 0 18px rgba(255,77,141,0.7)' }}
        >
          <div className="w-full h-full flex items-center justify-center font-bebas text-white text-sm">
            P1
          </div>
        </motion.div>
      </div>

      {/* Thin glowing divider below navbar */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[1px]"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255, 77, 141, 0.5) 20%, rgba(255, 77, 141, 0.8) 50%, rgba(255, 77, 141, 0.5) 80%, transparent)',
          boxShadow: '0 0 8px rgba(255, 77, 141, 0.8)',
        }}
      />
    </motion.nav>
  );
}
